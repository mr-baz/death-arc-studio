import Link from "next/link"
import { games } from "@/config/games"

export function GamesShowcase() {
  const released = games.filter((game) => game.status === "Released").length
  const comingSoon = games.filter((game) => game.status === "Coming Soon").length

  return (
    <section id="games" className="lineup" aria-labelledby="lineup-title">
      <div className="wrap">
        <header className="section-head">
          <p className="section-head__kicker">
            {released} out now. {comingSoon} coming soon.
          </p>
          <h2 id="lineup-title" className="display section-head__title">
            The Lineup
          </h2>
        </header>

        <ul className="game-grid">
          {games.map((game) => (
            <li key={game.id}>
              <Link href={`/game/${game.id}`} className="game-card">
                {game.poster ? (
                  <img
                    className="game-card__img"
                    src={game.poster}
                    alt=""
                    width={488}
                    height={1083}
                    loading="lazy"
                  />
                ) : (
                  <span className="game-card__placeholder" aria-hidden="true">
                    <img src="/death-arc-mark.png" alt="" width={256} height={256} loading="lazy" />
                  </span>
                )}
                <span className="game-card__veil" aria-hidden="true" />
                <span className="game-card__body">
                  <span className="display game-card__title" translate="no">
                    {game.title}
                  </span>
                  <span className="game-card__meta">{game.status}</span>
                  <span className="game-card__rule" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="rule-mark" aria-hidden="true">
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}
