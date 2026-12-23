export function PlayRing({ className }: { className?: string }) {
  return (
    <svg
      className={className ? `play-ring ${className}` : "play-ring"}
      viewBox="0 0 44 44"
      width="44"
      height="44"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="22" cy="22" r="21" stroke="currentColor" strokeWidth="1.2" />
      <path d="M18 14 30 22 18 30V14Z" fill="currentColor" />
    </svg>
  )
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Zm0 7.85L6.35 12l5.65 5.65L17.65 12 12 9.35Z"
        fill="currentColor"
      />
    </svg>
  )
}
