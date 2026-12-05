// ---------------------------------------------------------------------------
// DSA PATTERN GUIDE — all the content lives here (lessons, decision tree, keywords, animation steps).
// Scoped for TCS / Capgemini / Cognizant / Accenture style coding rounds. Code is Python.
// ---------------------------------------------------------------------------

export const PALETTE = {
  slate:  { main: '#475569', soft: '#e2e8f0' },
  blue:   { main: '#2563eb', soft: '#dbeafe' },
  green:  { main: '#16a34a', soft: '#dcfce7' },
  purple: { main: '#9333ea', soft: '#f3e8ff' },
  amber:  { main: '#d97706', soft: '#fef3c7' },
  red:    { main: '#dc2626', soft: '#fee2e2' },
  teal:   { main: '#0d9488', soft: '#ccfbf1' },
  pink:   { main: '#db2777', soft: '#fce7f3' },
  indigo: { main: '#4f46e5', soft: '#e0e7ff' },
  orange: { main: '#ea580c', soft: '#ffedd5' },
  lime:   { main: '#65a30d', soft: '#ecfccb' },
  sky:    { main: '#0284c7', soft: '#e0f2fe' },
}

// ---------------------------------------------------------------------------
// Animation frames. One frame = one picture:
//   arr, arrOffset   the main row (arrOffset shifts it right by N cells)
//   tint {i: 'g'|'r'|'b'|'y'|'x'}   green / red / blue / yellow / greyed-out cells
//   ptrs [{i, label, c}]            arrows under the cells (L, R, i, slow, ...)
//   win [from, to]                  a box drawn around cells
//   arr2 {label, values, tint}      a second row (prefix sums...)
//   items {title, list}             a stack / map / result box
//   lines []                        the maths of this step
//   note                            the one-sentence explanation
// ---------------------------------------------------------------------------

function twoPointersFrames() {
  const a = [1, 3, 4, 6, 8, 11]
  const t = 10
  const fr = [{ arr: a, ptrs: [{ i: 0, label: 'L', c: 'blue' }, { i: 5, label: 'R', c: 'red' }], note: `The array is SORTED. Put one pointer at each end. Target sum = ${t}.` }]
  let l = 0
  let r = a.length - 1
  while (l < r) {
    const s = a[l] + a[r]
    const ptrs = [{ i: l, label: 'L', c: 'blue' }, { i: r, label: 'R', c: 'red' }]
    if (s === t) {
      fr.push({ arr: a, ptrs, tint: { [l]: 'g', [r]: 'g' }, lines: [`${a[l]} + ${a[r]} = ${s}`], note: `${s} = target. FOUND the pair — and we only looked at each number once.` })
      break
    }
    if (s > t) {
      fr.push({ arr: a, ptrs, tint: { [r]: 'r' }, lines: [`${a[l]} + ${a[r]} = ${s}  → too BIG`], note: 'Too big → the right number is too large, so move R one step left.' })
      r -= 1
    } else {
      fr.push({ arr: a, ptrs, tint: { [l]: 'y' }, lines: [`${a[l]} + ${a[r]} = ${s}  → too SMALL`], note: 'Too small → the left number is too small, so move L one step right.' })
      l += 1
    }
  }
  return fr
}

function slidingFrames() {
  const a = [2, 1, 5, 1, 3, 2]
  const k = 3
  let sum = a[0] + a[1] + a[2]
  let best = sum
  let bestAt = 0
  const fr = [{ arr: a, win: [0, 2], lines: [`first window: 2 + 1 + 5 = ${sum}`], items: { title: 'Best so far', list: [String(best)] }, note: `Goal: biggest sum of ${k} numbers in a row. Make a window of size ${k}.` }]
  for (let i = k; i < a.length; i++) {
    const prev = sum
    sum = sum + a[i] - a[i - k]
    if (sum > best) { best = sum; bestAt = i - k + 1 }
    fr.push({
      arr: a,
      win: [i - k + 1, i],
      tint: { [i]: 'g', [i - k]: 'r' },
      lines: [`new sum = ${prev} + ${a[i]} (came in) − ${a[i - k]} (left) = ${sum}`],
      items: { title: 'Best so far', list: [String(best)] },
      note: 'SLIDE: add the new number, remove the old one. No need to re-add everything!',
    })
  }
  const tint = {}
  for (let i = bestAt; i < bestAt + k; i++) tint[i] = 'g'
  fr.push({ arr: a, win: [bestAt, bestAt + k - 1], tint, items: { title: 'Answer', list: [String(best)] }, note: `Best window = ${best}. One pass, O(n) — instead of re-adding every window.` })
  return fr
}

