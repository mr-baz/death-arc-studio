"use client"

import { useRef, useState } from "react"
import { PlayRing } from "@/components/icons"

interface TrailerFilmProps {
  src: string
  poster?: string
  title: string
  variant?: "portrait" | "detail"
}

type FilmStatus = "idle" | "loading" | "playing" | "error"

export function TrailerFilm({ src, poster, title, variant = "detail" }: TrailerFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<FilmStatus>("idle")

  const play = () => {
    const video = videoRef.current
    if (!video || status === "loading") return
    setStatus("loading")
    const attempt = video.play()
    if (attempt) {
      attempt
        .then(() => setStatus("playing"))
        .catch(() => setStatus("error"))
    }
  }

  const label =
    status === "error"
      ? "Trailer unavailable"
      : status === "loading"
        ? "Loading trailer…"
        : "Play trailer"

  return (
    <figure className={`film film--${variant}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={status === "playing"}
        onPlaying={() => setStatus("playing")}
        onEnded={() => setStatus("idle")}
        onError={() => setStatus("error")}
        aria-label={`${title} gameplay trailer`}
      >
        Your browser cannot play this video. <a href={src}>Download the trailer</a>.
      </video>

      {status !== "playing" && (
        <div className="film__veil">
          <button
            type="button"
            className="play-link"
            onClick={play}
            disabled={status === "loading" || status === "error"}
          >
            <PlayRing />
            <span>{label}</span>
          </button>
          {status === "error" && (
            <a className="film__fallback" href={src} target="_blank" rel="noopener noreferrer">
              Open trailer file
            </a>
          )}
        </div>
      )}
    </figure>
  )
}
