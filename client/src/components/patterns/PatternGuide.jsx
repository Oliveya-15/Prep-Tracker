import { useEffect, useRef, useState } from 'react'
import { Compass, ChevronDown, ChevronUp, Map as MapIcon, BookOpen, Search, CheckCircle2 } from 'lucide-react'
import { KEYWORDS, PALETTE, PATTERNS, THINK_STEPS, getPattern } from '../../data/patterns.js'
import PatternFinder from './PatternFinder.jsx'
import PatternMap from './PatternMap.jsx'
import PatternLesson from './PatternLesson.jsx'

const store = {
  get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback } catch { return fallback } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* ignore */ } },
}

const TABS = [
  { id: 'find', label: 'Find my pattern', Icon: Compass },
  { id: 'map', label: 'Full map', Icon: MapIcon },
  { id: 'lessons', label: 'Lessons', Icon: BookOpen },
  { id: 'words', label: 'Keyword cheat-sheet', Icon: Search },
]

// "Never go blank" panel for the top of the Dashboard.
export default function PatternGuide() {
  const [open, setOpen] = useState(() => store.get('prep-patterns-open', true))
  const [tab, setTab] = useState('find')
  const [lessonId, setLessonId] = useState('two-pointers')
  const [learned, setLearned] = useState(() => new Set(store.get('prep-patterns-learned', [])))
  const topRef = useRef(null)

  useEffect(() => { store.set('prep-patterns-open', open) }, [open])
  useEffect(() => { store.set('prep-patterns-learned', [...learned]) }, [learned])

  function openLesson(id) {
    setLessonId(id)
    setTab('lessons')
    setOpen(true)
    setTimeout(() => topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }
  function toggleLearned(id) {
    setLearned((s) => {
      const n = new Set(s)
      if (n.has(id)) n.delete(id)
      else n.add(id)
      return n
    })
  }

  const lesson = getPattern(lessonId)

  return (
    <div ref={topRef} className="card mb-6 !p-0 overflow-hidden border-2" style={{ borderColor: '#2563eb55' }}>
      <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center gap-3 text-left px-4 py-3.5 bg-gradient-to-r from-accent-soft to-amber-soft">
        <span className="text-3xl leading-none">🧭</span>
        <div className="flex-1">
          <div className="font-mono text-[11px] uppercase tracking-wide text-accent">DSA pattern finder</div>
          <div className="font-hand text-[24px] leading-none">Never go blank on a new problem again</div>
        </div>
        <span className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-muted"><CheckCircle2 size={14} className="text-done" /> {learned.size} / {PATTERNS.length} understood</span>
        {open ? <ChevronUp size={18} className="text-muted" /> : <ChevronDown size={18} className="text-muted" />}
      </button>

      {open && (
        <div className="p-4">
          {/* how to think */}
          <div className="flex flex-wrap items-stretch gap-y-2 mb-5">
            {THINK_STEPS.map((s, i) => {
              const c = PALETTE[['blue', 'green', 'amber', 'purple'][i]]
              return (
                <div key={s.n} className="flex items-center flex-1 min-w-[200px]">
                  <div className="rounded-lg border-[3px] bg-white px-3 py-2 flex-1 h-full" style={{ borderColor: c.main }}>
                    <div className="font-hand text-[21px] leading-none" style={{ color: c.main }}>{s.n}. {s.t}</div>
                    <div className="text-[12px] text-muted leading-snug mt-1">{s.d}</div>
                  </div>
                  {i < THINK_STEPS.length - 1 && <span className="px-1.5 text-xl font-bold text-muted">→</span>}
                </div>
              )
            })}
          </div>

          <div className="flex gap-1.5 flex-wrap mb-4 border-b border-line pb-3">
            {TABS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-lg border transition ${tab === id ? 'bg-accent text-white border-accent' : 'border-line text-muted hover:border-accent hover:text-accent'}`}
              >
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>

          {tab === 'find' && <PatternFinder onOpen={openLesson} />}
          {tab === 'map' && <PatternMap onOpen={openLesson} />}

          {tab === 'lessons' && (
            <div>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {PATTERNS.map((p) => {
                  const c = PALETTE[p.color]
                  const on = p.id === lessonId
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setLessonId(p.id)}
                      className="inline-flex items-center gap-1 text-[12.5px] px-2.5 py-1.5 rounded-lg border-2 transition"
                      style={{ borderColor: c.main, background: on ? c.main : '#fff', color: on ? '#fff' : c.main }}
                    >
                      <span>{p.emoji}</span> {p.name} {learned.has(p.id) && <CheckCircle2 size={12} />}
                    </button>
                  )
                })}
              </div>
              <PatternLesson key={lesson.id} p={lesson} learned={learned.has(lesson.id)} onToggleLearned={() => toggleLearned(lesson.id)} />
            </div>
          )}

          {tab === 'words' && (
            <div>
              <p className="text-[13px] text-muted mb-3">Read the problem and look for these words. The word on the left is what the problem says; the box on the right is what to think. Tap a box for the lesson.</p>
              <div className="space-y-2">
                {KEYWORDS.map((k) => {
                  const p = getPattern(k.id)
                  const c = PALETTE[p.color]
                  return (
                    <div key={k.id} className="flex items-center gap-2 flex-wrap">
                      <div className="flex-1 min-w-[220px] flex flex-wrap gap-1.5">
                        {k.words.map((w) => <span key={w} className="font-hand text-[19px] leading-none px-2.5 py-1 rounded-md bg-surface-alt border border-line">{w}</span>)}
                      </div>
                      <span className="text-xl font-bold" style={{ color: c.main }}>→</span>
                      <button type="button" onClick={() => openLesson(p.id)} className="font-mono text-[12.5px] font-bold px-3 py-1.5 rounded-lg border-[3px] w-[210px] text-left hover:-translate-y-0.5 transition" style={{ borderColor: c.main, background: c.soft, color: c.main }}>
                        {p.emoji} {p.name}
                      </button>
                    </div>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
