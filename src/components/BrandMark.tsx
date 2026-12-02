type BrandMarkProps = {
  compact?: boolean
}

export function BrandMark({ compact = false }: BrandMarkProps) {
  return (
    <a className="brand-lockup" href="#home" aria-label="LinkPoint Systems home">
      <svg
        aria-hidden="true"
        className="brand-mark"
        viewBox="0 0 42 42"
        fill="none"
      >
        <path
          d="M21 2.8 38.2 12.7v16.6L21 39.2 3.8 29.3V12.7L21 2.8Z"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="m12 13 9-5.2 9 5.2v10.5l-9 5.2-9-5.2V13Z"
          stroke="currentColor"
          strokeWidth="1.5"
          opacity=".55"
        />
        <path
          d="M13.5 20.8h15M21 12v17"
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth="1.7"
        />
        <circle cx="21" cy="20.8" r="3" fill="#060913" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="21" cy="20.8" r="1" fill="currentColor" />
      </svg>
      {!compact && (
        <span className="brand-copy">
          <strong>LINKPOINT</strong>
          <span>SYSTEMS</span>
        </span>
      )}
    </a>
  )
}
