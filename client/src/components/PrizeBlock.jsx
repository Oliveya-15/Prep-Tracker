import { useState } from 'react'
import { ExternalLink, Gift, Ticket, Sparkles, CheckCircle2 } from 'lucide-react'

const KEY = 'prep-tracker-vouchers'
const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '[]') } catch { return [] } }
const save = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)) } catch { /* ignore */ } }

const RARITY = {
  Rare: ['#38bdf8', '#0c4a6e'], Epic: ['#c084fc', '#4c1d95'], Legendary: ['#fbbf24', '#78350f'], Common: ['#cbd5e1', '#334155'],
}

function Voucher({ p, badgeId }) {
  const id = `${badgeId}:${p.title}`
  const [used, setUsed] = useState(() => load().includes(id))
  function redeem() {
    const v = load()
    if (!v.includes(id)) save([...v, id])
    setUsed(true)
  }
  return (
    <div className="rounded-xl border border-dashed border-amber/70 bg-amber/10 p-3.5">
      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-amber mb-1"><Ticket size={13} /> Voucher — yours to redeem</div>
      <div className="font-semibold text-[15px]">{p.title}</div>
      <p className="text-[13px] text-white/85 leading-snug mt-0.5">{p.desc}</p>
      <button type="button" disabled={used} onClick={redeem}
        className={`mt-2.5 text-xs font-mono px-3 py-1.5 rounded-lg border ${used ? 'border-green-400/60 text-green-300 cursor-default' : 'border-amber text-amber hover:bg-amber hover:text-white'}`}>
        {used ? <span className="inline-flex items-center gap-1"><CheckCircle2 size={13} /> Redeemed</span> : 'Redeem it now'}
      </button>
    </div>
  )
}

function Offer({ p }) {
  return (
    <div className="rounded-xl border border-white/20 bg-white/[0.07] p-3.5">
      <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-emerald-300 mb-1"><Gift size={13} /> Real opportunity</div>
      <div className="font-semibold text-[15px]">{p.title}</div>
      <p className="text-[13px] text-white/85 leading-snug mt-0.5">{p.desc}</p>
      <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-emerald-500 text-white hover:bg-emerald-400">
        {p.cta} <ExternalLink size={12} />
      </a>
      <div className="text-[10.5px] text-white/45 mt-1.5">External site — dates, eligibility and prices can change.</div>
    </div>
  )
}

function Card({ p }) {
  const [c1, c2] = RARITY[p.rarity] || RARITY.Common
  return (
    <div className="mx-auto w-[240px] rounded-2xl p-[3px] shadow-2xl" style={{ background: `linear-gradient(135deg, ${c1}, #fff, ${c1}, ${c2})` }}>
      <div className="rounded-[14px] p-3 text-left" style={{ background: `linear-gradient(160deg, ${c2}, #0f172a)` }}>
        <div className="flex justify-between items-center font-mono text-[10.5px] uppercase tracking-wider" style={{ color: c1 }}>
          <span>Collector card</span><span>{p.rarity}</span>
        </div>
        <div className="my-2 h-24 rounded-xl grid place-items-center text-6xl" style={{ background: `radial-gradient(circle, ${c1}55, transparent 70%)` }}>{p.art}</div>
        <div className="text-center font-bold text-[17px]">{p.name}</div>
        <div className="mt-2 grid gap-1">
          {Object.entries(p.stats).map(([k, v]) => (
            <div key={k} className="flex items-center gap-2 text-[11px] font-mono">
              <span className="w-14 text-white/70">{k}</span>
              <div className="flex-1 h-1.5 rounded-full bg-white/15 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${v}%`, background: c1 }} /></div>
              <span className="w-6 text-right">{v}</span>
            </div>
          ))}
        </div>
        <p className="text-[11.5px] text-white/80 mt-2 leading-snug">{p.ability}</p>
      </div>
    </div>
  )
}

export function FlowerToken({ flower }) {
  return (
    <div className="rounded-xl border border-pink-300/30 bg-pink-400/10 p-3.5 flex items-center gap-3">
      <div className="text-4xl flower-sway">{flower.emoji}</div>
      <div>
        <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-pink-200"><Sparkles size={12} /> Token planted in your Prep Garden</div>
        <div className="font-semibold text-[14.5px]">{flower.name}</div>
        <p className="text-[12.5px] text-white/75 leading-snug">{flower.fact}</p>
      </div>
    </div>
  )
}

export default function PrizeBlock({ badge }) {
  return (
    <div className="grid gap-2.5 mt-5 text-left">
      {badge.prizes.map((p, i) => {
        if (p.type === 'voucher') return <Voucher key={i} p={p} badgeId={badge.id} />
        if (p.type === 'offer') return <Offer key={i} p={p} />
        if (p.type === 'card') return (
          <div key={i}><div className="text-center font-mono text-[11px] uppercase tracking-wide text-white/60 mb-2">You won a collector card</div><Card p={p} /></div>
        )
        return null
      })}
      <FlowerToken flower={badge.flower} />
    </div>
  )
}
