import { ArrowRight, ArrowDown, Rocket, Zap, Layers, MousePointerClick } from 'lucide-react'
import { FINDER, PALETTE, getPattern } from '../../data/patterns.js'

// ---------------------------------------------------------------------------
// The whole decision tree, drawn as readable "decision paths" that use the full width.
// Built automatically from FINDER (data/patterns.js), so editing the data updates this map.
// ---------------------------------------------------------------------------

// Walk the array branch and turn it into groups: the questions you answered to get there + the patterns you can land on.
function collectGroups(nodeId, trail = []) {
  const n = FINDER[nodeId]
  if (n.options.every((o) => o.result)) return [{ trail, ask: n.short, options: n.options }]
  return n.options.flatMap((o) => (o.go ? collectGroups(o.go, [...trail, { q: n.short, a: o.short, icon: o.icon }]) : []))
}

function PatternCard({ id, note, delay = 0, onOpen }) {
  const p = getPattern(id)
  const c = PALETTE[p.color]
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      className="pmap-card group relative w-full text-left rounded-xl bg-white border border-line pl-4 pr-3 py-2.5 overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg"
      style={{ animationDelay: `${delay}ms`, '--c': c.main, '--soft': c.soft }}
      title="Open the lesson"
    >
      <span className="absolute left-0 top-0 bottom-0 w-1.5" style={{ background: c.main }} />
      <span className="flex items-center gap-2.5">
        <span className="grid place-items-center w-10 h-10 rounded-lg text-xl shrink-0" style={{ background: c.soft }}>{p.emoji}</span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold text-[14px] leading-tight" style={{ color: c.main }}>{p.name}</span>
          <span className="block text-[11.5px] text-muted leading-snug mt-0.5 line-clamp-2">{note}</span>
        </span>
        <ArrowRight size={15} className="shrink-0 text-muted opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" style={{ color: c.main }} />
      </span>
      <span className="mt-1.5 inline-block font-mono text-[10px] px-1.5 py-0.5 rounded" style={{ background: c.soft, color: c.main }}>e.g. {p.examples[0].n}</span>
    </button>
  )
}

