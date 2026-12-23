// Cloudflare Worker: serves the static Next.js export (out/) from the R2 bucket
// bound as `my_bucket`. Upload the CONTENTS of out/ to the bucket root so that
// `index.html`, `game/.../index.html`, `_next/static/...` etc. are top-level keys.

const TYPES = {
  html: "text/html; charset=utf-8", htm: "text/html; charset=utf-8",
  css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8",
  mjs: "text/javascript; charset=utf-8", json: "application/json; charset=utf-8",
  txt: "text/plain; charset=utf-8", xml: "application/xml", svg: "image/svg+xml",
  png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif",
  webp: "image/webp", avif: "image/avif", ico: "image/x-icon",
  woff: "font/woff", woff2: "font/woff2", ttf: "font/ttf",
  mp4: "video/mp4", webm: "video/webm", mov: "video/quicktime",
  mp3: "audio/mpeg", wav: "audio/wav", pdf: "application/pdf",
  zip: "application/zip", wasm: "application/wasm"
};

const IMMUTABLE_CACHE = "public, max-age=31536000, immutable";
const REVALIDATE_CACHE = "public, max-age=0, must-revalidate";
const ASSET_CACHE = "public, max-age=86400";

function typeFor(key) {
  const parts = key.split(".");
  const ext = parts.length > 1 ? parts.pop().toLowerCase() : "";
  return TYPES[ext] || "application/octet-stream";
}

function cacheFor(key) {
  if (key.startsWith("_next/static/")) return IMMUTABLE_CACHE;
  if (key.endsWith(".html") || key.endsWith(".txt")) return REVALIDATE_CACHE;
  return ASSET_CACHE;
}

function etagOf(object) {
  if (object.httpEtag) return object.httpEtag;
  if (object.etag) return '"' + object.etag + '"';
  return null;
}

