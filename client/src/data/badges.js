// ---------------------------------------------------------------------------
// ACHIEVEMENTS — one every 3 completed days (Month 1 + Month 2 = 20 of them).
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

// Each achievement has:
//   game    (optional) a little game you play before the reveal:  memory | whack | snake | quiz | bracket  (+ level 1-3, quizSet)
//   prizes  one or more real-life prizes:
//             voucher  a coupon you give yourself (tap "Redeem" when you really use it)
//             offer    a real, free opportunity with a link (internships, certificates, tools, contests)
//             card     a collectible trading card
//   flower  the garden token that gets planted in your Prep Garden
// Offers are links to real websites. Programs, dates and discounts change, so always check eligibility on the site.

const voucher = (title, desc) => ({ type: 'voucher', title, desc })
const offer = (title, desc, url, cta = 'Open it') => ({ type: 'offer', title, desc, url, cta })
const card = (name, rarity, art, stats, ability) => ({ type: 'card', name, rarity, art, stats, ability })

export const BADGES = [
  // ------------------------------------------------------------------ MONTH 1
  {
    id: 'day-3', at: 3, tier: 'bronze', emoji: '🔥', label: 'Ignition', rank: 'Spark Starter',
    message: "Three days done. Most people never get past the idea of starting — you're already past the idea. The spark caught.",
    game: { id: 'memory', level: 1, title: 'Spark Match' },
    prizes: [voucher('Chai & Chill pass', 'One guilt-free 20-minute break with your favourite chai or coffee. No phone, no study, no guilt.')],
    flower: { emoji: '🌼', name: 'Daisy', fact: 'The first flower of your Prep Garden. Small, tough and it blooms every single day.' },
    quest: 'Tomorrow, before opening the tracker, write one line: "Why am I doing this?" Keep it.',
  },
  {
    id: 'day-6', at: 6, tier: 'bronze', emoji: '🚀', label: 'Momentum', rank: 'Momentum Maker',
    message: "Six days. Starting was hard; continuing is now getting easier. That's momentum doing some of the work for you.",
    game: { id: 'whack', level: 1, title: 'Bug Whack' },
    prizes: [offer('Free job simulation (Forage)', 'Real companies publish free, self-paced virtual work-experience programs with a certificate at the end. Browse the coding / technology ones and start one you like — it looks great on a fresher resume.', 'https://www.theforage.com/', 'Browse programs')],
    flower: { emoji: '🌷', name: 'Tulip', fact: 'Tulips need a cold spell before they bloom. Your hard days are doing the same for you.' },
    quest: 'Explain one concept you learned this week to someone — a friend, family, or a wall — in 60 seconds.',
  },
  {
    id: 'day-9', at: 9, tier: 'silver', emoji: '🎧', label: 'In The Zone', rank: 'Rhythm Runner',
    message: "Nine days. You've stopped negotiating with yourself about whether to study today — you just sit down and do it.",
    game: { id: 'snake', level: 1, title: 'Zone Snake' },
    prizes: [card('The Focus Fox', 'Rare', '🦊', { Focus: 82, Speed: 64, Luck: 71 }, 'Ability — Deep Work: ignore every notification for one full problem.')],
    flower: { emoji: '🌸', name: 'Cherry Blossom', fact: 'Blossoms last only days, yet people travel the world to see them. Your effort is the same: brief, visible, beautiful.' },
    quest: 'Redo one problem from Day 1 without looking at your notes. See how far you have come.',
  },
  {
    id: 'day-12', at: 12, tier: 'silver', emoji: '🐛', label: 'Bug Squasher', rank: 'Bug Slayer',
    message: "Twelve days. You've been debugging code — and your own excuses. Both are getting squashed.",
    game: { id: 'whack', level: 2, title: 'Bug Whack — Hard' },
    prizes: [offer('GitHub Student Developer Pack', 'If you are a verified student, GitHub gives free developer tools and credits (cloud, domains, editors and more). Check if you qualify.', 'https://education.github.com/pack', 'Check eligibility')],
    flower: { emoji: '🌺', name: 'Hibiscus', fact: 'A hibiscus blooms for just one day — and the plant simply makes another tomorrow. Consistency, not perfection.' },
    quest: 'Find your most stubborn mistake so far and write down, in one sentence, how you will never repeat it.',
  },
  {
    id: 'day-15', at: 15, tier: 'gold', emoji: '🧭', label: 'Halfway Hero', rank: 'Halfway Hero',
    message: "Fifteen days — you crossed the middle. The map behind you is longer than the road ahead.",
    game: { id: 'quiz', level: 1, quizSet: 'dsa1', title: 'Quickfire Quiz' },
    prizes: [offer('Real internships (Internshala)', 'Create a free profile, set an alert for "Software Development" / "Python" / "Web development" and apply to ONE internship today — even if you feel unready.', 'https://internshala.com/', 'See internships')],
    flower: { emoji: '🌻', name: 'Sunflower', fact: 'Sunflowers turn to face the light. You keep turning to face the work — that is the whole skill.' },
    quest: 'Scroll back to your first note. Read it. That version of you would be impressed.',
  },
  {
    id: 'day-18', at: 18, tier: 'gold', emoji: '🧠', label: 'Brain Gym', rank: 'Brain Athlete',
    message: "Eighteen days of reps. Your brain is literally wired a little differently than it was two weeks ago.",
    game: { id: 'memory', level: 2, title: 'Brain Gym Match' },
    prizes: [voucher('Movie-night pass', 'One full evening with a movie or series you have been saving. Snacks included. Redeem it on any day you choose.')],
    flower: { emoji: '🌹', name: 'Rose', fact: 'Roses have thorns and still get picked first. Hard problems are the thorns; you are growing through them.' },
    quest: 'Pick a topic you avoided and give it a full 25 minutes today. Courage is a muscle too.',
  },
  {
    id: 'day-21', at: 21, tier: 'platinum', emoji: '🔨', label: 'Habit Forged', rank: 'Habit Smith',
    message: "Twenty-one days. This is no longer willpower — it's identity. You are someone who prepares every day.",
    game: { id: 'bracket', level: 1, title: 'Bracket Forge' },
    prizes: [offer('Free skill certificates (HackerRank)', 'HackerRank offers free timed skill tests with a shareable certificate (Problem Solving, Python, SQL and more). Try one — it is exactly the kind of test companies use.', 'https://www.hackerrank.com/skills-verification', 'Try a certificate')],
    flower: { emoji: '🪷', name: 'Lotus', fact: 'The lotus grows out of mud and still opens clean. Messy first attempts are part of the plant.' },
    quest: 'Tell one person about your 21-day run. Saying it out loud makes it real.',
  },
  {
    id: 'day-24', at: 24, tier: 'platinum', emoji: '🎯', label: 'Sharpshooter', rank: 'Sharpshooter',
    message: "Twenty-four days. Your aim is better now — fewer wasted moves, more problems solved cleanly.",
    game: { id: 'quiz', level: 1, quizSet: 'apt', title: 'Aptitude Sprint' },
    prizes: [offer('Contests, mock tests & hackathons (Unstop)', 'A big platform for coding contests, company mock tests and hiring challenges for students. Register for one upcoming event.', 'https://unstop.com/', 'Find an event')],
    flower: { emoji: '🪻', name: 'Hyacinth', fact: 'Hyacinths smell strongest right when they bloom. Your skills are starting to show.' },
    quest: 'Solve one problem as if it were the real interview: timer on, thinking out loud.',
  },
  {
    id: 'day-27', at: 27, tier: 'diamond', emoji: '🐉', label: 'Final Boss Awaits', rank: 'Boss Challenger',
    message: "Twenty-seven days. One more step to the end of the month. The final boss is standing right there — and you are not the same person who started.",
    game: { id: 'snake', level: 2, title: 'Dragon Snake' },
    prizes: [card('Boss Challenger', 'Epic', '🐉', { Courage: 91, Logic: 77, Stamina: 88 }, 'Ability — Final Push: your next problem gets 10 extra minutes of patience.')],
    flower: { emoji: '💐', name: 'Bouquet', fact: 'A bouquet is just many small flowers held together — like 27 small days.' },
    quest: 'Write down three things you can do now that you could not do 27 days ago.',
  },
  {
    id: 'day-28', at: 28, tier: 'legendary', emoji: '👑', label: 'Month 1 Champion', rank: 'Month 1 Champion',
    message: "TWENTY-EIGHT DAYS. Month 1 is done. You showed up when it was boring, when it was hard, and when nobody was watching. That is the whole secret, and you now own it.",
    game: { id: 'quiz', level: 2, quizSet: 'boss', title: 'The Final Boss' },
    prizes: [
      voucher('Big celebration pass', 'A proper celebration — a special meal or outing you pick. This one is a promise to yourself.'),
      offer('TCS NextStep portal', 'The official TCS hiring portal. Create your profile now so you are ready when the next registration window opens (check dates on the site).', 'https://nextstep.tcs.com/', 'Open TCS NextStep'),
    ],
    flower: { emoji: '🏵️', name: 'Golden Rosette', fact: 'The rarest piece of the garden: a month-long bloom.' },
    quest: 'Open Month 2 and start Day 29. Champions do not stop at the trophy.',
  },

  // ------------------------------------------------------------------ MONTH 2
  {
    id: 'day-30', at: 30, tier: 'silver', emoji: '🥞', label: 'Stack Stacker', rank: 'Stack Builder',
    message: "Thirty completed days. Last-in, first-out: whatever you learned most recently is on top — and you keep adding to the pile.",
    game: { id: 'bracket', level: 2, title: 'Stack Stacker' },
    prizes: [voucher('Treat yourself pass', 'One snack, dessert or drink of your choice. You stacked 30 days; the stack deserves a topping.')],
    flower: { emoji: '🍀', name: 'Four-leaf Clover', fact: 'Luck is rare — but people who keep searching find more clovers. You keep searching.' },
    quest: 'Re-solve one Stack problem from memory and explain it aloud in under 2 minutes.',
  },
  {
    id: 'day-33', at: 33, tier: 'silver', emoji: '🎟️', label: 'Queue Quencher', rank: 'Line Leader',
    message: "Thirty-three days. First in, first out — and your first days are paying off right now.",
    game: { id: 'quiz', level: 1, quizSet: 'dsa2', title: 'Data Structure Quiz' },
    prizes: [offer('Free university-level courses (NPTEL)', 'Courses from the IITs and IISc, free to watch (certificate exam is optional and paid). Look for Programming / Data Structures / Python courses.', 'https://nptel.ac.in/', 'Browse courses')],
    flower: { emoji: '🌵', name: 'Cactus', fact: 'A cactus survives where nothing else does by storing what it needs. Revision is your water.' },
    quest: 'Draw a queue and a stack side by side on paper with one example each. Stick it where you study.',
  },
  {
    id: 'day-36', at: 36, tier: 'gold', emoji: '🛩️', label: 'Pointer Pilot', rank: 'Pointer Pilot',
    message: "Thirty-six days. Pointers, nodes and null checks — you can now fly through a linked list without losing the rest of the chain.",
    game: { id: 'snake', level: 2, title: 'Pointer Snake' },
    prizes: [card('Pointer Pilot', 'Epic', '🛩️', { Precision: 90, Speed: 79, Calm: 84 }, "Ability — Never Lose The Head: you always save next before you overwrite it.")],
    flower: { emoji: '🍁', name: 'Maple Leaf', fact: 'Maples change colour right before they let go of what they no longer need. Drop old doubts.' },
    quest: 'Reverse a linked list on paper, with boxes and arrows, without looking.',
  },
  {
    id: 'day-39', at: 39, tier: 'gold', emoji: '⛓️', label: 'Chain Breaker', rank: 'Chain Breaker',
    message: "Thirty-nine days. You break problems into small links now, instead of staring at the whole chain.",
    game: { id: 'whack', level: 2, title: 'Null Bug Whack' },
    prizes: [offer('Free JetBrains IDEs for students', 'Professional IDEs (PyCharm, IntelliJ IDEA and more) are free for verified students. Check eligibility and apply.', 'https://www.jetbrains.com/community/education/', 'Check eligibility')],
    flower: { emoji: '🎋', name: 'Bamboo', fact: 'Bamboo spends years building roots, then grows very fast. Your roots are strong now.' },
    quest: 'Pick the problem that scared you most this month and solve it again with a timer.',
  },
  {
    id: 'day-42', at: 42, tier: 'platinum', emoji: '🌳', label: 'Tree Hugger', rank: 'Tree Climber',
    message: "Forty-two days. Recursion no longer feels like magic — you see the root, the branches and the base case.",
    game: { id: 'quiz', level: 2, quizSet: 'dsa2', title: 'Tree Climb Quiz' },
    prizes: [offer('freeCodeCamp', 'Free full courses and certificates in Python, algorithms, web development and more. Pick one section and complete it this week.', 'https://www.freecodecamp.org/', 'Start learning')],
    flower: { emoji: '🌿', name: 'Fern', fact: 'Ferns are among the oldest plants on Earth. Old, simple ideas (like recursion) still work.' },
    quest: 'Draw a 7-node tree and write all four traversals without peeking.',
  },
  {
    id: 'day-45', at: 45, tier: 'platinum', emoji: '🪓', label: 'Branch Boss', rank: 'Branch Boss',
    message: "Forty-five days. You cut big trees down to leaves. Every hard problem is just a tree with a good base case.",
    game: { id: 'memory', level: 3, title: 'Branch Match' },
    prizes: [voucher('Day-out pass', 'A half-day outing: a long walk, a new cafe, a park or a visit to someone you like. Plan it and go.')],
    flower: { emoji: '🌴', name: 'Palm', fact: 'Palms bend in storms and do not break. Bad days bend you — they do not end the streak.' },
    quest: 'Teach BFS vs DFS to someone (or a rubber duck) using a family tree as the example.',
  },
  {
    id: 'day-48', at: 48, tier: 'diamond', emoji: '🗺️', label: 'Grid Walker', rank: 'Grid Walker',
    message: "Forty-eight days. Rows, columns, spirals and diagonals — you can walk any grid without getting lost.",
    game: { id: 'bracket', level: 3, title: 'Grid Bracket' },
    prizes: [offer('Course sales (Udemy)', 'Udemy courses go on sale very often. Wait for a sale, then pick ONE well-reviewed DSA course in your language and finish it — do not buy five. (Prices vary; nothing is guaranteed.)', 'https://www.udemy.com/', 'See courses')],
    flower: { emoji: '🌲', name: 'Pine', fact: 'Pines stay green in winter. Stay green when motivation drops.' },
    quest: 'Spiral-traverse a 4x4 grid on paper, marking the four boundaries after each side.',
  },
  {
    id: 'day-51', at: 51, tier: 'diamond', emoji: '🧙', label: 'DP Wizard', rank: 'DP Wizard',
    message: "Fifty-one days. You remember your old answers instead of recalculating them — that is the real magic of DP.",
    game: { id: 'quiz', level: 2, quizSet: 'apt', title: 'Wizard Aptitude Duel' },
    prizes: [card('DP Wizard', 'Legendary', '🧙', { Memory: 97, Logic: 92, Patience: 86 }, 'Ability — Memoize: never solve the same sub-problem twice.')],
    flower: { emoji: '🌾', name: 'Golden Wheat', fact: 'Wheat is a harvest of many small seeds. Your harvest is a pile of solved problems.' },
    quest: 'Write fibonacci recursively, then with memoization, and explain the speed difference aloud.',
  },
  {
    id: 'day-54', at: 54, tier: 'diamond', emoji: '⚔️', label: 'Mock Warrior', rank: 'Mock Warrior',
    message: "Fifty-four days. You have faced the timer, the blank screen and the hard test — and kept going.",
    game: { id: 'snake', level: 3, title: 'Warrior Snake' },
    prizes: [
      offer('Accenture careers', 'Browse real fresher openings and read what the hiring process looks like.', 'https://www.accenture.com/in-en/careers', 'Open Accenture'),
      offer('Cognizant careers', 'See open roles and the hiring process for freshers.', 'https://careers.cognizant.com/', 'Open Cognizant'),
      offer('Capgemini careers', 'Look through fresher roles and set up a job alert.', 'https://www.capgemini.com/in-en/careers/', 'Open Capgemini'),
    ],
    flower: { emoji: '🍄', name: 'Lucky Mushroom', fact: 'Mushrooms spread underground long before they appear. Your skills did too.' },
    quest: 'Do one full 45-minute mock with the timer on and no hints. Score yourself honestly.',
  },
  {
    id: 'day-56', at: 56, tier: 'legendary', emoji: '🏆', label: 'Month 2 Champion', rank: 'Month 2 Champion',
    message: "FIFTY-SIX DAYS. Two full months of showing up. Arrays, hashing, stacks, queues, linked lists, trees, matrices and DP — you own the basics now. This is what real preparation looks like.",
    game: { id: 'quiz', level: 3, quizSet: 'boss', title: 'The Grand Finale' },
    prizes: [
      voucher('Grand celebration pass', 'A real celebration you choose: a special meal, a trip, a gift for yourself. Two months deserve it.'),
      offer('Set a job alert (LinkedIn)', 'Create a "Software Engineer — fresher / entry level" alert so openings reach you. Apply to one this week.', 'https://www.linkedin.com/jobs/', 'Open LinkedIn Jobs'),
    ],
    flower: { emoji: '🌳', name: 'Golden Tree', fact: 'The whole garden grew into a tree. This is your Prep Garden at its fullest.' },
    quest: 'Write your Month 2 summary in your GitHub README and ask for Month 3.',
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
