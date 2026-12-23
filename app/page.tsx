import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { GamesShowcase } from "@/components/games-showcase"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-accent-foreground"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroSection />
        <GamesShowcase />
        <AboutSection />
      </main>
      <Footer />
    </div>
  )
}
