import { useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { X, Gift, Swords, Volume2, VolumeX } from 'lucide-react'
import BadgeMedal from './BadgeMedal.jsx'
import { TIERS } from '../data/badges.js'

// A tiny synthesized "ta-da" so the reveal feels like an event. Needs a click first (browser rule), which the reveal tap provides.
function playChime(tierIndex) {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const base = 392 * Math.pow(2, tierIndex / 12) // rarer tier = slightly higher
    const notes = [1, 1.25, 1.5, 2] // major arpeggio
    notes.forEach((m, i) => {
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      o.type = i === 3 ? 'triangle' : 'sine'
      o.frequency.value = base * m
      const t = ctx.currentTime + i * 0.11
      g.gain.setValueAtTime(0.0001, t)
      g.gain.exponentialRampToValueAtTime(0.18, t + 0.03)
      g.gain.exponentialRampToValueAtTime(0.0001, t + (i === 3 ? 0.9 : 0.35))
      o.connect(g).connect(ctx.destination)
      o.start(t)
      o.stop(t + 1)
    })
    setTimeout(() => ctx.close?.(), 1800)
  } catch { /* sound is optional */ }
}

function celebrate(badge, big = true) {
  const tier = TIERS[badge.tier]
  const colors = tier.confetti
  const z = 300
  confetti({ particleCount: big ? 120 : 50, spread: 90, startVelocity: 48, origin: { y: 0.55 }, colors, zIndex: z })
  confetti({ particleCount: big ? 60 : 25, angle: 60, spread: 60, origin: { x: 0, y: 0.7 }, colors, zIndex: z })
  confetti({ particleCount: big ? 60 : 25, angle: 120, spread: 60, origin: { x: 1, y: 0.7 }, colors, zIndex: z })
  if (!big) return
  const rank = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'legendary'].indexOf(badge.tier)
  // rarer tiers keep the party going longer, and the top ones rain emoji
  const duration = 600 + rank * 450
  const end = Date.now() + duration
  const shapes = rank >= 4 ? [confetti.shapeFromText({ text: badge.emoji, scalar: 2 }), 'star'] : ['circle', 'square', 'star']
  ;(function frame() {
    confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors, shapes, scalar: rank >= 4 ? 2 : 1, zIndex: z })
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors, shapes, scalar: rank >= 4 ? 2 : 1, zIndex: z })
    if (Date.now() < end) requestAnimationFrame(frame)
  })()
}

function Flow({ badges, viewOnly, onClose }) {
  const [idx, setIdx] = useState(0)
  const [stage, setStage] = useState(viewOnly ? 'revealed' : 'sealed') // sealed -> opening -> revealed
  const [muted, setMuted] = useState(false)
  const mutedRef = useRef(false)
  useEffect(() => { mutedRef.current = muted }, [muted])

  const badge = badges[idx]
  const tier = TIERS[badge.tier]
  const tierIndex = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'legendary'].indexOf(badge.tier)
  const last = idx === badges.length - 1

  // replaying from the shelf: skip the sealed step, just a small burst
  useEffect(() => {
    if (viewOnly) celebrate(badge, false)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function open() {
    if (stage !== 'sealed') return
    setStage('opening')
    setTimeout(() => {
      setStage('revealed')
      celebrate(badge)
      if (!mutedRef.current) playChime(tierIndex)
    }, 650)
  }

  function next() {
    if (last) return onClose()
    setIdx(idx + 1)
    setStage('sealed')
  }

  // keyboard: Enter / Space opens, Enter continues, Esc closes (once revealed)
  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape' && stage === 'revealed') onClose()
      if ((e.key === 'Enter' || e.key === ' ') && stage === 'sealed') { e.preventDefault(); open() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto"
      style={{ background: 'radial-gradient(circle at 50% 35%, rgba(24,36,32,0.82), rgba(10,16,14,0.94))' }}
      role="dialog"
      aria-modal="true"
      aria-label="Achievement unlocked"
    >
      <div className="relative w-full max-w-md my-auto text-center text-white">
        {/* top bar */}
        <div className="absolute -top-1 right-0 flex gap-1 z-10">
          <button className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10" onClick={() => setMuted((m) => !m)} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button className="p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        {badges.length > 1 && (
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 mb-2">
            {idx + 1} of {badges.length} achievements
          </div>
        )}

        {stage !== 'revealed' ? (
          /* ---------- sealed capsule ---------- */
          <button
            type="button"
            onClick={open}
            className="block mx-auto outline-none group"
            aria-label="Tap to open your achievement"
          >
            <div className="relative w-64 h-64 mx-auto grid place-items-center">
              <div className="rays absolute inset-0 rounded-full" style={{ '--glow': tier.glow }} />
              <div
                className={`capsule relative w-36 h-36 rounded-full grid place-items-center ${stage === 'opening' ? 'capsule-open' : 'capsule-shake'}`}
                style={{
                  background: `radial-gradient(circle at 35% 30%, #fff 0%, ${tier.colors[0]} 22%, ${tier.colors[1]} 60%, ${tier.colors[2]} 100%)`,
                  boxShadow: `0 0 60px 12px ${tier.glow}99, inset 0 -8px 18px rgba(0,0,0,.25)`,
                }}
              >
                <Gift size={52} className="text-white drop-shadow" strokeWidth={1.75} />
              </div>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em] mt-2" style={{ color: tier.glow }}>
              {tier.label} achievement
            </div>
            <h2 className="text-2xl font-bold font-mono mt-1">You unlocked something</h2>
            <p className="text-white/70 text-sm mt-1.5">
              Day {badge.at} reached. <span className="font-semibold text-white group-hover:underline">Tap to open</span>
            </p>
          </button>
        ) : (
          /* ---------- revealed ---------- */
          <div className="reveal-in">
            <div className="relative w-56 h-64 mx-auto">
              <div className="rays absolute -inset-6 rounded-full opacity-70" style={{ '--glow': tier.glow }} />
              <div className="medal-drop relative grid place-items-center h-full">
                <BadgeMedal badge={badge} size={190} />
              </div>
            </div>
            <div className="font-mono text-[11px] uppercase tracking-[0.25em]" style={{ color: tier.glow }}>
              {tier.label} · Day {badge.at}
            </div>
            <h2 className="text-3xl font-bold font-mono mt-1">{badge.label}</h2>
            <div className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-mono border" style={{ borderColor: `${tier.glow}88`, color: tier.glow, background: `${tier.glow}14` }}>
              New rank: {badge.rank}
            </div>
            <p className="text-white/85 text-[14.5px] leading-relaxed mt-4 px-2">{badge.message}</p>

            <div className="grid gap-2.5 mt-5 text-left">
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-amber mb-1"><Gift size={13} /> Real-world reward</div>
                <p className="text-[13.5px] text-white/90 leading-snug">{badge.reward}</p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-accent-soft mb-1"><Swords size={13} /> Bonus quest (optional)</div>
                <p className="text-[13.5px] text-white/90 leading-snug">{badge.quest}</p>
              </div>
            </div>

            <button className="btn-primary mx-auto mt-6" onClick={next}>
              {last ? 'Keep going' : `Next achievement (${badges.length - idx - 1} more)`}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

// badges: the achievements to reveal, in order. viewOnly = reopening one from the shelf (already revealed).
export default function RewardModal({ badges, viewOnly = false, onClose }) {
  if (!badges || badges.length === 0) return null
  return <Flow key={badges.map((b) => b.id).join(',')} badges={badges} viewOnly={viewOnly} onClose={onClose} />
}
