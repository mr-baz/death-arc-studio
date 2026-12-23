"use client"

import { useState } from "react"
import Link from "next/link"
import { games } from "@/config/games"
import { TrailerFilm } from "@/components/trailer-film"

const slate = games.filter((game) => !(game.status === "Released" && game.link))

export function GamesShowcase() {
  const [selectedId, setSelectedId] = useState(slate[0]?.id ?? "")
  const selected = slate.find((game) => game.id === selectedId) ?? slate[0]

  return (
    <section id="games" className="scroll-mt-6 py-20 lg:py-32">
      <div className="wrap">
        <div>
          <h2 className="ts-title text-[clamp(2.5rem,5.5vw,5rem)]">More games</h2>
          <p className="mt-4 max-w-[48ch] text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            7 more titles from the studio. Watch a trailer or open a game.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <ul className="flex flex-col">
            {slate.map((game) => {
              const active = game.id === selectedId
              return (
                <li key={game.id}>
                  <Link
                    href={`/game/${game.id}`}
                    onMouseEnter={() => setSelectedId(game.id)}
                    onFocus={() => setSelectedId(game.id)}
                    className="group grid grid-cols-[72px_minmax(0,1fr)] items-start gap-4 py-5 sm:gap-5 lg:grid-cols-1 lg:gap-0 lg:py-6"
                  >
                    {game.poster && (
                      <img
                        src={game.poster}
                        alt=""
                        width={72}
                        height={72}
                        loading="lazy"
                        className="h-[72px] w-[72px] rounded object-cover lg:hidden"
                      />
                    )}
                    <div>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <h3
                          className={`ts-title text-3xl transition-colors sm:text-4xl lg:text-5xl ${
                            active ? "text-accent" : "text-foreground group-hover:text-accent"
                          }`}
                        >
                          {game.title}
                        </h3>
                        <span className="text-sm text-muted-foreground">{game.status}</span>
                      </div>
                      <p className="mt-2 max-w-[54ch] text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
                        {game.description}
                      </p>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="hidden lg:block">
            <div className="sticky top-8">
              {selected?.videos?.[0] && (
                <TrailerFilm
                  key={selected.id}
                  src={selected.videos[0]}
                  poster={selected.poster}
                  title={selected.title}
                  variant="stage"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
