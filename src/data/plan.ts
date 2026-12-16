import type { Day, Slot, Track } from './types.ts'

/** Day 1 = Wednesday 16 Dec 2026 (starts at 11 AM; every other day at 10 AM). Change here if you restart the plan. */
export const START_DATE = '2026-12-16'

const L = (track: Track, m: string, title: string, min: number, tasks: string[]): Slot =>
  ({ track, kind: 'learn', m, title, min, tasks })
const R = (track: Track, title: string, min: number, prompt: string, tasks: string[] = []): Slot =>
  ({ track, kind: 'reflect', title, min, prompt, tasks })

const SR: Slot = {
  track: 'review', kind: 'review', title: 'Spaced review (1-3-7-14-30)', min: 30,
  tasks: ['Close notes. Write yesterday’s key ideas from memory, then each due topic’s 3 key ideas (active recall)', 'Open notes, correct what you missed in a different colour', 'Take the review quiz'],
}
const RULE = 'Before solving: write 3 clarifying questions + 2 possible approaches (no jumping to a conclusion)'

// ─────────────────────────────────────────────────────────────────────────────
// Study hours per day (deep-work blocks only; the 20-min warm-up is extra).
// Rises every alternate day: 4 → 8 h by Day 20. Sundays (Days 5, 12, 19, 26, 33, 40, 47) are light.
// Days 46, 48, 49 are review + mock-interview days, Day 50 (Wed 3 Feb 2027) is the final assessment.
// ─────────────────────────────────────────────────────────────────────────────
export const HOURS = [
  4, 4, 4.5, 4.5, 3.5, 5, 5,
  5.5, 5.5, 6, 6, 4, 6.5, 6.5,
  7, 7, 7.5, 7.5, 4, 8, 8,
  8, 8, 8, 8, 4, 8, 8,
  8, 8, 8, 8, 4, 8, 8,
  8, 8, 8, 8, 4, 8, 8,
  8, 8, 8, 8, 4, 7, 7,
  5,
]
export const SUNDAYS = [5, 12, 19, 26, 33, 40, 47]
const REVIEW_DAYS = [46, 48, 49]
export const FINAL_DAY = 50
export const PLAN_DAYS = 50
/** DSA minutes are 30 per unit (one LeetCode problem, or two easy ones). */
const DSA_UNITS: Record<number, number> = {}
for (let d = 1; d <= 45; d++) if (!SUNDAYS.includes(d)) DSA_UNITS[d] = d <= 4 ? 3 : d >= 13 && d <= 16 ? 5 : 4

// ─────────────────────────────────────────────────────────────────────────────
// DSA — NeetCode 150 in Java (roadmap order) + 10 extra hard problems.
// ─────────────────────────────────────────────────────────────────────────────
type Diff = 'E' | 'M' | 'H'
interface Topic { m: string; name: string; learn: string; ps: [number, string, Diff][] }
const DSA_TOPICS: Topic[] = [
  { m: 'dsa-arrays-hashing', name: 'Arrays & hashing', learn: 'Pattern: HashMap/HashSet lookups, counting arrays, prefix products. Revise Big-O of Java collections (ArrayList, HashMap, TreeMap, ArrayDeque, PriorityQueue).', ps: [
    [217, 'Contains Duplicate', 'E'], [242, 'Valid Anagram', 'E'], [1, 'Two Sum', 'E'], [49, 'Group Anagrams', 'M'], [347, 'Top K Frequent Elements', 'M'],
    [271, 'Encode and Decode Strings', 'M'], [238, 'Product of Array Except Self', 'M'], [36, 'Valid Sudoku', 'M'], [128, 'Longest Consecutive Sequence', 'M']] },
  { m: 'dsa-two-pointers', name: 'Two pointers', learn: 'Pattern: opposite-end pointers on sorted input, fast/slow, skip duplicates.', ps: [
    [125, 'Valid Palindrome', 'E'], [167, 'Two Sum II', 'M'], [15, '3Sum', 'M'], [11, 'Container With Most Water', 'M'], [42, 'Trapping Rain Water', 'H']] },
  { m: 'dsa-stack-queue', name: 'Stack', learn: 'Pattern: stack for matching/undo, monotonic stack for "next greater", Deque in Java.', ps: [
    [20, 'Valid Parentheses', 'E'], [155, 'Min Stack', 'M'], [150, 'Evaluate Reverse Polish Notation', 'M'], [22, 'Generate Parentheses', 'M'],
    [739, 'Daily Temperatures', 'M'], [853, 'Car Fleet', 'M'], [84, 'Largest Rectangle in Histogram', 'H']] },
  { m: 'dsa-binary-search', name: 'Binary search', learn: 'Pattern: lo/hi invariants, search on the answer space, rotated arrays.', ps: [
    [704, 'Binary Search', 'E'], [74, 'Search a 2D Matrix', 'M'], [875, 'Koko Eating Bananas', 'M'], [153, 'Find Minimum in Rotated Sorted Array', 'M'],
    [33, 'Search in Rotated Sorted Array', 'M'], [981, 'Time Based Key-Value Store', 'M'], [4, 'Median of Two Sorted Arrays', 'H']] },
  { m: 'dsa-sliding-window', name: 'Sliding window', learn: 'Pattern: grow right, shrink left while invalid; frequency maps; monotonic deque.', ps: [
    [121, 'Best Time to Buy and Sell Stock', 'E'], [3, 'Longest Substring Without Repeating Characters', 'M'], [424, 'Longest Repeating Character Replacement', 'M'],
    [567, 'Permutation in String', 'M'], [76, 'Minimum Window Substring', 'H'], [239, 'Sliding Window Maximum', 'H']] },
  { m: 'dsa-linked-list', name: 'Linked list', learn: 'Pattern: dummy head, reverse in place, fast/slow pointers, merge.', ps: [
    [206, 'Reverse Linked List', 'E'], [21, 'Merge Two Sorted Lists', 'E'], [141, 'Linked List Cycle', 'E'], [143, 'Reorder List', 'M'], [19, 'Remove Nth Node From End of List', 'M'],
    [138, 'Copy List with Random Pointer', 'M'], [2, 'Add Two Numbers', 'M'], [287, 'Find the Duplicate Number', 'M'], [146, 'LRU Cache', 'M'],
    [23, 'Merge k Sorted Lists', 'H'], [25, 'Reverse Nodes in k-Group', 'H']] },
  { m: 'dsa-trees', name: 'Trees', learn: 'Pattern: DFS (pre/in/post), BFS level order, return values up the tree, BST bounds.', ps: [
    [226, 'Invert Binary Tree', 'E'], [104, 'Maximum Depth of Binary Tree', 'E'], [543, 'Diameter of Binary Tree', 'E'], [110, 'Balanced Binary Tree', 'E'],
    [100, 'Same Tree', 'E'], [572, 'Subtree of Another Tree', 'E'], [235, 'Lowest Common Ancestor of a BST', 'M'], [102, 'Binary Tree Level Order Traversal', 'M'],
    [199, 'Binary Tree Right Side View', 'M'], [1448, 'Count Good Nodes in Binary Tree', 'M'], [98, 'Validate Binary Search Tree', 'M'],
    [230, 'Kth Smallest Element in a BST', 'M'], [105, 'Construct Binary Tree from Preorder and Inorder', 'M'], [124, 'Binary Tree Maximum Path Sum', 'H'],
    [297, 'Serialize and Deserialize Binary Tree', 'H']] },
  { m: 'dsa-tries-strings', name: 'Tries', learn: 'Pattern: TrieNode[26] children + end flag; DFS for wildcards; trie + backtracking.', ps: [
    [208, 'Implement Trie', 'M'], [211, 'Design Add and Search Words', 'M'], [212, 'Word Search II', 'H']] },
  { m: 'dsa-heaps', name: 'Heap / priority queue', learn: 'Pattern: PriorityQueue in Java, top-K with a size-K heap, two heaps for the median.', ps: [
    [703, 'Kth Largest Element in a Stream', 'E'], [1046, 'Last Stone Weight', 'E'], [973, 'K Closest Points to Origin', 'M'], [215, 'Kth Largest Element in an Array', 'M'],
    [621, 'Task Scheduler', 'M'], [355, 'Design Twitter', 'M'], [295, 'Find Median from Data Stream', 'H']] },
  { m: 'dsa-backtracking', name: 'Backtracking', learn: 'Pattern: choose → explore → un-choose; skip duplicates after sorting; prune early.', ps: [
    [78, 'Subsets', 'M'], [39, 'Combination Sum', 'M'], [46, 'Permutations', 'M'], [90, 'Subsets II', 'M'], [40, 'Combination Sum II', 'M'],
    [79, 'Word Search', 'M'], [131, 'Palindrome Partitioning', 'M'], [17, 'Letter Combinations of a Phone Number', 'M'], [51, 'N-Queens', 'H']] },
  { m: 'dsa-graphs', name: 'Graphs', learn: 'Pattern: grid DFS/BFS, multi-source BFS, topological sort (Kahn), union-find.', ps: [
    [200, 'Number of Islands', 'M'], [133, 'Clone Graph', 'M'], [695, 'Max Area of Island', 'M'], [417, 'Pacific Atlantic Water Flow', 'M'],
    [130, 'Surrounded Regions', 'M'], [994, 'Rotting Oranges', 'M'], [286, 'Walls and Gates', 'M'], [207, 'Course Schedule', 'M'], [210, 'Course Schedule II', 'M'],
    [684, 'Redundant Connection', 'M'], [323, 'Number of Connected Components', 'M'], [261, 'Graph Valid Tree', 'M'], [127, 'Word Ladder', 'H']] },
  { m: 'dsa-dp-1d', name: '1-D dynamic programming', learn: 'Pattern: define state, recurrence, base case; top-down memo → bottom-up → O(1) space.', ps: [
    [70, 'Climbing Stairs', 'E'], [746, 'Min Cost Climbing Stairs', 'E'], [198, 'House Robber', 'M'], [213, 'House Robber II', 'M'], [5, 'Longest Palindromic Substring', 'M'],
    [647, 'Palindromic Substrings', 'M'], [91, 'Decode Ways', 'M'], [322, 'Coin Change', 'M'], [152, 'Maximum Product Subarray', 'M'], [139, 'Word Break', 'M'],
    [300, 'Longest Increasing Subsequence', 'M'], [416, 'Partition Equal Subset Sum', 'M']] },
  { m: 'dsa-greedy-intervals', name: 'Intervals & greedy', learn: 'Pattern: sort by start/end, merge or count overlaps, min-heap of end times; greedy choice + proof sketch.', ps: [
    [57, 'Insert Interval', 'M'], [56, 'Merge Intervals', 'M'], [435, 'Non-overlapping Intervals', 'M'], [252, 'Meeting Rooms', 'E'], [253, 'Meeting Rooms II', 'M'],
    [1851, 'Minimum Interval to Include Each Query', 'H'], [53, 'Maximum Subarray', 'M'], [55, 'Jump Game', 'M'], [45, 'Jump Game II', 'M'], [134, 'Gas Station', 'M'],
    [846, 'Hand of Straights', 'M'], [1899, 'Merge Triplets to Form Target Triplet', 'M'], [763, 'Partition Labels', 'M'], [678, 'Valid Parenthesis String', 'M']] },
  { m: 'dsa-graphs-adv', name: 'Advanced graphs', learn: 'Pattern: Dijkstra with PriorityQueue, Prim/Kruskal MST, Bellman-Ford with K stops, Hierholzer.', ps: [
    [743, 'Network Delay Time', 'M'], [1584, 'Min Cost to Connect All Points', 'M'], [787, 'Cheapest Flights Within K Stops', 'M'],
    [778, 'Swim in Rising Water', 'H'], [332, 'Reconstruct Itinerary', 'H'], [269, 'Alien Dictionary', 'H']] },
  { m: 'dsa-dp-2d', name: '2-D dynamic programming', learn: 'Pattern: grid DP, two-string DP (LCS/edit distance), knapsack variants, interval DP.', ps: [
    [62, 'Unique Paths', 'M'], [1143, 'Longest Common Subsequence', 'M'], [309, 'Best Time to Buy and Sell Stock with Cooldown', 'M'], [518, 'Coin Change II', 'M'],
    [494, 'Target Sum', 'M'], [97, 'Interleaving String', 'M'], [72, 'Edit Distance', 'M'], [329, 'Longest Increasing Path in a Matrix', 'H'],
    [115, 'Distinct Subsequences', 'H'], [312, 'Burst Balloons', 'H'], [10, 'Regular Expression Matching', 'H']] },
  { m: 'dsa-bits-math', name: 'Bit manipulation, math & geometry', learn: 'Pattern: XOR tricks, n & (n-1), bit shifts in Java (>>> vs >>); matrix rotation/spiral, fast power.', ps: [
    [136, 'Single Number', 'E'], [191, 'Number of 1 Bits', 'E'], [338, 'Counting Bits', 'E'], [190, 'Reverse Bits', 'E'], [268, 'Missing Number', 'E'],
    [371, 'Sum of Two Integers', 'M'], [7, 'Reverse Integer', 'M'], [202, 'Happy Number', 'E'], [66, 'Plus One', 'E'], [48, 'Rotate Image', 'M'],
    [54, 'Spiral Matrix', 'M'], [73, 'Set Matrix Zeroes', 'M'], [50, 'Pow(x, n)', 'M'], [43, 'Multiply Strings', 'M'], [2013, 'Detect Squares', 'M']] },
]

