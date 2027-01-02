// MONTH 2 — DSA, "A Gentler Mix" (28 days, 4 weeks, 37 LeetCode problems: 35 Easy, 2 Medium).
// Days 1-4 are the ORIGINAL plan (kept exactly as they were, so nobody's first four days change).
// Days 5-28 are the gentler mix from "DSA Month 2: A Gentler Mix": Month 1's rhythm + new topics in small steps.
// Used by seedMonthTwo.js (`npm run seed:month2`). After seeding it lives in MongoDB; you can still edit days inside the app.
export const dsaWeeksM2 = {
  1: 'Warm-Up Classics + Your First Stack',
  2: 'Search, Sort, Two Pointers + Your First Matrix',
  3: 'Linked Lists (Gently) + Interview Classics',
  4: 'Recursion, Patterns & Interview Favorites',
}

const lc = (text, slug, tag) => ({ type: 'link', text, url: `https://leetcode.com/problems/${slug}/`, tag })
const custom = (text) => ({ type: 'custom', text })

export const dsaDaysM2 = [
  // ------------------------------------------------------------ DAYS 1-4 (original plan, kept as they were)
  { n: 1, week: 1, title: 'Stack Basics', concept: [
    'A stack is last-in, first-out (LIFO): the most recent thing you added is the first thing you remove. Think of a pile of plates.',
    "You don't need a special class. A plain list/array where you only add and remove at the end is a stack (Python list, Java ArrayDeque, C++ std::stack).",
    "Reach for a stack whenever a problem says 'undo the last thing' or 'match the most recent open one'.",
  ], tasks: [
    custom('Implement a stack yourself using an array: push, pop, peek, isEmpty, size. Trace 5 operations on paper first.'),
    lc('Baseball Game', 'baseball-game', 'Easy'),
    lc('Remove All Adjacent Duplicates In String', 'remove-all-adjacent-duplicates-in-string', 'Easy'),
  ]},
  { n: 2, week: 1, title: 'Stack Applications', concept: [
    "Backspace, 'undo' and nested brackets are the same pattern: go left to right, push what you might need to undo later, pop when the next item cancels it.",
    'Draw the stack after every step for your first example. If the picture is right, the code is almost mechanical.',
  ], tasks: [
    lc('Backspace String Compare', 'backspace-string-compare', 'Easy'),
    lc('Maximum Nesting Depth of the Parentheses (solve it with a stack first, then see if a single counter does the same job)', 'maximum-nesting-depth-of-the-parentheses', 'Easy'),
  ]},
  { n: 3, week: 1, title: 'Min Stack', concept: [
    "When one extra question (like 'what is the minimum right now?') must be answered instantly, store that answer alongside each element instead of recomputing it.",
    'Each stack entry can hold two things: the value, and the minimum seen up to and including that entry.',
  ], tasks: [
    lc('Min Stack', 'min-stack', 'Medium'),
    custom('Redo Valid Parentheses (Month 1, Day 18) from scratch without looking. It should feel easier now.'),
  ]},
  { n: 4, week: 1, title: 'Queue Basics', concept: [
    'A queue is first-in, first-out (FIFO), like a line at a ticket counter: add at the back, remove from the front.',
    'Removing from the front of a plain array means shifting everything, which is slow. A circular queue or a built-in deque (Python collections.deque, Java ArrayDeque, C++ std::queue) avoids that.',
    'Queues matter whenever order of arrival matters, and they power level-by-level tree traversal in Week 3.',
  ], tasks: [
    custom('Implement a queue yourself using an array: enqueue, dequeue, front, isEmpty.'),
    lc('Number of Recent Calls', 'number-of-recent-calls', 'Easy'),
    lc('Number of Students Unable to Eat Lunch', 'number-of-students-unable-to-eat-lunch', 'Easy'),
  ]},

  // ------------------------------------------------------------ DAYS 5-7 (gentler mix starts here)
  { n: 5, week: 1, title: "Frequency Counting (Hashing)", concept: [
    "Plan update: Days 1-4 above were the first plan. From today Month 2 switches to a gentler mix: Month 1's rhythm, interview-style classics, and new topics in small steps. Nothing you did is lost; your streak continues.",
    "A hashmap/dictionary stores 'thing -> how many times I have seen it'. Walk the array once and update the counts. This one habit solves a huge number of easy problems.",
    "Idea for Single Number: count every number. The one whose count is 1 is the answer. (There is a shorter trick with XOR. Only look at it after the counting version works.)",
    "Idea for Number of Good Pairs: first solve it with two loops that compare every pair. Then try the counting version: when you see a number that has already appeared c times, it forms c new good pairs.",
  ], tasks: [
    { type: 'link', text: "Single Number", url: "https://leetcode.com/problems/single-number/", tag: "Easy" },
    { type: 'link', text: "Number of Good Pairs", url: "https://leetcode.com/problems/number-of-good-pairs/", tag: "Easy" },
  ]},
  { n: 6, week: 1, title: "Arrays: Classics", concept: [
    "Idea for Plus One: start from the last digit. If it is less than 9, add 1 and you are done. If it is 9, it becomes 0 and the 'carry' moves one place left. If every digit was 9, you need a new leading 1 (999 becomes 1000).",
    "Idea for Missing Number: the numbers should be 0 to n. Add up 0..n with the formula n*(n+1)/2, subtract the sum of the array, and what is left is the missing number.",
  ], tasks: [
    { type: 'link', text: "Plus One", url: "https://leetcode.com/problems/plus-one/", tag: "Easy" },
    { type: 'link', text: "Missing Number", url: "https://leetcode.com/problems/missing-number/", tag: "Easy" },
  ]},
  { n: 7, week: 1, title: "Week 1 Review + Mock", concept: [
    "Re-doing a problem cold, with no notes, is the real check of whether you learned it or just followed along. Pick the ones you needed help with.",
    "If you needed a solution for something this week, that is normal. It just means it goes on today's redo list.",
  ], tasks: [
    { type: 'custom', text: "Re-solve, from scratch with no notes, the two problems from this week that you needed the most help with." },
    { type: 'custom', text: "Write 3 lines: what made sense this week, and what still feels confusing." },
  ]},

  // ------------------------------------------------------------ WEEK 2
  { n: 8, week: 2, title: "Binary Search Again", concept: [
    "Binary search is not only for finding a value in an array. It works any time the answers go 'no, no, no, yes, yes, yes' and you want the first 'yes'.",
    "Idea for First Bad Version: versions 1..n, and everything from some version onward is bad. Check the middle. If it is bad, the first bad version is at mid or to its left; if it is good, it is to the right. Shrink the range until low meets high.",
    "Idea for Sqrt(x): the answer is a number between 0 and x. Check mid*mid against x. Too big: search the left half. Small enough: remember mid and search the right half for something bigger.",
  ], tasks: [
    { type: 'link', text: "First Bad Version", url: "https://leetcode.com/problems/first-bad-version/", tag: "Easy" },
    { type: 'link', text: "Sqrt(x)", url: "https://leetcode.com/problems/sqrtx/", tag: "Easy" },
  ]},
  { n: 9, week: 2, title: "Sorting: Your Own + Built-In", concept: [
    "Insertion sort idea: keep the left part of the array sorted. Take the next item and slide it left past every bigger item until it fits, like sorting playing cards in your hand.",
    "In real questions you just call the language's built-in sort. Knowing how one sort works by hand is what interviewers ask about.",
    "Idea for Height Checker: make a sorted copy of the array, then count the positions where the original and the sorted copy are different.",
  ], tasks: [
    { type: 'custom', text: "Implement insertion sort yourself. Trace it on paper for [5, 2, 4, 1] first." },
    { type: 'link', text: "Height Checker", url: "https://leetcode.com/problems/height-checker/", tag: "Easy" },
  ]},
  { n: 10, week: 2, title: "NEW: Matrix Basics (2D Arrays)", concept: [
    "A matrix (grid) is an array of arrays. grid[row][col]: the first index picks the row, the second picks the column. Say 'row, column' out loud so you don't swap them.",
    "To visit every cell you need two loops: the outer loop goes through the rows, the inner loop goes through the columns.",
    "Idea for Richest Customer Wealth: each row is one customer. Add up each row and keep the biggest sum.",
    "Idea for Matrix Diagonal Sum: the main diagonal cells are grid[i][i] and the other diagonal cells are grid[i][n-1-i]. In an odd-sized grid the middle cell is on both diagonals, so do not count it twice.",
  ], tasks: [
    { type: 'link', text: "Richest Customer Wealth", url: "https://leetcode.com/problems/richest-customer-wealth/", tag: "Easy" },
    { type: 'link', text: "Matrix Diagonal Sum", url: "https://leetcode.com/problems/matrix-diagonal-sum/", tag: "Easy" },
  ]},
  { n: 11, week: 2, title: "Two Pointers", concept: [
    "Two pointers means two indexes moving through the data, usually one from each end. You used this in Month 1 for Valid Palindrome and Reverse String.",
    "Idea for Squares of a Sorted Array: easy version first: square every number, then sort. That works fine. (Faster version for later: the biggest squares are at the two ends, so fill the answer from the back using two pointers.)",
    "Idea for Sort Array By Parity: evens go first. Easy version: build a new list with the evens, then the odds. Two-pointer version: swap an odd number on the left with an even number on the right.",
  ], tasks: [
    { type: 'link', text: "Squares of a Sorted Array", url: "https://leetcode.com/problems/squares-of-a-sorted-array/", tag: "Easy" },
    { type: 'link', text: "Sort Array By Parity", url: "https://leetcode.com/problems/sort-array-by-parity/", tag: "Easy" },
  ]},
  { n: 12, week: 2, title: "Strings + Sets", concept: [
    "Idea for Ransom Note: can you build the note from the magazine's letters, using each letter once? Count the letters in the magazine, then 'spend' one for each letter in the note. If any count would go below zero, the answer is false.",
    "Idea for Pangram: the sentence must contain every letter a to z at least once. Put the letters into a set and check that the set's size is 26.",
  ], tasks: [
    { type: 'link', text: "Ransom Note", url: "https://leetcode.com/problems/ransom-note/", tag: "Easy" },
    { type: 'link', text: "Check if the Sentence Is Pangram", url: "https://leetcode.com/problems/check-if-the-sentence-is-pangram/", tag: "Easy" },
  ]},
  { n: 13, week: 2, title: "Matrix II", concept: [
    "Idea for Transpose Matrix: the cell at row i, column j moves to row j, column i. If the grid is not square, the new grid has its number of rows and columns swapped.",
    "Idea for Flipping an Image: two steps for each row: reverse the row, then flip every value (0 becomes 1, 1 becomes 0). Do both steps for every row.",
  ], tasks: [
    { type: 'link', text: "Transpose Matrix", url: "https://leetcode.com/problems/transpose-matrix/", tag: "Easy" },
    { type: 'link', text: "Flipping an Image", url: "https://leetcode.com/problems/flipping-an-image/", tag: "Easy" },
  ]},
  { n: 14, week: 2, title: "Week 2 Review + Mock", concept: [
    "Give the cold redo a 20-minute timer today, like a real test. A partial answer is fine; practising under a clock is the point.",
  ], tasks: [
    { type: 'custom', text: "Re-solve one Month 1 problem and one problem from this week that you needed help with, from scratch, no notes." },
    { type: 'custom', text: "Write 3 lines: what made sense this week, and what still feels confusing." },
  ]},

  // ------------------------------------------------------------ WEEK 3
  { n: 15, week: 3, title: "NEW: Linked List Basics", concept: [
    "A linked list is a chain of small boxes. Each box (a node) holds a value and an arrow pointing to the next box. You only keep the first box (the head); to reach any other box you follow the arrows.",
    "An array lets you jump straight to index 5. A linked list makes you walk 5 steps. In return, adding or removing in the middle does not need to shift everything.",
    "The number one linked-list bug: using node.next when node is empty (null/None). Before you write node.next, ask 'could node be null here?'.",
    "Idea for Convert Binary Number in a Linked List to Integer: walk the list once. For each node do: result = result * 2 + node.value. That builds the binary number one bit at a time.",
  ], tasks: [
    { type: 'custom', text: "Build a tiny linked list yourself: a Node with a value and a next pointer, connect three nodes (1 -> 2 -> 3), then print them by walking from the head." },
    { type: 'link', text: "Convert Binary Number in a Linked List to Integer", url: "https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/", tag: "Easy" },
  ]},
  { n: 16, week: 3, title: "Linked Lists II", concept: [
    "Idea for Middle of the Linked List: simplest way: walk once to count the nodes, then walk again to the node at position count // 2. (Faster way for later: one pointer moves 1 step while another moves 2. When the fast one finishes, the slow one is in the middle.)",
    "Idea for Remove Duplicates from Sorted List: duplicates sit next to each other because the list is sorted. At each node, while the next node has the same value, skip it: node.next = node.next.next.",
  ], tasks: [
    { type: 'link', text: "Middle of the Linked List", url: "https://leetcode.com/problems/middle-of-the-linked-list/", tag: "Easy" },
    { type: 'link', text: "Remove Duplicates from Sorted List", url: "https://leetcode.com/problems/remove-duplicates-from-sorted-list/", tag: "Easy" },
  ]},
  { n: 17, week: 3, title: "Reverse a Linked List", concept: [
    "This is the most-asked linked-list question, so it gets a whole day. Go slowly and use paper.",
    "Idea: walk the list while keeping three names: prev (starts empty), curr (starts at the head) and next. At each step: save curr.next as next, point curr.next back at prev, then move prev and curr one step forward. When curr runs out, prev is the new head.",
    "If the pointer moves feel confusing, that is completely normal. Trace it on paper with 3 nodes until each step makes sense, then code it.",
  ], tasks: [
    { type: 'custom', text: "On paper, draw 1 -> 2 -> 3 and redraw the list after every step of the reverse, using the names prev, curr and next." },
    { type: 'link', text: "Reverse Linked List", url: "https://leetcode.com/problems/reverse-linked-list/", tag: "Easy" },
  ]},
  { n: 18, week: 3, title: "Interview Classics", concept: [
    "Idea for Roman to Integer: read left to right and add each symbol's value. One exception: if a symbol is smaller than the one right after it (like I before V), subtract it instead of adding it. Keep a small map of symbol -> value.",
    "Idea for Is Subsequence: walk through the long string with one pointer. Keep a second pointer on the short string; each time the characters match, move the second pointer forward. If it reaches the end, the answer is true.",
  ], tasks: [
    { type: 'link', text: "Roman to Integer", url: "https://leetcode.com/problems/roman-to-integer/", tag: "Easy" },
    { type: 'link', text: "Is Subsequence", url: "https://leetcode.com/problems/is-subsequence/", tag: "Easy" },
  ]},
  { n: 19, week: 3, title: "Stack Again", concept: [
    "Both problems say 'the latest thing cancels the previous one'. That is the signal to use a stack.",
    "Idea for Remove All Adjacent Duplicates: for each character, if it equals the top of the stack, pop it (they cancel out). Otherwise push it. At the end, the stack is your answer.",
    "Idea for Backspace String Compare: build each string with a stack. A normal letter is pushed; a # pops (if the stack is not empty). Compare the two final stacks.",
  ], tasks: [
    { type: 'link', text: "Remove All Adjacent Duplicates In String", url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/", tag: "Easy" },
    { type: 'link', text: "Backspace String Compare", url: "https://leetcode.com/problems/backspace-string-compare/", tag: "Easy" },
  ]},
  { n: 20, week: 3, title: "Stretch Day: Rotate Array (Medium)", concept: [
    "This one is Medium on purpose, and it is fine if you only get a slower version. A working slower version counts. Tick it off.",
    "Easy version (try this first): make a new array of the same size. The element at index i belongs at index (i + k) % n in the new array. Then copy the new array back.",
    "Tip: if k is bigger than the array length, start with k = k % n.",
    "Challenge version (only if you want it): reverse the whole array, then reverse the first k items, then reverse the rest.",
  ], tasks: [
    { type: 'link', text: "Rotate Array", url: "https://leetcode.com/problems/rotate-array/", tag: "Medium" },
  ]},
  { n: 21, week: 3, title: "Week 3 Review + Mock", concept: [
    "Reverse Linked List is the one worth knowing cold. If you can redo it with no notes, you are in good shape.",
  ], tasks: [
    { type: 'custom', text: "Re-solve Reverse Linked List and one other problem from this week that you needed help with, from scratch, no notes." },
    { type: 'custom', text: "Write 3 lines: what made sense this week, and what still feels confusing." },
  ]},

  // ------------------------------------------------------------ WEEK 4
  { n: 22, week: 4, title: "Recursion Warm-Up", concept: [
    "Recursion: a function that calls itself on a smaller version of the problem. It needs a base case (when to stop) and a recursive step. You met it with Fibonacci and Climbing Stairs in Month 1.",
    "Idea for Power of Two: base cases: n <= 0 is false, n == 1 is true. Otherwise n must be even, and then you ask the same question about n / 2.",
    "Idea for N-th Tribonacci Number: exactly like Fibonacci, but each number is the sum of the previous THREE. Starting values: T0 = 0, T1 = 1, T2 = 1. A loop with three variables is fast; plain recursion works for small n.",
  ], tasks: [
    { type: 'link', text: "Power of Two", url: "https://leetcode.com/problems/power-of-two/", tag: "Easy" },
    { type: 'link', text: "N-th Tribonacci Number", url: "https://leetcode.com/problems/n-th-tribonacci-number/", tag: "Easy" },
  ]},
  { n: 23, week: 4, title: "Pattern Printing II (No LeetCode Today)", concept: [
    "Same method as Month 1: for each row, work out (a) how many spaces and (b) how many stars, as a formula of the row number. Write the numbers for 5 rows on paper first, then code.",
    "Hollow shapes: print the star only on the border (first and last row, first and last column) and spaces inside.",
  ], tasks: [
    { type: 'custom', text: "Print an inverted right-angle triangle of stars for N rows." },
    { type: 'custom', text: "Print a hollow square of stars (N x N)." },
    { type: 'custom', text: "Print Floyd's triangle: 1 / 2 3 / 4 5 6 / 7 8 9 10 ..." },
    { type: 'custom', text: "Print a diamond of stars (a pyramid followed by an inverted pyramid)." },
  ]},
  { n: 24, week: 4, title: "Pascal's Triangle", concept: [
    "Pascal's Triangle: each row starts and ends with 1, and every middle number is the sum of the two numbers above it in the previous row.",
    "Idea: build the rows one by one. For each new row, start with a list of 1s, then for each middle position j set row[j] = previous[j-1] + previous[j].",
    "This also appears as a pattern-printing question in company tests.",
  ], tasks: [
    { type: 'link', text: "Pascal's Triangle", url: "https://leetcode.com/problems/pascals-triangle/", tag: "Easy" },
    { type: 'custom', text: "Print Pascal's triangle for n = 5 as a centered pyramid." },
  ]},
  { n: 25, week: 4, title: "Service-Company Classics (No LeetCode Today)", concept: [
    "These short programs keep appearing in first-round tests. Write each one from scratch, then test edge cases (0, 1, negative numbers).",
    "Armstrong number: equals the sum of its digits each raised to the power of the number of digits (153 = 1^3 + 5^3 + 3^3). Use the n % 10 and n // 10 digit tools from Day 3.",
    "Perfect number: equals the sum of its proper divisors (6 = 1 + 2 + 3).",
  ], tasks: [
    { type: 'custom', text: "Check whether a number is an Armstrong number, then print all Armstrong numbers from 1 to 1000." },
    { type: 'custom', text: "Print all perfect numbers up to 1000." },
    { type: 'custom', text: "Find the second largest element of an array in a single pass (no sorting)." },
    { type: 'custom', text: "Print all prime numbers up to N (simple version: a number is prime if nothing from 2 up to its square root divides it)." },
  ]},
  { n: 26, week: 4, title: "Arrays: Interview Favorites", concept: [
    "Idea for Best Time to Buy and Sell Stock: brute force first: try every buy day with every later sell day and keep the best profit. Faster: walk once, remember the lowest price so far, and at each day ask 'what if I sold today?'.",
    "Idea for How Many Numbers Are Smaller Than the Current Number: for each number, count how many other numbers are smaller, using two loops. That is a fully valid answer.",
  ], tasks: [
    { type: 'link', text: "Best Time to Buy and Sell Stock", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", tag: "Easy" },
    { type: 'link', text: "How Many Numbers Are Smaller Than the Current Number", url: "https://leetcode.com/problems/how-many-numbers-are-smaller-than-the-current-number/", tag: "Easy" },
  ]},
  { n: 27, week: 4, title: "Stretch Day: Maximum Subarray (Medium)", concept: [
    "Medium on purpose, and a famous interview question. It is fine if you only get the slow version today.",
    "Slow version: try every start position and every end position, add up the numbers between them, and keep the best sum.",
    "Fast idea (Kadane's algorithm): walk once keeping a 'sum so far'. If the sum so far has dropped below zero it can only hurt you, so drop it and start fresh at the current number; otherwise add the current number. Keep the best sum you ever saw.",
  ], tasks: [
    { type: 'link', text: "Maximum Subarray", url: "https://leetcode.com/problems/maximum-subarray/", tag: "Medium" },
  ]},
  { n: 28, week: 4, title: "Month 2 Wrap-Up", concept: [
    "You have now touched stacks, linked lists and matrices on top of everything from Month 1, and you kept going. Month 3 revisits all of it in mixed practice, with no big new topics.",
  ], tasks: [
    { type: 'link', text: "Attempt the HackerRank 'Problem Solving (Basic)' certification if you have not already (free, timed). Already have it? Re-solve any 3 problems from Months 1-2, cold, instead.", url: "https://www.hackerrank.com/skills-verification/problem_solving_basic", tag: "Certification" },
    { type: 'custom', text: "Write a short Month 2 summary in your repo README: what you learned, and the 3 problems you want to redo." },
  ]},
]
