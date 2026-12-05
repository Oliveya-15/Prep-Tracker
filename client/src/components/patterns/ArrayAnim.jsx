import { useEffect, useMemo, useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, RotateCcw } from 'lucide-react'
import { PALETTE } from '../../data/patterns.js'

const CW = 46 // cell width
const CH = 46
const TINTS = {
  g: { bg: '#dcfce7', bd: '#16a34a' },
  r: { bg: '#fee2e2', bd: '#dc2626' },
  b: { bg: '#dbeafe', bd: '#2563eb' },
  y: { bg: '#fef3c7', bd: '#d97706' },
  x: { bg: '#f1f5f9', bd: '#cbd5e1', fg: '#94a3b8' },
}
const PTR = { blue: '#2563eb', red: '#dc2626', amber: '#d97706', green: '#16a34a', purple: '#9333ea' }

// **bold** inside notes
function Rich({ text }) {
  return text.split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : <span key={i}>{t}</span>))
}

function Row({ values, offset = 0, tint = {}, gap, list, label, accent }) {
  return (
    <div className="relative" style={{ height: CH + 18 }}>
      {label && <span className="absolute -top-0.5 left-0 font-mono text-[10px] uppercase tracking-wide" style={{ color: accent, transform: 'translateY(-100%)' }}>{label}</span>}
      {values.map((v, i) => {
        const col = i + offset
        const t = TINTS[tint[i]]
        const blank = v === null || v === undefined
        return (
          <div key={i}>
            <div
              className="absolute grid place-items-center font-mono font-semibold rounded-lg border-2 transition-all duration-500"
              style={{
                left: col * (CW + gap), width: CW, height: CH, fontSize: String(v).length > 3 ? 12 : 15,
                background: blank ? '#fff' : t?.bg || '#fff', borderColor: blank ? '#e2e8f0' : t?.bd || '#1e293b',
                color: t?.fg || '#0f172a', borderStyle: blank ? 'dashed' : 'solid',
                transform: t && !blank && tint[i] !== 'x' ? 'translateY(-3px)' : 'none',
              }}
            >
              {blank ? '' : v}
            </div>
            <span className="absolute font-mono text-[10px] text-muted" style={{ left: col * (CW + gap), width: CW, top: CH + 3, textAlign: 'center' }}>{i}</span>
            {list && i < values.length - 1 && (
              <span className="absolute text-muted text-lg" style={{ left: col * (CW + gap) + CW, width: gap, top: CH / 2 - 14, textAlign: 'center' }}>→</span>
            )}
          </div>
        )
      })}
    </div>
  )
}