interface Unit { m: string; topic: string; tasks: string[]; units: number }
const TIMED = (after: string): Unit => ({ m: 'mix:dsa', topic: `Timed set: everything up to ${after}`, units: 2,
  tasks: ['Pick 2 unseen mediums from the patterns so far (LeetCode problem list, random order)', '25 minutes each, talk aloud as in an interview, no hints', 'Write: pattern spotted, mistakes, time taken'] })
const HARD = (n: number, name: string, m: string): Unit => ({ m, topic: 'Hard problem', units: 2,
  tasks: [`Solve: ${name} (LC ${n}) — 45 minutes before looking at hints`, 'Write the brute force first, then optimise', 'Write time/space complexity and the key insight in your notes'] })

const dsaUnits: Unit[] = []
for (const t of DSA_TOPICS) {
  const ps = [...t.ps]
  let first = true
  while (ps.length) {
    const [n, name, d] = ps.shift()!
    const solve = [`Solve: ${name} (LC ${n})`]
    if (d === 'E' && ps[0]?.[2] === 'E') { const [n2, name2] = ps.shift()!; solve.push(`Solve: ${name2} (LC ${n2})`) }
    dsaUnits.push({ m: t.m, topic: t.name, units: 1, tasks: first ? [t.learn, ...solve] : solve })
    first = false
  }
  if (t.m === 'dsa-binary-search') dsaUnits.push(TIMED('binary search'))
  if (t.m === 'dsa-trees') dsaUnits.push(TIMED('trees'))
  if (t.m === 'dsa-graphs') dsaUnits.push(TIMED('graphs'))
  if (t.m === 'dsa-dp-2d') dsaUnits.push(TIMED('2-D DP'))
}
dsaUnits.push(HARD(85, 'Maximal Rectangle', 'dsa-dp-2d'), HARD(460, 'LFU Cache', 'dsa-linked-list'),
  HARD(815, 'Bus Routes', 'dsa-graphs'), HARD(1235, 'Maximum Profit in Job Scheduling', 'dsa-dp-1d'))
/** Problems in the plan (for the README). */
export const DSA_PROBLEM_COUNT = DSA_TOPICS.reduce((a, t) => a + t.ps.length, 0) + 4 + 6

/** Takes n units from the DSA queue and groups them into one slot per pattern. */
function takeDsa(n: number): Slot[] {
  const out: Slot[] = []
  let left = n
  while (left > 0) {
    const k = dsaUnits.findIndex(x => x.units <= left)
    if (k < 0) break // queue (nearly) empty: the rest of the day goes to Block 2/3 topics
    const [u] = dsaUnits.splice(k, 1)
    left -= u.units
    const last = out.at(-1)
    if (last && last.m === u.m && u.m !== 'mix:dsa' && !last.title.startsWith('Hard') && u.topic !== 'Hard problem') {
      last.min += u.units * 30
      last.tasks.push(...u.tasks)
    } else out.push({ track: 'dsa', kind: 'learn', m: u.m, title: u.topic === 'Hard problem' ? 'Hard problem (beyond NeetCode 150)' : u.topic.startsWith('Timed') ? u.topic : `DSA: ${u.topic}`, min: u.units * 30, tasks: [RULE, ...u.tasks] })
  }
  for (const s of out) if (s.m !== 'mix:dsa' && !s.title.startsWith('Hard')) s.tasks.push('Note the pattern + time/space complexity for each problem')
  return out
}

// ─────────────────────────────────────────────────────────────────────────────
// Block 2 queue — System design (Alex Xu Vol 1 & 2 + Scaler) and LLD
// (Head First Design Patterns 2nd ed. + LLD problems + case studies from your own work)
// ─────────────────────────────────────────────────────────────────────────────
const XU1 = (ch: number, name: string) => `Alex Xu Vol 1 · Ch ${ch}: ${name}`
const XU2 = (ch: number, name: string) => `Alex Xu Vol 2 · Ch ${ch}: ${name}`
const HF = (ch: number, name: string) => `Head First DP · Ch ${ch}: ${name}`
const READ = 'Read the chapter once, then close the book'
const DRAW = 'Draw the final design from memory (boxes + arrows), then compare with the book'
const SCALER = (n: number, topic: string): Slot => R('sd', `Scaler system design session #${n}`, 60,
  `Watch one Scaler system design recording (${topic}). Write 3 takeaways, 1 thing that differs from Alex Xu, and 1 question you still have.`,
  ['Watch at 1.25× with notes', 'Write takeaways in your own words', 'Add one diagram to your learning notes'])
const CASE = (n: number, what: string, hint: string): Slot => L('lld', 'lld-case-insurance', `Case study #${n} (your experience): ${what}`, 90, [
  `Pick the matching project from your STAR scenarios: ${hint}`,
  'Ask Claude: "Act as an LLD interviewer. Here is a system I built: <your summary>. Ask me 5 clarifying questions, then let me design the classes, then critique my design." Answer every question yourself first',
  'Write requirements → entities → class diagram → key interfaces → core code (C#)',
  'Note which patterns you used and one thing you would design differently today'])