function prefixFrames() {
  const a = [3, 1, 4, 2, 5]
  const p = [0]
  a.forEach((x) => p.push(p[p.length - 1] + x))
  const fr = [{ arr: a, arrOffset: 1, arr2: { label: 'prefix', values: [0, null, null, null, null, null] }, note: 'prefix[i] = sum of everything before position i. Start with prefix[0] = 0.' }]
  for (let i = 1; i <= a.length; i++) {
    const vals = p.map((v, j) => (j <= i ? v : null))
    fr.push({
      arr: a, arrOffset: 1, tint: { [i - 1]: 'b' },
      arr2: { label: 'prefix', values: vals, tint: { [i]: 'g' } },
      lines: [`prefix[${i}] = prefix[${i - 1}] + ${a[i - 1]} = ${p[i]}`],
      note: 'Each prefix = previous prefix + the new number. Build it once.',
    })
  }
  fr.push({
    arr: a, arrOffset: 1, tint: { 1: 'y', 2: 'y', 3: 'y' }, win: [2, 4],
    arr2: { label: 'prefix', values: p, tint: { 4: 'g', 1: 'r' } },
    lines: ['sum of 2nd to 4th number = prefix[4] − prefix[1]', `= ${p[4]} − ${p[1]} = ${p[4] - p[1]}`],
    note: 'ANY range sum is now just ONE subtraction: big prefix − small prefix. No loop!',
  })
  return fr
}

function kadaneFrames() {
  const a = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  let cur = a[0]
  let best = a[0]
  let s = 0
  let bs = 0
  let be = 0
  const fr = [{ arr: a, ptrs: [{ i: 0, label: 'i', c: 'blue' }], win: [0, 0], lines: [`cur = ${cur}   best = ${best}`], note: 'cur = best sum of a subarray that ENDS here. At every number you choose: extend, or start fresh.' }]
  for (let i = 1; i < a.length; i++) {
    const extend = cur + a[i]
    const restart = extend < a[i]
    if (restart) { cur = a[i]; s = i } else { cur = extend }
    const msg = restart ? 'The old sum is dragging us down → START FRESH from here.' : 'The old sum helps → EXTEND the subarray.'
    if (cur > best) { best = cur; bs = s; be = i }
    fr.push({ arr: a, ptrs: [{ i, label: 'i', c: 'blue' }], win: [s, i], lines: [`cur = max(${a[i]}, ${extend}) = ${cur}`, `best = ${best}`], note: msg })
  }
  const tint = {}
  for (let i = bs; i <= be; i++) tint[i] = 'g'
  fr.push({ arr: a, tint, win: [bs, be], lines: [`best = ${best}`], note: `Answer: ${best}, from the green part. One pass, O(n).` })
  return fr
}

function hashmapFrames() {
  const a = [3, 8, 2, 7]
  const t = 9
  const map = []
  const fr = [{ arr: a, items: { title: 'Map  (value → index)', list: [] }, note: `Unsorted, so no two pointers. Find two numbers adding to ${t}. Idea: remember what you've SEEN.` }]
  for (let i = 0; i < a.length; i++) {
    const need = t - a[i]
    const hit = map.find((m) => m.v === need)
    if (hit) {
      fr.push({ arr: a, ptrs: [{ i, label: 'i', c: 'blue' }], tint: { [i]: 'g', [hit.i]: 'g' }, lines: [`need = ${t} − ${a[i]} = ${need}`, `${need} is in the map → at index ${hit.i}`], items: { title: 'Map  (value → index)', list: map.map((m) => `${m.v}→${m.i}`) }, note: `FOUND! ${need} + ${a[i]} = ${t}. Lookup in a map is instant, so only ONE pass.` })
      break
    }
    fr.push({ arr: a, ptrs: [{ i, label: 'i', c: 'blue' }], tint: { [i]: 'b' }, lines: [`need = ${t} − ${a[i]} = ${need}`, `${need} not seen yet → store ${a[i]}`], items: { title: 'Map  (value → index)', list: [...map.map((m) => `${m.v}→${m.i}`), `${a[i]}→${i}`] }, note: `Need ${need}. Not in the map yet, so remember ${a[i]} and move on.` })
    map.push({ v: a[i], i })
  }
  return fr
}

function binaryFrames() {
  const a = [2, 5, 8, 12, 16, 23, 38, 56]
  const t = 23
  let lo = 0
  let hi = a.length - 1
  const fr = [{ arr: a, ptrs: [{ i: lo, label: 'lo', c: 'blue' }, { i: hi, label: 'hi', c: 'red' }], note: `Sorted array, find ${t}. Don't scan one by one — check the MIDDLE and throw away half.` }]
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    const tint = {}
    a.forEach((_, i) => { if (i < lo || i > hi) tint[i] = 'x' })
    const ptrs = [{ i: lo, label: 'lo', c: 'blue' }, { i: hi, label: 'hi', c: 'red' }, { i: mid, label: 'mid', c: 'amber' }]
    if (a[mid] === t) {
      tint[mid] = 'g'
      fr.push({ arr: a, tint, ptrs, lines: [`mid = ${mid}  →  ${a[mid]} = ${t}`], note: `FOUND at index ${mid} in just ${fr.length} look(s). 8 items → 2 checks!` })
      break
    }
    if (a[mid] < t) {
      fr.push({ arr: a, tint, ptrs, lines: [`mid = ${mid}  →  ${a[mid]} < ${t}`], note: `${a[mid]} is too small, so everything on its left is useless. lo = mid + 1.` })
      lo = mid + 1
    } else {
      fr.push({ arr: a, tint, ptrs, lines: [`mid = ${mid}  →  ${a[mid]} > ${t}`], note: `${a[mid]} is too big, so everything on its right is useless. hi = mid − 1.` })
      hi = mid - 1
    }
  }
  return fr
}

