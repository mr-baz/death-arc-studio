"use client"

import { useEffect, useRef, useState } from "react"
import type { CSSProperties } from "react"
import Link from "next/link"
import { games } from "@/config/games"
import { useHeroSelection } from "@/components/hero-selection"
import { BrandMark, PlayRing } from "@/components/icons"
import { TrailerDialog } from "@/components/trailer-dialog"

type NavKey = "home" | "games" | "studio" | "contact"

interface HeaderProps {
  active?: NavKey
  overlay?: boolean
}

const fallbackGame = games.find((game) => game.status === "Released" && game.link) ?? games[0]

const navItems: Array<{ key: NavKey; label: string; hash: string; className?: string }> = [
  { key: "home", label: "Home", hash: "#top", className: "site-nav__home" },
  { key: "games", label: "Games", hash: "#games" },
  { key: "studio", label: "Studio", hash: "#studio", className: "site-nav__studio" },
  { key: "contact", label: "Contact", hash: "#contact", className: "site-nav__contact" },
]

export function Header({ active, overlay = false }: HeaderProps) {
  const selection = useHeroSelection()
  const selected = games.find((game) => game.id === selection?.selectedId) ?? fallbackGame
  const playable = selected.status === "Released" && Boolean(selected.link)

  const [scrolled, setScrolled] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<NavKey>(overlay ? "home" : (active ?? "home"))
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })
  const listRef = useRef<HTMLUListElement>(null)

  const activeKey: NavKey = overlay ? activeSection : (active ?? "home")

  // Fixed-bar state + scroll spy for the home page sections.
  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 12)
      if (!overlay) return

      const doc = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 2
      let next: NavKey = "home"

      if (atBottom) {
        next = "contact"
      } else {
        const headerBar = document.querySelector<HTMLElement>(".site-header__bar")
        const probe =
          window.scrollY + (headerBar?.offsetHeight ?? 76) + window.innerHeight * 0.35
        for (const key of ["games", "studio", "contact"] as const) {
          const el = document.getElementById(key)
          if (!el) continue
          const top = el.getBoundingClientRect().top + window.scrollY
          if (probe >= top) next = key
        }
      }

      setActiveSection(next)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [overlay])

  // Measure the active link so the underline can slide between items.
  useEffect(() => {
    const list = listRef.current
    if (!list) return

    const measure = () => {
      const links = Array.from(list.querySelectorAll<HTMLAnchorElement>("a"))
      let target = links.find(
        (link) => link.dataset.active === "true" && link.offsetWidth > 0,
      )
      // Contact is hidden below 390px; keep the indicator on the nearest visible section instead.
      if (!target && activeKey === "contact") {
        target = links.find(
          (link) => link.getAttribute("href") === "#studio" && link.offsetWidth > 0,
        )
      }
      const next = target
        ? { left: target.offsetLeft, width: target.offsetWidth }
        : { left: 0, width: 0 }
      setIndicator((prev) => (prev.left === next.left && prev.width === next.width ? prev : next))
    }

    measure()
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null
    observer?.observe(list)
    window.addEventListener("resize", measure)
    document.fonts?.ready.then(measure).catch(() => {})
    return () => {
      observer?.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [activeKey, overlay])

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
              <ul ref={listRef}>
                {navItems.map((item) => {
                  const isActive = item.key === activeKey
                  return (
                    <li key={item.key} className={item.className}>
                      {overlay ? (
                        <a
                          href={item.hash}
                          data-active={isActive ? "true" : undefined}
                          aria-current={
                            isActive ? (item.key === "home" ? "page" : "location") : undefined
                          }
                          onClick={() => setActiveSection(item.key)}
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link
                          href={item.key === "home" ? "/" : `/${item.hash}`}
                          data-active={isActive ? "true" : undefined}
                        >
                          {item.label}
                        </Link>
                      )}
                    </li>
                  )
                })}
                <li
                  className="site-nav__indicator"
                  aria-hidden="true"
                  style={
                    {
                      transform: `translateX(${indicator.left}px)`,
                      width: `${indicator.width}px`,
                      opacity: indicator.width > 0 ? 1 : 0,
                    } as CSSProperties
                  }
                />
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
