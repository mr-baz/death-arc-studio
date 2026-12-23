"use client"

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { games } from "@/config/games"

const STORAGE_KEY = "deatharc.hero.selectedGame"
const featured = games.find((game) => game.status === "Released" && game.link) ?? games[0]
const validIds = new Set(games.map((game) => game.id))

interface HeroSelectionValue {
  selectedId: string
  selectGame: (id: string) => void
}

const HeroSelectionContext = createContext<HeroSelectionValue | null>(null)

export function HeroSelectionProvider({ children }: { children: ReactNode }) {
  const [selectedId, setSelectedId] = useState(featured.id)

  // Restore the last selected game (reload, client navigation and browser Back).
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY)
      if (stored && validIds.has(stored)) setSelectedId(stored)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const selectGame = useCallback((id: string) => {
    if (!validIds.has(id)) return
    setSelectedId(id)
    try {
      window.localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo(() => ({ selectedId, selectGame }), [selectedId, selectGame])

  return <HeroSelectionContext.Provider value={value}>{children}</HeroSelectionContext.Provider>
}

export function useHeroSelection() {
  return useContext(HeroSelectionContext)
}
