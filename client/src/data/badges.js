// ---------------------------------------------------------------------------
// ACHIEVEMENTS — one every 3 completed days.
//
// SPOILER WARNING: everything below is the surprise. If you want to stay
// surprised, don't read the badge texts — the app will reveal them one by one.
//
// A "completed day" = every task of that day is ticked (and, for DSA, the
// GitHub-push box too). Days do NOT have to be consecutive — missing a day
// never takes an achievement away or resets your progress.
// ---------------------------------------------------------------------------

export const TIERS = {
  bronze:    { label: 'Bronze',    colors: ['#F8CBA4', '#CD7F32', '#7A3F17'], glow: '#E39B5B', confetti: ['#CD7F32', '#F8CBA4', '#FFD9B8', '#8B4A1C'] },
  silver:    { label: 'Silver',    colors: ['#FFFFFF', '#B9C2CC', '#6B7683'], glow: '#C9D2DC', confetti: ['#C9D2DC', '#FFFFFF', '#8FA0B3', '#6B7683'] },
  gold:      { label: 'Gold',      colors: ['#FFF3B0', '#E8B923', '#996A03'], glow: '#F4C93D', confetti: ['#F4C93D', '#FFF3B0', '#D98C22', '#C9A227'] },
  platinum:  { label: 'Platinum',  colors: ['#EAFCFF', '#76D4E8', '#25788F'], glow: '#7FDDF0', confetti: ['#7FDDF0', '#EAFCFF', '#2C4FE0', '#25788F'] },
  diamond:   { label: 'Diamond',   colors: ['#F5EBFF', '#A78BFA', '#5B3FD1'], glow: '#B79CFF', confetti: ['#A78BFA', '#F5EBFF', '#7C3AED', '#2C4FE0'] },
  legendary: { label: 'Legendary', colors: ['#FFE6F4', '#FF6FC0', '#6D28D9'], glow: '#FF8AD0', confetti: ['#FF6FC0', '#FFD84D', '#38BDF8', '#34D399', '#A78BFA', '#FB7185'] },
}

