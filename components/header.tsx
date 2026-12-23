"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { games } from "@/config/games"
import { useHeroSelection } from "@/components/hero-selection"
import { BrandMark, PlayRing } from "@/components/icons"
import { TrailerDialog } from "@/components/trailer-dialog"

interface HeaderProps {
  active?: "home" | "games"
  overlay?: boolean
}

const fallbackGame = games.find((game) => game.status === "Released" && game.link) ?? games[0]

export function Header({ active, overlay = false }: HeaderProps) {
  const home = overlay
  const selection = useHeroSelection()
  const selected = games.find((game) => game.id === selection?.selectedId) ?? fallbackGame
  const [scrolled, setScrolled] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)

  const playable = selected.status === "Released" && Boolean(selected.link)

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 12)
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [])

  const headerClass = [
    "site-header",
    overlay ? "site-header--overlay" : "site-header--page",
    scrolled ? "is-scrolled" : "",
  ]
    .filter(Boolean)
    .join(" ")

  return (
    <>
      <header className={headerClass}>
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

            {playable && selected.link ? (
              <a
                className="site-header__action"
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Get ${selected.title} on Google Play`}
              >
                <PlayRing />
              </a>
            ) : (
              <button
                type="button"
                className="site-header__action"
                onClick={() => setTrailerOpen(true)}
                aria-label={`Watch the trailer for ${selected.title}`}
                aria-haspopup="dialog"
              >
                <PlayRing />
              </button>
            )}
          </div>
        </div>
      </header>

      {trailerOpen && (
        <TrailerDialog key={selected.id} game={selected} onClose={() => setTrailerOpen(false)} />
      )}
    </>
  )
}
