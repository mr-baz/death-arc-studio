import { games } from "@/config/games"
import { TrailerFilm } from "@/components/trailer-film"

export function HeroSection() {
  const featured = games.find((game) => game.status === "Released" && game.link)
  if (!featured) return null

  const trailer = featured.videos?.[0]
  const poster = featured.poster

  return (
    <section className="pb-16 pt-6 sm:pt-8 lg:pb-24">
      <div className="wrap grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(260px,340px)] md:items-start md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] lg:gap-14">
        <div className="flex flex-col items-start">
          <h1 className="ts-title text-[clamp(3rem,8.2vw,8rem)]">{featured.title} is out now</h1>
          <p className="mt-5 max-w-[44ch] text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
            {featured.description}
          </p>
          {featured.link && (
            <a
              className="ts-button mt-8"
              href={featured.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get it on Google Play</span>
            </a>
          )}
        </div>

        {trailer && poster && (
          <div className="md:justify-self-end">
            <TrailerFilm src={trailer} poster={poster} title={featured.title} variant="portrait" />
          </div>
        )}
      </div>
    </section>
  )
}