const DESIGN: Slot[] = [
  L('sd', 'sd-fundamentals', XU1(1, 'Scale from zero to millions of users'), 60, [READ, DRAW, 'List the 8 building blocks: stateless web tier, LB, DB replication, cache, CDN, sharding, message queue, multi-DC']),
  L('pat', 'pat-principles', 'Principles: DRY, KISS, YAGNI, SoC, Law of Demeter', 60, ['What DRY really means (knowledge, not text); KISS and YAGNI with one example each from your past code', 'Separation of concerns, "tell, don’t ask", spot a.B().C().D() chains', 'Composition over inheritance: rewrite one inheritance example in C#']),
  L('sd', 'sd-estimation', XU1(2, 'Back-of-the-envelope estimation'), 60, [READ, 'Memorise powers of 2/10, latency numbers, seconds/day, QPS conversions', 'Estimate QPS + storage for an insurance claims platform (claims/day, docs/day)']),
  L('pat', 'pat-solid', 'SOLID in C# (S, O, L, I, D)', 60, ['SRP: split a PolicyService that rates, emails and renders PDFs; OCP: replace a switch with IPremiumRule', 'LSP: Square/Rectangle smell; ISP: split a fat IRepository', 'DIP vs DI with ASP.NET Core — write the C# code']),
  L('sd', 'sd-staff', XU1(3, 'A framework for system design interviews'), 60, [READ, 'Learn the 4 steps: scope → high-level design → deep dive → wrap-up, with time boxes', 'Write your own 1-page checklist you will use in every mock']),
  L('lld', 'lld-solid', 'OOP & the LLD interview structure', 60, ['Encapsulation, abstraction, polymorphism with C# examples', 'LLD interview flow: requirements → entities → relationships → interfaces → code → extensibility', 'Practise on a tiny problem: a parking ticket printer']),
  L('pat', 'pat-behavioral', HF(1, 'Intro to Design Patterns — Strategy'), 60, ['Read chapter 1 (SimUDuck)', 'C# exercise: IFlyBehavior/IQuackBehavior, then IPremiumCalculator per insurance product', 'Write the 3 design principles from the chapter in your own words']),
  L('sd', 'sd-caching', 'Caching deep dive', 60, ['Cache-aside, write-through, write-back; eviction LRU/LFU, TTL', 'Stampede protection, hot keys, CDN', 'Where you would cache in your last product and why']),
  SCALER(1, 'caching or databases'),
  L('sd', 'sd-databases', 'Databases: SQL vs NoSQL, replication, sharding', 60, ['When SQL vs NoSQL', 'Replication (leader/follower, lag), quorum', 'Sharding keys, indexes, isolation anomalies']),
  L('pat', 'pat-behavioral', HF(2, 'Observer'), 60, ['Read chapter 2 (Weather station)', 'C# exercise: IObservable<T>/IObserver<T> and C# events — claim status notifications', 'Memory-leak pitfall: unsubscribe rules']),
  L('sd', 'sd-ratelimit-hashing', XU1(4, 'Design a rate limiter'), 60, [READ, 'Token bucket, leaking bucket, fixed/sliding window — trade-offs', 'Distributed rate limiting with Redis (race conditions, Lua), rules and headers']),
  L('sd', 'sd-api-design', 'API design, idempotency & pagination', 60, ['REST vs gRPC, versioning, cursor pagination', 'Idempotency keys on payments', 'Design the API of your last product properly']),
  L('pat', 'pat-structural', HF(3, 'Decorator'), 60, ['Read chapter 3 (Starbuzz Coffee)', 'C# exercise: CachedPolicyRepository and LoggingPolicyRepository decorating IPolicyRepository', 'Find decorators in .NET: Stream, DelegatingHandler']),
  L('sd', 'sd-ratelimit-hashing', XU1(5, 'Design consistent hashing'), 60, [READ, 'Hash ring, virtual nodes, minimal key movement', 'Where it is used: Dynamo, Cassandra, CDNs, sharded caches']),
  L('lld', 'lld-parking', 'LLD #1: Parking lot', 90, ['Requirements → entities → class diagram', 'Pricing strategy, spot allocation, concurrency', 'Write the core classes in Java or C#']),
  L('sd', 'sd-kv-id', XU1(6, 'Design a key-value store'), 90, [READ, 'CAP choices, partitioning, replication, quorum (N, W, R), vector clocks', 'Failure handling: sloppy quorum, hinted handoff, Merkle trees, gossip', DRAW]),
  L('pat', 'pat-creational', HF(4, 'The Factory pattern (Factory Method + Abstract Factory)'), 90, ['Read chapter 4 (Pizza store)', 'C# exercise: ClaimProcessorFactory per product line; abstract factory for a cloud client family (storage, queue, secrets)', 'Simple Factory vs Factory Method vs Abstract Factory — one sentence each']),
  L('sd', 'sd-kv-id', XU1(7, 'Design a unique ID generator in distributed systems'), 60, [READ, 'UUID vs ticket server vs Twitter Snowflake', 'Clock sync issues; how many IDs per ms per machine']),
  L('sd', 'sd-consistency', 'Distributed consistency: outbox, saga, 2PC, Raft', 60, ['Outbox, saga (orchestration vs choreography), 2PC', 'Raft in 5 minutes, quorums', 'Optimistic concurrency, clock skew']),
  SCALER(2, 'messaging or API design'),
  L('lld', 'lld-lru-ratelimiter', 'LLD #2: LRU cache & rate limiter (Java)', 90, ['Implement LRU (HashMap + doubly linked list) in Java', 'Implement token bucket with a pluggable strategy', 'Discuss thread safety']),
  L('pat', 'pat-creational', HF(5, 'The Singleton pattern'), 60, ['Read chapter 5 (Chocolate factory)', 'C# exercise: Lazy<T> singleton vs AddSingleton in DI; Java double-checked locking', 'When NOT to use Singleton (testing, hidden global state)']),
  L('sd', 'sd-case-url', XU1(8, 'Design a URL shortener'), 60, [READ, 'Base62 vs hash + collision, 301 vs 302', 'Data model, cache, analytics path', DRAW]),
  L('sd', 'sd-messaging', 'Queues & event-driven design', 60, ['Queues vs pub/sub, at-least-once + idempotency', 'Kafka partitions & consumer groups, DLQ, backpressure', 'Event sourcing in one paragraph']),
  L('pat', 'pat-behavioral', HF(6, 'The Command pattern'), 60, ['Read chapter 6 (Remote control)', 'C# exercise: ICommand with Execute/Undo for policy endorsements', 'Map to MediatR requests and job queues']),
  L('sd', 'sd-case-crawler', XU1(9, 'Design a web crawler'), 60, [READ, 'URL frontier (politeness + priority), HTML downloader, DNS cache', 'Dedup (content hash), robots.txt, spider traps', DRAW]),
  L('lld', 'lld-splitwise', 'LLD #3: Splitwise', 90, ['Entities, split strategies, balance sheet', 'Simplify debts', 'Money as decimal / minor units']),
  L('sd', 'sd-case-notify', XU1(10, 'Design a notification system'), 60, [READ, 'Channels (push/SMS/email), device tokens, templates, preferences', 'Queues per channel, retries, DLQ, rate limits, dedup, tracking', DRAW]),
  L('pat', 'pat-structural', HF(7, 'Adapter and Facade'), 60, ['Read chapter 7 (Home theater)', 'C# exercise: adapt a legacy payment client to IPaymentGateway; ClaimSubmissionFacade over 5 services', 'Principle of Least Knowledge — tie back to Law of Demeter']),
  L('sd', 'sd-case-feed', XU1(11, 'Design a news feed system'), 60, [READ, 'Feed publishing vs feed building; fan-out on write vs read, hybrid for celebrities', 'Cache layers, cursor pagination', DRAW]),
  CASE(1, 'claims lifecycle', 'the claims / policy workflow you built (states, approvals, audit)'),
  L('sd', 'sd-case-chat', XU1(12, 'Design a chat system'), 90, [READ, 'WebSocket vs long polling, stateful chat servers, service discovery', 'Message IDs/ordering, KV storage, online presence, group fan-out', DRAW]),
  L('pat', 'hf-template-iterator', HF(8, 'The Template Method pattern'), 60, ['Read chapter 8 (Coffee and tea)', 'C# exercise: abstract ClaimImporter with ImportAsync() template + hooks for CSV/XML/API', 'Hollywood Principle; Template Method vs Strategy']),
  SCALER(3, 'chat, feed or notification'),
  L('sd', 'sd-case-autocomplete', XU1(13, 'Design a search autocomplete system'), 60, [READ, 'Trie with cached top-k at each node, data gathering service, sampling', 'Sharding the trie, filter layer', DRAW]),
  L('lld', 'lld-concurrency', 'Concurrency in Java & C#', 60, ['Races, deadlocks, CAS; producer-consumer in Java and C#', 'ConcurrentHashMap, BlockingQueue / Channel<T>, SemaphoreSlim', 'Deadlock example + fix by lock ordering']),
  L('pat', 'hf-template-iterator', HF(9, 'The Iterator and Composite patterns'), 90, ['Read chapter 9 (Diner menus)', 'C# exercise: IEnumerable/yield as Iterator; Composite for policy → coverages → riders pricing tree', 'Transparency vs safety in Composite']),
  L('sd', 'sd-case-video-drive', XU1(14, 'Design YouTube'), 90, [READ, 'Upload flow with pre-signed URLs, transcoding DAG, CDN cost optimisation', 'Streaming protocols, error handling', DRAW]),
  L('sd', 'sd-case-video-drive', XU1(15, 'Design Google Drive'), 60, [READ, 'Block servers, delta sync, compression, metadata DB, notification service (long polling)', 'Conflict resolution and storage savings', DRAW]),
  L('lld', 'lld-elevator-vending', 'LLD #4: Elevator system', 90, ['Requirements: N elevators, requests, directions', 'State pattern for the car, scheduling strategy (SCAN/LOOK)', 'Core classes + concurrency in Java or C#']),
  L('pat', 'pat-behavioral', HF(10, 'The State pattern'), 60, ['Read chapter 10 (Gumball machine)', 'C# exercise: claim lifecycle as State classes (Submitted → Assessed → Approved/Rejected → Paid)', 'State vs Strategy — who switches?']),
  L('sd', 'sd-staff', XU1(16, 'The learning continues') + ' + Staff-level thinking', 60, ['Skim chapter 16 reading list; pick 3 real-world architecture articles to read later', 'Drive requirements & non-goals; trade-off statements; evolution at 10×', 'Build vs buy, strangler fig migrations']),
  L('sd', 'sd-observability', 'Reliability & observability', 60, ['SLI/SLO/SLA, error budgets, golden signals', 'Circuit breaker, retries with jitter, bulkheads', 'OpenTelemetry tracing']),
  L('sd', 'sd-microservices', 'Microservices & cloud design patterns', 90, ['Decomposition by business capability / bounded context; database per service', 'API gateway, BFF, service discovery, sidecar / service mesh', 'Saga, outbox, CQRS, strangler fig, circuit breaker, bulkhead — when each fits (Azure Architecture Center patterns)']),
  L('pat', 'pat-structural', HF(11, 'The Proxy pattern'), 60, ['Read chapter 11 (remote/virtual/protection proxies)', 'C# exercise: lazy-loading document proxy + authorization proxy; DispatchProxy', 'Proxy vs Decorator']),
  L('lld', 'lld-booking', 'LLD #5: Movie ticket booking', 90, ['Entities: theatre, show, seat, booking, payment', 'Seat locking with expiry; concurrency on the same seat', 'Core classes + the patterns you used']),
  L('sd', 'sd-case-insurance', 'Design: insurance claims & payments platform (your domain)', 90, ['Claim state machine and audit', 'Idempotent payouts, ledger, reconciliation', 'Documents via SAS, async fraud scoring, multi-tenancy']),
  L('pat', 'hf-compound', HF(12, 'Compound patterns (MVC)'), 60, ['Read chapter 12 (Duck simulator + MVC)', 'Spot Observer + Strategy + Composite inside MVC / ASP.NET Core MVC', 'Draw how a request flows through ASP.NET Core MVC']),
  SCALER(4, 'any case study you have not watched'),
  CASE(2, 'premium rating / rules engine', 'premium calculation, underwriting rules or pricing logic you worked on'),
  L('pat', 'hf-compound', HF(13, 'Patterns in the real world') + ' + leftover patterns', 60, ['Read chapter 13 and the appendix (Bridge, Builder, Chain of Responsibility, Flyweight, Mediator, Memento, Prototype, Visitor)', 'C# exercise: Builder for an InsurancePolicy with optional riders; Chain of Responsibility for claim validation', 'Anti-patterns: when a pattern makes code worse']),
  // ── Vol 2 ──
  L('sd', 'sd-v2-geo', XU2(1, 'Proximity service'), 90, [READ, 'Geohash vs quadtree vs Google S2; fixed vs evenly distributed grids', 'Read-heavy scaling: replicas, caching geohash → business IDs', DRAW]),
  L('sd', 'sd-v2-geo', XU2(2, 'Nearby friends'), 60, [READ, 'WebSocket servers + Redis pub/sub channel per user, location cache with TTL', 'Scaling pub/sub with consistent hashing', DRAW]),
  L('lld', 'lld-elevator-vending', 'LLD #6: Vending machine & ATM (State pattern)', 60, ['States: idle, has-money, dispensing, out-of-stock', 'ATM: card, PIN, cash dispenser chain (Chain of Responsibility for notes)', 'Core classes in C#']),
  L('sd', 'sd-v2-geo', XU2(3, 'Google Maps'), 90, [READ, 'Map tiles, routing tiles, hierarchical routing, ETA service', 'Location update ingestion via Kafka, navigation adaptation', DRAW]),
  L('sd', 'sd-v2-mq-metrics', XU2(4, 'Distributed message queue'), 90, [READ, 'Partitions, segments, consumer groups, offsets, replicas + ISR, ack levels', 'Delivery semantics: at-most/at-least/exactly once', DRAW]),
  L('lld', 'lld-games', 'LLD #7: Snake & Ladder, Tic-tac-toe, Chess', 90, ['Snake & Ladder: board, dice strategy, players, turns', 'Tic-tac-toe: winner check in O(1); Chess: piece hierarchy + move validation', 'Pick one and write full code']),
  L('sd', 'sd-v2-mq-metrics', XU2(5, 'Metrics monitoring and alerting system'), 60, [READ, 'Pull vs push collection, time-series DB, downsampling, alert manager', 'Compare with Azure Monitor / Prometheus + Grafana', DRAW]),
  L('sd', 'sd-v2-ads-hotel', XU2(6, 'Ad click event aggregation'), 90, [READ, 'Lambda vs Kappa, tumbling/sliding windows, watermarks', 'Exactly-once with Kafka + checkpoints, reconciliation', DRAW]),
  SCALER(5, 'a Vol 2-style problem (geo, queue or aggregation)'),
  L('lld', 'lld-logger-pubsub', 'LLD #8: Logger framework & pub-sub system', 90, ['Logger: levels, appenders, formatters (Chain of Responsibility + Strategy), thread safety', 'Pub-sub: topics, subscribers, delivery guarantees (Observer)', 'Core classes in Java or C#']),
  L('sd', 'sd-v2-ads-hotel', XU2(7, 'Hotel reservation system'), 60, [READ, 'Room-type inventory, idempotent reservation, concurrency (optimistic locking / constraints)', 'Microservices data consistency: saga', DRAW]),
  L('sd', 'sd-v2-email-s3', XU2(8, 'Distributed email service'), 60, [READ, 'SMTP/IMAP, metadata DB (Bigtable-style), search, deliverability (SPF/DKIM/DMARC)', 'Scalability and availability choices', DRAW]),
  L('lld', 'lld-booking', 'LLD #9: Library or hotel management', 90, ['Pick one: library (books, members, loans, fines) or hotel (rooms, bookings, billing)', 'Class diagram + key flows', 'Code the booking/loan flow with concurrency in mind']),
  L('sd', 'sd-v2-email-s3', XU2(9, 'S3-like object storage'), 90, [READ, 'Data store vs metadata store, placement service, erasure coding vs replication', 'Multipart upload, versioning, garbage collection', DRAW]),
  L('sd', 'sd-v2-leaderboard', XU2(10, 'Real-time gaming leaderboard'), 60, [READ, 'Redis sorted sets (ZADD/ZREVRANGE), sharding beyond one node', 'NoSQL alternative and tie-breaking', DRAW]),
  CASE(3, 'document ingestion pipeline', 'document upload / OCR / processing or an integration pipeline you built'),
  L('sd', 'sd-v2-payment-wallet', XU2(11, 'Payment system'), 90, [READ, 'Pay-in/pay-out flow, PSP integration, ledger (double-entry), wallet', 'Idempotency, retries, reconciliation, exactly-once illusions', DRAW]),
  L('sd', 'sd-v2-payment-wallet', XU2(12, 'Digital wallet'), 60, [READ, 'Balance transfer at 1M TPS: distributed transactions (2PC, TC/C, saga) vs event sourcing', 'Reproducibility and audit', DRAW]),
  SCALER(6, 'any remaining session'),
  L('sd', 'sd-v2-exchange', XU2(13, 'Stock exchange'), 90, [READ, 'Order book, matching engine, sequencer, market data publisher', 'Low-latency design: single host, mmap, event sourcing; fairness', DRAW]),
  L('sd', 'sd-staff', 'Write a design doc + ADR', 60, ['1-page design doc for one of your AI projects: context, goals/non-goals, options, decision, risks, rollout', 'Add an ADR for one key decision']),
  L('lld', 'mix:lld', 'LLD from memory: parking lot or Splitwise in 40 min', 60, ['Redo one LLD case without notes in 40 minutes', 'Compare with your earlier version']),
]

