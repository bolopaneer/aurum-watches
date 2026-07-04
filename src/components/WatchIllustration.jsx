// Lightweight SVG rendering of each timepiece for catalog cards —
// the interactive 3D model is reserved for the hero and the product viewer.
export default function WatchIllustration({ watch, size = 220 }) {
  const { dial, metal, strap, accent } = watch
  const marks = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    const major = i % 3 === 0
    const r1 = major ? 54 : 58
    return (
      <line
        key={i}
        x1={100 + Math.sin(a) * r1}
        y1={100 - Math.cos(a) * r1}
        x2={100 + Math.sin(a) * 64}
        y2={100 - Math.cos(a) * 64}
        stroke={metal}
        strokeWidth={major ? 3.5 : 1.6}
        strokeLinecap="round"
      />
    )
  })
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} role="img" aria-label={watch.name}>
      <defs>
        <linearGradient id={`m-${watch.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={metal} />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="1" stopColor={metal} />
        </linearGradient>
        <radialGradient id={`d-${watch.id}`} cx="0.35" cy="0.3" r="1">
          <stop offset="0" stopColor={dial} stopOpacity="0.75" />
          <stop offset="1" stopColor={dial} />
        </radialGradient>
      </defs>
      {/* strap */}
      <rect x="82" y="4" width="36" height="44" rx="8" fill={strap} />
      <rect x="82" y="152" width="36" height="44" rx="8" fill={strap} />
      {/* case + bezel */}
      <circle cx="100" cy="100" r="76" fill={`url(#m-${watch.id})`} />
      <circle cx="100" cy="100" r="68" fill={dial} />
      <circle cx="100" cy="100" r="68" fill={`url(#d-${watch.id})`} />
      <circle cx="100" cy="100" r="47" fill="none" stroke={metal} strokeOpacity="0.5" strokeWidth="0.8" />
      {marks}
      {/* hands at 10:09 */}
      <line x1="100" y1="100" x2="72" y2="82" stroke={metal} strokeWidth="4.5" strokeLinecap="round" />
      <line x1="100" y1="100" x2="118" y2="52" stroke={metal} strokeWidth="3" strokeLinecap="round" />
      <line x1="100" y1="108" x2="100" y2="48" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="100" cy="100" r="4" fill={metal} />
      {/* crown */}
      <rect x="176" y="94" width="10" height="12" rx="3" fill={metal} />
      {/* crystal glint */}
      <ellipse cx="76" cy="70" rx="30" ry="14" fill="#ffffff" opacity="0.07" transform="rotate(-30 76 70)" />
    </svg>
  )
}
