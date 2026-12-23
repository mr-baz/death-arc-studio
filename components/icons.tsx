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

/* Company icon: cropped Death Arc Studio emblem with transparent background. */
export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/death-arc-mark.png"
      alt=""
      width={256}
      height={256}
      aria-hidden="true"
      draggable={false}
    />
  )
}
