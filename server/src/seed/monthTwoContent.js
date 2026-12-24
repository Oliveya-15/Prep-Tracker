// MONTH 2 — DSA (28 days, 4 weeks, same format as Month 1).
// Used only once by seedMonthTwo.js (`npm run seed:month2`). After that it lives in MongoDB,
// and you can still edit / add / delete days from inside the app.
//
// Month 2 plan: Linked Lists -> Stack & Queue -> Binary Trees & BST -> Backtracking + 1D DP + review.
// Everything stays at the difficulty TCS / Capgemini / Cognizant / Accenture actually ask (Easy, a few Medium).
// New rule from Month 2: every LeetCode problem is TIMED (35 min). Think out loud, dry-run an example first.

export const dsaWeeksM2 = {
  1: 'Linked Lists',
  2: 'Stack & Queue',
  3: 'Binary Trees & BST',
  4: 'Backtracking, 1D DP + Consolidation',
}

const lc = (text, slug, tag) => ({ type: 'link', text, url: `https://leetcode.com/problems/${slug}/`, tag })
const custom = (text) => ({ type: 'custom', text })

export const dsaDaysM2 = [
  // ------------------------------------------------------------ WEEK 1 — LINKED LISTS
  { n: 1, week: 1, title: 'Linked List — Basics & Traversal', concept: [
    'A linked list is a chain of nodes; each node holds a value and a pointer to the next node. You only ever hold the head — to reach anything else you must walk the chain.',
    'Draw boxes and arrows on paper for EVERY linked list problem. 90% of mistakes are lost pointers, and a drawing shows them instantly.',
  ], tasks: [
    custom('Build a singly linked list class yourself (Node, insert at head, insert at tail, delete a value, print all). No references, 30 minutes.'),
    lc('Middle of the Linked List', 'middle-of-the-linked-list', 'Easy'),
  ]},
  { n: 2, week: 1, title: 'Reversing a Linked List', concept: [
    'Reverse with three pointers: prev, cur, nxt. Loop: save nxt = cur.next, flip cur.next = prev, then move prev = cur and cur = nxt.',
    'Reversal is a building block — palindrome list, reorder list and many harder questions all use it.',
  ], tasks: [
    lc('Reverse Linked List', 'reverse-linked-list', 'Easy'),
    lc('Merge Two Sorted Lists', 'merge-two-sorted-lists', 'Easy'),
  ]},
  { n: 3, week: 1, title: 'Fast & Slow Pointers', concept: [
    'slow moves 1 step, fast moves 2. If fast reaches the end there is no cycle; if fast ever meets slow there is one. When fast is at the end, slow is at the middle.',
  ], tasks: [
    lc('Linked List Cycle', 'linked-list-cycle', 'Easy'),
    lc('Palindrome Linked List', 'palindrome-linked-list', 'Easy'),
  ]},
  { n: 4, week: 1, title: 'Deleting Nodes & the Dummy Node Trick', concept: [
    "A 'dummy' node placed before the head means you never need a special case for deleting the first node. Return dummy.next at the end.",
  ], tasks: [
    lc('Remove Linked List Elements', 'remove-linked-list-elements', 'Easy'),
    lc('Remove Duplicates from Sorted List', 'remove-duplicates-from-sorted-list', 'Easy'),
  ]},
  { n: 5, week: 1, title: 'Linked List — Two Lists & Tricky Deletes', concept: [
    'Two pointers can walk two different lists; when one reaches the end, switch it to the other list head — both then travel the same distance and meet at the intersection.',
  ], tasks: [
    lc('Intersection of Two Linked Lists', 'intersection-of-two-linked-lists', 'Easy'),
    lc('Delete Node in a Linked List', 'delete-node-in-a-linked-list', 'Medium'),
  ]},
  { n: 6, week: 1, title: 'Stretch Day — Medium Linked List', concept: [
    'Remove the Nth node from the END without counting the length: move a fast pointer n steps ahead, then move both until fast reaches the end — slow is just before the node to delete.',
    'Give it the full 30-minute struggle before any hint. Not fully solving it today is fine.',
  ], tasks: [
    lc('Remove Nth Node From End of List', 'remove-nth-node-from-end-of-list', 'Medium'),
  ]},
  { n: 7, week: 1, title: 'Week 1 Review + Timed Mock', concept: [
    'Month 2 rule: every problem is timed to 35 minutes. Restate the problem aloud, draw the list, say the brute force, then code.',
  ], tasks: [
    custom('Re-solve Reverse Linked List and Linked List Cycle cold (no notes, no looking). 35 min per problem, timed.'),
    custom('Push this week to GitHub (folder month2/week1) and write 3 lines: which pointer mistake did you make most?'),
  ]},

  // ------------------------------------------------------------ WEEK 2 — STACK & QUEUE
  { n: 8, week: 2, title: 'Stack — Concept & Implementation', concept: [
    'Stack = Last In, First Out (a pile of plates). Operations: push, pop, peek, isEmpty — all O(1). In Python / JS a plain list works; in Java use ArrayDeque.',
    'Use a stack whenever the most recent unfinished thing must be dealt with first: brackets, undo, backspace, nested things.',
  ], tasks: [
    custom('Implement a stack from scratch with a class (push, pop, peek, is_empty, size) and test it with 5 operations.'),
    lc('Backspace String Compare', 'backspace-string-compare', 'Easy'),
  ]},
  { n: 9, week: 2, title: 'Stack Practice', concept: [
    "Min Stack idea: store each value together with 'the minimum so far' so getMin is O(1). Storing extra info with every pushed item is a common stack trick.",
  ], tasks: [
    lc('Baseball Game', 'baseball-game', 'Easy'),
    lc('Min Stack', 'min-stack', 'Medium'),
  ]},
  { n: 10, week: 2, title: 'Queue — Concept & Implementation', concept: [
    'Queue = First In, First Out (a line at a counter). Operations: enqueue (add at back), dequeue (remove from front). Use collections.deque in Python — a list is slow at the front.',
    'Queues drive BFS (level-by-level search), which you will need for trees later this month.',
  ], tasks: [
    custom('Implement a queue yourself (enqueue, dequeue, peek, is_empty), then implement it again using deque and compare.'),
    lc('Implement Queue using Stacks', 'implement-queue-using-stacks', 'Easy'),
  ]},
  { n: 11, week: 2, title: 'Stacks & Queues — Swapping Roles', concept: [], tasks: [
    lc('Implement Stack using Queues', 'implement-stack-using-queues', 'Easy'),
    lc('Remove All Adjacent Duplicates In String', 'remove-all-adjacent-duplicates-in-string', 'Easy'),
  ]},
  { n: 12, week: 2, title: "Stack for 'Next Greater' Problems", concept: [
    "Monotonic stack: keep the stack in sorted order. For each new element, pop everything smaller than it — those elements just found their 'next greater'. Each item is pushed and popped once, so it is O(n).",
  ], tasks: [
    lc('Next Greater Element I', 'next-greater-element-i', 'Easy'),
    lc('Daily Temperatures', 'daily-temperatures', 'Medium'),
  ]},
  { n: 13, week: 2, title: 'Stack + Strings Mixed', concept: [], tasks: [
    lc('Evaluate Reverse Polish Notation', 'evaluate-reverse-polish-notation', 'Medium'),
    lc('Make The String Great', 'make-the-string-great', 'Easy'),
  ]},
  { n: 14, week: 2, title: 'Week 2 Review + Timed Mock', concept: [], tasks: [
    custom('Re-solve Min Stack and Daily Temperatures cold, 35 min each, timed. Say your approach out loud first.'),
    custom("Push the week (month2/week2) and write one line: for which problems did you realise 'this is a stack' fastest?"),
  ]},

  // ------------------------------------------------------------ WEEK 3 — TREES & BST
  { n: 15, week: 3, title: 'Binary Trees — Concepts & Depth', concept: [
    'A binary tree node has a value, a left child and a right child. Root = top node, leaf = node with no children. Height / depth = number of levels.',
    'Almost every tree problem is recursion: solve for the left subtree, solve for the right subtree, combine the two answers at the current node.',
  ], tasks: [
    custom('On paper, draw the tree for [1, 2, 3, 4, 5] and write its preorder, inorder and postorder by hand.'),
    lc('Maximum Depth of Binary Tree', 'maximum-depth-of-binary-tree', 'Easy'),
  ]},
  { n: 16, week: 3, title: 'Tree Traversals (DFS)', concept: [
    'Preorder: node, left, right. Inorder: left, node, right. Postorder: left, right, node. Only the position of the "visit node" line changes.',
    'Inorder traversal of a Binary Search Tree gives the values in sorted order — remember this, it is used a lot.',
  ], tasks: [
    lc('Binary Tree Inorder Traversal', 'binary-tree-inorder-traversal', 'Easy'),
    lc('Binary Tree Preorder Traversal', 'binary-tree-preorder-traversal', 'Easy'),
  ]},
  { n: 17, week: 3, title: 'Comparing & Flipping Trees', concept: [
    "Two trees are the same if the roots match AND the left subtrees are the same AND the right subtrees are the same — that sentence is almost exactly the code.",
  ], tasks: [
    lc('Same Tree', 'same-tree', 'Easy'),
    lc('Invert Binary Tree', 'invert-binary-tree', 'Easy'),
  ]},
  { n: 18, week: 3, title: 'Symmetry & Root-to-Leaf Paths', concept: [
    'Symmetric = left subtree is a mirror of the right subtree: compare left.left with right.right and left.right with right.left.',
    'Path problems: pass the remaining target down (target - node.val) and check it at the leaf.',
  ], tasks: [
    lc('Symmetric Tree', 'symmetric-tree', 'Easy'),
    lc('Path Sum', 'path-sum', 'Easy'),
  ]},
  { n: 19, week: 3, title: 'BFS — Level Order Traversal', concept: [
    'BFS visits the tree level by level using a QUEUE (the queue you built in Week 2). Loop: take the current level size, pop that many nodes, push their children.',
  ], tasks: [
    lc('Binary Tree Level Order Traversal', 'binary-tree-level-order-traversal', 'Medium'),
    lc('Minimum Depth of Binary Tree', 'minimum-depth-of-binary-tree', 'Easy'),
  ]},
  { n: 20, week: 3, title: 'Binary Search Trees (BST)', concept: [
    'BST rule: everything in the left subtree is smaller than the node, everything in the right is larger. So searching is like binary search — at every node you discard one side.',
  ], tasks: [
    lc('Search in a Binary Search Tree', 'search-in-a-binary-search-tree', 'Easy'),
    lc('Range Sum of BST', 'range-sum-of-bst', 'Easy'),
  ]},
  { n: 21, week: 3, title: 'Week 3 Stretch + Review', concept: [
    'Validate BST trap: checking only node.left < node < node.right is NOT enough. Pass down a (min, max) range that every node must fall inside.',
  ], tasks: [
    lc('Validate Binary Search Tree', 'validate-binary-search-tree', 'Medium'),
    custom('Re-solve Maximum Depth and Level Order Traversal cold, timed 35 min each. Push month2/week3.'),
  ]},

  // ------------------------------------------------------------ WEEK 4 — BACKTRACKING, 1D DP, CONSOLIDATION
  { n: 22, week: 4, title: 'Backtracking — Subsets', concept: [
    'Backtracking = recursion that tries a choice, goes deeper, then UNDOES the choice and tries the next one. Pattern: choose → explore → un-choose.',
    "Before coding, draw the decision tree for [1,2,3] on paper: at each number you either take it or skip it. Open the Dashboard's Pattern Finder → Recursion lesson to watch it animate.",
  ], tasks: [
    custom('Draw the full decision tree of subsets for [1, 2, 3] on paper (all 8 leaves) before you code.'),
    lc('Subsets', 'subsets', 'Medium'),
  ]},
  { n: 23, week: 4, title: 'Backtracking — Permutations', concept: [
    'Permutations = order matters, so at each step you can pick any number not already used. Keep a used[] array (or swap in place) and undo after returning.',
  ], tasks: [
    lc('Permutations', 'permutations', 'Medium'),
  ]},
  { n: 24, week: 4, title: '1D Dynamic Programming — Thinking in Sub-problems', concept: [
    "DP = recursion that remembers answers. Four steps: (1) what does dp[i] mean? (2) how is dp[i] built from earlier values? (3) base cases (4) fill order. You already did this with Fibonacci and Climbing Stairs.",
  ], tasks: [
    custom('Write Fibonacci three ways: plain recursion, recursion + memo (dictionary), bottom-up loop. Compare the speed for n = 35.'),
    lc('Min Cost Climbing Stairs', 'min-cost-climbing-stairs', 'Easy'),
  ]},
  { n: 25, week: 4, title: '1D DP — House Robber', concept: [
    "At each house you choose: rob it (best up to i-2 + this house) or skip it (best up to i-1). dp[i] = max(dp[i-1], dp[i-2] + nums[i]). Only the last two values matter, so you can use two variables.",
  ], tasks: [
    lc('House Robber', 'house-robber', 'Medium'),
  ]},
  { n: 26, week: 4, title: 'Kadane & Greedy on Arrays', concept: [
    "Maximum Subarray (Kadane): at each number decide to extend the previous subarray or start fresh — cur = max(x, cur + x). Open the Pattern Finder's Kadane lesson to watch it.",
    'Buy-and-sell stock: keep the lowest price seen so far and the best profit so far in one pass.',
  ], tasks: [
    lc('Best Time to Buy and Sell Stock', 'best-time-to-buy-and-sell-stock', 'Easy'),
    lc('Maximum Subarray', 'maximum-subarray', 'Medium'),
  ]},
  { n: 27, week: 4, title: 'Cold Mixed Review', concept: [
    "Interview rounds mix topics. Today there is no topic hint: for each problem first say 'which pattern is this?' using the Dashboard's Pattern Finder only if you are truly stuck.",
  ], tasks: [
    custom('Redo one linked list, one stack/queue and one tree problem from this month. All cold, 35 minutes each, timer on.'),
    custom('Redo one Month 1 problem you struggled with (arrays / hashing / sliding window). Cold.'),
  ]},
  { n: 28, week: 4, title: 'Month 2 Wrap-Up', concept: [
    "Two months of daily practice. Month 3 stops adding new topics: mixed practice sets, timed mocks, and re-solving everything you got wrong.",
  ], tasks: [
    custom('Attempt the HackerRank "Problem Solving (Intermediate)" certification (free, real certificate).'),
    custom('Push a final Month 2 commit and write a short summary: your 3 strongest topics and your 3 weakest.'),
  ]},
]