export const BADGES = [
  {
    id: 'day-3', at: 3, tier: 'bronze', emoji: '🔥',
    label: 'Ignition', rank: 'Spark Starter',
    message: "Three days done. Most people never get past the idea of starting — you're already past the idea. The spark caught.",
    reward: 'Make your favourite chai or coffee and drink it with no screen for 10 whole minutes. You earned a slow sip.',
    quest: 'Tomorrow, before opening the tracker, write one line: "Why am I doing this?" Keep it.',
  },
  {
    id: 'day-6', at: 6, tier: 'bronze', emoji: '🚀',
    label: 'Momentum', rank: 'Momentum Maker',
    message: "Six days. Starting was hard; continuing is now getting easier. That's momentum doing some of the work for you.",
    reward: 'Pick one song and play it loud. Walk around the room like the main character.',
    quest: 'Explain one concept you learned this week to someone — a friend, family, or a wall — in 60 seconds.',
  },
  {
    id: 'day-9', at: 9, tier: 'silver', emoji: '🎧',
    label: 'In The Zone', rank: 'Rhythm Runner',
    message: "Nine days. You've stopped negotiating with yourself about whether to study today — you just sit down and do it.",
    reward: 'Order or cook your favourite meal tonight. Eat it without feeling guilty about anything.',
    quest: 'Redo one problem from Day 1 without looking at your notes. See how far you have come.',
  },
  {
    id: 'day-12', at: 12, tier: 'silver', emoji: '🐛',
    label: 'Bug Squasher', rank: 'Bug Slayer',
    message: "Twelve days. You've been debugging code — and your own excuses. Both are getting squashed.",
    reward: 'Take a full evening off from everything study-related. Rest is part of the plan, not a break from it.',
    quest: 'Find your most stubborn mistake so far and write down, in one sentence, how you will never repeat it.',
  },
  {
    id: 'day-15', at: 15, tier: 'gold', emoji: '🧭',
    label: 'Halfway Hero', rank: 'Halfway Hero',
    message: "Fifteen days — you crossed the middle. The map behind you is longer than the road ahead.",
    reward: 'Buy yourself something small you have been postponing — a nice pen, a snack box, a new notebook.',
    quest: 'Scroll back to your first note. Read it. That version of you would be impressed.',
  },
  {
    id: 'day-18', at: 18, tier: 'gold', emoji: '🧠',
    label: 'Brain Gym', rank: 'Brain Athlete',
    message: "Eighteen days of reps. Your brain is literally wired a little differently than it was two weeks ago.",
    reward: 'A proper walk outside, 30 minutes, no phone. Let the brain consolidate what it learned.',
    quest: 'Pick a topic you avoided and give it a full 25 minutes today. Courage is a muscle too.',
  },
  {
    id: 'day-21', at: 21, tier: 'platinum', emoji: '🔨',
    label: 'Habit Forged', rank: 'Habit Smith',
    message: "Twenty-one days. This is no longer willpower — it's identity. You are someone who prepares every day.",
    reward: 'Watch an episode or a movie you have been saving. Fully, happily, with snacks.',
    quest: 'Tell one person about your 21-day run. Saying it out loud makes it real.',
  },
  {
    id: 'day-24', at: 24, tier: 'platinum', emoji: '🎯',
    label: 'Sharpshooter', rank: 'Sharpshooter',
    message: "Twenty-four days. Your aim is better now — fewer wasted moves, more problems solved cleanly.",
    reward: 'Dress up a little, go somewhere nice (even a good ice cream shop counts). Celebrate in public.',
    quest: 'Solve one problem as if it were the real interview: timer on, thinking out loud.',
  },
  {
    id: 'day-27', at: 27, tier: 'diamond', emoji: '🐉',
    label: 'Final Boss Awaits', rank: 'Boss Challenger',
    message: "Twenty-seven days. One more step to the end of the month. The final boss is standing right there — and you are not the same person who started.",
    reward: 'Sleep early tonight. Tomorrow is a big day and a rested brain beats a tired one.',
    quest: 'Write down three things you can do now that you could not do 27 days ago.',
  },
  {
    id: 'day-28', at: 28, tier: 'legendary', emoji: '👑',
    label: 'Month 1 Champion', rank: 'Month 1 Champion',
    message: "TWENTY-EIGHT DAYS. Month 1 is done. You showed up when it was boring, when it was hard, and when nobody was watching. That is the whole secret, and you now own it.",
    reward: 'The big one: a real celebration — a special meal or outing, whatever you have been wanting. You are a legend of your own story.',
    quest: 'Open Month 2 and add Day 1. Champions do not stop at the trophy.',
  },
]

export function getBadgeById(id) {
  return BADGES.find((b) => b.id === id) || null
}

// How many more completed days until the next achievement (null when everything is unlocked).
export function nextBadgeInfo(completedDays, unlockedIds) {
  const next = BADGES.find((b) => !unlockedIds.includes(b.id))
  if (!next) return null
  return { badge: next, daysLeft: Math.max(0, next.at - completedDays) }
}

// Badges whose day-count has been reached but are not stored as unlocked yet.
export function newlyEarnedBadges(completedDays, alreadyUnlocked) {
  return BADGES.filter((b) => completedDays >= b.at && !alreadyUnlocked.includes(b.id))
}

// ---- "already celebrated" memory ------------------------------------------
// DSA and Aptitude each unlock their own copy of a badge. This remembers (in this
// browser) which ones we already celebrated so you never see the same reveal twice.
const KEY = 'prep-tracker-celebrated'
const seen = new Set()
try {
  JSON.parse(localStorage.getItem(KEY) || '[]').forEach((id) => seen.add(id))
} catch { /* storage unavailable — in-memory only */ }

export const wasCelebrated = (id) => seen.has(id)
export function markCelebrated(ids) {
  ids.forEach((id) => seen.add(id))
  try { localStorage.setItem(KEY, JSON.stringify([...seen])) } catch { /* ignore */ }
}
