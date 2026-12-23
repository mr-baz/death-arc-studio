import { Header } from "@/components/header"
import { HeroSelectionProvider } from "@/components/hero-selection"
import { HeroSection } from "@/components/hero-section"
import { GamesShowcase } from "@/components/games-showcase"
import { Showreel } from "@/components/showreel"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <HeroSelectionProvider>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header active="home" overlay />
      <main id="main">
        <HeroSection />
        <GamesShowcase />
        <Showreel />
      </main>
      <Footer />
    </HeroSelectionProvider>
  )
}
