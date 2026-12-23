export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="pb-10 pt-14">
      <div className="wrap">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="ts-title text-3xl">Death Arc Studio</p>
            <p className="mt-2 text-muted-foreground">Arcade, strategy and tower-defense games.</p>
          </div>
          <nav aria-label="Elsewhere">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base sm:text-lg">
              <li>
                <a
                  href="https://www.instagram.com/deatharcstudio/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/company/death-arc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 text-sm text-muted-foreground">© {year} Death Arc Studio</p>
      </div>
    </footer>
  )
}
