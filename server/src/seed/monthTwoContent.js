// MONTH 2 — DSA (28 days, 4 weeks). Taken day by day from the "DSA Month 2" PDF:
// Stacks & Queues -> Linked Lists -> Trees & BST -> Matrix, Basic DP & Consolidation.
// 44 LeetCode problems (34 Easy, 10 Medium). Used by seedMonthTwo.js (`npm run seed:month2`).
// After seeding it lives in MongoDB, and you can still edit / add / delete days inside the app.

export const dsaWeeksM2 = {
  1: 'Stacks & Queues',
  2: 'Linked Lists',
  3: 'Trees & Binary Search Trees',
  4: 'Matrix, Basic DP & Consolidation',
}

const lc = (text, slug, tag) => ({ type: 'link', text, url: `https://leetcode.com/problems/${slug}/`, tag })
const custom = (text) => ({ type: 'custom', text })

export const dsaDaysM2 = [
  // ------------------------------------------------------------ WEEK 1 — STACKS & QUEUES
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
  { n: 5, week: 1, title: 'Stacks vs Queues', concept: [
    'Two stacks can behave like a queue: one receives new items, the other hands them out, and moving items between them reverses the order back to the correct one.',
    "These two problems test whether you really understand LIFO vs FIFO. They're a favorite 'explain your thinking' interview question.",
  ], tasks: [
    lc('Implement Queue using Stacks', 'implement-queue-using-stacks', 'Easy'),
    lc('Implement Stack using Queues', 'implement-stack-using-queues', 'Easy'),
  ]},
  { n: 6, week: 1, title: 'Stretch Day: Monotonic Stack', concept: [
    "A 'next greater element' question can be solved in one pass with a stack that keeps its values in order. Each element is pushed once and popped once, so it's O(n).",
    'Start with the brute force (two loops), then ask: which comparisons am I repeating? The stack removes exactly those.',
    'Daily Temperatures is Medium on purpose. Give it the full 25-30 minute struggle before any hint. Partial progress counts.',
  ], tasks: [
    lc('Next Greater Element I', 'next-greater-element-i', 'Easy'),
    lc('Daily Temperatures', 'daily-temperatures', 'Medium'),
  ]},
  { n: 7, week: 1, title: 'Week 1 Review + Mock', concept: [
    'Re-solving a problem days later, cold, with no notes, is the real test of whether you learned it or just followed along.',
    'Every stack/queue problem reduces to one question: what do I need to remember, and in what order will I need it back?',
  ], tasks: [
    custom('Re-solve Min Stack and Backspace String Compare from scratch, no notes.'),
    lc('Timed attempt (25 min): Evaluate Reverse Polish Notation', 'evaluate-reverse-polish-notation', 'Medium'),
    custom('Write 3 lines of reflection: which stack/queue idea clicked, which still feels shaky.'),
  ]},

  // ------------------------------------------------------------ WEEK 2 — LINKED LISTS
  { n: 8, week: 2, title: 'Linked List Basics', concept: [
    'A linked list is a chain of nodes; each node stores a value and a pointer (reference) to the next node. You only hold the head, and everything else is reached by following next.',
    "Unlike an array there's no index jumping: to reach the 5th node you walk 4 steps. In exchange, inserting or deleting at a known node is cheap.",
    'Most linked-list bugs are null bugs. Before writing node.next.value, ask: can node.next be null here?',
  ], tasks: [
    custom('Build a singly linked list yourself: insertAtHead, insertAtTail, deleteByValue, search, length, and a display that prints 1 -> 2 -> 3.'),
    lc("Delete Node in a Linked List (you're given only the node to delete, so think about what you can copy instead)", 'delete-node-in-a-linked-list', 'Easy'),
  ]},
  { n: 9, week: 2, title: 'Reversing a Linked List', concept: [
    'Reversing means flipping every next pointer. Use three pointers (prev, curr, next) and move them forward together. Draw boxes and arrows on paper before coding.',
    'Save curr.next before you overwrite it, otherwise you lose the rest of the list.',
  ], tasks: [
    lc('Reverse Linked List', 'reverse-linked-list', 'Easy'),
    custom('Solve Reverse Linked List a second time using recursion (no loop).'),
    lc('Remove Duplicates from Sorted List', 'remove-duplicates-from-sorted-list', 'Easy'),
  ]},
  { n: 10, week: 2, title: 'Fast & Slow Pointers', concept: [
    'Move one pointer 1 step and another 2 steps at a time. When the fast one reaches the end, the slow one is at the middle.',
    "In a list with a cycle, the fast pointer eventually laps the slow one. If they ever meet, there's a cycle. This is Floyd's cycle detection.",
  ], tasks: [
    lc('Middle of the Linked List', 'middle-of-the-linked-list', 'Easy'),
    lc('Linked List Cycle', 'linked-list-cycle', 'Easy'),
  ]},
  { n: 11, week: 2, title: 'Dummy Node: Merging & Deleting', concept: [
    "A dummy node placed before the head removes the special case of 'what if I need to change the head?'. Build or edit the list after it, then return dummy.next.",
    'Merging two sorted lists is the merge step of merge sort: compare the two front nodes, attach the smaller one, advance that list.',
  ], tasks: [
    lc('Merge Two Sorted Lists', 'merge-two-sorted-lists', 'Easy'),
    lc('Remove Linked List Elements', 'remove-linked-list-elements', 'Easy'),
  ]},
  { n: 12, week: 2, title: 'Combining Techniques', concept: [
    'Palindrome Linked List combines two things you already did: find the middle (fast/slow) and reverse the second half. Plan it in plain English before coding.',
    "For Intersection of Two Linked Lists, first do the simple version (store one list's nodes in a set). Then look for a version that uses no extra memory.",
  ], tasks: [
    lc('Palindrome Linked List', 'palindrome-linked-list', 'Easy'),
    lc('Intersection of Two Linked Lists', 'intersection-of-two-linked-lists', 'Easy'),
  ]},
  { n: 13, week: 2, title: 'Stretch Day: Remove Nth From End', concept: [
    'Use two pointers n steps apart. When the front one reaches the end, the back one is exactly at the node before the one to remove.',
    'Use a dummy node so removing the head needs no special case. This is Medium on purpose, so give it the full struggle first.',
  ], tasks: [
    lc('Remove Nth Node From End of List', 'remove-nth-node-from-end-of-list', 'Medium'),
  ]},
  { n: 14, week: 2, title: 'Week 2 Review + Timed Mock', concept: [
    'Linked-list questions are mostly pointer bookkeeping. If a solution feels confusing, redraw the boxes and arrows after every line.',
  ], tasks: [
    custom('Redo Reverse Linked List and Merge Two Sorted Lists from scratch, no notes.'),
    lc('Timed attempt (30 min): Add Two Numbers', 'add-two-numbers', 'Medium'),
    custom('Write 3 lines of reflection: which pointer trick clicked, which still feels shaky.'),
  ]},

  // ------------------------------------------------------------ WEEK 3 — TREES & BST
  { n: 15, week: 3, title: 'Tree Basics', concept: [
    'A binary tree node has a value, a left child and a right child (either can be null). The top node is the root; nodes with no children are leaves.',
    "Almost every tree solution is recursion with one pattern: the answer for a node = combine the answers for its left and right subtrees. The base case is almost always 'the node is null'.",
    'Draw a small tree first and work the answer by hand. Never start by coding a tree problem.',
  ], tasks: [
    custom('On paper, draw a binary tree with 7 nodes and write its preorder, inorder, postorder and level-order sequences by hand.'),
    lc('Maximum Depth of Binary Tree', 'maximum-depth-of-binary-tree', 'Easy'),
    lc('Invert Binary Tree', 'invert-binary-tree', 'Easy'),
  ]},
  { n: 16, week: 3, title: 'DFS Traversals I', concept: [
    'DFS goes deep before wide. The three orders differ only in when you visit the node: preorder = node, left, right; inorder = left, node, right; postorder = left, right, node.',
    'Recursion uses the call stack for you. An iterative version uses an explicit stack, the same idea from Week 1.',
  ], tasks: [
    lc('Binary Tree Inorder Traversal', 'binary-tree-inorder-traversal', 'Easy'),
    lc('Binary Tree Preorder Traversal', 'binary-tree-preorder-traversal', 'Easy'),
    custom('Redo inorder traversal iteratively using your own stack (no recursion).'),
  ]},
  { n: 17, week: 3, title: 'DFS Traversals II + Comparing Trees', concept: [
    "Postorder visits children first, so it's the natural fit when a node's answer depends on its children's answers.",
    'To compare two trees, compare the roots, then recursively compare left with left and right with right.',
  ], tasks: [
    lc('Binary Tree Postorder Traversal', 'binary-tree-postorder-traversal', 'Easy'),
    lc('Same Tree', 'same-tree', 'Easy'),
  ]},
  { n: 18, week: 3, title: 'BFS: Level Order', concept: [
    'BFS visits a tree level by level using a queue (Week 1 again). Push the root, then repeatedly remove a node and push its children.',
    "To separate levels, note the queue's size at the start of each round and process exactly that many nodes.",
  ], tasks: [
    lc('Binary Tree Level Order Traversal', 'binary-tree-level-order-traversal', 'Medium'),
    lc('Average of Levels in Binary Tree', 'average-of-levels-in-binary-tree', 'Easy'),
  ]},
  { n: 19, week: 3, title: 'Tree Properties', concept: [
    'Symmetric means the left subtree is a mirror of the right: compare left.left with right.right, and left.right with right.left.',
    'For root-to-leaf path problems, pass the remaining target down the recursion and check it when you reach a leaf.',
  ], tasks: [
    lc('Symmetric Tree', 'symmetric-tree', 'Easy'),
    lc('Path Sum', 'path-sum', 'Easy'),
  ]},
  { n: 20, week: 3, title: 'Binary Search Trees', concept: [
    'In a BST every value in the left subtree is smaller than the node and every value in the right subtree is larger. So searching a BST is binary search on a tree.',
    'The inorder traversal of a BST comes out sorted. That one fact solves many BST questions.',
  ], tasks: [
    lc('Search in a Binary Search Tree', 'search-in-a-binary-search-tree', 'Easy'),
    lc('Insert into a Binary Search Tree', 'insert-into-a-binary-search-tree', 'Medium'),
  ]},
  { n: 21, week: 3, title: 'Week 3 Review + Timed Mock', concept: [
    'Validate BST is a classic trap: checking a node only against its direct children is not enough. Give it the full 25-30 minutes before looking for the idea of passing an allowed min/max range down the tree.',
  ], tasks: [
    custom('Redo Maximum Depth of Binary Tree and Level Order Traversal from scratch, no notes.'),
    lc('Timed attempt (30 min): Validate Binary Search Tree', 'validate-binary-search-tree', 'Medium'),
    custom('Write 3 lines of reflection: which tree idea clicked, which still feels shaky.'),
  ]},

  // ------------------------------------------------------------ WEEK 4 — MATRIX, BASIC DP & CONSOLIDATION
  { n: 22, week: 4, title: 'Matrix Basics (2D Arrays)', concept: [
    "A matrix is an array of arrays: grid[row][col]. The outer loop usually walks rows and the inner loop walks columns. Say 'row, column' out loud so you don't swap them.",
    'Not every grid is square. Use rows = len(grid) and cols = len(grid[0]) instead of assuming they are equal.',
    'Diagonals: the main diagonal is grid[i][i] and the anti-diagonal is grid[i][n-1-i]. On odd-sized squares the centre cell is on both.',
  ], tasks: [
    lc('Richest Customer Wealth', 'richest-customer-wealth', 'Easy'),
    lc('Matrix Diagonal Sum', 'matrix-diagonal-sum', 'Easy'),
  ]},
  { n: 23, week: 4, title: 'Matrix: Transpose & Spiral', concept: [
    'Transpose swaps rows and columns: the element at [i][j] goes to [j][i]. For a non-square matrix the new matrix has swapped dimensions.',
    'Spiral traversal: keep four boundaries (top, bottom, left, right), walk one side, then shrink that boundary. Medium, but it is pure bookkeeping with no clever formula.',
  ], tasks: [
    lc('Transpose Matrix', 'transpose-matrix', 'Easy'),
    lc('Spiral Matrix', 'spiral-matrix', 'Medium'),
  ]},
  { n: 24, week: 4, title: 'Intro to Dynamic Programming', concept: [
    "If a recursive solution recomputes the same sub-answer many times (like Fibonacci), store each answer the first time you compute it. That's memoization, the core idea of dynamic programming.",
    'Bottom-up DP does the same with a loop: fill in answers for small inputs first and build up to the one you need. Climbing Stairs from Month 1 was already a DP problem.',
  ], tasks: [
    custom('Write fibonacci(n) with plain recursion and again with memoization. Time both for n = 40 and note the difference.'),
    lc('N-th Tribonacci Number', 'n-th-tribonacci-number', 'Easy'),
    lc('Min Cost Climbing Stairs', 'min-cost-climbing-stairs', 'Easy'),
  ]},
  { n: 25, week: 4, title: 'Arrays with DP Thinking', concept: [
    "Best Time to Buy and Sell Stock: walk the array once, remember the lowest price so far, and at each day ask 'what if I sold today?'.",
    "Maximum Subarray (Kadane's algorithm): at each element choose to extend the current subarray or start fresh here, and keep a running best. This pattern is asked very often.",
  ], tasks: [
    lc('Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock', 'Easy'),
    lc('Maximum Subarray', 'maximum-subarray', 'Medium'),
  ]},
  { n: 26, week: 4, title: 'Service-Company Classics (No LeetCode Today)', concept: [
    'These short programs show up again and again in first-round coding tests. Write each one from scratch in under 10 minutes, then test with edge cases (0, 1, negative numbers, empty input).',
  ], tasks: [
    custom('Print all Armstrong numbers between 1 and 1000.'),
    custom('Find the second largest element of an array in a single pass (no sorting).'),
    custom('Print all prime numbers up to N using the Sieve of Eratosthenes.'),
    custom('Count the frequency of each character in a string and print the counts.'),
  ]},
  { n: 27, week: 4, title: 'Full Timed Mock', concept: [
    'Simulate the real thing: one sitting, a timer, no hints, no switching problems halfway. Partial credit on passed test cases still counts, so a working brute force beats a blank screen.',
  ], tasks: [
    custom('Pick 2 coding questions you have not seen from the TCS NQT sheet and solve them in one sitting: 45-minute timer, no hints.'),
    custom('Write 3 lines: where did your time go (understanding the problem, planning, or coding)?'),
  ]},
  { n: 28, week: 4, title: 'Month 2 Wrap-Up', concept: [
    'You now have the core data-structure basics these interviews test: arrays, strings, hashing, stacks, queues, linked lists, trees, matrices and basic DP. Month 3 is about mixing them under a clock, not learning new ones.',
  ], tasks: [
    { type: 'link', text: "Attempt the HackerRank 'Problem Solving (Intermediate)' certification (free, timed: treat it as a real mock).", url: 'https://www.hackerrank.com/skills-verification/problem_solving_intermediate', tag: 'Certification' },
    custom('Write a short Month 2 summary in your repo README: topics covered, and the 3 problems that still feel shaky.'),
  ]},
]
