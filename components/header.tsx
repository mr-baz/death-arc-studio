import Link from "next/link"

export function Header() {
  return (
    <header className="pt-6">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <Link
          href="/"
          className="group flex min-h-11 min-w-0 items-center gap-3"
          aria-label="Death Arc Studio home"
        >
          <img
            src="/placeholder-logo.png"
            alt=""
            width={44}
            height={44}
            className="h-[40px] w-[40px] shrink-0 sm:h-[44px] sm:w-[44px]"
          />
          <span
            className="ts-title text-xl transition-colors group-hover:text-accent sm:text-3xl"
            translate="no"
          >
            Death Arc Studio
          </span>
        </Link>
        <nav aria-label="Main" className="shrink-0">
          <ul className="flex items-center gap-4 text-base sm:gap-8 sm:text-lg">
            <li>
              <a
                href="#games"
                className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              >
                Games
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="inline-flex min-h-11 items-center transition-colors hover:text-accent"
              >
                About
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
