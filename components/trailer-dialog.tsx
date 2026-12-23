"use client"

import { useEffect, useRef, useState } from "react"
import type { Game } from "@/config/games"

type PlayerStatus = "loading" | "idle" | "playing" | "error"

interface TrailerDialogProps {
  game: Game
  onClose: () => void
}

export function TrailerDialog({ game, onClose }: TrailerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const trailer = game.videos?.[0]
  const [status, setStatus] = useState<PlayerStatus>(trailer ? "loading" : "idle")

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (!dialog.open) dialog.showModal()

    const video = videoRef.current
    if (!video) return

    const attempt = video.play()
    if (attempt) {
      attempt
        .then(() => setStatus("playing"))
        .catch(() => setStatus("idle"))
    }

    return () => {
      video.pause()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      className="trailer-dialog"
      aria-label={`${game.title} trailer`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close()
      }}
    >
      <div className="trailer-dialog__panel">
        <div className="trailer-dialog__bar">
          <p className="display trailer-dialog__title">{game.title} trailer</p>
          <button
            type="button"
            className="trailer-dialog__close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close trailer"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {trailer ? (
          <div className="trailer-dialog__media">
            <video
              ref={videoRef}
              src={trailer}
              poster={game.poster}
              preload="auto"
              playsInline
              controls
              onPlaying={() => setStatus("playing")}
              onError={() => setStatus("error")}
              aria-label={`${game.title} gameplay trailer`}
            />

            {status === "loading" && (
              <p className="trailer-dialog__status" role="status">
                Loading trailer…
              </p>
            )}

            {status === "error" && (
              <div className="trailer-dialog__status trailer-dialog__status--error" role="alert">
                <p>Trailer unavailable right now.</p>
                <a className="link-arrow" href={trailer} target="_blank" rel="noopener noreferrer">
                  Open trailer file
                </a>
              </div>
            )}
          </div>
        ) : (
          <div className="trailer-dialog__media trailer-dialog__media--empty">
            <p className="trailer-dialog__empty">{game.title} trailer coming soon.</p>
          </div>
        )}
      </div>
    </dialog>
  )
}