// ─────────────────────────────────────────────────────────────────────────────
// Block 3 queue — Azure, AWS, .NET, React, AI (agents, MCP, RAG, projects), behavioural, English, EQ, courses
// ─────────────────────────────────────────────────────────────────────────────
const OTHER: Slot[] = [
  R('beh', 'High-impact scenario #1 (STAR)', 30, 'Write your most impactful project from your last role in STAR form. Quantify the result. (This feeds LLD case study #1.)', ['Situation & task in 3 lines', 'Your actions (use "I")', 'Result with numbers']),
  L('az', 'az900-concepts', 'AZ-900: Cloud concepts', 60, ['MS Learn AZ-900 path, part 1: cloud concepts', 'Shared responsibility, IaaS/PaaS/SaaS, CapEx vs OpEx', 'Make a one-page summary']),
  R('eng', 'English: 2-minute self-introduction', 30, 'Write your 2-minute "Tell me about yourself" (present → past → why next role). Then record it once on your phone.', ['Draft', 'Read aloud', 'Record and note 2 improvements']),
  L('net', 'net-runtime', '.NET runtime: CLR, GC, memory', 60, ['GC generations, LOH, Server vs Workstation GC', 'Value vs reference types, boxing, Span<T>', 'IDisposable patterns and common memory leaks']),
  L('eq', 'eq-resilience', 'Anger & impulsiveness: STOP technique', 30, ['Learn STOP (Stop, Take a breath, Observe, Proceed)', 'List your top 3 anger triggers', 'Decide your personal "pause signal"']),
  R('beh', 'High-impact scenario #2 (STAR)', 30, 'Your second high-impact scenario: a production incident or hard technical problem you solved. STAR with numbers. (This feeds LLD case study #2.)'),
  L('az', 'az900-services', 'AZ-900: compute & networking', 60, ['Regions, region pairs, availability zones, resource hierarchy', 'VMs, App Service, Functions, containers', 'VNet, VPN Gateway, ExpressRoute, DNS']),
  L('react', 'react-fundamentals', 'React: components, props, state', 30, ['react.dev "Learn" — Describing the UI + Adding interactivity', 'Build a counter with useState (use the updater form)']),
  R('eng', 'English: explain your last project in 90 seconds', 30, 'Write a 90-second explanation of your last product (domain, architecture, your role, impact) in simple English.', ['Draft', 'Remove regional phrases ("do the needful", "revert")', 'Record once']),
  L('net', 'net-async', 'async/await deep dive', 60, ['How await works (state machine, continuations)', 'Deadlocks with .Result, ConfigureAwait, async void', 'Task.WhenAll, ValueTask, CancellationToken']),
  R('beh', 'High-impact scenario #3 (STAR)', 30, 'Third scenario: a time you led people or influenced a decision without authority. STAR with numbers. (This feeds LLD case study #3.)'),
  L('ai', 'ai-llm-basics', 'LLM basics: tokens & prompting', 30, ['Tokens, context window, temperature', 'System prompt, few-shot, structured output']),
  L('react', 'react-fundamentals', 'React: effects, lists, forms', 60, ['useEffect + cleanup, keys in lists, controlled inputs', 'Build a small To-do app with add/complete/filter']),
  R('beh', 'High-impact scenario #4 (STAR)', 30, 'Fourth scenario: a failure or mistake, what you learned, and what you changed afterwards.'),
  L('ai', 'ai-llm-basics', 'LLM basics: embeddings & hallucination', 60, ['Embeddings and cosine similarity', 'Why models hallucinate; grounding', 'Try 3 prompts with and without examples; compare']),
  R('proj', 'Zeux Innovation Master Class — session', 60, 'Watch one Zeux master class session. Write 3 key takeaways and 1 idea you will apply in your projects or interviews.'),
  L('az', 'az900-services', 'AZ-900: storage & identity', 60, ['Storage accounts, tiers (hot/cool/cold/archive), redundancy (LRS/ZRS/GRS)', 'Microsoft Entra ID, MFA, Conditional Access', 'Practice 15 AZ-900 questions']),
  L('eng', 'eng-communication', 'English: common mistakes', 30, ['Tenses for experience ("I have worked … for")', 'Articles a/an/the', 'Replace 5 regional phrases you use']),
  L('net', 'net-aspnetcore', 'ASP.NET Core internals', 60, ['Middleware pipeline order, DI lifetimes, captive dependencies', 'Options pattern, IHttpClientFactory, BackgroundService', 'Health checks, ProblemDetails']),
  R('beh', 'Revise previous interview preparations', 60, 'Go through your old interview notes. List: 5 questions you were asked before, which you answered badly, and a better answer for each.'),
  L('ai', 'ai-azure-openai', 'Azure OpenAI essentials', 60, ['Create an Azure OpenAI resource and deploy a chat + embedding model (Azure AI Foundry)', 'Call it from a .NET console app with managed identity or key', 'Note TPM quota, 429 handling, content filters']),
  L('aws', 'aws-compute', 'AWS: global infra & Azure ↔ AWS map', 30, ['Regions, AZs, edge locations', 'Make a 2-column Azure ↔ AWS service map (compute, storage, data, messaging, identity, network)', 'Keep it in your learning notes']),
  L('net', 'net-efcore', 'EF Core performance', 60, ['N+1, Include vs projection, AsNoTracking', 'Concurrency tokens, ExecuteUpdate/Delete', 'IQueryable vs IEnumerable pitfalls']),
  L('eq', 'eq-resilience', 'Focus: deep work rules', 30, ['Write your 5 deep-work rules (phone away, one tab, 50/10)', 'Count distractions in your next study block']),
  L('ai', 'ai-semantic-kernel', 'Semantic Kernel: kernel, plugins, function calling', 60, ['Create a Kernel with Azure OpenAI chat completion', 'Write a plugin with 2 [KernelFunction]s (e.g. GetPolicyStatus)', 'Enable FunctionChoiceBehavior.Auto() and watch it call your function']),
  L('az', 'az-cosmosdb', 'Azure Cosmos DB fundamentals', 60, ['Partition keys, RUs, point reads vs queries', 'Consistency levels, change feed', 'Model a "Policy + Claims" container and pick a partition key']),
  L('eng', 'eng-communication', 'English: signposting & clarity', 30, ['Practise "First… then… finally…" while explaining Cosmos DB partitioning aloud', 'Replace fillers with pauses']),
  L('react', 'react-advanced', 'React rendering & performance', 60, ['When components re-render; React.memo, useMemo, useCallback', 'Context pitfalls', 'Profile your To-do app with React DevTools']),
  L('ai', 'ai-semantic-kernel', 'Project 1 kickoff: Policy Q&A assistant', 60, ['Create repo "policy-qa-agent" (.NET + Semantic Kernel + Azure OpenAI)', 'Write README: problem, architecture sketch, scope', 'Console chat loop with ChatHistory working']),
  L('net', 'net-architecture', 'Clean architecture & DDD', 60, ['Dependency rule, layers', 'Aggregates, value objects, bounded contexts (Policy vs Claims)', 'Modular monolith vs microservices']),
  L('aws', 'aws-compute', 'AWS compute: EC2, Auto Scaling, ECS/Fargate', 30, ['EC2 purchase options (on-demand, reserved, spot)', 'Auto Scaling group behind an ALB across AZs', 'ECS on Fargate vs Azure Container Apps']),
  L('ai', 'ai-rag', 'RAG fundamentals', 60, ['Chunking, embeddings, vector + hybrid search, re-ranking', 'Azure AI Search vs Cosmos DB vector search', 'Security trimming']),
  L('az', 'az900-governance', 'AZ-900: security, governance, cost', 60, ['RBAC vs Azure Policy, locks, tags', 'Zero Trust, defense in depth, Defender for Cloud', 'Pricing vs TCO calculator, Cost Management']),
  L('eng', 'eng-communication', 'English: clarifying questions', 30, ['Write 10 clarifying questions you would ask in a design interview', 'Say them aloud']),
  L('ai', 'ai-rag', 'Project 1: ingestion pipeline', 60, ['Chunk 3–5 sample policy documents (PDF/markdown)', 'Generate embeddings and store in a vector index', 'Test retrieval for 5 questions']),
  L('ai', 'ai-rag-search', 'Azure AI Search for RAG: index & vectors', 30, ['Create a search index with a vector field and metadata fields', 'Load your Project 1 chunks into it', 'Run a pure vector query and a keyword query; compare']),
  L('react', 'react-advanced', 'React: code splitting & concurrency', 60, ['React.lazy + Suspense', 'useTransition, automatic batching', 'Virtualised lists — when and why']),
  L('ai', 'ai-agents', 'Agent patterns', 60, ['Agent loop, ReAct, tool use, memory', 'Single vs multi-agent; workflows vs agents', 'Prompt injection and human-in-the-loop']),
  L('aws', 'aws-dynamodb', 'DynamoDB: tables, keys, capacity', 30, ['Partition key vs partition + sort key', 'Query vs Scan; item size limit', 'On-demand vs provisioned — compare with Cosmos DB RU/s']),
  L('net', 'net-modern', 'Modern C# & performance', 60, ['Records, pattern matching, primary constructors', 'Span/ArrayPool, System.Text.Json source gen', 'Write one BenchmarkDotNet benchmark']),
  L('ai', 'ai-semantic-kernel', 'Project 1: grounded chat with function calling', 60, ['Add a retrieval plugin to the kernel', 'Answer with citations to the source chunk', 'Add a function filter that logs every tool call']),
  L('beh', 'beh-leadership', 'Your "why did you leave" answer', 60, ['Write a calm, honest 30-second answer (no blame)', 'Practise it aloud 5 times', 'Prepare conflict and mentoring examples']),
  L('az', 'az-arch', 'Azure architecture building blocks', 60, ['Service Bus vs Event Grid vs Event Hubs', 'Functions/Durable Functions, Container Apps vs AKS, APIM', 'Key Vault + Managed Identity, Front Door, Private Endpoints']),
  L('eq', 'eq-resilience', 'Confidence: evidence log', 30, ['Write 10 things you have already done well in your career', 'Add 1 new win from this week']),
  L('ai', 'ai-rag', 'Project 1: finish, README, push', 60, ['Add 5 evaluation questions with expected answers', 'README with architecture diagram and how to run', 'Push to GitHub']),
  L('aws', 'aws-dynamodb', 'DynamoDB: GSI, LSI, consistency', 30, ['GSI vs LSI rules', 'Eventual vs strong reads', 'Hot partitions and how to avoid them']),
  L('ai', 'ai-mcp', 'MCP concepts', 60, ['Read modelcontextprotocol.io: architecture, host/client/server', 'Tools vs resources vs prompts; stdio vs Streamable HTTP', 'Lifecycle: initialize → initialized → calls']),
  L('az', 'az-cosmosdb', 'Cosmos DB deep dive: claims data model', 60, ['Design containers for policies, claims, documents', 'Pick partition keys and estimate RUs', 'Change feed → read models']),
  L('eng', 'eng-communication', 'English: answer endings', 30, ['Practise closing each answer with a one-line result', 'Record 3 answers; count fillers']),
  L('react', 'react-patterns', 'React patterns & data fetching', 60, ['Custom hooks, compound components', 'TanStack Query basics, race conditions', 'Typing props with TypeScript']),
  L('ai', 'ai-mcp-csharp', 'Project 2 kickoff: MCP server in C#', 60, ['dotnet new console; add ModelContextProtocol + Microsoft.Extensions.Hosting', 'AddMcpServer().WithStdioServerTransport().WithToolsFromAssembly()', 'One [McpServerTool] "GetPolicy(policyNumber)" with fake data']),
  L('aws', 'aws-dynamodb', 'DynamoDB: single-table design for claims', 30, ['List access patterns for policies + claims', 'Design PK/SK and one GSI', 'Compare with your Cosmos DB model']),
  L('net', 'net-runtime', '.NET runtime: interview-depth revision', 60, ['Explain GC to a junior in 2 minutes (aloud)', 'Diagnose a memory leak: dotnet-counters, dotnet-dump', 'Native AOT trade-offs']),
  L('ai', 'ai-mcp-csharp', 'Project 2: claims tools', 60, ['Add tools: SearchClaims, GetClaimStatus, ListRequiredDocuments', 'Test with MCP Inspector', 'Logs go to stderr only']),
  R('proj', 'Zeux Innovation Master Class — session', 60, 'Watch one Zeux master class session. Write 3 key takeaways and how one idea could become a feature in your AI projects.'),
  L('ai', 'ai-mcp', 'Project 2: resources, prompts, real host', 60, ['Add a resource (policy document) and a prompt ("summarise claim")', 'Connect the server to VS Code or Claude Desktop', 'Run 3 real conversations that use your tools']),
  L('az', 'az-waf', 'Azure Well-Architected Framework', 60, ['Five pillars with one design decision each', 'RTO/RPO, active-active vs active-passive', 'IaC with Bicep — read one sample']),
  L('aws', 'aws-compute', 'AWS Lambda deep dive', 30, ['Triggers, 15-min limit, cold starts', 'Reserved vs provisioned concurrency', 'Lambda vs Azure Functions']),
  L('beh', 'beh-leadership', 'Leadership stories', 60, ['Prepare: conflict, mentoring, influence without authority, ambiguity', 'One story each, 2 minutes, aloud']),
  L('react', 'react-advanced', 'React: build a mini dashboard', 60, ['Build a claims dashboard UI (list + filter + detail)', 'Memoise where it actually helps; measure']),
  L('ai', 'ai-agents', 'Multi-agent orchestration', 60, ['Sequential, concurrent, handoff, group chat patterns', 'SK ChatCompletionAgent; read about Microsoft Agent Framework', 'Design doc: claims triage with 3 agents']),
  L('eq', 'eq-resilience', 'Consistency check-in', 30, ['Review your streak and habit points', 'Apply "never miss twice" to one weak habit']),
  L('net', 'net-architecture', 'CQRS, events, microservices in .NET', 60, ['CQRS read models, domain vs integration events', 'Outbox in .NET', 'When not to use microservices']),
  L('ai', 'ai-agents', 'Project 3 kickoff: claims triage agents', 60, ['Create repo "claims-triage-agents"', 'Agent 1: intake (extract fields), Agent 2: policy checker, Agent 3: reviewer', 'Run them sequentially on 3 sample claims']),
  L('aws', 'aws-dynamodb', 'DynamoDB: streams, TTL, transactions, DAX', 30, ['Streams → Lambda vs Cosmos DB change feed', 'TTL for expiring data, transactions, DAX', 'One-page DynamoDB vs Cosmos DB comparison']),
  R('beh', 'Mock behavioural: record yourself', 60, 'Record answers to: tell me about yourself, why did you leave, biggest impact, a conflict. Watch them back and write 3 improvements.'),
  L('ai', 'ai-mcp-csharp', 'Project 3: agents call your MCP server', 60, ['Connect SK agents to your C# MCP server tools', 'Add an approval step before any "write" tool', 'Log tokens and tool calls']),
  L('eng', 'eng-communication', 'English: mock self-intro v2', 30, ['Re-record your 2-minute intro', 'Compare with your first recording']),
  L('az', 'mix:az', 'AZ-900 practice test', 60, ['Full practice assessment on MS Learn', 'Review every wrong answer', 'Note your score — you book the exam yourself when ready']),
  L('ai', 'ai-eval-safety', 'Evals, guardrails, cost', 60, ['Build an eval set (10 cases) for Project 1 or 3', 'Guardrails and Responsible AI principles', 'Estimate monthly cost for 10k conversations']),
  L('react', 'react-patterns', 'React: tests & error handling', 60, ['React Testing Library test for your dashboard', 'Error boundary for the detail view']),
  L('aws', 'aws-s3', 'AWS S3: classes, lifecycle, consistency', 30, ['Storage classes and lifecycle rules', 'Strong consistency, versioning, durability', 'Map to Azure Blob tiers']),
  L('ai', 'ai-agents', 'Project 3: finish & demo', 60, ['README + architecture diagram', 'Record a 2-minute demo video', 'Push to GitHub']),
  R('proj', 'Portfolio polish', 30, 'Update the READMEs of your AI projects: problem, architecture, what you learned, demo link. List what is still missing.'),
  L('net', 'net-modern', '.NET: performance interview questions', 60, ['Answer aloud: GC, async, LINQ costs, allocations', 'One BenchmarkDotNet comparison (string concat vs StringBuilder)']),
  L('ai', 'ai-claude-101', 'Claude 101 course', 60, ['Complete the Claude 101 course modules', 'Practise prompt structure with XML tags', 'Compare tool use in the Claude API vs Semantic Kernel']),
  L('aws', 'aws-s3', 'AWS S3: security, presigned URLs, events', 30, ['Block Public Access, bucket policies', 'Presigned URLs vs Azure SAS', 'S3 events → Lambda/SQS']),
  L('beh', 'beh-star', 'STAR polish', 30, ['Turn your 4 scenarios into 6–8 stories mapped to themes', 'Trim each to 2 minutes']),
  L('ai', 'ai-claude-sdk', 'Claude Agent SDK: first agent', 30, ['Read the Agent SDK overview (code.claude.com/docs/en/agent-sdk)', 'Install the SDK and run query() with a simple prompt', 'Note how it differs from Semantic Kernel']),
  L('az', 'az-arch', 'Design: Azure architecture for an insurance SaaS', 60, ['Draw it: Front Door, APIM, Container Apps, Service Bus, Cosmos DB, AI Search, Key Vault', 'Explain identity, networking, DR']),
  L('ai', 'ai-mcp-csharp', 'MCP over HTTP + deploy', 60, ['ModelContextProtocol.AspNetCore: WithHttpTransport() + MapMcp()', 'Containerise and deploy to Azure Container Apps', 'Add Entra ID auth notes to README']),
  L('eng', 'eng-communication', 'English: explain Project 3 in 2 minutes', 30, ['Problem → architecture → your decisions → result', 'Record once, cut fillers']),
  L('react', 'react-advanced', 'React: interview Q&A', 60, ['Answer aloud: reconciliation, keys, memoisation, effects', 'Server Components in one paragraph']),
  L('aws', 'aws-messaging', 'AWS messaging: SQS, SNS, EventBridge, Kinesis', 60, ['SQS visibility timeout, DLQ, Standard vs FIFO', 'SNS fan-out, EventBridge rules, Kinesis', 'Map each to Service Bus / Event Grid / Event Hubs']),
  L('ai', 'ai-claude-sdk', 'Claude Agent SDK: tools, permissions, hooks', 30, ['Allowed tools and permission modes', 'Add a hook that logs every tool call', 'Block one risky action with a hook']),
  L('ai', 'ai-azure-openai', 'Azure OpenAI in production', 60, ['APIM as AI gateway: token limits, load balancing across deployments', 'PTU vs pay-as-you-go, handling 429s', 'Managed identity end to end']),
  L('eq', 'eq-resilience', 'Quick conclusions: pause practice', 30, ['Today in every quiz: read all options before choosing', 'Note one moment you jumped to a conclusion today']),
  L('net', 'net-aspnetcore', 'ASP.NET Core in production', 60, ['Resilience handlers for HttpClient', 'Rate limiting middleware, health checks', 'OpenTelemetry traces and metrics']),
  L('ai', 'ai-rag', 'Advanced RAG', 60, ['Query rewriting, chunk sizes experiment', 'Re-ranking and filters', 'Measure groundedness on your eval set']),
  L('ai', 'ai-rag-search', 'Hybrid search + semantic ranker hands-on', 30, ['Turn on hybrid (BM25 + vector) for your index', 'Add the semantic ranker', 'Compare top-3 results for your 5 eval questions']),
  L('az', 'mix:az', 'AZ-900 full practice test #2', 60, ['Timed practice test', 'Review weak areas']),
  L('beh', 'beh-star', 'Behavioural mock: 6 stories aloud', 60, ['Random order, 2 minutes each, recorded', 'Rate each 1–5 on clarity and impact']),
  L('aws', 'aws-iam-api', 'AWS IAM, API Gateway & Cognito', 60, ['Roles vs users, policy evaluation, SCPs', 'API Gateway auth options', 'Cognito vs Entra External ID']),
  L('react', 'react-patterns', 'React: feature end to end', 60, ['Add a claim-detail page with data fetching, loading and error states', 'One custom hook, one test']),
  L('ai', 'ai-claude-sdk', 'Claude Agent SDK: custom tools via MCP', 30, ['Expose one custom tool through an in-process MCP server', 'Allow it in options and call it from a prompt', 'Log the tool input/output']),
  L('ai', 'ai-agents', 'Build an agent loop from scratch', 60, ['No framework: call the chat API, parse tool calls, execute, loop', 'Add max-iterations and a token budget', 'Compare with Semantic Kernel']),
  L('eng', 'eng-communication', 'English: mock design narration', 30, ['Narrate one Alex Xu design for 5 minutes, recorded']),
  L('az', 'az-waf', 'Well-Architected review of your Azure design', 60, ['Review your insurance SaaS design against the 5 pillars', 'List 3 improvements']),
  L('ai', 'ai-eval-safety', 'Evals in CI', 60, ['Run your eval set from a script; fail if score drops', 'Add LLM-as-judge with a rubric', 'Track cost per run']),
  L('aws', 'aws-vpc', 'AWS networking: VPC, ELB, Route 53, CloudFront', 60, ['Public/private subnets, NAT, SG vs NACL', 'ALB vs NLB, Route 53 policies, CloudFront', 'VPC endpoints vs Azure Private Endpoints']),
  L('ai', 'ai-claude-sdk', 'Claude Agent SDK: subagents', 30, ['Define 2 subagents (e.g. policy-checker, reviewer) with their own prompts and tools', 'Let the main agent delegate to them', 'Compare with your SK multi-agent Project 3']),
  R('proj', 'Publish & share your work', 60, 'Make the AI project repos presentable (README, diagram, demo). Draft a LinkedIn post about what you built and learned. Paste the draft here.'),
  L('beh', 'beh-leadership', 'Staff behaviours & negotiation', 60, ['Influence, mentoring, delivering bad news', 'Prepare your salary-negotiation notes (range, total comp, walk-away)']),
  L('eng', 'eng-communication', 'English: stakeholder update', 30, ['Write a 5-line status update with risk and ask', 'Read aloud']),
  L('ai', 'ai-mcp', 'MCP revision & extension', 60, ['Explain MCP architecture aloud in 3 minutes', 'Add one more tool to your server']),
  L('aws', 'mix:aws', 'Design the claims platform on AWS', 60, ['Redraw your Azure design with AWS services (API Gateway, Lambda/ECS, DynamoDB, S3, SQS/EventBridge)', 'Note 3 differences that matter in an interview']),
  L('eq', 'eq-resilience', 'Resilience: rejection plan', 30, ['Write what you will do after a rejection (24-hour rule)', 'Re-read your evidence log']),
  L('ai', 'ai-claude-sdk', 'Claude Agent SDK + your C# MCP server', 60, ['Connect your C# MCP server (Project 2) to an Agent SDK agent', 'Orchestrator + 2 subagents run claims triage end to end', 'Add the result to your Project 3 README']),
  L('net', 'mix:net', '.NET mock Q&A', 60, ['20 rapid questions across runtime, async, ASP.NET Core, EF Core', 'Answer aloud; note gaps']),
  L('ai', 'ai-rag-search', 'RAG evaluation & failure modes', 60, ['Measure recall@k and groundedness on your eval set', 'Fix one retrieval failure (chunking, hybrid, filters)', 'Write results in your Project 1 README']),
  L('react', 'mix:react', 'React mock Q&A', 60, ['20 rapid questions, answer aloud', 'Code a custom hook useDebounce from memory']),
]

