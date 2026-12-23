"use client"

import { createContext, useContext, useMemo, useState } from "react"
import type { ReactNode } from "react"
import { games } from "@/config/games"

interface HeroSelectionValue {
  selectedId: string
  selectGame: (id: string) => void
}

const HeroSelectionContext = createContext<HeroSelectionValue | null>(null)

export function HeroSelectionProvider({ children }: { children: ReactNode }) {
  const featured = games.find((game) => game.status === "Released" && game.link) ?? games[0]
  const [selectedId, setSelectedId] = useState(featured.id)
  const value = useMemo(() => ({ selectedId, selectGame: setSelectedId }), [selectedId])

  return <HeroSelectionContext.Provider value={value}>{children}</HeroSelectionContext.Provider>
}

export function useHeroSelection() {
  return useContext(HeroSelectionContext)
}
