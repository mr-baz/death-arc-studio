import Link from "next/link"
import { games } from "@/config/games"

const playStoreUrl = "https://play.google.com/store/apps/details?id=com.DeathArc.TicTacToe2"

export function Footer() {
  const year = new Date().getFullYear()
  const released = games.filter((game) => game.status === "Released").length
  const comingSoon = games.filter((game) => game.status === "Coming Soon").length

  return (
    <footer id="contact" className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <img
              className="footer-logo"
              src="/placeholder-logo.png"
              alt=""
              width={500}
              height={500}
              loading="lazy"
            />
            <div>
              <p className="display footer-title" translate="no">
                Death Arc Studio
              </p>
              <p className="footer-desc">
                Independent game studio making arcade, strategy and tower-defense games.
              </p>
            </div>
          </div>

          <nav aria-label="Footer">
            <p className="eyebrow footer-heading">Explore</p>
            <ul className="footer-links">
              <li>
                <Link href="/#games">All games</Link>
              </li>
              <li>
                <Link href="/#studio">Studio</Link>
              </li>
              <li>
                <a href={playStoreUrl} target="_blank" rel="noopener noreferrer">
                  <span>
                    Tic Tac Toe 2 on Google Play{" "}
                    <span className="ext" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            </ul>
          </nav>

          <nav aria-label="Social">
            <p className="eyebrow footer-heading">Follow</p>
            <ul className="footer-links">
              <li>
                <a
                  href="https://www.instagram.com/deatharcstudio/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    Instagram <span className="ext" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/death-arc"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    LinkedIn <span className="ext" aria-hidden="true">↗</span>
                  </span>
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="footer-meta">
          <p>© {year} Death Arc Studio</p>
          <p>
            {games.length} games · {released} out now · {comingSoon} coming soon
          </p>
        </div>
      </div>
    </footer>
  )
}
