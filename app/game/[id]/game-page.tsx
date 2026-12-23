"use client"

import Link from "next/link"
import type { Game } from "@/config/games"
import { TrailerFilm } from "@/components/trailer-film"

interface GamePageClientProps {
  game: Game
}

export default function GamePageClient({ game }: GamePageClientProps) {
  const trailer = game.videos?.[0]
  const playable = Boolean(game.link) && game.status === "Released"

  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-foreground"
      >
        Skip to content
      </a>

      <div className="pt-6">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <Link
            href="/"
            className="group flex min-h-11 min-w-0 items-center gap-3"
            aria-label="Death Arc Studio home"
          >
            <img
              src="/placeholder-logo.png"
              alt=""
              width={44}
              height={44}
              className="h-[40px] w-[40px] shrink-0 sm:h-[44px] sm:w-[44px]"
            />
            <span
              className="ts-title text-xl transition-colors group-hover:text-accent sm:text-3xl"
              translate="no"
            >
              Death Arc Studio
            </span>
          </Link>
          <Link
            href="/#games"
            className="inline-flex min-h-11 shrink-0 items-center text-base transition-colors hover:text-accent sm:text-lg"
          >
            All games
          </Link>
        </div>
      </div>

      <main id="main" className="wrap py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <div className="flex items-start gap-4">
              {game.logo && (
                <img
                  src={game.logo}
                  alt=""
                  width={64}
                  height={64}
                  className="mt-1 h-14 w-14 shrink-0 rounded-lg object-contain"
                />
              )}
              <div className="flex min-w-0 flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1 className="ts-title text-[clamp(2.75rem,6.5vw,6rem)]" translate="no">
                  {game.title}
                </h1>
                <span className="text-base text-muted-foreground">{game.status}</span>
              </div>
            </div>
            <p className="mt-4 max-w-[56ch] text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              {game.description}
            </p>

            {trailer && game.poster && (
              <div className="mt-8">
                <TrailerFilm
                  src={trailer}
                  poster={game.poster}
                  title={game.title}
                  variant={game.id === "tic-tac-toe-2" ? "portrait" : "detail"}
                />
              </div>
            )}
          </div>

          <aside className="h-fit lg:sticky lg:top-10">
            <h2 className="ts-title text-3xl">About</h2>
            <p className="mt-3 max-w-[48ch] text-pretty text-lg leading-relaxed text-muted-foreground">
              {game.fullDescription || game.description}
            </p>
            {playable && game.link && (
              <a
                className="ts-button mt-6 w-full sm:w-auto"
                href={game.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Get it on Google Play</span>
              </a>
            )}
          </aside>
        </div>
      </main>
    </div>
  )
}