// A little "video" made of steps: play, pause, step back / forward.
export default function ArrayAnim({ frames, color = 'blue', list = false }) {
  const accent = PALETTE[color].main
  const [idx, setIdx] = useState(0)
  const [playing, setPlaying] = useState(true)
  const last = frames.length - 1
  const f = frames[Math.min(idx, last)]
  const gap = list ? 30 : 8

  useEffect(() => {
    if (!playing) return undefined
    if (idx >= last) { setPlaying(false); return undefined }
    const t = setTimeout(() => setIdx((i) => i + 1), 2300)
    return () => clearTimeout(t)
  }, [playing, idx, last])

  // width = widest row in this animation, so the picture doesn't jump between steps
  const cols = useMemo(() => Math.max(...frames.map((fr) => Math.max((fr.arr?.length || 0) + (fr.arrOffset || 0), fr.arr2?.values.length || 0))), [frames])
  const width = cols * (CW + gap) - gap

  // pointers that sit on the same cell are stacked
  const stackCount = {}
  const ptrs = (f.ptrs || []).map((p) => {
    const k = (stackCount[p.i] = (stackCount[p.i] ?? -1) + 1)
    return { ...p, level: k }
  })
  const off = f.arrOffset || 0

  const btn = 'p-2 rounded-lg border border-line bg-surface text-muted hover:text-ink hover:border-accent disabled:opacity-35 transition'

  return (
    <div className="rounded-xl border-2 border-dashed bg-white p-3 sm:p-4" style={{ borderColor: accent }}>
      <div className="overflow-x-auto pb-1">
        <div className="relative mx-auto pt-4" style={{ width, minWidth: width }}>
          <Row values={f.arr} offset={off} tint={f.tint} gap={gap} list={list} accent={accent} />

          {/* box around a group of cells */}
          {f.win && (
            <div
              className="absolute rounded-xl transition-all duration-500 pointer-events-none"
              style={{ top: 12, height: CH + 8, left: f.win[0] * (CW + gap) - 5, width: (f.win[1] - f.win[0] + 1) * (CW + gap) - gap + 10, border: `3px solid ${accent}`, boxShadow: `0 0 0 4px ${accent}22` }}
            />
          )}

          {/* pointers */}
          <div className="relative" style={{ height: 24 + Math.max(0, ...ptrs.map((p) => p.level)) * 18 }}>
            {ptrs.map((p) => (
              <div
                key={p.label + p.i}
                className="absolute text-center transition-all duration-500"
                style={{ left: (p.i + off) * (CW + gap) + CW / 2, transform: 'translateX(-50%)', top: p.level * 18, color: PTR[p.c] || accent }}
              >
                <div className="text-[10px] leading-none">▲</div>
                <div className="font-mono text-[11px] font-bold leading-none">{p.label}</div>
              </div>
            ))}
          </div>

          {f.arr2 && (
            <div className="mt-5">
              <Row values={f.arr2.values} tint={f.arr2.tint || {}} gap={gap} label={f.arr2.label} accent={accent} />
            </div>
          )}
        </div>
      </div>

      {f.lines && (
        <div className="mt-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-[12.5px] leading-relaxed px-3 py-2 overflow-x-auto" key={`l${idx}`}>
          {f.lines.map((l, i) => <div key={i} className="reveal-in whitespace-pre">{l}</div>)}
        </div>
      )}

      {f.items && (
        <div className="mt-3 flex items-center gap-2 flex-wrap" key={`i${idx}`}>
          <span className="font-mono text-[11px] uppercase tracking-wide" style={{ color: accent }}>{f.items.title}:</span>
          {f.items.list.length === 0 && <span className="text-xs text-muted">(empty)</span>}
          {f.items.list.map((it, i) => (
            <span key={i} className="reveal-in font-mono text-[12.5px] font-semibold px-2 py-1 rounded-md border-2 bg-white" style={{ borderColor: accent }}>{it}</span>
          ))}
        </div>
      )}

      <div key={`n${idx}`} className="reveal-in mt-3 rounded-lg px-3 py-2.5 text-[13.5px] leading-snug border-l-4" style={{ background: PALETTE[color].soft, borderColor: accent }}>
        <Rich text={f.note} />
      </div>

      <div className="flex items-center gap-1.5 mt-3 flex-wrap">
        <button type="button" className={btn} onClick={() => { setPlaying(false); setIdx(Math.max(0, idx - 1)) }} disabled={idx === 0} aria-label="Previous step"><SkipBack size={15} /></button>
        <button type="button" className={btn} onClick={() => { if (idx >= last) setIdx(0); setPlaying(!playing) }} aria-label={playing ? 'Pause' : 'Play'}>
          {playing ? <Pause size={15} /> : idx >= last ? <RotateCcw size={15} /> : <Play size={15} />}
        </button>
        <button type="button" className={btn} onClick={() => { setPlaying(false); setIdx(Math.min(last, idx + 1)) }} disabled={idx >= last} aria-label="Next step"><SkipForward size={15} /></button>
        <div className="flex items-center gap-1 ml-2">
          {frames.map((_, i) => (
            <button key={i} type="button" onClick={() => { setPlaying(false); setIdx(i) }} aria-label={`Step ${i + 1}`} className="h-2 rounded-full transition-all" style={{ width: i === idx ? 20 : 8, background: i <= idx ? accent : '#cbd5e1' }} />
          ))}
        </div>
        <span className="ml-auto font-mono text-[11px] text-muted">step {idx + 1} / {frames.length}</span>
      </div>
    </div>
  )
}