// ─────────────────────────────────────────────────────────────────────────────
// Fixed days: Sundays, review days, final day
// ─────────────────────────────────────────────────────────────────────────────
const TRIGGER = R('eq', 'Weekly trigger review (anger & impulsiveness)', 30,
  'Read this week’s anger/impulse log and "paused before reacting" checks. Which trigger came up most? What did you do, what will you do next time, and what is your one trigger to work on this week?',
  ['Open the Journal tab and read 7 days of anger/impulse notes', 'Count the days you paused before reacting', 'Pick one trigger and one concrete response for next week'])
const sunday = (week: number, weakMin: number): Slot[] => [
  SR,
  { track: 'test', kind: 'test', title: `Week ${week} surprise test`, min: 60, tasks: ['20 questions from everything you studied this week', 'No notes, no phone, one sitting', 'Questions are hidden until you start'] },
  R('test', 'Feedback review: study every wrong answer', 30, 'For each wrong answer in the surprise test: why you chose it, why the right answer is right, and the rule you will remember.', ['Open the test feedback page', 'Re-read the explanation and your notes for each miss', 'Write the corrected idea in your own words']),
  { track: 'review', kind: 'weak', title: 'Weak-topic re-study', min: weakMin, tasks: ['The app picks your weakest module of the week', 'Re-study it from your notes and the linked resources', 'Pass its quiz'] },
  R('eq', 'Weekly retrospective', 30, 'What went well this week? What did not? Focus rating (1-10), consistency, anger/impulsive moments and what triggered them, one change for next week.', ['Look at your streak, XP and habit points', 'Be honest, not harsh']),
  TRIGGER,
]
const SWEEP = (track: Track, label: string, min: number): Slot =>
  L(track, `mix:${track}`, `Sweep: ${label}`, min, ['List every module of this track from memory', 'Open your learning-notes files for the track and fill gaps', 'Take the mixed quiz'])
