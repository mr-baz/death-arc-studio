import { games } from "@/config/games"

export function AboutSection() {
  const featured = games.find((game) => game.status === "Released" && game.link)
  const stats = [
    { value: games.length, label: "Games" },
    { value: games.filter((game) => game.status === "Released").length, label: "Released" },
    { value: games.filter((game) => game.status === "Coming Soon").length, label: "Coming soon" },
  ]

  return (
    <section id="about" className="scroll-mt-6 bg-paper py-20 text-paper-foreground lg:py-32">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start lg:gap-16">
          <div>
            <h2 className="ts-title text-[clamp(2.5rem,5.5vw,5rem)]">About Death Arc Studio</h2>
            <p className="mt-6 max-w-[54ch] text-pretty text-lg leading-relaxed sm:text-xl">
              Death Arc Studio makes arcade, strategy and tower-defense games. Tic Tac Toe 2 is on
              Google Play.
            </p>
            <p className="mt-4 max-w-[54ch] text-pretty text-lg leading-relaxed text-paper-muted">
              Genres span space shoot&apos;em-ups, 3D board games, survival strategy, snake-shooter
              roguelikes, merge and 3D physics.
            </p>
            {featured?.link && (
              <a
                className="ts-button mt-10 lg:mt-14"
                href={featured.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Get it on Google Play</span>
              </a>
            )}
          </div>

          <dl className="flex flex-wrap gap-x-8 gap-y-4">
            {stats.map((stat) => (
              <div key={stat.label} className="min-w-[5rem]">
                <dt className="text-sm text-paper-muted">{stat.label}</dt>
                <dd className="ts-title mt-1 text-[clamp(2.5rem,5vw,4.5rem)]">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
