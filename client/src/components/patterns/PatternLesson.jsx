import { CheckCircle2, Circle, Lightbulb, Clock, AlertTriangle, ArrowDown } from 'lucide-react'
import { PALETTE } from '../../data/patterns.js'
import ArrayAnim from './ArrayAnim.jsx'

// The three-column "index vs value" picture for the Loop Basics lesson
function LoopBasics() {
  const col = (title, tone, code, out, arrow, text, textTone) => (
    <div className="flex-1 min-w-[200px] text-center">
      <div className="mx-auto inline-block border-2 border-ink rounded px-6 py-0.5 font-mono font-bold text-sm mb-3 bg-white">{title}</div>
      <pre className="text-left font-mono text-[12.5px] rounded-lg border-[3px] px-3 py-2 bg-white overflow-x-auto" style={{ borderColor: tone[0], color: tone[1] }}>{code}</pre>
      <div className="mt-2 font-hand text-lg border-[3px] rounded-lg px-2 py-1 bg-white" style={{ borderColor: tone[2], color: tone[3] }}>{out}</div>
      <ArrowDown size={34} strokeWidth={3} className="mx-auto my-1" style={{ color: arrow }} />
      <p className="font-hand text-[19px] leading-tight" style={{ color: textTone }}>{text}</p>
    </div>
  )
  return (
    <div className="rounded-xl border-2 border-dashed border-line bg-white p-4">
      <div className="mx-auto mb-4 w-fit font-mono text-[13px] border-[3px] border-red-600 text-green-700 rounded px-3 py-1 bg-white">nums = [10, 20, 30, 40]</div>
      <div className="flex gap-4 flex-wrap sm:flex-nowrap">
        {col('Index', ['#16a34a', '#9333ea', '#9333ea', '#2563eb'], 'for i in range(len(nums)):\n    print(i)', 'Output: 0, 1, 2, 3', '#d946ef', 'Here "i" is the POSITION, NOT the list value.', '#d97706')}
        {col('nums[i]', ['#facc15', '#dc2626', '#2563eb', '#dc2626'], 'for i in range(len(nums)):\n    print(nums[i])', 'Output: 10, 20, 30, 40', '#84cc16', 'Give me the VALUE stored at position "i".', '#2563eb')}
        {col('Values', ['#9333ea', '#16a34a', '#16a34a', '#2563eb'], 'for x in nums:\n    print(x)', 'Output: 10, 20, 30, 40', '#2563eb', 'Give me the actual VALUES directly, not their positions.', '#dc2626')}
      </div>
    </div>
  )
}

// One full lesson: trick, animation, recipe, code, practice problems.
export default function PatternLesson({ p, learned, onToggleLearned }) {
  const c = PALETTE[p.color]
  return (
    <div className="reveal-in">
      <div className="rounded-xl p-4 mb-4 border-2" style={{ background: c.soft, borderColor: c.main }}>
        <div className="flex items-start gap-3 flex-wrap">
          <span className="text-4xl leading-none">{p.emoji}</span>
          <div className="flex-1 min-w-[200px]">
            <div className="font-mono text-[11px] uppercase tracking-wide" style={{ color: c.main }}>{p.group}</div>
            <h3 className="text-xl font-bold" style={{ color: c.main }}>{p.name}</h3>
            <p className="font-hand text-[21px] leading-tight text-ink mt-0.5">{p.tagline}</p>
          </div>
          <button
            type="button"
            onClick={onToggleLearned}
            className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border-2 transition ${learned ? 'bg-done text-white border-done' : 'bg-white border-line text-muted hover:border-done hover:text-done'}`}
          >
            {learned ? <CheckCircle2 size={14} /> : <Circle size={14} />} {learned ? 'I get this one' : 'Mark as understood'}
          </button>
        </div>
      </div>

      <div className="mb-4">
        <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">You see these words → think {p.name}</div>
        <div className="flex flex-wrap gap-1.5">
          {p.see.map((w) => (
            <span key={w} className="font-mono text-[12px] px-2.5 py-1 rounded-full border-2 bg-white" style={{ borderColor: c.main, color: c.main }}>“{w}”</span>
          ))}
        </div>
      </div>

      <div className="rounded-xl border-[3px] bg-white p-3.5 mb-4 flex gap-2.5" style={{ borderColor: '#d97706' }}>
        <Lightbulb size={22} className="shrink-0 text-amber mt-0.5" />
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-amber mb-0.5">The trick</div>
          <p className="font-hand text-[22px] leading-snug">{p.trick}</p>
        </div>
      </div>

      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">{p.frames ? 'Watch it work (press play / step through)' : 'Picture it'}</div>
        {p.id === 'basics' ? <LoopBasics /> : <ArrayAnim key={p.id} frames={p.frames()} color={p.color} list={p.kind === 'list'} />}
      </div>

      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-2">The recipe — do these in order</div>
        <div className="flex flex-wrap items-stretch gap-y-2">
          {p.steps.map((s, i) => (
            <div key={i} className="flex items-center">
              <div className="rounded-lg border-[3px] bg-white px-3 py-2 text-[13px] leading-snug max-w-[220px] h-full" style={{ borderColor: c.main }}>
                <span className="font-mono font-bold mr-1" style={{ color: c.main }}>{i + 1}.</span>{s}
              </div>
              {i < p.steps.length - 1 && <span className="px-1.5 text-xl font-bold" style={{ color: c.main }}>→</span>}
            </div>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-1.5">Copy-ready code (Python)</div>
        <pre className="rounded-xl bg-slate-900 text-slate-100 font-mono text-[12.5px] leading-relaxed p-3.5 overflow-x-auto">{p.code}</pre>
      </div>

      <div className="grid md:grid-cols-2 gap-3 mb-3">
        <div className="rounded-xl border border-line bg-white p-3.5">
          <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-2">Practice these (search the number on LeetCode)</div>
          <ul className="space-y-1.5">
            {p.examples.map((e) => (
              <li key={e.n} className="text-[13px] leading-snug"><strong>{e.n}</strong><span className="text-muted"> — {e.h}</span></li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div className="rounded-xl border border-line bg-white p-3.5 flex gap-2 items-start">
            <Clock size={16} className="mt-0.5 shrink-0" style={{ color: c.main }} />
            <div><div className="font-mono text-[11px] uppercase tracking-wide text-muted">Speed</div><div className="text-[13px]">{p.time}</div></div>
          </div>
          <div className="rounded-xl border border-line bg-white p-3.5 flex gap-2 items-start">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" />
            <div><div className="font-mono text-[11px] uppercase tracking-wide text-muted">Common mistake</div><div className="text-[13px]">{p.mistake}</div></div>
          </div>
        </div>
      </div>
    </div>
  )
}