function etagMatches(header, etag) {
  if (!header || !etag) return false;
  const target = etag.replace(/^W\//, "");
  return header.split(",").some(function (part) {
    const candidate = part.trim();
    if (candidate === "*") return true;
    return candidate.replace(/^W\//, "") === target;
  });
}

// Returns undefined when the header should be ignored (malformed / multi-range),
// null when it is unsatisfiable (416), or { start, end } for a single valid range.
function parseRange(value, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(value.trim());
  if (!m) return undefined;
  if (m[1] === "" && m[2] === "") return null;

  let start;
  let end;
  if (m[1] === "") {
    const suffix = Number(m[2]);
    if (!Number.isSafeInteger(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(m[1]);
    end = m[2] === "" ? size - 1 : Number(m[2]);
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end)) return null;
    if (end > size - 1) end = size - 1;
  }
  if (start < 0 || start >= size || end < start) return null;
  return { start: start, end: end };
}

function safeDecodePath(pathname) {
  try {
    return decodeURIComponent(pathname);
  } catch (err) {
    return null;
  }
}

function textResponse(message, status, extra) {
  const headers = Object.assign(
    { "Content-Type": TYPES.txt, "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
    extra || {}
  );
  return new Response(message, { status: status, headers: headers });
}

async function serveNotFound(bucket, request, method) {
  const wantsHtml = (request.headers.get("Accept") || "").includes("text/html");
  if (wantsHtml) {
    const page = await bucket.get("404.html");
    if (page) {
      return new Response(method === "HEAD" ? null : page.body, {
        status: 404,
        headers: {
          "Content-Type": TYPES.html,
          "Cache-Control": "no-cache",
          "X-Content-Type-Options": "nosniff"
        }
      });
    }
  }
  return textResponse("Not found", 404, { "Cache-Control": "no-cache" });
}

async function serveObject(bucket, request, key, head, method) {
  const size = head.size;
  const type = typeFor(key);
  const etag = etagOf(head);
  const uploadedMs = head.uploaded ? new Date(head.uploaded).getTime() : NaN;

  const headers = new Headers({
    "Content-Type": type,
    "Cache-Control": cacheFor(key),
    "X-Content-Type-Options": "nosniff"
  });
  if (etag) headers.set("ETag", etag);

  const ifNoneMatch = request.headers.get("If-None-Match");
  if (ifNoneMatch) {
    if (etagMatches(ifNoneMatch, etag)) {
      return new Response(null, { status: 304, headers: headers });
    }
  } else {
    const ims = Date.parse(request.headers.get("If-Modified-Since") || "");
    if (!Number.isNaN(ims) && !Number.isNaN(uploadedMs) && uploadedMs <= ims) {
      return new Response(null, { status: 304, headers: headers });
    }
  }

  let range = null;
  const rangeHeader = request.headers.get("Range");
  if (rangeHeader) {
    const ifRange = request.headers.get("If-Range");
    let honorRange = true;
    if (ifRange) {
      if (ifRange.indexOf('"') === 0 || ifRange.indexOf("W/") === 0) {
        honorRange = etagMatches(ifRange, etag);
      } else {
        const ifRangeDate = Date.parse(ifRange);
        honorRange = !Number.isNaN(ifRangeDate) && !Number.isNaN(uploadedMs) && uploadedMs <= ifRangeDate;
      }
    }
    if (honorRange) {
      const parsed = parseRange(rangeHeader, size);
      if (parsed === null) {
        return new Response(null, {
          status: 416,
          headers: { "Content-Range": "bytes */" + size, "Cache-Control": "no-store" }
        });
      }
      range = parsed || null;
    }
  }

  if (range) {
    const length = range.end - range.start + 1;
    headers.set("Content-Range", "bytes " + range.start + "-" + range.end + "/" + size);
    headers.set("Content-Length", String(length));
    headers.set("Accept-Ranges", "bytes");
    if (method === "HEAD") return new Response(null, { status: 206, headers: headers });
    const object = await bucket.get(key, { range: { offset: range.start, length: length } });
    if (!object) return serveNotFound(bucket, request, method);
    return new Response(object.body, { status: 206, headers: headers });
  }

  headers.set("Content-Length", String(size));
  headers.set("Accept-Ranges", "bytes");
  if (method === "HEAD") return new Response(null, { status: 200, headers: headers });
  const object = await bucket.get(key);
  if (!object) return serveNotFound(bucket, request, method);
  return new Response(object.body, { status: 200, headers: headers });
}

export default {
  async fetch(request, env) {
    const bucket = env && env.my_bucket;
    if (!bucket) {
      return textResponse(
        "Worker misconfigured: add an R2 bucket binding named my_bucket.",
        500
      );
    }

    const method = request.method;
    if (method !== "GET" && method !== "HEAD") {
      return textResponse("Method not allowed", 405, { Allow: "GET, HEAD" });
    }

    const url = new URL(request.url);
    const decoded = safeDecodePath(url.pathname);
    if (decoded === null || decoded.indexOf("\0") !== -1) {
      return textResponse("Bad request", 400);
    }

    try {
      let key;
      if (decoded === "/") {
        key = "index.html";
      } else if (decoded.endsWith("/")) {
        key = decoded.slice(1) + "index.html";
      } else {
        key = decoded.slice(1);
      }

      let head = await bucket.head(key);

      if (!head && !decoded.endsWith("/") && decoded !== "/") {
        // Next trailingSlash export: `/game/x` -> `/game/x/`
        const dirIndex = key + "/index.html";
        const dirHead = await bucket.head(dirIndex);
        if (dirHead) {
          const location = url.pathname + "/" + url.search;
          return new Response(null, {
            status: 308,
            headers: { Location: location, "Cache-Control": "no-store" }
          });
        }
      }

      if (!head) return await serveNotFound(bucket, request, method);

      return await serveObject(bucket, request, key, head, method);
    } catch (err) {
      console.error("Worker error:", err && err.stack ? err.stack : err);
      return textResponse("Internal server error", 500);
    }
  }
};