const HARD_REVIEW = (a: [number, string], b: [number, string]): Slot => L('dsa', 'mix:dsa', 'Hard problems (beyond NeetCode 150)', 60,
  [RULE, `Solve: ${a[1]} (LC ${a[0]})`, `Solve: ${b[1]} (LC ${b[0]})`, '30 minutes each; write the key insight'])
const FIXED: Record<number, { theme: string; slots: Slot[] }> = {
  46: { theme: 'Review & mock day 1: DSA, LLD & patterns', slots: [SR,
    HARD_REVIEW([41, 'First Missing Positive'], [32, 'Longest Valid Parentheses']),
    L('dsa', 'mix:dsa', 'DSA mock: 2 unseen problems timed', 60, [RULE, '2 mediums, 25 minutes each, talk aloud', 'Self-review: pattern, bugs, time']),
    L('lld', 'mix:lld', 'LLD mock: unseen problem', 60, [RULE, 'Pick: food delivery, ride booking or online auction', '45 minutes: requirements → classes → code → patterns']),
    SWEEP('pat', 'Principles & Patterns (Head First)', 60), SWEEP('lld', 'LLD', 30), SWEEP('dsa', 'DSA patterns', 30),
    SWEEP('react', 'React', 30), SWEEP('eng', 'English', 30), SWEEP('eq', 'EQ & Resilience', 30),
    R('plan', 'Job-search plan: applications & referrals', 60, 'Based on your data so far: what is strong, what is weak, which 10 companies to apply to first, who can refer you, and your application schedule for the next 2 weeks.')] },
  48: { theme: 'Review & mock day 2: system design, AI, .NET & cloud', slots: [SR,
    HARD_REVIEW([224, 'Basic Calculator'], [410, 'Split Array Largest Sum']),
    HARD_REVIEW([480, 'Sliding Window Median'], [1293, 'Shortest Path in a Grid with Obstacles Elimination']),
    L('sd', 'mix:sd', 'SD mock: ambiguous Staff-level prompt', 60, [RULE, '"Our claims platform is slow and costly — fix it" — drive the problem, or pick an unseen one (ride-hailing, ticketing, distributed cron)', 'Prioritise, phase the plan, define metrics; self-review against your checklist']),
    L('ai', 'mix:ai', 'AI round: walk through your 3 projects', 60, ['Demo each project like an interview', 'Answer follow-ups on trade-offs, cost, evals']),
    L('net', 'mix:net', '.NET & Azure round', 60, ['Rapid questions + one Azure design explained end to end']),
    SWEEP('sd', 'System Design (Alex Xu Vol 1 + 2)', 30), SWEEP('az', 'Azure', 30), SWEEP('aws', 'AWS', 30)] },
  49: { theme: 'Review & mock day 3: full interview loop', slots: [SR,
    L('dsa', 'mix:dsa', 'Loop: DSA round', 60, [RULE, '2 unseen problems, 45 minutes, talk aloud']),
    L('sd', 'mix:sd', 'Loop: system design round', 60, [RULE, 'Unseen problem, 45 minutes + review']),
    L('lld', 'mix:lld', 'Loop: LLD round', 60, [RULE, 'Unseen problem, 45 minutes + code']),
    L('beh', 'mix:beh', 'Loop: behavioural round', 60, ['Hiring-manager style, 45 minutes, recorded', 'Include: why you left, biggest impact, failure, conflict']),
    SWEEP('ai', 'AI / Agents / MCP / RAG', 30), SWEEP('net', '.NET', 30), SWEEP('beh', 'Behavioural', 30),
    L('eq', 'eq-resilience', 'Interview-day routine', 30, ['Write your interview-day routine: sleep, water, breathing, warm-up problem']),
    R('plan', 'Loop debrief', 30, 'For each round today: score yourself 1–5, the biggest gap, and the one fix you will practise next.')] },
  50: { theme: 'Final assessment & the road ahead', slots: [SR,
    { track: 'test', kind: 'final', title: 'Final assessment (40 questions)', min: 60, tasks: ['40 questions from all 50 days', 'One sitting, no notes', 'Detailed feedback in the Tests tab'] },
    R('test', 'Final feedback review', 60, 'Go through every wrong answer of the final assessment. Write the corrected idea in your own words.'),
    R('proj', 'Resume & portfolio update', 60, 'Update your resume and LinkedIn with: AI projects, MCP server, Staff-level impact bullets with numbers. Paste your 3 best bullets here.'),
    R('plan', '50-day retrospective & next steps', 60, 'What changed in 50 days (skills, habits, focus, anger, confidence, English)? Your application plan, revision routine and next learning goals.'),
    L('eq', 'eq-resilience', 'Gratitude & reset', 30, ['Write 5 things you are grateful for from these 50 days', 'Celebrate — you earned it'])] },
}