function intervalFrames() {
  return [
    { arr: ['1-3', '8-10', '2-6', '15-18'], note: 'Merge overlapping intervals. They are in random order — hard to compare.' },
    { arr: ['1-3', '2-6', '8-10', '15-18'], tint: { 0: 'b', 1: 'b', 2: 'b', 3: 'b' }, note: 'Step 1: SORT by start. Now only neighbours can overlap. (This is the whole trick.)' },
    { arr: ['1-3', '2-6', '8-10', '15-18'], ptrs: [{ i: 0, label: 'now', c: 'blue' }], items: { title: 'Result', list: ['1-3'] }, note: 'Put the first interval in the result.' },
    { arr: ['1-3', '2-6', '8-10', '15-18'], ptrs: [{ i: 1, label: 'now', c: 'blue' }], tint: { 1: 'y' }, lines: ['2 ≤ 3 → they overlap'], items: { title: 'Result', list: ['1-6'] }, note: 'Starts before the last one ENDS → merge: keep the bigger end (6).' },
    { arr: ['1-3', '2-6', '8-10', '15-18'], ptrs: [{ i: 2, label: 'now', c: 'blue' }], tint: { 2: 'g' }, lines: ['8 > 6 → gap, no overlap'], items: { title: 'Result', list: ['1-6', '8-10'] }, note: 'Starts AFTER the last one ends → a new separate interval.' },
    { arr: ['1-3', '2-6', '8-10', '15-18'], ptrs: [{ i: 3, label: 'now', c: 'blue' }], tint: { 3: 'g' }, lines: ['15 > 10 → gap, no overlap'], items: { title: 'Result', list: ['1-6', '8-10', '15-18'] }, note: 'Done: [1-6], [8-10], [15-18]. Sorting first made it one simple pass.' },
  ]
}

function linkedFrames() {
  const a = [1, 2, 3, 4, 5]
  return [
    { arr: a, ptrs: [{ i: 0, label: 'slow', c: 'blue' }, { i: 0, label: 'fast', c: 'red' }], note: 'Find the MIDDLE node without counting the length first. Both pointers start at the head.' },
    { arr: a, ptrs: [{ i: 1, label: 'slow', c: 'blue' }, { i: 2, label: 'fast', c: 'red' }], note: 'slow moves 1 step, fast moves 2 steps.' },
    { arr: a, ptrs: [{ i: 2, label: 'slow', c: 'blue' }, { i: 4, label: 'fast', c: 'red' }], note: 'Again: slow 1 step, fast 2 steps.' },
    { arr: a, tint: { 2: 'g' }, ptrs: [{ i: 2, label: 'slow', c: 'blue' }, { i: 4, label: 'fast', c: 'red' }], note: 'fast reached the end → slow is exactly in the MIDDLE (node 3). If there were a loop, fast would catch slow = cycle!' },
  ]
}

function stackFrames() {
  const s = ['{', '[', '(', ')', ']', '}']
  const pairs = { ')': '(', ']': '[', '}': '{' }
  const stack = []
  const fr = [{ arr: s, items: { title: 'Stack (top is on the right)', list: [] }, note: 'Are the brackets properly closed? Opening bracket → push. Closing bracket → must match the TOP.' }]
  s.forEach((ch, i) => {
    if ('([{'.includes(ch)) {
      stack.push(ch)
      fr.push({ arr: s, ptrs: [{ i, label: 'i', c: 'blue' }], tint: { [i]: 'b' }, items: { title: 'Stack (top is on the right)', list: [...stack] }, note: `"${ch}" is an opening bracket → PUSH it on the stack.` })
    } else {
      const top = stack.pop()
      fr.push({ arr: s, ptrs: [{ i, label: 'i', c: 'blue' }], tint: { [i]: 'g' }, lines: [`"${ch}" needs "${pairs[ch]}"  →  top was "${top}"  ✓`], items: { title: 'Stack (top is on the right)', list: [...stack] }, note: 'Closing bracket matches the top → POP it. Last in, first out!' })
    }
  })
  fr.push({ arr: s, tint: { 0: 'g', 1: 'g', 2: 'g', 3: 'g', 4: 'g', 5: 'g' }, items: { title: 'Stack (top is on the right)', list: [] }, note: 'Stack is empty at the end → VALID.' })
  return fr
}

