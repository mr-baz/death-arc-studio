"use client"

import { useState } from "react"
import { games, type Game } from "@/config/games"
import { PlayRing } from "@/components/icons"
import { TrailerDialog } from "@/components/trailer-dialog"

const reelIds = ["tic-tac-toe-2", "snake-tower"]

const reelGames = reelIds
  .map((id) => games.find((game) => game.id === id && game.poster && game.videos?.[0]))
  .filter((game): game is Game => Boolean(game))

export function Showreel() {
  const [active, setActive] = useState<Game | null>(null)

  const released = games.filter((game) => game.status === "Released")
  const comingSoon = games.filter((game) => game.status === "Coming Soon")

  const releasedNames = released.map((game) => game.title)
  const releasedCopy =
    releasedNames.length > 1
      ? `${releasedNames.slice(0, -1).join(", ")} and ${releasedNames[releasedNames.length - 1]} are out now`
      : releasedNames.length === 1
        ? `${releasedNames[0]} is out now`
        : "The first games are on the way"

  return (
    <section id="studio" className="showreel" aria-labelledby="studio-title">
      <div className="showreel__bg" aria-hidden="true">
        <img src="/posters/spacy.jpg" alt="" width={500} height={1083} loading="lazy" />
      </div>
      <div className="showreel__shade" aria-hidden="true" />

      <div className="wrap showreel__inner">
        <div className="showreel__lead">
          <h2 id="studio-title" className="display showreel__title">
            {games.length} games.
            <br />
            More on
            <br />
            the way.
          </h2>
          <svg className="showreel__slash" viewBox="0 0 60 92" fill="none" aria-hidden="true">
            <path d="M58 2 2 90" stroke="currentColor" strokeWidth="1" />
          </svg>
          {reelGames[0] && (
            <button
              type="button"
              className="play-link showreel__play"
              onClick={() => setActive(reelGames[0])}
              aria-haspopup="dialog"
            >
              <PlayRing />
              <span>Watch the trailer</span>
            </button>
          )}
        </div>

        <p className="showreel__note">
          Death Arc Studio makes arcade, strategy and tower-defense games. {releasedCopy};{" "}
          {comingSoon.length} more are coming.
        </p>

        <div className="showreel__reels">
          {reelGames.map((game) => (
            <button
              key={game.id}
              type="button"
              className="reel"
              onClick={() => setActive(game)}
              aria-label={`Play the ${game.title} trailer`}
              aria-haspopup="dialog"
            >
              <span className="reel__frame">
                <img src={game.poster} alt="" width={867} height={1083} loading="lazy" />
                <span className="reel__ring" aria-hidden="true">
                  <PlayRing />
                </span>
              </span>
              <span className="reel__label">{game.title} trailer</span>
            </button>
          ))}
        </div>
      </div>

      {active && <TrailerDialog game={active} onClose={() => setActive(null)} />}
    </section>
  )
}