/** One spoken-English question per day for the warm-up. */
export const SPEAKING = [
  'Tell me about yourself.',
  'Describe your last product and your role in it.',
  'Why are you looking for a new role now?',
  'What is the hardest technical problem you have solved?',
  'Tell me about a production incident you handled.',
  'How do you mentor junior engineers?',
  'Explain caching to a non-technical manager.',
  'Describe a time you disagreed with your manager.',
  'What does a Staff Engineer do differently from a Tech Lead?',
  'How did you improve the performance of a system?',
  'Explain RAG in simple words.',
  'Tell me about a decision you made with incomplete information.',
  'How do you handle pressure and tight deadlines?',
  'What did you learn from a failed project?',
  'How would you design a claims platform for 10x growth?',
  'Explain what an MCP server is and why it is useful.',
  'How do you keep your technical skills current?',
  'Describe a time you influenced a team without authority.',
  'What are your strengths and one real weakness?',
  'Walk me through your AI project in two minutes.',
  'How do you decide between Azure and AWS for a design?',
  'Tell me about a time you delivered bad news to stakeholders.',
  'How do you make sure code quality stays high in a team?',
  'Explain eventual consistency with a real example.',
  'Why should we hire you?',
  'Describe how you handle conflict in a team.',
  'What would you do in your first 90 days here?',
  'How do you prioritise when everything is urgent?',
  'Tell me about a time you had to learn something fast.',
  'Where do you see yourself in three years?',
  'Explain the CAP theorem with an example from your domain.',
  'Explain SOLID with one example from your work.',
  'How would you explain DynamoDB vs Cosmos DB?',
  'Describe an agent you built and how it uses subagents.',
  'Explain consistent hashing to a junior engineer.',
  'How would you design a rate limiter? Walk me through it.',
  'Describe a design pattern you used in production and why.',
  'How do you approach a coding problem you have never seen?',
  'Tell me about a time you improved a team process.',
  'How would you explain Kafka to a product manager?',
  'What makes a good code review?',
  'Describe your freelancing work and what it taught you.',
  'How would you design a payment system that never pays twice?',
  'What questions do you have for us? (ask 3 strong questions)',
  'Explain how you would migrate a monolith to microservices safely.',
  'Describe your study routine and what kept you consistent.',
  'Tell me about a time you changed your mind after hearing feedback.',
  'Explain a hard DSA problem you solved recently, in simple words.',
  'What did these 50 days of preparation change for you?',
]

