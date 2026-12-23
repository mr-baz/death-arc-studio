"use client"

import { useRef, useState } from "react"

interface TrailerFilmProps {
  src: string
  poster?: string
  title: string
  variant?: "portrait" | "stage" | "detail"
}

type FilmStatus = "idle" | "loading" | "playing" | "error"

export function TrailerFilm({ src, poster, title, variant = "detail" }: TrailerFilmProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [status, setStatus] = useState<FilmStatus>("idle")

  const play = () => {
    const video = videoRef.current
    if (!video || status === "loading") return
    setStatus("loading")
    video.play().catch(() => setStatus("error"))
  }

  const variantClass =
    variant === "portrait" ? "film--portrait" : variant === "stage" ? "film--stage" : "film--detail"

  return (
    <figure className={`film ${variantClass}`}>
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
        <button
          type="button"
          className="ts-button film-play"
          onClick={play}
          disabled={status === "loading" || status === "error"}
        >
          <span>
            {status === "error"
              ? "Trailer unavailable"
              : status === "loading"
                ? "Loading trailer…"
                : "Play trailer"}
          </span>
        </button>
      )}
    </figure>
  )
}
