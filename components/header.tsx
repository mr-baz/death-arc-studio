import Link from "next/link"
import { BrandMark, PlayRing } from "@/components/icons"

interface HeaderProps {
  active?: "home" | "games"
  overlay?: boolean
}

const playStoreUrl = "https://play.google.com/store/apps/details?id=com.DeathArc.TicTacToe2"

export function Header({ active, overlay = false }: HeaderProps) {
  const home = overlay

  return (
    <header className={overlay ? "site-header" : "site-header site-header--page"}>
      <div className="wrap">
        <div className="site-header__bar">
          <Link href="/" className="brand" aria-label="Death Arc Studio home">
            <BrandMark className="brand-mark" />
            <span className="brand-word" translate="no">
              Death Arc
            </span>
            <span className="brand-sub" aria-hidden="true">
              Studio
            </span>
          </Link>

          <nav className="site-nav" aria-label="Main">
            <ul>
              <li className="site-nav__home">
                <Link
                  href="/"
                  data-active={active === "home" ? "true" : undefined}
                  aria-current={active === "home" ? "page" : undefined}
                >
                  Home
                </Link>
              </li>
              <li>
                <a
                  href={home ? "#games" : "/#games"}
                  data-active={active === "games" ? "true" : undefined}
                >
                  Games
                </a>
              </li>
              <li>
                <a href={home ? "#studio" : "/#studio"}>Studio</a>
              </li>
              <li className="site-nav__contact">
                <a href={home ? "#contact" : "/#contact"}>Contact</a>
              </li>
            </ul>
          </nav>

          <a
            className="site-header__action"
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get Tic Tac Toe 2 on Google Play"
          >
            <PlayRing />
          </a>
        </div>
      </div>
    </header>
  )
}
