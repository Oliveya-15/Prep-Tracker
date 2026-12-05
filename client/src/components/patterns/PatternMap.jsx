import { useEffect, useRef } from 'react'
import { FINDER, PALETTE, getPattern } from '../../data/patterns.js'

const DEPTH_COLORS = ['slate', 'blue', 'purple', 'amber']

function Leaf({ id, onOpen }) {
  const p = getPattern(id)
  const c = PALETTE[p.color]
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      className="ptree-box w-[158px] rounded-lg border-[3px] px-2 py-1.5 text-center bg-white hover:-translate-y-0.5 hover:shadow-md transition"
      style={{ borderColor: c.main, background: c.soft }}
      title="Open the lesson"
    >
      <div className="text-xl leading-none">{p.emoji}</div>
      <div className="font-mono text-[12px] font-bold mt-0.5" style={{ color: c.main }}>{p.name}</div>
      <div className="text-[10.5px] text-muted leading-tight mt-0.5">{p.examples[0].n}</div>
    </button>
  )
}

function Branch({ nodeId, depth, onOpen, delay = 0 }) {
  const n = FINDER[nodeId]
  const c = PALETTE[DEPTH_COLORS[Math.min(depth, DEPTH_COLORS.length - 1)]]
  return (
    <>
      <div className="ptree-box rounded-lg border-[3px] px-3 py-2 bg-white text-center max-w-[210px] font-hand text-[19px] leading-tight" style={{ borderColor: c.main, animationDelay: `${delay}ms` }}>
        {depth === 0 ? n.q : n.short}
      </div>
      <ul>
        {n.options.map((o, i) => (
          <li key={o.text}>
            <span className="ptree-label font-mono">{o.icon} {o.short}</span>
            {o.go ? <Branch nodeId={o.go} depth={depth + 1} onOpen={onOpen} delay={delay + 120 * (i + 1)} /> : <Leaf id={o.result} onOpen={onOpen} />}
          </li>
        ))}
      </ul>
    </>
  )
}

// The whole decision tree on one screen — tap a coloured pattern box to open its lesson.
export default function PatternMap({ onOpen }) {
  const scrollRef = useRef(null)
  // open with the "New Problem" box in view (it sits in the middle of the wide tree)
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [])

  return (
    <div>
      <p className="text-[13px] text-muted mb-3">Start at the top with a new problem and follow the arrows that match what the problem says. The coloured boxes at the bottom are the patterns. <strong className="text-ink">Tap one</strong> to see it animated. (Scroll sideways on a phone.)</p>
      <div ref={scrollRef} className="overflow-x-auto pb-3">
        <div className="ptree" style={{ minWidth: 'max-content' }}>
          <ul>
            <li>
              <div className="ptree-box rounded-lg border-[3px] border-ink px-4 py-2 bg-white font-hand text-[24px] font-bold">New Problem</div>
              <ul>
                {FINDER.start.options.map((o, i) => (
                  <li key={o.text}>
                    <span className="ptree-label font-mono">{o.icon} {o.short}</span>
                    {o.go ? <Branch nodeId={o.go} depth={1} onOpen={onOpen} delay={120 * i} /> : <Leaf id={o.result} onOpen={onOpen} />}
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
