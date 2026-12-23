"use client"

import { useState } from "react"
import type { Game } from "@/config/games"
import { PlayRing } from "@/components/icons"
import { TrailerDialog } from "@/components/trailer-dialog"

export function HeroTrailerLink({ game }: { game: Game }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        className="play-link"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
      >
        <PlayRing />
        <span>Watch trailer</span>
      </button>
      {open && <TrailerDialog game={game} onClose={() => setOpen(false)} />}
    </>
  )
}
