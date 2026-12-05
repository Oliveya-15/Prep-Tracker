import { useState } from 'react'
import { ArrowLeft, RotateCcw, ChevronRight, BookOpen, Sparkles } from 'lucide-react'
import { FINDER, PALETTE, getPattern } from '../../data/patterns.js'

const OPTION_COLORS = ['blue', 'green', 'purple', 'amber', 'red', 'teal']

// Answer 2-4 simple questions and it tells you which pattern to think in.
export default function PatternFinder({ onOpen }) {
  const [path, setPath] = useState([]) // [{ q, text }]
  const [node, setNode] = useState('start')
  const [resultId, setResultId] = useState(null)
  const [history, setHistory] = useState([]) // previous { node }

  function choose(opt) {
    setHistory((h) => [...h, { node, resultId }])
    setPath((p) => [...p, { q: FINDER[node].q, text: opt.text, icon: opt.icon }])
    if (opt.result) setResultId(opt.result)
    else setNode(opt.go)
  }
  function back() {
    const prev = history[history.length - 1]
    if (!prev) return
    setHistory((h) => h.slice(0, -1))
    setPath((p) => p.slice(0, -1))
    setNode(prev.node)
    setResultId(prev.resultId)
  }
  function restart() { setPath([]); setNode('start'); setResultId(null); setHistory([]) }

  const result = resultId ? getPattern(resultId) : null
  const q = FINDER[node]

  return (
    <div>
      {path.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 mb-3 text-[12px]">
          {path.map((s, i) => (
            <span key={i} className="inline-flex items-center gap-1 bg-surface-alt rounded-full px-2.5 py-1">
              <span>{s.icon}</span><span className="text-muted line-clamp-1 max-w-[220px]">{s.text}</span>
              <ChevronRight size={12} className="text-muted" />
            </span>
          ))}
          {result && <span className="font-semibold" style={{ color: PALETTE[result.color].main }}>{result.emoji} {result.name}</span>}
        </div>
      )}

      {!result ? (
        <div key={node} className="reveal-in">
          <h3 className="font-hand text-[28px] leading-tight mb-3">{q.q}</h3>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {q.options.map((o, i) => {
              const col = PALETTE[OPTION_COLORS[i % OPTION_COLORS.length]]
              return (
                <button
                  key={o.text}
                  type="button"
                  onClick={() => choose(o)}
                  className="group text-left rounded-xl border-[3px] bg-white px-4 py-3 transition hover:-translate-y-0.5 hover:shadow-md"
                  style={{ borderColor: col.main }}
                >
                  <span className="text-2xl mr-2 align-middle">{o.icon}</span>
                  <span className="text-[14px] leading-snug align-middle">{o.text}</span>
                </button>
              )
            })}
          </div>
        </div>
      ) : (
        <div key={resultId} className="reveal-in rounded-2xl border-[3px] p-5 text-center" style={{ borderColor: PALETTE[result.color].main, background: PALETTE[result.color].soft }}>
          <div className="flex items-center justify-center gap-1.5 font-mono text-[11px] uppercase tracking-widest" style={{ color: PALETTE[result.color].main }}><Sparkles size={13} /> Think in this pattern</div>
          <div className="text-6xl my-2 medal-pop">{result.emoji}</div>
          <h3 className="text-2xl font-bold" style={{ color: PALETTE[result.color].main }}>{result.name}</h3>
          <p className="font-hand text-[22px] leading-tight mt-1">{result.tagline}</p>
          <div className="mt-3 rounded-xl bg-white/80 border border-line p-3 text-left font-hand text-[20px] leading-snug"><strong className="font-mono text-[11px] uppercase tracking-wide text-amber block font-sans">The trick</strong>{result.trick}</div>
          <button type="button" className="btn-primary mx-auto mt-4" onClick={() => onOpen(result.id)}><BookOpen size={15} /> Show me how it works (animation + code)</button>
        </div>
      )}

      <div className="flex gap-2 mt-4">
        <button type="button" className="btn-ghost disabled:opacity-40" onClick={back} disabled={history.length === 0}><ArrowLeft size={13} /> Back</button>
        <button type="button" className="btn-ghost disabled:opacity-40" onClick={restart} disabled={history.length === 0}><RotateCcw size={13} /> Start over</button>
      </div>
    </div>
  )
}