function recursionFrames() {
  const nums = [1, 2, 3]
  const order = [[], [1], [1, 2], [1, 2, 3], [1, 3], [2], [2, 3], [3]]
  const found = []
  return order.map((path, k) => {
    found.push(path.length ? `[${path.join(',')}]` : '[ ]')
    const prev = order[k - 1]
    let note = 'Start with the empty path [ ] — it is a valid subset too.'
    if (prev) {
      const last = path[path.length - 1]
      const deeper = path.length > prev.length && prev.every((x, i) => x === path[i])
      note = deeper ? `CHOOSE ${last} (go deeper) → new subset.` : `BACKTRACK: un-choose, then try ${last} instead.`
    }
    const tint = {}
    path.forEach((x) => { tint[nums.indexOf(x)] = 'g' })
    return { arr: nums, tint, lines: [`path = ${path.length ? '[' + path.join(', ') + ']' : '[ ]'}`], items: { title: 'Subsets found', list: [...found] }, note }
  })
}

function digitFrames() {
  let n = 1234
  let rev = 0
  const digits = ['1', '2', '3', '4']
  const fr = [{ arr: digits, lines: ['n = 1234    rev = 0'], note: 'Reverse a number WITHOUT turning it into a string. Peel digits off the right end.' }]
  for (let step = 0; step < 4; step++) {
    const d = n % 10
    const newRev = rev * 10 + d
    const idx = 3 - step
    const tint = {}
    for (let j = idx; j < 4; j++) tint[j] = j === idx ? 'g' : 'x'
    fr.push({ arr: digits, tint, ptrs: [{ i: idx, label: 'digit', c: 'blue' }], lines: [`digit = ${n} % 10 = ${d}`, `rev = ${rev} × 10 + ${d} = ${newRev}`, `n = ${n} // 10 = ${Math.floor(n / 10)}`], note: '% 10 gives the LAST digit. // 10 chops it off. rev × 10 + digit builds the new number.' })
    rev = newRev
    n = Math.floor(n / 10)
  }
  fr.push({ arr: digits, tint: { 0: 'x', 1: 'x', 2: 'x', 3: 'x' }, lines: ['n = 0 → stop', `rev = ${rev}`], note: `Reversed: ${rev}. The same 3 lines solve palindrome-number, digit-sum, count-digits...` })
  return fr
}

