"use client"

import { Fragment, useCallback, useEffect, useRef, useState } from "react"
import type { CSSProperties, KeyboardEvent, MouseEvent as ReactMouseEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { games } from "@/config/games"
import { HeroTrailerLink } from "@/components/hero-trailer-link"
import { useHeroSelection } from "@/components/hero-selection"

const AUTO_ADVANCE_MS = 15000

const posterSizes: Record<string, { width: number; height: number }> = {
  spacy: { width: 500, height: 1083 },
  "tic-tac-toe-2": { width: 324, height: 721 },
  lastbit: { width: 1280, height: 563 },
  "snake-tower": { width: 867, height: 1083 },
  rushtaurant: { width: 488, height: 1083 },
  "spinning-tank": { width: 488, height: 1083 },
  blacksmith: { width: 610, height: 1083 },
  "the-rolling-ball": { width: 493, height: 1083 },
  peywane: { width: 1080, height: 2400 },
}

/* Anybody 800 uppercase advance widths (em) used to fit the hero title to the copy column. */
const GLYPH_WIDTHS: Record<string, number> = {
  A: 0.761, B: 0.71, C: 0.706, D: 0.703, E: 0.593, F: 0.552, G: 0.729, H: 0.721,
  I: 0.331, J: 0.7, K: 0.673, L: 0.538, M: 0.963, N: 0.831, O: 0.729, P: 0.676,
  Q: 0.731, R: 0.696, S: 0.711, T: 0.668, U: 0.731, V: 0.724, W: 1.068, X: 0.726,
  Y: 0.741, Z: 0.61, "0": 0.64, "1": 0.603, "2": 0.654, "3": 0.654, "4": 0.647,
  "5": 0.646, "6": 0.652, "7": 0.585, "8": 0.643, "9": 0.653, " ": 0.26,
}

function lineWidthEm(line: string): number {
  let total = 0
  for (const char of line.toUpperCase()) {
    total += GLYPH_WIDTHS[char] ?? 0.68
  }
  return total
}

/* Split a title into at most two word-balanced lines. */
function splitTitle(title: string): string[] {
  const words = title.trim().split(/\s+/)
  if (words.length < 2) return [title]

  let best = [title]
  let bestScore = Number.POSITIVE_INFINITY

  for (let i = 1; i < words.length; i++) {
    const first = words.slice(0, i).join(" ")
    const second = words.slice(i).join(" ")
    const score =
      Math.max(first.length, second.length) + Math.abs(first.length - second.length) * 0.25
    if (score < bestScore) {
      bestScore = score
      best = [first, second]
    }
  }

  return best
}

export function HeroSection() {
  const featured = games.find((game) => game.status === "Released" && game.link) ?? games[0]
  const selection = useHeroSelection()
  const router = useRouter()
  const [localSelectedId, setLocalSelectedId] = useState(featured.id)
  const [photoByGame, setPhotoByGame] = useState<Record<string, string>>({})
  const [timerResetKey, setTimerResetKey] = useState(0)
  const selectedId = selection?.selectedId ?? localSelectedId
  const selected = games.find((game) => game.id === selectedId) ?? featured
  const listRef = useRef<HTMLOListElement>(null)

  const released = games.filter((game) => game.status === "Released")
  const comingSoon = games.filter((game) => game.status === "Coming Soon")
  const selectedIndex = Math.max(
    0,
    games.findIndex((game) => game.id === selected.id),
  )
  const progress = Math.round(((selectedIndex + 1) / games.length) * 100)

  const titleLines = splitTitle(selected.title)
  const titleEm = Math.max(...titleLines.map(lineWidthEm))

  const playable = selected.status === "Released" && Boolean(selected.link)
  const hasTrailer = Boolean(selected.videos?.[0])
  const galleryPhotos = selected.gallery?.length
    ? selected.gallery
    : selected.poster
      ? [selected.poster]
      : []
  // Games with several gallery photos show a random one each time they are selected.
  const heroPhoto = photoByGame[selected.id] ?? galleryPhotos[0]
  const size = posterSizes[selected.id] ?? { width: 488, height: 1083 }

  const selectGame = useCallback(
    (id: string) => {
      const game = games.find((item) => item.id === id)
      if (game) {
        const photos = game.gallery?.length ? game.gallery : game.poster ? [game.poster] : []
        if (photos.length) {
          setPhotoByGame((prev) => {
            const current = prev[id]
            const pool = photos.length > 1 ? photos.filter((photo) => photo !== current) : photos
            const choices = pool.length ? pool : photos
            const nextPhoto = choices[Math.floor(Math.random() * choices.length)]
            return prev[id] === nextPhoto ? prev : { ...prev, [id]: nextPhoto }
          })
        }
      }
      setTimerResetKey((key) => key + 1)
      if (selection) selection.selectGame(id)
      else setLocalSelectedId(id)
    },
    [selection],
  )

  // Advance to the next game every 15s. Any selection, mount or Back/bfcache
  // restore restarts the countdown; dialogs, hidden tabs and reduced motion pause it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer = 0
    let blocked = false

    const schedule = (delay = AUTO_ADVANCE_MS) => {
      window.clearTimeout(timer)
      timer = window.setTimeout(tick, delay)
    }

    const tick = () => {
      if (document.querySelector("dialog[open]") || document.hidden) {
        blocked = true
        schedule(1000)
        return
      }
      if (blocked) {
        blocked = false
        schedule()
        return
      }

      const currentIndex = games.findIndex((game) => game.id === selectedId)
      const next = games[(currentIndex + 1) % games.length]
      if (next) selectGame(next.id)
    }

    schedule()

    const onPageShow = () => {
      blocked = false
      schedule()
    }
    const onVisibility = () => {
      if (!document.hidden) {
        blocked = false
        schedule()
      }
    }

    window.addEventListener("pageshow", onPageShow)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener("pageshow", onPageShow)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [selectedId, selectGame, timerResetKey])

  // Clicking anywhere in the stage (except its controls) opens the selected game page.
  const handleStageClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const target = event.target as HTMLElement | null
    if (!target) return
    if (
      target.closest(
        "a, button, [role='button'], [role='link'], input, select, textarea, label, .hero__index",
      )
    ) {
      return
    }

    const textSelection = window.getSelection()
    if (textSelection && !textSelection.isCollapsed) return

    router.push(`/game/${selected.id}`)
  }

  const handleIndexKeyDown = (event: KeyboardEvent<HTMLOListElement>) => {
    const keys = ["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft", "Home", "End"]
    if (!keys.includes(event.key)) return

    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>("button")
    if (!buttons?.length) return

    const current = Array.from(buttons).findIndex((button) => button === document.activeElement)
    if (current < 0) return

    event.preventDefault()
    let next = current
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (current + 1) % buttons.length
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (current - 1 + buttons.length) % buttons.length
    } else if (event.key === "Home") {
      next = 0
    } else if (event.key === "End") {
      next = buttons.length - 1
    }

    const nextButton = buttons[next]
    nextButton.focus()
    const nextId = nextButton.dataset.gameId
    if (nextId) selectGame(nextId)
  }

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="hero__backdrop" aria-hidden="true">
        {heroPhoto && (
          <img
            key={`${selected.id}-${heroPhoto}`}
            src={heroPhoto}
            alt=""
            width={size.width}
            height={size.height}
            fetchPriority="high"
          />
        )}
      </div>

      <div className="wrap hero__stage" onClick={handleStageClick}>
        <div className="hero__copy">
          <div className="hero__swap" key={selected.id}>
            <h1
              id="hero-title"
              className="display hero__title"
              style={{ "--title-em": titleEm } as CSSProperties}
              translate="no"
            >
              {titleLines.map((line, index) => (
                <Fragment key={`${selected.id}-${index}`}>
                  {line}
                  {index < titleLines.length - 1 && (
                    <>
                      {" "}
                      <br />
                    </>
                  )}
                </Fragment>
              ))}
            </h1>
            <p className="hero__lead">{selected.description}</p>
            <div className="hero__actions">
              {playable && selected.link ? (
                <a
                  className="cta-link"
                  href={selected.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get it on Google Play <span className="cta-link__arrow" aria-hidden="true">→</span>
                </a>
              ) : (
                <Link className="cta-link" href={`/game/${selected.id}`}>
                  View game <span className="cta-link__arrow" aria-hidden="true">→</span>
                </Link>
              )}
              {hasTrailer && <HeroTrailerLink game={selected} />}
            </div>
          </div>
        </div>

        <div className="hero__index">
          <ol ref={listRef} onKeyDown={handleIndexKeyDown} aria-label="Choose a game">
            {games.map((game, index) => {
              const active = game.id === selected.id
              return (
                <li key={game.id} data-active={active ? "true" : undefined}>
                  <button
                    type="button"
                    data-game-id={game.id}
                    aria-pressed={active}
                    aria-label={`${game.title} — ${game.status}`}
                    onClick={() => selectGame(game.id)}
                  >
                    <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>

        {heroPhoto ? (
          <Link
            className="hero__art"
            href={`/game/${selected.id}`}
            aria-label={`View ${selected.title} game page`}
            key={`art-${selected.id}-${heroPhoto}`}
          >
            <img
              className="hero__art__poster"
              src={heroPhoto}
              alt={`${selected.title} gameplay`}
              width={size.width}
              height={size.height}
              fetchPriority="high"
            />
          </Link>
        ) : (
          <Link
            className="hero__art hero__art--placeholder"
            href={`/game/${selected.id}`}
            aria-label={`View ${selected.title} game page`}
            key={`art-${selected.id}`}
          >
            <img
              className="hero__art__mark"
              src="/death-arc-mark.png"
              alt=""
              width={256}
              height={256}
              loading="lazy"
            />
          </Link>
        )}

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
        <p className="hero__announce" role="status" aria-live="polite">
          Showing {selected.title} — {selected.status}
        </p>

        <div className="hero__cols">
          <div className="hero__col">
            <p>
              {playable ? "Out now on Google Play. " : `${selected.status}. `}
              {selected.description}
            </p>
            {playable && selected.link ? (
              <a
                className="link-arrow"
                href={selected.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get it on Google Play{" "}
                <span className="link-arrow__arrow" aria-hidden="true">→</span>
              </a>
            ) : (
              <Link className="link-arrow" href={`/game/${selected.id}`}>
                View game <span className="link-arrow__arrow" aria-hidden="true">→</span>
              </Link>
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
          aria-label={`Game ${selectedIndex + 1} of ${games.length}: ${selected.title}`}
        >
          <span style={{ width: `${progress}%` }} />
        </div>
      </div>
    </section>
  )
}