// One path through the array questions: step chips going down, then the patterns you can land on.
function PathColumn({ group, index, onOpen }) {
  return (
    <div className="pmap-card rounded-2xl border border-line bg-surface-alt/60 p-3.5" style={{ animationDelay: `${index * 120}ms` }}>
      <ol className="mb-3">
        {group.trail.map((s, i) => (
          <li key={i} className="flex gap-2.5">
            <div className="flex flex-col items-center">
              <span className="grid place-items-center w-6 h-6 rounded-full bg-accent text-white font-mono text-[11px] font-bold shrink-0">{i + 1}</span>
              <span className="pmap-vline flex-1 w-0.5 my-1 min-h-[14px]" />
            </div>
            <div className="pb-1.5">
              <div className="text-[12.5px] text-muted leading-tight">{s.q}</div>
              <div className="inline-flex items-center gap-1 font-semibold text-[13px] mt-0.5 px-2 py-0.5 rounded-md bg-white border border-line">{s.icon} {s.a}</div>
            </div>
          </li>
        ))}
        <li className="flex gap-2.5">
          <span className="grid place-items-center w-6 h-6 rounded-full bg-amber text-white font-mono text-[11px] font-bold shrink-0">{group.trail.length + 1}</span>
          <div className="text-[13px] font-semibold pt-0.5">{group.ask === 'Asked what?' ? 'What exactly is asked?' : 'What do you need?'}</div>
        </li>
      </ol>
      <div className="flex flex-col gap-2">
        {group.options.map((o, i) => (
          <div key={o.result}>
            <div className="flex items-center gap-1.5 text-[11.5px] font-mono text-muted mb-1 pl-1"><ArrowDown size={12} /> {o.icon} {o.short}</div>
            <PatternCard id={o.result} note={o.text} delay={index * 120 + 150 + i * 90} onOpen={onOpen} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function PatternMap({ onOpen }) {
  const arrOpt = FINDER.start.options.find((o) => o.go === 'arr')
  const quick = FINDER.start.options.filter((o) => o.result)
  const groups = collectGroups('arr')
  const q1 = FINDER.arr

  return (
    <div className="pmap">
      {/* root */}
      <div className="flex flex-col items-center">
        <div className="pmap-root relative inline-flex items-center gap-3 rounded-2xl px-6 py-3.5 text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#2563eb,#7c3aed)' }}>
          <Rocket size={22} />
          <div>
            <div className="font-mono text-[10.5px] uppercase tracking-[0.2em] opacity-80">Start here</div>
            <div className="text-lg font-bold leading-tight">New problem</div>
          </div>
        </div>
        <p className="text-[13px] text-muted mt-2 text-center max-w-xl">Read it twice, then follow the path that matches what the problem is about. Every card at the end of a path is a pattern — tap it to see it animated.</p>
        <div className="pmap-vline h-7 w-0.5 mt-1" />
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,2.15fr)_minmax(0,1fr)]">
        {/* array / string lane */}
        <section className="rounded-3xl border-2 p-4 md:p-5" style={{ borderColor: '#2563eb44', background: 'linear-gradient(180deg,#eff6ff,#ffffff 40%)' }}>
          <header className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="grid place-items-center w-11 h-11 rounded-xl text-2xl bg-white border border-line shadow-sm">{arrOpt.icon}</span>
            <div className="flex-1 min-w-[220px]">
              <div className="font-mono text-[11px] uppercase tracking-wide text-accent flex items-center gap-1.5"><Layers size={13} /> Most common · arrays & strings</div>
              <h3 className="text-lg font-bold leading-tight">If the problem gives you {arrOpt.text.toLowerCase()}</h3>
            </div>
          </header>
          <div className="rounded-xl bg-white border border-line px-4 py-2.5 mb-4 text-[13.5px]">
            <span className="font-mono text-[10.5px] uppercase tracking-wide text-muted mr-2">Question</span>
            <strong>{q1.q}</strong>
            <span className="text-muted"> — three paths below, pick the one that matches.</span>
          </div>
          <div className="grid gap-3.5 md:grid-cols-3">
            {groups.map((g, i) => <PathColumn key={i} group={g} index={i} onOpen={onOpen} />)}
          </div>
        </section>

        {/* quick routes lane */}
        <section className="rounded-3xl border-2 p-4 md:p-5" style={{ borderColor: '#d9770644', background: 'linear-gradient(180deg,#fffbeb,#ffffff 40%)' }}>
          <header className="flex items-center gap-3 mb-4">
            <span className="grid place-items-center w-11 h-11 rounded-xl bg-white border border-line shadow-sm text-amber"><Zap size={22} /></span>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wide text-amber">One-step routes</div>
              <h3 className="text-lg font-bold leading-tight">If it is about…</h3>
            </div>
          </header>
          <div className="flex flex-col gap-3">
            {quick.map((o, i) => (
              <div key={o.result} className="pmap-card" style={{ animationDelay: `${i * 110}ms` }}>
                <div className="flex items-center gap-1.5 text-[12.5px] mb-1.5 pl-1"><span className="text-lg leading-none">{o.icon}</span><span className="font-semibold">{o.short}</span><span className="text-muted">— {o.text}</span></div>
                <div className="flex items-stretch gap-2">
                  <ArrowRight size={18} className="shrink-0 self-center text-muted" />
                  <div className="flex-1 min-w-0"><PatternCard id={o.result} note={getPattern(o.result).tagline} onOpen={onOpen} /></div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <p className="flex items-center justify-center gap-1.5 text-[12px] text-muted mt-4"><MousePointerClick size={13} /> Tap any pattern card to open its lesson, animation and code.</p>
    </div>
  )
}