// ---------------------------------------------------------------------------
// The patterns
// ---------------------------------------------------------------------------
export const PATTERNS = [
  {
    id: 'basics', emoji: '🔁', name: 'Loop Basics', color: 'slate', group: 'Start here',
    tagline: 'Before any pattern: know the three ways to loop. Most mistakes start here.',
    see: ['print all', 'sum of array', 'count', 'find max / min', 'check every element'],
    trick: 'Do I need the POSITION (index) or only the VALUE? Index → range(len(nums)). Value only → for x in nums.',
    steps: ['Need the position (i)?  → for i in range(len(nums))', 'Need just the value?  → for x in nums', 'Need both?  → for i, x in enumerate(nums)'],
    examples: [{ n: 'Find Max / Min', h: 'keep one variable, update it in the loop' }, { n: 'Running sum / count', h: 'total += x' }, { n: 'Reverse an array / string', h: 'loop from the back or use two pointers' }],
    code: `nums = [10, 20, 30, 40]\n\nfor i in range(len(nums)):   # i = POSITION -> 0,1,2,3\n    print(i, nums[i])\n\nfor x in nums:               # x = VALUE -> 10,20,30,40\n    print(x)\n\nfor i, x in enumerate(nums): # both at once\n    print(i, x)`,
    time: 'O(n)', mistake: 'Using i as if it were the value (printing i instead of nums[i]).',
  },
  {
    id: 'two-pointers', emoji: '👉👈', name: 'Two Pointers', color: 'blue', group: 'Arrays & Strings',
    tagline: 'Two fingers walking towards each other, so you never check every pair.',
    see: ['sorted array', 'pair with sum', 'triplet', 'palindrome', 'remove duplicates', 'reverse in place'],
    trick: 'Sorted + "find a pair"? Put one finger at each end. Sum too big → move the right finger left. Too small → move the left finger right.',
    steps: ['Sort first (if not sorted)', 'L = start, R = end', 'Compare → move ONE pointer', 'Stop when L meets R'],
    examples: [{ n: 'Two Sum II (167)', h: 'sorted pair sum' }, { n: 'Valid Palindrome (125)', h: 'compare both ends moving inwards' }, { n: '3Sum (15)', h: 'fix one number, two pointers for the rest' }, { n: 'Container With Most Water (11)', h: 'move the shorter wall' }],
    code: `def pair_sum(nums, target):      # nums must be SORTED\n    l, r = 0, len(nums) - 1\n    while l < r:\n        s = nums[l] + nums[r]\n        if s == target:\n            return [l, r]\n        elif s < target:\n            l += 1               # need a bigger sum\n        else:\n            r -= 1               # need a smaller sum\n    return []`,
    time: 'O(n)  (instead of O(n²) checking all pairs)', mistake: 'Forgetting that the array MUST be sorted first.',
    frames: twoPointersFrames,
  },
  {
    id: 'sliding-window', emoji: '🪟', name: 'Sliding Window', color: 'green', group: 'Arrays & Strings',
    tagline: 'A frame that slides along: add the new element, drop the old one.',
    see: ['subarray / substring', 'window of size k', 'longest / shortest', 'at most K distinct', 'maximum average', 'contiguous'],
    trick: 'Contiguous chunk + a size k or a rule like "no repeats"? Keep a running answer for the window. Slide: add the new, remove the old. Never recompute.',
    steps: ['Build the first window', 'Slide: add right, remove left', 'Update the best answer', 'Fixed size → slide always. Rule-based → shrink while the rule is broken'],
    examples: [{ n: 'Max Average Subarray I (643)', h: 'fixed window k' }, { n: 'Longest Substring Without Repeating (3)', h: 'grow right, shrink left when repeat' }, { n: 'Minimum Size Subarray Sum (209)', h: 'shrink while sum ≥ target' }],
    code: `# FIXED size k\ndef max_sum_k(nums, k):\n    window = sum(nums[:k])\n    best = window\n    for i in range(k, len(nums)):\n        window += nums[i] - nums[i - k]   # add new, remove old\n        best = max(best, window)\n    return best\n\n# RULE based: longest substring with no repeats\nseen, left, best = set(), 0, 0\nfor right in range(len(s)):\n    while s[right] in seen:     # rule broken -> shrink\n        seen.remove(s[left]); left += 1\n    seen.add(s[right])\n    best = max(best, right - left + 1)`,
    time: 'O(n)', mistake: 'Using it when numbers can be negative and the rule is about sums (shrinking stops working → use Prefix Sum / Kadane).',
    frames: slidingFrames,
  },
  {
    id: 'prefix-sum', emoji: '🧮', name: 'Prefix Sum', color: 'purple', group: 'Arrays & Strings',
    tagline: 'Pre-add everything once, then answer any range sum with one subtraction.',
    see: ['range sum', 'many queries', 'subarray sum equals K', 'sum between i and j', 'running total'],
    trick: 'Asked for a sum of a range again and again? Build prefix[] once. sum(l..r) = prefix[r+1] − prefix[l].',
    steps: ['prefix = [0]', 'Add each number to the last prefix', 'Range sum = bigger prefix − smaller prefix', 'For "sum = K": store prefixes in a HashMap'],
    examples: [{ n: 'Range Sum Query Immutable (303)', h: 'plain prefix array' }, { n: 'Subarray Sum Equals K (560)', h: 'prefix + hashmap (works with negatives)' }, { n: 'Product of Array Except Self (238)', h: 'prefix & suffix products' }],
    code: `prefix = [0]\nfor x in nums:\n    prefix.append(prefix[-1] + x)\n\n# sum of nums[l..r] (inclusive)\nrange_sum = prefix[r + 1] - prefix[l]\n\n# count subarrays with sum == k\ncount, total, seen = 0, 0, {0: 1}\nfor x in nums:\n    total += x\n    count += seen.get(total - k, 0)\n    seen[total] = seen.get(total, 0) + 1`,
    time: 'O(n) to build, O(1) per query', mistake: 'Off-by-one: use prefix[r+1] − prefix[l], and start prefix with 0.',
    frames: prefixFrames,
  },
  {
    id: 'kadane', emoji: '📈', name: "Kadane's Algorithm", color: 'amber', group: 'Arrays & Strings',
    tagline: 'At each number: keep going, or start over — whichever is better.',
    see: ['maximum subarray sum', 'negative numbers', 'best contiguous sum', 'max profit (one buy/sell)'],
    trick: 'Max sum of a contiguous part AND numbers can be negative? cur = max(x, cur + x). If the past is negative, throw it away.',
    steps: ['cur = best = first number', 'For each next x: cur = max(x, cur + x)', 'best = max(best, cur)', 'Answer = best'],
    examples: [{ n: 'Maximum Subarray (53)', h: 'the classic' }, { n: 'Maximum Product Subarray (152)', h: 'track min and max' }, { n: 'Best Time to Buy and Sell Stock (121)', h: 'track the lowest price so far' }],
    code: `cur = best = nums[0]\nfor x in nums[1:]:\n    cur = max(x, cur + x)    # extend, or restart here\n    best = max(best, cur)\nprint(best)`,
    time: 'O(n)', mistake: 'Starting best at 0 — if all numbers are negative, the answer is the least-negative one.',
    frames: kadaneFrames,
  },
  {
    id: 'hashmap', emoji: '🗂️', name: 'HashMap / Set', color: 'red', group: 'Arrays & Strings',
    tagline: 'A notebook with instant lookup: "have I seen this before?"',
    see: ['count frequency', 'duplicate', 'anagram', 'pair with target sum (unsorted)', 'first non-repeating', 'two sum'],
    trick: 'About to write a loop inside a loop just to search? Use a dict / set instead. Lookup is instant: O(1).',
    steps: ['Make an empty dict / set', 'For each item: ask "is what I need already in it?"', 'If yes → answer. If no → store this item', 'Counting? dict[x] = dict.get(x, 0) + 1'],
    examples: [{ n: 'Two Sum (1)', h: 'store value → index' }, { n: 'Contains Duplicate (217)', h: 'a set' }, { n: 'Valid Anagram (242)', h: 'compare frequency counts' }, { n: 'Group Anagrams (49)', h: 'sorted word as dict key' }, { n: 'First Unique Character (387)', h: 'count first, then scan' }],
    code: `# Two Sum on an UNSORTED list\nseen = {}                        # value -> index\nfor i, x in enumerate(nums):\n    need = target - x\n    if need in seen:\n        print(seen[need], i)\n        break\n    seen[x] = i\n\n# frequency count\nfreq = {}\nfor ch in s:\n    freq[ch] = freq.get(ch, 0) + 1`,
    time: 'O(n)  (instead of O(n²))', mistake: 'Storing the new item BEFORE checking, so a number pairs with itself.',
    frames: hashmapFrames,
  },
  {
    id: 'binary-search', emoji: '✂️', name: 'Binary Search', color: 'teal', group: 'Searching',
    tagline: 'Check the middle, throw away half. Repeat.',
    see: ['sorted array', 'find target / position', 'insert position', 'first / last occurrence', 'smallest x such that…', 'O(log n)'],
    trick: 'Sorted and looking for one thing? Never scan from the start. Look at the middle → if too small, discard the left half; too big, discard the right half.',
    steps: ['lo = 0, hi = n − 1', 'mid = (lo + hi) // 2', 'Equal → done. Too small → lo = mid + 1. Too big → hi = mid − 1', 'Stop when lo > hi (not found)'],
    examples: [{ n: 'Binary Search (704)', h: 'the template' }, { n: 'Search Insert Position (35)', h: 'return lo at the end' }, { n: 'First Bad Version (278)', h: 'search on a yes/no condition' }],
    code: `lo, hi = 0, len(nums) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if nums[mid] == target:\n        print(mid); break\n    elif nums[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1`,
    time: 'O(log n)  — 1 million items in ~20 steps', mistake: 'Using it on an array that is not sorted.',
    frames: binaryFrames,
  },
  {
    id: 'sort-greedy', emoji: '📅', name: 'Sort + Greedy (Intervals)', color: 'pink', group: 'Sorting & Greedy',
    tagline: 'Sort first so only neighbours matter, then take the best choice at each step.',
    see: ['intervals', 'merge', 'meetings / schedule', 'minimum number of …', 'overlap', 'maximum activities'],
    trick: 'Ranges, meetings or "minimum number of…"? SORT them first (by start, or by end). After sorting, just walk through once and compare with the previous one.',
    steps: ['Sort (by start for merging, by end for "max non-overlapping")', 'Keep a "last" result', 'Overlap? → merge / skip. No overlap? → add a new one'],
    examples: [{ n: 'Merge Intervals (56)', h: 'sort by start' }, { n: 'Insert Interval (57)', h: 'before / overlap / after' }, { n: 'Non-overlapping Intervals (435)', h: 'sort by end, keep the earliest-ending' }, { n: 'Assign Cookies (455)', h: 'sort both, match smallest' }],
    code: `intervals.sort()                        # sort by start\nmerged = [intervals[0]]\nfor start, end in intervals[1:]:\n    if start <= merged[-1][1]:          # overlap\n        merged[-1][1] = max(merged[-1][1], end)\n    else:                               # gap\n        merged.append([start, end])`,
    time: 'O(n log n)  — the sort costs the most', mistake: 'Forgetting to sort, or using the new end instead of max(old end, new end).',
    frames: intervalFrames,
  },
  {
    id: 'linked-list', emoji: '🔗', name: 'Linked List Pointers', color: 'indigo', group: 'Linked List',
    tagline: 'Two runners at different speeds — or three pointers to flip the arrows.',
    see: ['middle of list', 'cycle / loop', 'nth from end', 'reverse list', 'palindrome list'],
    trick: 'Middle or cycle? slow moves 1, fast moves 2. Reverse? keep three pointers: prev, cur, next — flip one arrow at a time.',
    steps: ['Middle / cycle → slow & fast pointers', 'Fast hits the end → slow is the middle', 'Fast meets slow → there is a cycle', 'Reverse → save next, flip arrow, move forward'],
    examples: [{ n: 'Middle of the Linked List (876)', h: 'slow & fast' }, { n: 'Linked List Cycle (141)', h: 'fast catches slow' }, { n: 'Reverse Linked List (206)', h: 'prev / cur / next' }, { n: 'Palindrome Linked List (234)', h: 'find middle + reverse second half' }],
    code: `# middle / cycle\nslow = fast = head\nwhile fast and fast.next:\n    slow = slow.next\n    fast = fast.next.next\n    # if slow is fast -> there is a cycle\n# slow is now the middle\n\n# reverse\nprev, cur = None, head\nwhile cur:\n    nxt = cur.next      # save\n    cur.next = prev     # flip the arrow\n    prev, cur = cur, nxt`,
    time: 'O(n), O(1) extra space', mistake: 'Losing the rest of the list because you flipped cur.next before saving it.',
    frames: linkedFrames, kind: 'list',
  },
  {
    id: 'stack', emoji: '🥞', name: 'Stack', color: 'orange', group: 'Special structures',
    tagline: 'Last in, first out — like a pile of plates.',
    see: ['brackets / parentheses', 'valid', 'nested', 'next greater element', 'undo / reverse order', 'evaluate expression'],
    trick: 'The thing you opened last must be closed first? That is a stack. Push when you open, pop when you close and compare with the top.',
    steps: ['Empty stack', 'Opening item → push', 'Closing item → pop and check it matches', 'End: stack must be empty'],
    examples: [{ n: 'Valid Parentheses (20)', h: 'the classic' }, { n: 'Daily Temperatures (739)', h: 'stack of waiting indices' }, { n: 'Min Stack (155)', h: 'store the min with each item' }],
    code: `stack = []\npairs = {')': '(', ']': '[', '}': '{'}\nfor ch in s:\n    if ch in '([{':\n        stack.append(ch)            # push\n    elif not stack or stack.pop() != pairs[ch]:\n        print(False); break         # wrong match\nelse:\n    print(len(stack) == 0)          # must be empty`,
    time: 'O(n)', mistake: 'Popping from an empty stack — always check "not stack" first.',
    frames: stackFrames,
  },
  {
    id: 'recursion', emoji: '🌳', name: 'Recursion / Backtracking', color: 'lime', group: 'Special structures',
    tagline: 'Try a choice, go deeper, and if it is not needed — undo it and try the next.',
    see: ['all subsets', 'all permutations', 'all combinations', 'generate all', 'fibonacci / factorial', 'power'],
    trick: 'Asked for ALL possibilities? Draw the choices as a tree. At every node: CHOOSE → EXPLORE → UN-CHOOSE (backtrack).',
    steps: ['Define the base case (when to stop)', 'Choose one option and add it to the path', 'Call yourself for the rest', 'Remove it (backtrack) and try the next option'],
    examples: [{ n: 'Subsets (78)', h: 'every path is an answer' }, { n: 'Permutations (46)', h: 'pick each unused number' }, { n: 'Fibonacci Number (509)', h: 'base cases 0 and 1' }, { n: 'Pow(x, n) (50)', h: 'halve n each call' }],
    code: `def subsets(nums):\n    res, path = [], []\n    def go(i):\n        res.append(path[:])          # every path is an answer\n        for j in range(i, len(nums)):\n            path.append(nums[j])     # choose\n            go(j + 1)                # explore\n            path.pop()               # un-choose (backtrack)\n    go(0)\n    return res`,
    time: 'Grows fast (2ⁿ for subsets) — only for small inputs', mistake: 'No base case → infinite recursion. Or forgetting path.pop().',
    frames: recursionFrames,
  },
  {
    id: 'math-digits', emoji: '🔢', name: 'Math & Digits', color: 'sky', group: 'Numbers',
    tagline: '% 10 grabs the last digit, // 10 chops it off.',
    see: ['reverse a number', 'palindrome number', 'sum of digits', 'prime', 'factors / gcd', 'armstrong'],
    trick: 'A single number given? Peel digits: d = n % 10, n = n // 10. For primes: only check divisors up to √n.',
    steps: ['Loop while n > 0', 'digit = n % 10', 'Use the digit (add / build / count)', 'n = n // 10'],
    examples: [{ n: 'Reverse Integer (7)', h: 'rev = rev×10 + digit' }, { n: 'Palindrome Number (9)', h: 'reverse and compare' }, { n: 'Count Primes (204)', h: 'sieve of Eratosthenes' }, { n: 'Happy Number (202)', h: 'sum of squares of digits' }],
    code: `def reverse(n):\n    rev = 0\n    while n > 0:\n        digit = n % 10          # last digit\n        rev = rev * 10 + digit\n        n //= 10                # drop last digit\n    return rev\n\ndef is_prime(n):\n    if n < 2: return False\n    i = 2\n    while i * i <= n:           # only up to sqrt(n)\n        if n % i == 0: return False\n        i += 1\n    return True`,
    time: 'O(number of digits)', mistake: 'Checking primes up to n instead of √n (very slow for big n).',
    frames: digitFrames,
  },
]

