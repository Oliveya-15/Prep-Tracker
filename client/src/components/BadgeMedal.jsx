import { useId } from 'react'
import { TIERS } from '../data/badges.js'

const TIER_ORDER = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'legendary']

// The medal itself, drawn as SVG so it stays sharp at any size.
// locked = a dark mystery silhouette that only hints at its rarity (tier colour) and the day it opens at.
export default function BadgeMedal({ badge, locked = false, size = 160, shine = true }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '')
  const tier = TIERS[badge.tier]
  const [light, mid, dark] = tier.colors
  const stars = TIER_ORDER.indexOf(badge.tier) // higher tier = more stars around the rim
  const height = size * 1.2

  const g = (name) => `${name}${uid}`

  return (
    <svg viewBox="0 0 200 240" width={size} height={height} role="img" aria-label={locked ? `Locked achievement, unlocks at day ${badge.at}` : badge.label} style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={g('rim')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={locked ? '#7C8782' : light} />
          <stop offset="0.5" stopColor={locked ? '#4A5550' : mid} />
          <stop offset="1" stopColor={locked ? '#2B3430' : dark} />
        </linearGradient>
        <radialGradient id={g('face')} cx="0.35" cy="0.3" r="0.9">
          <stop offset="0" stopColor={locked ? '#58645F' : '#ffffff'} stopOpacity={locked ? 1 : 0.95} />
          <stop offset="0.55" stopColor={locked ? '#3A4540' : light} />
          <stop offset="1" stopColor={locked ? '#242D29' : mid} />
        </radialGradient>
        <linearGradient id={g('rib')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={locked ? '#4A5550' : mid} />
          <stop offset="1" stopColor={locked ? '#2B3430' : dark} />
        </linearGradient>
        <clipPath id={g('clip')}><circle cx="100" cy="104" r="86" /></clipPath>
      </defs>

      {/* ribbon tails */}
      <polygon points="58,170 92,170 76,236 58,222 40,236" fill={`url(#${g('rib')})`} opacity="0.95" />
      <polygon points="108,170 142,170 160,236 142,222 124,236" fill={`url(#${g('rib')})`} opacity="0.95" />

      {/* outer rim */}
      <circle cx="100" cy="104" r="88" fill={`url(#${g('rim')})`} />
      <circle cx="100" cy="104" r="76" fill="none" stroke={locked ? '#1B2320' : dark} strokeOpacity="0.45" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round" />
      {/* face */}
      <circle cx="100" cy="104" r="66" fill={`url(#${g('face')})`} />
      <circle cx="100" cy="104" r="66" fill="none" stroke="#fff" strokeOpacity={locked ? 0.08 : 0.55} strokeWidth="2" />

      {/* stars on the rim: more stars = rarer */}
      {!locked && Array.from({ length: stars }).map((_, i) => {
        const a = (-90 + (i - (stars - 1) / 2) * 24) * (Math.PI / 180)
        return <text key={i} x={100 + Math.cos(a) * 82} y={104 + Math.sin(a) * 82 + 4} fontSize="11" textAnchor="middle" fill="#fff" fillOpacity="0.95">★</text>
      })}

      {/* centre symbol */}
      {locked ? (
        <text x="100" y="124" fontSize="62" textAnchor="middle" fill="#9AA6A0" fillOpacity="0.8">?</text>
      ) : (
        <text x="100" y="124" fontSize="66" textAnchor="middle">{badge.emoji}</text>
      )}

      {/* shine sweep */}
      {shine && !locked && (
        <g clipPath={`url(#${g('clip')})`}>
          <rect className="medal-shine" x="-60" y="10" width="34" height="200" fill="#fff" opacity="0.5" transform="rotate(22 100 104)" />
        </g>
      )}

      {/* day banner */}
      <g>
        <rect x="52" y="160" width="96" height="26" rx="13" fill={locked ? '#2B3430' : dark} />
        <rect x="52" y="160" width="96" height="26" rx="13" fill="none" stroke="#fff" strokeOpacity="0.35" />
        <text x="100" y="178" fontSize="13" fontWeight="700" textAnchor="middle" fill="#fff" fontFamily="'IBM Plex Mono', ui-monospace, monospace" letterSpacing="1.5">
          DAY {badge.at}
        </text>
      </g>
    </svg>
  )
}
