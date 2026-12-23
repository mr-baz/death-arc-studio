import { games } from "@/config/games"
import GamePageClient from "./game-page"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

interface GamePageProps {
  params: Promise<{
    id: string
  }>
}

export async function generateMetadata({ params }: GamePageProps): Promise<Metadata> {
  const { id } = await params
  const game = games.find((g) => g.id === id)

  if (!game) return {}

  return {
    title: `${game.title} — Death Arc Studio`,
    description: game.description,
  }
}

export default async function GamePage({ params }: GamePageProps) {
  const { id } = await params
  const game = games.find((g) => g.id === id)

  if (!game) {
    notFound()
  }

  return <GamePageClient game={game} />
}

export async function generateStaticParams() {
  return games.map((game) => ({
    id: game.id,
  }))
}
