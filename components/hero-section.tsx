import Link from "next/link"
import { games } from "@/config/games"
import { HeroTrailerLink } from "@/components/hero-trailer-link"

export function HeroSection() {
  const featured = games.find((game) => game.status === "Released" && game.link)
  if (!featured) return null

  const released = games.filter((game) => game.status === "Released")
  const comingSoon = games.filter((game) => game.status === "Coming Soon")
  const progress = Math.round((released.length / games.length) * 100)

  const words = featured.title.split(" ")
  const mid = Math.ceil(words.length / 2)
  const firstLine = words.slice(0, mid).join(" ")
  const secondLine = words.slice(mid).join(" ")

  return (
    <section className="hero" aria-labelledby="hero-title">
      {featured.poster && (
        <div className="hero__backdrop" aria-hidden="true">
          <img src={featured.poster} alt="" width={324} height={721} fetchPriority="high" />
        </div>
      )}

      <div className="wrap hero__stage">
        <div className="hero__copy">
          <h1 id="hero-title" className="display hero__title" translate="no">
            {firstLine}
            {secondLine && (
              <>
                <br />
                {secondLine}
              </>
            )}
          </h1>
          <p className="hero__lead">{featured.description}</p>
          <div className="hero__actions">
            {featured.link && (
              <a
                className="cta-link"
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Google Play <span className="cta-link__arrow" aria-hidden="true">→</span>
              </a>
            )}
            <HeroTrailerLink game={featured} />
          </div>
        </div>

        {featured.poster && (
          <div className="hero__art">
            <img
              src={featured.poster}
              alt={`${featured.title} gameplay`}
              width={324}
              height={721}
              fetchPriority="high"
            />
          </div>
        )}

        <nav className="hero__index" aria-label="All games">
          <ol>
            {games.map((game, index) => {
              const active = game.id === featured.id
              return (
                <li key={game.id} data-active={active ? "true" : undefined}>
                  <Link
                    href={`/game/${game.id}`}
                    aria-label={`${game.title} — ${game.status}`}
                    aria-current={active ? "true" : undefined}
                  >
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  </Link>
                </li>
              )
            })}
          </ol>
        </nav>

        <svg
          className="hero__doodle hero__doodle--triangle"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path d="M12 4.5 20.5 19.5H3.5L12 4.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <svg
          className="hero__doodle hero__doodle--cursor"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5.5 3.5 18 12.2l-5.2 1.3-2.6 5.9L5.5 3.5Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
        <svg
          className="hero__doodle hero__doodle--pad"
          viewBox="0 0 40 40"
          fill="none"
          aria-hidden="true"
        >
          <rect x="5" y="12.5" width="30" height="15" rx="7.5" stroke="currentColor" strokeWidth="1.3" />
          <path d="M13.5 17v6M10.5 20h6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="26.5" cy="18.5" r="1.1" fill="currentColor" />
          <circle cx="29.5" cy="21.5" r="1.1" fill="currentColor" />
        </svg>
      </div>

      <div className="wrap hero__info">
        <div className="hero__cols">
          <div className="hero__col">
            <p>
              Out now on Google Play: {featured.description} Play against the AI or with friends.
            </p>
            {featured.link && (
              <a
                className="link-arrow"
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Google Play{" "}
                <span className="link-arrow__arrow" aria-hidden="true">→</span>
              </a>
            )}
          </div>
          <div className="hero__col">
            <p>
              {games.length} games in the lineup: {released.length} released, {comingSoon.length} coming soon.
            </p>
            <a className="link-arrow" href="#games">
              See the lineup <span className="link-arrow__arrow" aria-hidden="true">→</span>
            </a>
          </div>
          <div className="hero__col">
            <p>
              An independent studio making arcade, strategy and tower-defense games, plus other
              genres.
            </p>
            <a className="link-arrow" href="#studio">
              Meet the studio <span className="link-arrow__arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        <div
          className="hero__progress"
          role="img"
          aria-label={`${released.length} of ${games.length} games released`}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  )
}