export const getPattern = (id) => PATTERNS.find((p) => p.id === id)

// ---------------------------------------------------------------------------
// The decision tree used by the "Find my pattern" wizard AND the full map.
// option.go = another question, option.result = a pattern id.  short = label on the map's arrows.
// ---------------------------------------------------------------------------
export const FINDER = {
  start: {
    q: 'What is the problem mostly about?',
    options: [
      { icon: '📊', short: 'Array / String', text: 'An array / list / string', go: 'arr' },
      { icon: '🔢', short: 'A number', text: 'A single number (digits, prime, factors…)', result: 'math-digits' },
      { icon: '🔗', short: 'Linked list', text: 'A linked list', result: 'linked-list' },
      { icon: '📅', short: 'Ranges', text: 'Ranges / intervals / schedules / meetings', result: 'sort-greedy' },
      { icon: '🧱', short: 'Brackets', text: 'Brackets, nesting, “next greater”, undo', result: 'stack' },
      { icon: '🌳', short: 'ALL combos', text: 'Generate ALL combinations / subsets / permutations', result: 'recursion' },
    ],
  },
  arr: {
    q: 'Does the answer need a CONTIGUOUS part — a subarray / substring (elements side by side)?',
    short: 'Contiguous part?',
    options: [
      { icon: '🧩', short: 'Yes', text: 'Yes — a continuous chunk', go: 'contig' },
      { icon: '🎯', short: 'No', text: 'No — any elements, pairs, counts…', go: 'sorted' },
    ],
  },
  contig: {
    q: 'What exactly are you asked?',
    short: 'Asked what?',
    options: [
      { icon: '🪟', short: 'Size k / rule', text: 'Best chunk of a FIXED size k, or the longest / shortest chunk that follows a rule (positive numbers or a string)', result: 'sliding-window' },
      { icon: '📈', short: 'Max sum, negatives', text: 'Maximum-sum subarray, and numbers can be NEGATIVE', result: 'kadane' },
      { icon: '🧮', short: 'Range sum / = K', text: 'Sum of a range (many queries), or “subarray with sum = K”', result: 'prefix-sum' },
    ],
  },
  sorted: {
    q: 'Is the array already sorted (or may you sort it first)?',
    short: 'Sorted?',
    options: [
      { icon: '✅', short: 'Yes', text: 'Yes — sorted, or I can sort it', go: 'sortedYes' },
      { icon: '🔀', short: 'No', text: 'No — and the order must stay', go: 'unsorted' },
    ],
  },
  sortedYes: {
    q: 'What do you need?',
    short: 'Need?',
    options: [
      { icon: '👉', short: 'Pair / palindrome', text: 'A PAIR / triplet, a palindrome check, remove duplicates', result: 'two-pointers' },
      { icon: '✂️', short: 'One value', text: 'ONE value, its position, or the smallest x that works', result: 'binary-search' },
    ],
  },
  unsorted: {
    q: 'What do you need?',
    short: 'Need?',
    options: [
      { icon: '🗂️', short: 'Count / seen / pair', text: 'Count things, find duplicates, anagram, pair with a target sum, first unique…', result: 'hashmap' },
      { icon: '🔁', short: 'Simple check', text: 'Just loop and check each element (simple rule, small input)', result: 'basics' },
    ],
  },
}

