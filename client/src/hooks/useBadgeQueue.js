import { useCallback, useState } from 'react'
import { markCelebrated, wasCelebrated } from '../data/badges.js'

// Collects freshly unlocked achievements so the reveal screen can show them one after another.
// Anything already celebrated in this browser is skipped (DSA + Aptitude can both unlock the same one).
export function useBadgeQueue() {
  const [queue, setQueue] = useState([])

  const enqueue = useCallback((badges) => {
    const fresh = (Array.isArray(badges) ? badges : [badges]).filter((b) => b && !wasCelebrated(b.id))
    if (!fresh.length) return
    markCelebrated(fresh.map((b) => b.id))
    setQueue((q) => {
      const have = new Set(q.map((b) => b.id))
      return [...q, ...fresh.filter((b) => !have.has(b.id))].sort((a, b) => a.at - b.at)
    })
  }, [])

  const clear = useCallback(() => setQueue([]), [])

  return { queue, enqueue, clear }
}
