import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw, Trophy } from 'lucide-react'

// Small games that open before an achievement is revealed. Every game gets:
//   level   1 (easy) .. 3 (hard)
//   onWin() called once when you win
// Losing never blocks you: every game has "Try again", and the stage has a "Skip game" link.

const boardCls = 'rounded-2xl bg-white text-ink p-3.5 shadow-xl text-left'
const btn = 'px-3.5 py-1.5 rounded-lg bg-accent text-white text-sm font-semibold hover:opacity-90 inline-flex items-center gap-1.5'

function Result({ won, text, onRetry, onContinue }) {
  return (
    <div className="text-center py-5">
      <div className="text-4xl mb-1">{won ? '🎉' : '😅'}</div>
      <div className="font-bold text-lg font-mono">{won ? 'You did it!' : 'So close!'}</div>
      <p className="text-sm text-muted mt-0.5 mb-3">{text}</p>
      <div className="flex gap-2 justify-center">
        {!won && <button className={btn} onClick={onRetry}><RotateCcw size={14} /> Try again</button>}
        {won && <button className={btn} onClick={onContinue}><Trophy size={14} /> Open my achievement</button>}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ memory match */
const FACES = ['🔥', '🧠', '🐛', '🚀', '🎯', '🧩', '⚡', '🌸']
function MemoryGame({ level, onWin }) {
  const pairs = level >= 3 ? 8 : level === 2 ? 8 : 6
  const make = useCallback(() => {
    const faces = FACES.slice(0, pairs)
    return [...faces, ...faces].map((f, i) => ({ id: i, f })).sort(() => Math.random() - 0.5)
  }, [pairs])
  const [cards, setCards] = useState(make)
  const [open, setOpen] = useState([])
  const [done, setDone] = useState([])
  const [moves, setMoves] = useState(0)
  const [lock, setLock] = useState(false)
  const maxMoves = level >= 3 ? 20 : null
  const won = done.length === cards.length
  const lost = maxMoves && moves >= maxMoves && !won

  function flip(i) {
    if (lock || open.includes(i) || done.includes(i) || lost) return
    const next = [...open, i]
    setOpen(next)
    if (next.length === 2) {
      setMoves((m) => m + 1)
      setLock(true)
      const [a, b] = next
      if (cards[a].f === cards[b].f) {
        setTimeout(() => { setDone((d) => [...d, a, b]); setOpen([]); setLock(false) }, 350)
      } else {
        setTimeout(() => { setOpen([]); setLock(false) }, 750)
      }
    }
  }
  const retry = () => { setCards(make()); setOpen([]); setDone([]); setMoves(0); setLock(false) }

  if (won) return <div className={boardCls}><Result won text={`Matched every pair in ${moves} moves.`} onContinue={onWin} /></div>
  if (lost) return <div className={boardCls}><Result won={false} text="You ran out of moves. Memory is a muscle — go again." onRetry={retry} /></div>
  return (
    <div className={boardCls}>
      <div className="flex justify-between text-xs font-mono text-muted mb-2"><span>Find all the pairs</span><span>Moves: {moves}{maxMoves ? ` / ${maxMoves}` : ''}</span></div>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((c, i) => {
          const show = open.includes(i) || done.includes(i)
          return (
            <button key={c.id} type="button" onClick={() => flip(i)} aria-label={show ? c.f : 'Hidden card'}
              className={`aspect-square rounded-xl text-2xl grid place-items-center border transition ${show ? 'bg-accent-soft border-accent' : 'bg-surface-alt border-line hover:bg-line'} ${done.includes(i) ? 'opacity-60' : ''}`}>
              {show ? c.f : '❔'}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ whack-a-bug */
function WhackGame({ level, onWin }) {
  const TIME = 20
  const target = level >= 2 ? 16 : 11
  const speed = level >= 2 ? 620 : 850
  const [phase, setPhase] = useState('ready') // ready | play | end
  const [score, setScore] = useState(0)
  const [left, setLeft] = useState(TIME)
  const [hole, setHole] = useState(-1)
  const scoreRef = useRef(0)

  useEffect(() => {
    if (phase !== 'play') return undefined
    const move = setInterval(() => setHole(Math.floor(Math.random() * 9)), speed)
    const tick = setInterval(() => setLeft((l) => l - 1), 1000)
    return () => { clearInterval(move); clearInterval(tick) }
  }, [phase, speed])
  useEffect(() => { if (phase === 'play' && left <= 0) { setPhase('end'); setHole(-1) } }, [left, phase])

  const start = () => { scoreRef.current = 0; setScore(0); setLeft(TIME); setPhase('play') }
  const whack = (i) => { if (i === hole) { scoreRef.current += 1; setScore(scoreRef.current); setHole(-1) } }

  if (phase === 'ready') return (
    <div className={boardCls + ' text-center py-6'}>
      <div className="text-4xl">🐛</div>
      <p className="text-sm mt-1 mb-3">Squash <b>{target}</b> bugs in {TIME} seconds. Tap a bug when it pops up.</p>
      <button className={btn} onClick={start}>Start</button>
    </div>
  )
  if (phase === 'end') {
    const won = score >= target
    return <div className={boardCls}><Result won={won} text={`You squashed ${score} bugs (needed ${target}).`} onRetry={start} onContinue={onWin} /></div>
  }
  return (
    <div className={boardCls}>
      <div className="flex justify-between text-xs font-mono text-muted mb-2"><span>Bugs: {score} / {target}</span><span>⏱ {left}s</span></div>
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: 9 }).map((_, i) => (
          <button key={i} type="button" onPointerDown={() => whack(i)} aria-label={i === hole ? 'Bug' : 'Empty hole'}
            className={`aspect-[4/3] rounded-xl text-3xl grid place-items-center border select-none transition ${i === hole ? 'bg-amber-soft border-amber scale-105' : 'bg-surface-alt border-line'}`}>
            {i === hole ? '🐛' : ''}
          </button>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ snake */
function SnakeGame({ level, onWin }) {
  const N = 13
  const goal = level >= 3 ? 10 : level === 2 ? 7 : 5
  const tickMs = level >= 3 ? 105 : level === 2 ? 130 : 160
  const fresh = () => ({ body: [[6, 6], [5, 6], [4, 6]], dir: [1, 0], food: [10, 6], eaten: 0, dead: false })
  const g = useRef(fresh())
  const [, force] = useState(0)
  const [phase, setPhase] = useState('ready') // ready | play | end
  const pending = useRef(null)

  const turn = useCallback((dx, dy) => {
    const [cx, cy] = g.current.dir
    if (cx === -dx && cy === -dy) return
    pending.current = [dx, dy]
  }, [])

  useEffect(() => {
    if (phase !== 'play') return undefined
    const onKey = (e) => {
      const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] }[e.key]
      if (m) { e.preventDefault(); turn(...m) }
    }
    window.addEventListener('keydown', onKey)
    const id = setInterval(() => {
      const s = g.current
      if (pending.current) { s.dir = pending.current; pending.current = null }
      const head = [s.body[0][0] + s.dir[0], s.body[0][1] + s.dir[1]]
      const hitWall = head[0] < 0 || head[1] < 0 || head[0] >= N || head[1] >= N
      const hitSelf = s.body.some(([x, y]) => x === head[0] && y === head[1])
      if (hitWall || hitSelf) { s.dead = true; setPhase('end'); return }
      s.body.unshift(head)
      if (head[0] === s.food[0] && head[1] === s.food[1]) {
        s.eaten += 1
        if (s.eaten >= goal) { setPhase('end'); return }
        do { s.food = [Math.floor(Math.random() * N), Math.floor(Math.random() * N)] } while (s.body.some(([x, y]) => x === s.food[0] && y === s.food[1]))
      } else s.body.pop()
      force((n) => n + 1)
    }, tickMs)
    return () => { window.removeEventListener('keydown', onKey); clearInterval(id) }
  }, [phase, tickMs, goal, turn])

  const start = () => { g.current = fresh(); pending.current = null; setPhase('play'); force((n) => n + 1) }
  const s = g.current

  if (phase === 'ready') return (
    <div className={boardCls + ' text-center py-6'}>
      <div className="text-4xl">🐍</div>
      <p className="text-sm mt-1 mb-3">Eat <b>{goal}</b> apples without hitting the wall or yourself.<br />Arrow keys / WASD, or the buttons.</p>
      <button className={btn} onClick={start}>Start</button>
    </div>
  )
  if (phase === 'end') {
    const won = s.eaten >= goal
    return <div className={boardCls}><Result won={won} text={won ? 'The snake is fed and happy.' : `You ate ${s.eaten} of ${goal} apples.`} onRetry={start} onContinue={onWin} /></div>
  }
  const cell = 100 / N
  const dpad = 'w-11 h-11 rounded-xl bg-surface-alt border border-line grid place-items-center active:bg-accent active:text-white'
  return (
    <div className={boardCls}>
      <div className="flex justify-between text-xs font-mono text-muted mb-2"><span>Apples: {s.eaten} / {goal}</span></div>
      <div className="relative mx-auto rounded-lg bg-slate-900 overflow-hidden" style={{ width: 'min(100%, 280px)', aspectRatio: '1' }}>
        {s.body.map(([x, y], i) => (
          <div key={i} className="absolute rounded-[3px]" style={{ left: `${x * cell}%`, top: `${y * cell}%`, width: `${cell}%`, height: `${cell}%`, background: i === 0 ? '#34d399' : '#10b981', opacity: i === 0 ? 1 : 0.85 }} />
        ))}
        <div className="absolute grid place-items-center text-[13px] leading-none" style={{ left: `${s.food[0] * cell}%`, top: `${s.food[1] * cell}%`, width: `${cell}%`, height: `${cell}%` }}>🍎</div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 w-fit mx-auto mt-3">
        <span /><button className={dpad} onPointerDown={() => turn(0, -1)} aria-label="Up"><ArrowUp size={18} /></button><span />
        <button className={dpad} onPointerDown={() => turn(-1, 0)} aria-label="Left"><ArrowLeft size={18} /></button>
        <button className={dpad} onPointerDown={() => turn(0, 1)} aria-label="Down"><ArrowDown size={18} /></button>
        <button className={dpad} onPointerDown={() => turn(1, 0)} aria-label="Right"><ArrowRight size={18} /></button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ quiz */
const QUIZ = {
  dsa1: [
    { q: 'Which structure works last-in, first-out (LIFO)?', o: ['Queue', 'Stack', 'Array', 'Graph'], a: 1, e: 'A stack removes the most recently added item first.' },
    { q: 'Time taken by binary search on a sorted array of n items?', o: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'], a: 2, e: 'Each step throws away half of the remaining items.' },
    { q: 'Best tool for fast "have I seen this value before?" checks?', o: ['Hash set / map', 'Nested loops', 'Sorting every time', 'Linked list'], a: 0, e: 'Hashing gives O(1) average lookup.' },
    { q: 'Sliding window is mostly used for…', o: ['Tree depth', 'Contiguous subarrays / substrings', 'Graph colouring', 'Prime numbers'], a: 1, e: 'A window slides over a continuous part of the array.' },
    { q: 'Index of the FIRST element of an array in most languages?', o: ['1', '-1', '0', 'n'], a: 2, e: 'Arrays are 0-indexed.' },
  ],
  dsa2: [
    { q: 'Fast & slow pointers are used to find…', o: ['A cycle in a linked list', 'The largest element', 'Prime numbers', 'A sorted array'], a: 0, e: "If a cycle exists, fast eventually laps slow (Floyd's algorithm)." },
    { q: 'The inorder traversal of a BST visits values in…', o: ['Random order', 'Reverse order', 'Sorted order', 'Level order'], a: 2, e: 'Left, node, right gives ascending order in a BST.' },
    { q: 'Which structure does BFS (level order) use?', o: ['Stack', 'Queue', 'Heap', 'Set'], a: 1, e: 'A queue processes nodes in the order they arrive, level by level.' },
    { q: 'Memoization stores…', o: ['Every input', 'The answers to repeated sub-problems', 'Only the final answer', 'Random numbers'], a: 1, e: 'Each sub-answer is computed once, then reused.' },
    { q: "Kadane's algorithm finds…", o: ['Shortest path', 'Maximum subarray sum', 'Median', 'Duplicates'], a: 1, e: 'At each element: extend the current subarray or start fresh.' },
  ],
  apt: [
    { q: 'What is 20% of 250?', o: ['25', '40', '50', '60'], a: 2, e: '250 × 20 / 100 = 50.' },
    { q: 'A train goes 60 km/h. How far does it travel in 45 minutes?', o: ['40 km', '45 km', '50 km', '30 km'], a: 1, e: '60 × 0.75 = 45 km.' },
    { q: 'Next number: 2, 6, 12, 20, 30, ?', o: ['40', '42', '44', '36'], a: 1, e: 'Differences go 4, 6, 8, 10, 12 → 30 + 12 = 42.' },
    { q: 'A:B = 2:3 and B:C = 4:5. What is A:C?', o: ['8:15', '2:5', '6:5', '4:15'], a: 0, e: 'Make B equal: A:B = 8:12, B:C = 12:15 → A:C = 8:15.' },
    { q: 'Simple interest on ₹1000 at 10% per year for 2 years?', o: ['₹100', '₹150', '₹200', '₹210'], a: 2, e: '1000 × 10 × 2 / 100 = 200.' },
  ],
  boss: [
    { q: 'Evaluate the postfix expression  3 4 +  (reverse Polish).', o: ['12', '7', '34', '1'], a: 1, e: 'Push 3, push 4, "+" pops both and pushes 7.' },
    { q: 'Worst-case time of linear search?', o: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], a: 2, e: 'You may have to check every element.' },
    { q: 'Average of 10, 20, 30 and 40?', o: ['20', '25', '30', '100'], a: 1, e: '100 / 4 = 25.' },
    { q: 'Which trick finds the middle of a linked list in one pass?', o: ['Fast and slow pointers', 'Sorting', 'Hashing', 'Recursion on array'], a: 0, e: 'When fast reaches the end, slow is at the middle.' },
    { q: 'What is 15% of 200?', o: ['15', '20', '30', '35'], a: 2, e: '200 × 15 / 100 = 30.' },
  ],
}
function QuizGame({ level, set = 'dsa1', onWin }) {
  const qs = QUIZ[set] || QUIZ.dsa1
  const need = level >= 3 ? 5 : level === 2 ? 4 : 3
  const [i, setI] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const retry = () => { setI(0); setPicked(null); setScore(0); setFinished(false) }
  function pick(k) {
    if (picked !== null) return
    setPicked(k)
    if (k === qs[i].a) setScore((s) => s + 1)
  }
  function next() {
    if (i === qs.length - 1) setFinished(true)
    else { setI(i + 1); setPicked(null) }
  }
  if (finished) return <div className={boardCls}><Result won={score >= need} text={`You got ${score} of ${qs.length} (needed ${need}).`} onRetry={retry} onContinue={onWin} /></div>
  const q = qs[i]
  return (
    <div className={boardCls}>
      <div className="flex justify-between text-xs font-mono text-muted mb-2"><span>Question {i + 1} / {qs.length}</span><span>Need {need} correct</span></div>
      <div className="font-semibold text-[15px] mb-2.5">{q.q}</div>
      <div className="grid gap-2">
        {q.o.map((t, k) => {
          const good = picked !== null && k === q.a
          const bad = picked === k && k !== q.a
          return (
            <button key={k} type="button" onClick={() => pick(k)}
              className={`text-left px-3 py-2 rounded-lg border text-sm transition ${good ? 'bg-green-100 border-green-500' : bad ? 'bg-red-100 border-red-400' : 'bg-surface-alt border-line hover:border-accent'}`}>
              {t}
            </button>
          )
        })}
      </div>
      {picked !== null && (
        <div className="mt-2.5 text-[13px]">
          <span className="text-muted">{q.e}</span>
          <div className="mt-2"><button className={btn} onClick={next}>{i === qs.length - 1 ? 'See result' : 'Next'}</button></div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ bracket match (a stack game) */
const PAIRS = { '(': ')', '[': ']', '{': '}', '<': '>' }
function BracketGame({ level, onWin }) {
  const rounds = level >= 3 ? 6 : 4
  const len = level >= 3 ? 5 : level === 2 ? 4 : 3
  const makeRound = useCallback(() => Array.from({ length: len }, () => Object.keys(PAIRS)[Math.floor(Math.random() * 4)]), [len])
  const [round, setRound] = useState(0)
  const [seq, setSeq] = useState(makeRound)
  const [typed, setTyped] = useState([])
  const [shake, setShake] = useState(false)

  function press(c) {
    const need = PAIRS[seq[seq.length - 1 - typed.length]]
    if (c !== need) { setShake(true); setTyped([]); setTimeout(() => setShake(false), 350); return }
    const next = [...typed, c]
    if (next.length === seq.length) {
      if (round + 1 >= rounds) { setRound(rounds); return }
      setRound(round + 1); setSeq(makeRound()); setTyped([])
    } else setTyped(next)
  }
  const retry = () => { setRound(0); setSeq(makeRound()); setTyped([]) }

  if (round >= rounds) return <div className={boardCls}><Result won text="Every bracket closed in the right order — a perfect stack." onContinue={onWin} /></div>
  return (
    <div className={boardCls + (shake ? ' animate-pulse' : '')}>
      <div className="flex justify-between text-xs font-mono text-muted mb-2"><span>Round {round + 1} / {rounds}</span><button className="underline" onClick={retry}>restart</button></div>
      <p className="text-[13px] mb-2">Close the brackets in the <b>right order</b> (the last one opened closes first):</p>
      <div className="font-mono text-2xl tracking-widest text-center py-2 rounded-lg bg-surface-alt">
        {seq.join(' ')} <span className="text-accent">{typed.join(' ')}</span><span className="animate-pulse">_</span>
      </div>
      <div className="grid grid-cols-4 gap-2 mt-3">
        {Object.values(PAIRS).map((c) => (
          <button key={c} type="button" onClick={() => press(c)} className="h-12 rounded-xl border border-line bg-surface-alt font-mono text-2xl hover:bg-accent hover:text-white hover:border-accent transition">{c}</button>
        ))}
      </div>
      <p className="text-[11.5px] text-muted mt-2">Wrong tap = round restarts. This is exactly how a stack checks "Valid Parentheses".</p>
    </div>
  )
}

/* ------------------------------------------------------------------ stage */
export default function GameStage({ game, onDone }) {
  const props = { level: game.level || 1, onWin: onDone }
  return (
    <div className="max-w-sm mx-auto w-full">
      <div className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/60">Mini game</div>
      <h2 className="text-2xl font-bold font-mono mt-1 mb-1">{game.title}</h2>
      <p className="text-white/70 text-[13.5px] mb-3.5">Win to open your achievement.</p>
      {game.id === 'memory' && <MemoryGame {...props} />}
      {game.id === 'whack' && <WhackGame {...props} />}
      {game.id === 'snake' && <SnakeGame {...props} />}
      {game.id === 'quiz' && <QuizGame {...props} set={game.quizSet} />}
      {game.id === 'bracket' && <BracketGame {...props} />}
      <button className="mt-4 text-xs text-white/50 hover:text-white/90 underline" onClick={onDone}>Skip the game</button>
    </div>
  )
}
