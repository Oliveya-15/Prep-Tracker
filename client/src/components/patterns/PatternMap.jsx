import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Maximize2, Minimize2 } from 'lucide-react'
import { FINDER, PALETTE, getPattern } from '../../data/patterns.js'

const DEPTH_COLORS = ['slate', 'blue', 'purple', 'amber']

function Leaf({ id, onOpen }) {
  const p = getPattern(id)
  const c = PALETTE[p.color]
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      className="ptree-box w-[104px] rounded-lg border-[3px] px-1.5 py-1.5 text-center bg-white hover:-translate-y-0.5 hover:shadow-md transition"
      style={{ borderColor: c.main, background: c.soft }}
      title="Open the lesson"
    >
      <div className="text-xl leading-none">{p.emoji}</div>
      <div className="font-mono text-[11px] font-bold mt-0.5 leading-tight" style={{ color: c.main }}>{p.name}</div>
      <div className="text-[9.5px] text-muted leading-tight mt-0.5">{p.examples[0].n}</div>
    </button>
  )
}

function Branch({ nodeId, depth, onOpen, delay = 0 }) {
  const n = FINDER[nodeId]
  const c = PALETTE[DEPTH_COLORS[Math.min(depth, DEPTH_COLORS.length - 1)]]
  return (
    <>
      <div className="ptree-box rounded-lg border-[3px] px-3 py-2 bg-white text-center max-w-[150px] font-hand text-[18px] leading-tight" style={{ borderColor: c.main, animationDelay: `${delay}ms` }}>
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
  const boxRef = useRef(null)
  const treeRef = useRef(null)
  const [fit, setFit] = useState(true) // true = shrink the whole tree to fit the width, false = real size + scroll sideways
  const [dims, setDims] = useState({ boxW: 0, treeW: 0, treeH: 0 })

  // measure the container and the tree (re-measure whenever either changes size)
  useLayoutEffect(() => {
    const measure = () => {
      if (!boxRef.current || !treeRef.current) return
      setDims({ boxW: boxRef.current.clientWidth, treeW: treeRef.current.offsetWidth, treeH: treeRef.current.offsetHeight })
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(boxRef.current)
    ro.observe(treeRef.current)
    return () => ro.disconnect()
  }, [])

  const scale = fit && dims.treeW ? Math.min(1, dims.boxW / dims.treeW) : 1
  const shownW = dims.treeW * scale

  // in real-size mode open with the "New Problem" box in view (it sits in the middle of the wide tree)
  useEffect(() => {
    const el = boxRef.current
    if (el && !fit) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2
  }, [fit])

  return (
    <div>
      <div className="flex items-start justify-between gap-3 mb-3">
        <p className="text-[13px] text-muted">Start at the top with a new problem and follow the arrows that match what the problem says. The coloured boxes at the bottom are the patterns. <strong className="text-ink">Tap one</strong> to see it animated.</p>
        <button type="button" className="btn-ghost shrink-0" onClick={() => setFit(!fit)} title={fit ? 'Show at real size (scroll sideways)' : 'Fit the whole map on screen'}>
          {fit ? <><Maximize2 size={13} /> Real size</> : <><Minimize2 size={13} /> Fit to screen</>}
        </button>
      </div>
      <div ref={boxRef} className={fit ? 'overflow-hidden' : 'overflow-x-auto pb-3'} style={fit && dims.treeH ? { height: dims.treeH * scale + 8 } : undefined}>
        <div
          ref={treeRef}
          className="ptree"
          style={{ width: 'max-content', transformOrigin: 'top left', transform: `scale(${scale})`, marginLeft: fit ? Math.max(0, (dims.boxW - shownW) / 2) : 0 }}
        >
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