// "If the problem says THIS, think THAT"
export const KEYWORDS = [
  { words: ['sorted array', 'pair with sum', 'triplet', 'palindrome', 'remove duplicates'], id: 'two-pointers' },
  { words: ['subarray of size k', 'longest substring', 'at most K', 'maximum average'], id: 'sliding-window' },
  { words: ['sum of range', 'many queries', 'subarray sum = K'], id: 'prefix-sum' },
  { words: ['maximum subarray', 'negative numbers', 'max profit'], id: 'kadane' },
  { words: ['count frequency', 'duplicate', 'anagram', 'first unique', 'two sum (unsorted)'], id: 'hashmap' },
  { words: ['sorted + find', 'O(log n)', 'insert position', 'first / last occurrence'], id: 'binary-search' },
  { words: ['intervals', 'merge', 'meetings', 'minimum number of …', 'overlap'], id: 'sort-greedy' },
  { words: ['middle of list', 'cycle', 'reverse list', 'nth from end'], id: 'linked-list' },
  { words: ['brackets', 'valid parentheses', 'next greater', 'undo'], id: 'stack' },
  { words: ['all subsets', 'all permutations', 'generate all', 'fibonacci'], id: 'recursion' },
  { words: ['reverse a number', 'digits', 'prime', 'gcd'], id: 'math-digits' },
]

export const THINK_STEPS = [
  { n: 1, t: 'Read twice', d: 'Underline the keywords: sorted? contiguous? pair? all? minimum?' },
  { n: 2, t: 'Ask 3 questions', d: 'What is the input? Is it sorted? Do I need a continuous part?' },
  { n: 3, t: 'Say brute force', d: 'Out loud, even if it is O(n²). A slow answer beats a blank page.' },
  { n: 4, t: 'Remove the repeated work', d: 'The pattern is just a trick to stop re-doing the same work.' },
]