const warmup = (day: number): Slot => ({
  track: 'warm', kind: 'reflect', early: true, min: 20,
  title: 'Warm-up: spoken English (15 min) + plan the day (5 min)',
  prompt: `Speaking: answer aloud "${SPEAKING[(day - 1) % SPEAKING.length]}" — record 2 minutes, play it back, rate fluency, fillers and clarity (1–5), then read aloud for 5 minutes. Plan: write today’s 3 most important blocks. Write your ratings, one phrase to improve and your 3 priorities here.`,
  tasks: ['Record a 2-min answer to today’s question, play back, rate yourself', 'Read aloud for 5 min (an article or book)', 'Write today’s 3 priorities'],
})

// ─────────────────────────────────────────────────────────────────────────────
// Assemble the 45 days
// ─────────────────────────────────────────────────────────────────────────────
const units = (s: Slot) => s.min / 30
const sum = (q: Slot[]) => q.reduce((a, s) => a + units(s), 0)
const designTotal = sum(DESIGN)
const otherTotal = sum(OTHER)
const design = [...DESIGN]
const other = [...OTHER]

/** Fills `left` units from the two queues, keeping both on the same relative pace. */
function fill(left: number): { d: Slot[]; o: Slot[] } {
  const d: Slot[] = [], o: Slot[] = []
  while (left > 0) {
    const order: [Slot[], Slot[], number][] = sum(design) / designTotal >= sum(other) / otherTotal
      ? [[design, d, 2], [other, o, 6]] : [[other, o, 6], [design, d, 2]]
    let took = false
    for (const [q, out, look] of order) {
      const k = q.slice(0, look).findIndex(s => units(s) <= left)
      if (k >= 0) { const [s] = q.splice(k, 1); out.push(s); left -= units(s); took = true; break }
    }
    if (!took) throw new Error(`cannot fill ${left} units`)
  }
  return { d, o }
}

const GOALS = R('plan', 'Define goals & goal-based steps', 60,
  'Write your 50-day outcome: target role, 10 target companies, target CTC, and what "Top 1%" means to you in measurable terms.',
  ['List 10 target companies (product/GCC) and the role level at each', 'Write 7 weekly milestones (one per week until 3 Feb)', 'Put the goal sheet where you can see it every morning'])

const days: Day[] = []
for (let day = 1; day <= PLAN_DAYS; day++) {
  const hours = HOURS[day - 1]
  let slots: Slot[]
  let theme: string
  if (SUNDAYS.includes(day)) {
    const week = SUNDAYS.indexOf(day) + 1
    slots = sunday(week, day === 5 ? 30 : 60)
    theme = `Sunday: week ${week} surprise test & reset`
  } else if (FIXED[day]) {
    slots = FIXED[day].slots
    theme = FIXED[day].theme
  } else {
    const head = day === 1 ? [GOALS] : [SR]
    const dsa = takeDsa(DSA_UNITS[day])
    const left = hours * 2 - sum(head) - sum(dsa)
    const { d, o } = fill(left)
    slots = day === 1 ? [...head, ...dsa, ...d, ...o] : [...dsa, ...d, ...head, ...o]
    const dsaNames = [...new Set(dsa.map(s => s.title.replace(/^DSA: /, '')))].join(' + ')
    const main = (d[0]?.title ?? o[0]?.title).replace(/^Alex Xu Vol (\d) · Ch (\d+): /, 'Xu V$1 Ch$2: ').replace(/^Head First DP · /, 'HFDP ')
    theme = `${dsaNames} · ${main}`
  }
  days.push({ day, theme, hours, light: SUNDAYS.includes(day) || REVIEW_DAYS.includes(day) || day === FINAL_DAY, slots })
}
/** Content that did not fit (should be empty — checked by npm run check). */
export const LEFTOVER = { dsa: dsaUnits.length, design: design.map(s => s.title), other: other.map(s => s.title) }
export const CAPACITY = { designTotal, otherTotal }

export const PLAN: Day[] = days.map(d => ({ ...d, slots: [...d.slots, warmup(d.day)] }))
