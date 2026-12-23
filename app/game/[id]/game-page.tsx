"use client"

import Link from "next/link"
import type { Game } from "@/config/games"
import { Header } from "@/components/header"
import { TrailerFilm } from "@/components/trailer-film"
import { Footer } from "@/components/footer"

interface GamePageClientProps {
  game: Game
}

export default function GamePageClient({ game }: GamePageClientProps) {
  const trailer = game.videos?.[0]
  const playable = Boolean(game.link) && game.status === "Released"

  return (
    <div className="detail-page">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header active="games" />

      <main id="main" className="detail">
        {game.poster && (
          <div className="detail__bg" aria-hidden="true">
            <img src={game.poster} alt="" width={488} height={1083} />
          </div>
        )}

        <div className="wrap">
          <p className="detail__crumb">
            <Link href="/#games" className="link-arrow link-arrow--back">
              <span className="link-arrow__arrow" aria-hidden="true">←</span> All games
            </Link>
          </p>

          <div className="detail__grid">
            <div>
              <p className="eyebrow detail__eyebrow">
                {game.logo && (
                  <img
                    className="detail__logo"
                    src={game.logo}
                    alt=""
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                )}
                <span>{game.status}</span>
              </p>

              <h1 className="display detail__title" translate="no">
                {game.title}
              </h1>
              <p className="detail__lead">{game.description}</p>

              <div className="detail__about">
                <p className="eyebrow">About {game.title}</p>
                {game.fullDescription ? (
                  game.fullDescription
                    .split(/\n\s*\n/)
                    .map((paragraph, index) => (
                      <p key={index} className="detail__body">
                        {paragraph}
                      </p>
                    ))
                ) : (
                  <p className="detail__body">{game.description}</p>
                )}
              </div>

              {playable && game.link && (
                <div className="detail__actions">
                  <a
                    className="cta-link"
                    href={game.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get it on Google Play <span className="cta-link__arrow" aria-hidden="true">→</span>
                  </a>
                </div>
              )}
            </div>

            <div className="detail__media">
              {trailer ? (
                <TrailerFilm
                  src={trailer}
                  poster={game.poster}
                  title={game.title}
                  variant={game.id === "tic-tac-toe-2" ? "portrait" : "detail"}
                />
              ) : game.poster ? (
                <img
                  className="detail__still"
                  src={game.poster}
                  alt={`${game.title} gameplay`}
                  width={488}
                  height={1083}
                />
              ) : (
                <div className="detail__placeholder">
                  <img
                    className="detail__placeholder-mark"
                    src="/death-arc-mark.png"
                    alt=""
                    width={256}
                    height={256}
                    loading="lazy"
                  />
                  <p className="eyebrow">Trailer coming soon</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
