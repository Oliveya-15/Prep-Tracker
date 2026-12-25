import { Link } from 'react-router-dom'
import { Code2, Calculator, CheckSquare, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { useTracker } from '../hooks/useTracker.js'
import { useTodos } from '../hooks/useTodos.js'
import { usePagesContext } from '../context/PagesContext.jsx'
import { computeCurrentDay, computeOverallProgress, computeStreaks, countCompletedDays } from '../utils/trackerUtils.js'
import { BADGES, TIERS, nextBadgeInfo } from '../data/badges.js'
import { useBadgeQueue } from '../hooks/useBadgeQueue.js'
import BadgeMedal from '../components/BadgeMedal.jsx'
import RewardModal from '../components/RewardModal.jsx'
import PatternGuide from '../components/patterns/PatternGuide.jsx'

function AchievementShelf({ unlockedIds, completed, onOpen }) {
  const unlocked = BADGES.filter((b) => unlockedIds.has(b.id))
  const rank = unlocked.length ? unlocked[unlocked.length - 1].rank : 'Not ranked yet'
  const next = nextBadgeInfo(completed, [...unlockedIds])
  const prevAt = next ? Math.max(0, ...BADGES.filter((b) => b.at < next.badge.at).map((b) => b.at)) : 0
  const pct = next ? Math.min(100, Math.round(((completed - prevAt) / (next.badge.at - prevAt)) * 100)) : 100

  return (
    <div className="card mb-6">
      <div className="flex items-start justify-between flex-wrap gap-2 mb-1">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wide text-muted">Achievements</div>
          <div className="font-mono text-2xl font-semibold">{unlocked.length}<span className="text-muted text-base"> / {BADGES.length}</span></div>
        </div>
        <div className="text-right">
          <div className="font-mono text-[11px] uppercase tracking-wide text-muted">Current rank</div>
          <div className="font-semibold text-sm text-amber">{rank}</div>
        </div>
      </div>

      <div className="mt-2 mb-4">
        <div className="flex justify-between text-[12px] text-muted mb-1">
          <span>{next ? `Next achievement unlocks at Day ${next.badge.at}` : 'Every achievement unlocked. Legend.'}</span>
          <span className="font-mono">{next ? `${next.daysLeft} more day${next.daysLeft === 1 ? '' : 's'}` : ''}</span>
        </div>
        <div className="h-2 rounded-full bg-surface-alt overflow-hidden">
          <div className="h-full bg-amber transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="text-[11.5px] text-muted mt-1">{completed} fully completed day{completed === 1 ? '' : 's'} so far. A new achievement every 3 days — they don't need to be in a row.</div>
      </div>

      <div className="grid grid-cols-[repeat(auto-fill,minmax(104px,1fr))] gap-2.5">
        {BADGES.map((b) => {
          const has = unlockedIds.has(b.id)
          const tier = TIERS[b.tier]
          return (
            <button
              key={b.id}
              type="button"
              disabled={!has}
              onClick={() => has && onOpen(b)}
              title={has ? `${b.label} — click to view` : `${tier.label} achievement · unlocks at Day ${b.at}`}
              className={`flex flex-col items-center rounded-xl border px-1.5 pt-2 pb-2 text-center transition ${has ? 'border-gold bg-gold-soft hover:-translate-y-0.5 hover:shadow-md cursor-pointer' : 'border-line bg-surface-alt cursor-default'}`}
            >
              <BadgeMedal badge={b} size={72} locked={!has} shine={false} />
              <span className="text-[11px] font-mono leading-tight mt-1 font-semibold text-ink">{has ? b.label : '???'}</span>
              <span className="text-[9.5px] font-mono uppercase tracking-wide mt-0.5" style={{ color: has ? tier.colors[2] : undefined }}>{has ? tier.label : `${tier.label} · Day ${b.at}`}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-5 pt-4 border-t border-line">
        <div className="flex items-baseline justify-between flex-wrap gap-1 mb-2">
          <div className="font-mono text-[11px] uppercase tracking-wide text-muted">🌱 Your Prep Garden</div>
          <div className="text-[12px] text-muted">{unlocked.length} of {BADGES.length} planted — every achievement adds a flower or plant</div>
        </div>
        <div className="flex flex-wrap gap-2 rounded-xl bg-gradient-to-b from-sky-50 to-emerald-50 border border-line p-3">
          {BADGES.map((b) => {
            const has = unlockedIds.has(b.id)
            return (
              <button key={b.id} type="button" disabled={!has} onClick={() => has && onOpen(b)}
                title={has ? `${b.flower.name} — ${b.flower.fact}` : `A seed is waiting (Day ${b.at})`}
                className={`w-11 h-11 rounded-xl grid place-items-center text-2xl transition ${has ? 'bg-white shadow-sm hover:-translate-y-0.5 cursor-pointer' : 'opacity-35 grayscale cursor-default'}`}>
                <span className={has ? 'flower-sway' : ''}>{has ? b.flower.emoji : '🌱'}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { queue, enqueue, clear } = useBadgeQueue()
  const [viewing, setViewing] = useState(null)
  const dsa = useTracker('dsa', { showPushTask: true, onBadgeUnlocked: enqueue })
  const apt = useTracker('aptitude', { showPushTask: false, onBadgeUnlocked: enqueue })
  const { todos } = useTodos()
  const { pages } = usePagesContext()

  const loading = dsa.loading || apt.loading

  if (loading) {
    return <div className="flex items-center gap-2 text-muted text-sm py-10"><Loader2 size={16} className="animate-spin" /> Loading dashboard...</div>
  }

  const dsaMonth1 = dsa.days.filter((d) => d.month === 1)
  const aptMonth1 = apt.days.filter((d) => d.month === 1)

  const dsaProgress = computeOverallProgress(dsaMonth1, dsa.progress, true)
  const dsaStreak = computeStreaks(dsaMonth1, dsa.progress, true)
  const dsaDay = computeCurrentDay(dsaMonth1, dsa.progress, true)

  const aptProgress = computeOverallProgress(aptMonth1, apt.progress, false)
  const aptStreak = computeStreaks(aptMonth1, apt.progress, false)
  const aptDay = computeCurrentDay(aptMonth1, apt.progress, false)

  const unlockedIds = new Set([...(dsa.progress?.badges || []), ...(apt.progress?.badges || [])])
  const completedDays = Math.max(
    countCompletedDays(dsa.days, dsa.progress, true),
    countCompletedDays(apt.days, apt.progress, false)
  )

  const openTodos = todos.filter((t) => !t.done).length

  const dsaTodayTitle = dsaMonth1.find((d) => d.dayNumber === dsaDay)?.title || 'Month 1 complete 🎉'
  const aptTodayTitle = aptMonth1.find((d) => d.dayNumber === aptDay)?.title || 'Month 1 complete 🎉'

  return (
    <div>
      <div className="font-mono text-[11.5px] uppercase tracking-wide text-muted">Overview</div>
      <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">Dashboard</h1>
      <p className="text-muted text-sm mb-6 max-w-2xl">Everything in one place. Two things matter most right now — keep your DSA and Aptitude streaks alive.</p>

      <PatternGuide />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        <Link to="/dsa" className="card hover:border-accent transition">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted"><Code2 size={13} /> DSA</div>
          <div className="font-mono text-2xl font-semibold mt-1.5">{dsaProgress.pct}%</div>
          <div className="text-[12.5px] text-muted mt-0.5">Day {dsaDay}/{dsaMonth1.length || 28} · streak {dsaStreak.current}</div>
        </Link>
        <Link to="/aptitude" className="card hover:border-accent transition">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted"><Calculator size={13} /> Aptitude</div>
          <div className="font-mono text-2xl font-semibold mt-1.5">{aptProgress.pct}%</div>
          <div className="text-[12.5px] text-muted mt-0.5">Day {aptDay}/{aptMonth1.length || 28} · streak {aptStreak.current}</div>
        </Link>
        <Link to="/todo" className="card hover:border-accent transition">
          <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted"><CheckSquare size={13} /> Todo</div>
          <div className="font-mono text-2xl font-semibold mt-1.5">{openTodos}</div>
          <div className="text-[12.5px] text-muted mt-0.5">open task{openTodos === 1 ? '' : 's'}</div>
        </Link>
        {pages.slice(0, 3).map((p) => (
          <Link key={p._id} to={`/pages/${p._id}`} className="card hover:border-accent transition">
            <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted">
              <span className="text-sm leading-none">{p.icon}</span> {p.title}
            </div>
            <div className="font-mono text-2xl font-semibold mt-1.5">{p.entries.length}</div>
            <div className="text-[12.5px] text-muted mt-0.5">entries</div>
          </Link>
        ))}
      </div>

      <AchievementShelf unlockedIds={unlockedIds} completed={completedDays} onOpen={setViewing} />

      <div className="card mb-6">
        <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-3">Today's focus</div>
        <div className="space-y-2 text-sm">
          <div><strong>DSA — Day {dsaDay}:</strong> {dsaTodayTitle}</div>
          <div><strong>Aptitude — Day {aptDay}:</strong> {aptTodayTitle}</div>
        </div>
      </div>

      <div className="card border-l-[3px] border-l-accent">
        <h2 className="font-mono text-xs uppercase tracking-wide text-accent mb-2.5">The rule that matters most</h2>
        <ul className="list-disc pl-4 space-y-1 text-[13.5px] leading-relaxed">
          <li>Struggle on a problem for 20-25 minutes before looking at any hint — that's what actually builds logic.</li>
          <li>Two done beats five planned. Missing a day isn't failure; missing a week is what breaks the habit.</li>
          <li>DSA and Aptitude both get a little every day. Don't let one eat the whole week.</li>
        </ul>
      </div>
      <RewardModal badges={queue} onClose={clear} />
      {viewing && <RewardModal badges={[viewing]} viewOnly onClose={() => setViewing(null)} />}
    </div>
  )
}
