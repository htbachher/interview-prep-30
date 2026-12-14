import type { Day, Slot, Track } from './types.ts'

/** Day 1 = Tuesday 15 Dec 2026. Change here if you restart the plan. */
export const START_DATE = '2026-12-15'

const L = (track: Track, m: string, title: string, min: Slot['min'], tasks: string[]): Slot =>
  ({ track, kind: 'learn', m, title, min, tasks })
const R = (track: Track, title: string, min: Slot['min'], prompt: string, tasks: string[] = []): Slot =>
  ({ track, kind: 'reflect', title, min, prompt, tasks })
const SR: Slot = {
  track: 'review', kind: 'review', title: 'Spaced review (1-3-7-14-30)', min: 30,
  tasks: ['Close notes. For each due topic, write down from memory the 3 key ideas (active recall)', 'Open notes, correct what you missed in a different colour', 'Take the review quiz'],
}
const sunday = (week: number, extra: Slot[] = [], weakMin: Slot['min'] = 60): Slot[] => [
  SR,
  { track: 'test', kind: 'test', title: `Week ${week} surprise test`, min: 60, tasks: ['20 questions from everything you studied this week', 'No notes, no phone, one sitting', 'Questions are hidden until you start'] },
  R('test', 'Feedback review: study every wrong answer', 60, 'For each wrong answer in the surprise test: why you chose it, why the right answer is right, and the rule you will remember.', ['Open the test feedback page', 'Re-read the explanation and your notes for each miss', 'Write the corrected idea in your own words']),
  { track: 'review', kind: 'weak', title: 'Weak-topic re-study', min: weakMin, tasks: ['The app picks your weakest module of the week', 'Re-study it from your notes and the linked resources', 'Pass its quiz'] },
  R('eq', 'Weekly retrospective', 30, 'What went well this week? What did not? Focus rating (1-10), consistency, anger/impulsive moments and what triggered them, one change for next week.', ['Look at your streak, XP and habit points', 'Be honest, not harsh']),
  ...extra,
]

const GOAL_PROMPT = 'Write your 30-day outcome: target role, 10 target companies, target CTC, and what "Top 1%" means to you in measurable terms.'

const BASE: Day[] = [
  // ───────────── WEEK 1 — Reboot & foundations ─────────────
  { day: 1, theme: 'Reboot: goals, foundations, first wins', hours: 5, slots: [
    R('plan', 'Define goals & goal-based steps', 60, GOAL_PROMPT, ['List 10 target companies (product/GCC) and the role level at each', 'Write 3 weekly milestones for the next 4 weeks', 'Put the goal sheet where you can see it every morning']),
    L('dsa', 'dsa-complexity', 'Big-O + Java collections refresher', 60, ['Revise Big-O of ArrayList, HashMap, TreeMap, ArrayDeque, PriorityQueue', 'Set up a Java project/LeetCode in Java', 'Solve: Two Sum (LC 1), Contains Duplicate (LC 217)']),
    L('sd', 'sd-fundamentals', 'System design fundamentals', 60, ['Scalability: vertical vs horizontal, stateless services', 'Latency vs throughput, p99, availability nines', 'CAP and PACELC with one example each']),
    L('az', 'az900-concepts', 'AZ-900: Cloud concepts', 60, ['MS Learn AZ-900 path, part 1: cloud concepts', 'Shared responsibility, IaaS/PaaS/SaaS, CapEx vs OpEx', 'Make a one-page summary']),
    R('beh', 'High-impact scenario #1 (STAR)', 30, 'Write your most impactful project from your last role in STAR form. Quantify the result.', ['Situation & task in 3 lines', 'Your actions (use "I")', 'Result with numbers']),
    R('eng', 'English: 2-minute self-introduction', 30, 'Write your 2-minute "Tell me about yourself" (present → past → why next role). Then record it once on your phone.', ['Draft', 'Read aloud', 'Record and note 2 improvements']),
  ]},
  { day: 2, theme: 'Hashing patterns & how .NET runs your code', hours: 5, slots: [
    SR,
    L('dsa', 'dsa-arrays-hashing', 'Arrays & hashing: learn', 60, ['Pattern: HashMap/HashSet lookups, counting arrays', 'Solve: Valid Anagram (242), Group Anagrams (49)', 'Solve: Top K Frequent Elements (347) with bucket sort']),
    L('dsa', 'dsa-arrays-hashing', 'Arrays & hashing: practice', 60, ['Solve: Product of Array Except Self (238)', 'Solve: Longest Consecutive Sequence (128)', 'Solve: Subarray Sum Equals K (560) with prefix sums']),
    L('net', 'net-runtime', '.NET runtime: CLR, GC, memory', 60, ['GC generations, LOH, Server vs Workstation GC', 'Value vs reference types, boxing, Span<T>', 'IDisposable patterns and common memory leaks']),
    L('react', 'react-fundamentals', 'React: components, props, state', 30, ['react.dev "Learn" — Describing the UI + Adding interactivity', 'Build a counter with useState (use the updater form)']),
    L('eq', 'eq-resilience', 'Anger & impulsiveness: STOP technique', 30, ['Learn STOP (Stop, Take a breath, Observe, Proceed)', 'List your top 3 anger triggers', 'Decide your personal "pause signal"']),
    R('eng', 'English: explain your last project in 90 seconds', 30, 'Write a 90-second explanation of your last product (domain, architecture, your role, impact) in simple English.', ['Draft', 'Remove regional phrases ("do the needful", "revert")', 'Record once']),
  ]},
  { day: 3, theme: 'Two pointers, estimation, async', hours: 5.5, slots: [
    SR,
    L('dsa', 'dsa-two-pointers', 'Two pointers', 60, ['Solve: Valid Palindrome (125), Two Sum II (167)', 'Solve: 3Sum (15)', 'Solve: Container With Most Water (11)']),
    L('sd', 'sd-estimation', 'Back-of-the-envelope estimation', 60, ['Memorise powers of 10, seconds/day, QPS conversions', 'Estimate QPS + storage for a "Twitter-lite" in 10 min', 'Estimate for an insurance claims platform (claims/day, docs/day)']),
    L('az', 'az900-services', 'AZ-900: compute & networking', 60, ['Regions, region pairs, availability zones, resource hierarchy', 'VMs, App Service, Functions, containers', 'VNet, VPN Gateway, ExpressRoute, DNS']),
    L('net', 'net-async', 'async/await deep dive', 60, ['How await works (state machine, continuations)', 'Deadlocks with .Result, ConfigureAwait, async void', 'Task.WhenAll, ValueTask, CancellationToken']),
    R('beh', 'High-impact scenario #2 (STAR)', 30, 'Your second high-impact scenario: a production incident or hard technical problem you solved. STAR with numbers.'),
    L('ai', 'ai-llm-basics', 'LLM basics: tokens & prompting', 30, ['Tokens, context window, temperature', 'System prompt, few-shot, structured output']),
  ]},
  { day: 4, theme: 'Sliding window, SOLID, React effects', hours: 5.5, slots: [
    SR,
    L('dsa', 'dsa-sliding-window', 'Sliding window', 60, ['Solve: Best Time to Buy and Sell Stock (121)', 'Solve: Longest Substring Without Repeating Characters (3)', 'Solve: Longest Repeating Character Replacement (424)']),
    L('lld', 'lld-solid', 'SOLID & OOP', 60, ['One real example of each SOLID principle from your past code', 'Composition vs inheritance', 'LLD interview structure: requirements → entities → interfaces → code']),
    L('react', 'react-fundamentals', 'React: effects, lists, forms', 60, ['useEffect + cleanup, keys in lists, controlled inputs', 'Build a small To-do app with add/complete/filter']),
    L('ai', 'ai-llm-basics', 'LLM basics: embeddings & hallucination', 60, ['Embeddings and cosine similarity', 'Why models hallucinate; grounding', 'Try 3 prompts with and without examples; compare']),
    R('proj', 'Zeux Innovation Master Class — session', 60, 'Watch one Zeux master class session. Write 3 key takeaways and 1 idea you will apply in your projects or interviews.'),
  ]},
  { day: 5, theme: 'Stacks, caching, ASP.NET Core', hours: 6, slots: [
    SR,
    L('dsa', 'dsa-stack-queue', 'Stacks & monotonic stack', 60, ['Solve: Valid Parentheses (20), Min Stack (155)', 'Solve: Daily Temperatures (739)', 'Solve: Evaluate Reverse Polish Notation (150)']),
    L('sd', 'sd-caching', 'Caching', 60, ['Cache-aside, write-through, write-back', 'Eviction (LRU/LFU), TTL, stampede protection', 'Consistent hashing, hot keys, CDN']),
    L('az', 'az900-services', 'AZ-900: storage & identity', 60, ['Storage accounts, tiers (hot/cool/cold/archive), redundancy (LRS/ZRS/GRS)', 'Microsoft Entra ID, MFA, Conditional Access', 'Practice 15 AZ-900 questions']),
    L('net', 'net-aspnetcore', 'ASP.NET Core internals', 60, ['Middleware pipeline order, DI lifetimes, captive dependencies', 'Options pattern, IHttpClientFactory, BackgroundService', 'Health checks, ProblemDetails']),
    R('beh', 'Revise previous interview preparations', 60, 'Go through your old interview notes. List: 5 questions you were asked before, which you answered badly, and a better answer for each.'),
    L('eng', 'eng-communication', 'English: common mistakes', 30, ['Tenses for experience ("I have worked … for")', 'Articles a/an/the', 'Replace 5 regional phrases you use']),
  ]},
  { day: 6, theme: 'Binary search, databases, Azure OpenAI', hours: 6, slots: [
    SR,
    L('dsa', 'dsa-binary-search', 'Binary search', 60, ['Solve: Binary Search (704), Search a 2D Matrix (74)', 'Solve: Search in Rotated Sorted Array (33)', 'Solve: Koko Eating Bananas (875) — binary search on answer']),
    L('sd', 'sd-databases', 'Databases: SQL vs NoSQL, sharding, replication', 60, ['When SQL vs NoSQL', 'Replication (leader/follower, lag), quorum', 'Sharding keys, indexes, isolation anomalies']),
    L('ai', 'ai-azure-openai', 'Azure OpenAI essentials', 60, ['Create an Azure OpenAI resource and deploy a chat + embedding model (Azure AI Foundry)', 'Call it from a .NET console app with managed identity or key', 'Note TPM quota, 429 handling, content filters']),
    L('lld', 'lld-creational', 'Creational patterns', 60, ['Factory, Abstract Factory, Builder, Singleton, Prototype', 'Implement Builder for an InsurancePolicy object', '.NET DI lifetimes vs Singleton pattern']),
    R('sd', 'Scaler system design session', 60, 'Watch one Scaler system design session (caching or databases). Write 3 takeaways and 1 question you still have.'),
    R('beh', 'High-impact scenario #3 (STAR)', 30, 'Third scenario: a time you led people or influenced a decision without authority. STAR with numbers.'),
  ]},
  { day: 7, theme: 'Sunday — surprise test, feedback, rest', hours: 3.5, light: true, slots: sunday(1, [], 30) },

  // ───────────── WEEK 2 — Core patterns & first AI project ─────────────
  { day: 8, theme: 'Linked lists, messaging, Semantic Kernel', hours: 6.5, slots: [
    SR,
    L('dsa', 'dsa-linked-list', 'Linked lists: learn', 60, ['Solve: Reverse Linked List (206), Merge Two Sorted Lists (21)', 'Solve: Linked List Cycle (141)', 'Dummy-node pattern']),
    L('dsa', 'dsa-linked-list', 'Linked lists: practice', 60, ['Solve: Reorder List (143), Remove Nth Node From End (19)', 'Solve: LRU Cache (146)']),
    L('sd', 'sd-messaging', 'Queues & event-driven design', 60, ['Queues vs pub/sub, at-least-once + idempotency', 'Kafka partitions & consumer groups, DLQ, backpressure', 'Event sourcing in one paragraph']),
    L('net', 'net-efcore', 'EF Core performance', 60, ['N+1, Include vs projection, AsNoTracking', 'Concurrency tokens, ExecuteUpdate/Delete', 'IQueryable vs IEnumerable pitfalls']),
    L('ai', 'ai-semantic-kernel', 'Semantic Kernel: kernel, plugins, function calling', 60, ['Create a Kernel with Azure OpenAI chat completion', 'Write a plugin with 2 [KernelFunction]s (e.g. GetPolicyStatus)', 'Enable FunctionChoiceBehavior.Auto() and watch it call your function']),
    L('react', 'react-advanced', 'React rendering & performance', 60, ['When components re-render; React.memo, useMemo, useCallback', 'Context pitfalls', 'Profile your To-do app with React DevTools']),
  ]},
  { day: 9, theme: 'Trees, API design, Cosmos DB', hours: 6.5, slots: [
    SR,
    L('dsa', 'dsa-trees', 'Binary trees: learn', 60, ['Solve: Maximum Depth (104), Invert Tree (226), Same Tree (100)', 'Solve: Level Order Traversal (102)']),
    L('dsa', 'dsa-trees', 'Binary trees: practice', 60, ['Solve: Validate BST (98), LCA of BST (235)', 'Solve: Diameter of Binary Tree (543)']),
    L('sd', 'sd-api-design', 'API design, rate limiting, idempotency', 60, ['REST vs gRPC, versioning, pagination (cursor)', 'Idempotency keys', 'Rate limiting algorithms (token bucket, sliding window)']),
    L('az', 'az-cosmosdb', 'Azure Cosmos DB fundamentals', 60, ['Partition keys, RUs, point reads vs queries', 'Consistency levels, change feed', 'Model a "Policy + Claims" container and pick a partition key']),
    L('lld', 'lld-behavioral', 'Structural & behavioral patterns', 60, ['Strategy, Observer, Decorator, Adapter, State, Command, Chain of Responsibility', 'Map each to something in ASP.NET Core / your past project']),
    R('beh', 'High-impact scenario #4 (STAR)', 30, 'Fourth scenario: a failure or mistake, what you learned, and what you changed afterwards.'),
    L('eng', 'eng-communication', 'English: signposting & clarity', 30, ['Practise "First… then… finally…" while explaining Cosmos DB partitioning aloud', 'Replace fillers with pauses']),
  ]},
  { day: 10, theme: 'Heaps, URL shortener, architecture', hours: 7, slots: [
    SR,
    L('dsa', 'dsa-heaps', 'Heaps: learn', 60, ['Solve: Kth Largest Element in a Stream (703), Last Stone Weight (1046)', 'Solve: K Closest Points to Origin (973)']),
    L('dsa', 'dsa-heaps', 'Heaps: practice', 60, ['Solve: Kth Largest Element in an Array (215)', 'Solve: Find Median from Data Stream (295)', 'Solve: Task Scheduler (621)']),
    L('sd', 'sd-case-url', 'Design: URL shortener', 60, ['Requirements, estimation, API', 'ID generation (Base62, range allocation), storage, cache', 'Analytics path, expiry, 301 vs 302']),
    L('ai', 'ai-semantic-kernel', 'Project 1 kickoff: Policy Q&A assistant', 60, ['Create repo "policy-qa-agent" (.NET 8/9 + Semantic Kernel + Azure OpenAI)', 'Write README: problem, architecture sketch, scope for 3 days', 'Console chat loop with ChatHistory working']),
    L('net', 'net-architecture', 'Clean architecture & DDD', 60, ['Dependency rule, layers', 'Aggregates, value objects, bounded contexts (Policy vs Claims)', 'Modular monolith vs microservices']),
    L('react', 'react-advanced', 'React: code splitting & concurrency', 60, ['React.lazy + Suspense', 'useTransition, automatic batching', 'Virtualised lists — when and why']),
    L('eq', 'eq-resilience', 'Focus: deep work rules', 30, ['Read about deep work; write your 5 rules (phone away, one tab, 50/10)', 'Count distractions in your next study block']),
  ]},
  { day: 11, theme: 'Graphs, parking lot, RAG', hours: 7, slots: [
    SR,
    L('dsa', 'dsa-graphs', 'Graphs: learn', 60, ['Solve: Number of Islands (200), Max Area of Island (695)', 'Solve: Clone Graph (133)']),
    L('dsa', 'dsa-graphs', 'Graphs: practice', 60, ['Solve: Course Schedule (207) — cycle detection / Kahn', 'Solve: Rotting Oranges (994)', 'Solve: Pacific Atlantic Water Flow (417)']),
    L('lld', 'lld-parking', 'LLD: Parking lot', 60, ['Requirements → entities → class diagram', 'Pricing strategy, spot allocation, concurrency', 'Write the core classes in C# or Java']),
    L('az', 'az900-governance', 'AZ-900: security, governance, cost', 60, ['RBAC vs Azure Policy, locks, tags', 'Zero Trust, defense in depth, Defender for Cloud', 'Pricing vs TCO calculator, Cost Management']),
    L('ai', 'ai-rag', 'RAG fundamentals', 60, ['Chunking, embeddings, vector + hybrid search, re-ranking', 'Azure AI Search vs Cosmos DB vector search', 'Security trimming']),
    L('ai', 'ai-rag', 'Project 1: ingestion pipeline', 60, ['Chunk 3–5 sample policy documents (PDF/markdown)', 'Generate embeddings and store in a vector index', 'Test retrieval for 5 questions']),
    L('eng', 'eng-communication', 'English: clarifying questions', 30, ['Write 10 clarifying questions you would ask in a design interview', 'Say them aloud']),
  ]},
  { day: 12, theme: 'Backtracking, consistency, agents', hours: 7.5, slots: [
    SR,
    L('dsa', 'dsa-backtracking', 'Backtracking: learn', 60, ['Template: choose → explore → un-choose', 'Solve: Subsets (78), Combination Sum (39), Permutations (46)']),
    L('dsa', 'dsa-backtracking', 'Backtracking: practice', 60, ['Solve: Subsets II (90), Word Search (79)', 'Solve: Palindrome Partitioning (131)']),
    L('sd', 'sd-consistency', 'Distributed consistency', 60, ['Outbox, saga (orchestration vs choreography), 2PC', 'Raft in 5 minutes, quorums', 'Optimistic concurrency, clock skew']),
    L('ai', 'ai-agents', 'Agent patterns', 60, ['Agent loop, ReAct, tool use, memory', 'Single vs multi-agent; workflows vs agents', 'Prompt injection and human-in-the-loop']),
    L('ai', 'ai-semantic-kernel', 'Project 1: grounded chat with function calling', 60, ['Add a retrieval plugin to the kernel', 'Answer with citations to the source chunk', 'Add a function filter that logs every tool call']),
    L('net', 'net-modern', 'Modern C# & performance', 60, ['Records, pattern matching, primary constructors', 'Span/ArrayPool, System.Text.Json source gen', 'Write one BenchmarkDotNet benchmark']),
    R('sd', 'Scaler system design session', 60, 'Watch one Scaler session (messaging or API design). Write 3 takeaways and how you would apply them to an insurance platform.'),
  ]},
  { day: 13, theme: 'DP begins, notifications, Splitwise', hours: 7.5, slots: [
    SR,
    L('dsa', 'dsa-dp-1d', '1-D DP: learn', 60, ['Top-down vs bottom-up', 'Solve: Climbing Stairs (70), House Robber (198)', 'Solve: Coin Change (322)']),
    L('dsa', 'dsa-dp-1d', '1-D DP: practice', 60, ['Solve: Longest Increasing Subsequence (300)', 'Solve: Word Break (139), Decode Ways (91)']),
    L('sd', 'sd-case-notify', 'Design: notification system', 60, ['Channels, preferences, templates', 'Queues per channel, retries, DLQ, provider failover', 'Dedup, rate limits, delivery tracking']),
    L('lld', 'lld-splitwise', 'LLD: Splitwise', 60, ['Entities, split strategies, balance sheet', 'Simplify debts', 'Money as decimal/minor units']),
    L('az', 'az-arch', 'Azure architecture building blocks', 60, ['Service Bus vs Event Grid vs Event Hubs', 'Functions/Durable Functions, Container Apps vs AKS, APIM', 'Key Vault + Managed Identity, Front Door, Private Endpoints']),
    L('ai', 'ai-rag', 'Project 1: finish, README, push', 60, ['Add 5 evaluation questions with expected answers', 'README with architecture diagram and how to run', 'Push to GitHub']),
    L('beh', 'beh-leadership', 'Your "why did you leave" answer', 60, ['Write a calm, honest 30-second answer (no blame)', 'Practise it aloud 5 times', 'Prepare conflict and mentoring examples']),
  ]},
  { day: 14, theme: 'Sunday — surprise test, feedback, rest', hours: 4, light: true, slots: sunday(2) },

  // ───────────── WEEK 3 — Advanced patterns & MCP ─────────────
  { day: 15, theme: '2-D DP, chat design, MCP concepts', hours: 8, slots: [
    SR,
    L('dsa', 'dsa-dp-2d', '2-D DP: learn', 60, ['Solve: Unique Paths (62)', 'Solve: Longest Common Subsequence (1143)']),
    L('dsa', 'dsa-dp-2d', '2-D DP: practice', 60, ['Solve: Edit Distance (72)', 'Solve: Coin Change II (518)', 'Space-optimise one of them']),
    L('sd', 'sd-case-chat', 'Design: chat system', 60, ['WebSockets, presence, gateway routing', 'Message IDs/ordering, storage, offline sync', 'Group fan-out, receipts, E2E encryption']),
    L('ai', 'ai-mcp', 'MCP concepts', 60, ['Read modelcontextprotocol.io: architecture, host/client/server', 'Tools vs resources vs prompts; stdio vs Streamable HTTP', 'Lifecycle: initialize → initialized → calls']),
    L('az', 'az-cosmosdb', 'Cosmos DB deep dive: claims data model', 60, ['Design containers for policies, claims, documents', 'Pick partition keys and estimate RUs', 'Change feed → read models']),
    L('react', 'react-patterns', 'React patterns & data fetching', 60, ['Custom hooks, compound components', 'TanStack Query basics, race conditions', 'Typing props with TypeScript']),
    L('lld', 'lld-concurrency', 'Concurrency in Java & C#', 60, ['Races, deadlocks, CAS', 'ConcurrentHashMap, BlockingQueue / Channel<T>, SemaphoreSlim', 'Write a thread-safe counter both ways']),
    L('eng', 'eng-communication', 'English: answer endings', 30, ['Practise closing each answer with a one-line result', 'Record 3 answers; count fillers']),
  ]},
  { day: 16, theme: 'Advanced graphs, first MCP server in C#', hours: 8, slots: [
    SR,
    L('dsa', 'dsa-graphs-adv', 'Advanced graphs: learn', 60, ['Dijkstra: Network Delay Time (743)', 'Union-Find: Redundant Connection (684), Number of Connected Components (323)']),
    L('dsa', 'dsa-graphs-adv', 'Advanced graphs: practice', 60, ['Solve: Min Cost to Connect All Points (1584)', 'Solve: Cheapest Flights Within K Stops (787)']),
    L('ai', 'ai-mcp-csharp', 'Project 2 kickoff: MCP server in C#', 60, ['dotnet new console; add ModelContextProtocol + Microsoft.Extensions.Hosting', 'AddMcpServer().WithStdioServerTransport().WithToolsFromAssembly()', 'One [McpServerTool] "GetPolicy(policyNumber)" with fake data']),
    L('ai', 'ai-mcp-csharp', 'Project 2: claims tools', 60, ['Add tools: SearchClaims, GetClaimStatus, ListRequiredDocuments', 'Test with MCP Inspector', 'Logs go to stderr only']),
    L('sd', 'sd-case-feed', 'Design: news feed', 60, ['Fan-out on write vs read, hybrid for celebrities', 'Feed storage, ranking pipeline, media/CDN', 'Cursor pagination']),
    L('net', 'net-runtime', '.NET runtime: interview-depth revision', 60, ['Explain GC to a junior in 2 minutes (aloud)', 'Diagnose a memory leak: dotnet-counters, dotnet-dump', 'Native AOT trade-offs']),
    R('proj', 'Zeux Innovation Master Class — session', 60, 'Watch one Zeux master class session. Write 3 key takeaways and how one idea could become a feature in your AI projects.'),
    L('eq', 'eq-resilience', 'Confidence: evidence log', 30, ['Write 10 things you have already done well in your career', 'Add 1 new win from this week']),
  ]},
  { day: 17, theme: 'Greedy, insurance platform design, MCP resources', hours: 8.5, slots: [
    SR,
    L('dsa', 'dsa-greedy-intervals', 'Greedy & intervals: learn', 60, ['Solve: Merge Intervals (56), Insert Interval (57)', 'Solve: Non-overlapping Intervals (435)']),
    L('dsa', 'dsa-greedy-intervals', 'Greedy & intervals: practice', 60, ['Solve: Jump Game (55), Gas Station (134)', 'Solve: Meeting Rooms II (253), Partition Labels (763)']),
    L('sd', 'sd-case-insurance', 'Design: insurance claims & payments platform', 60, ['Claim state machine and audit', 'Idempotent payouts, ledger, reconciliation', 'Documents via SAS, async fraud scoring, multi-tenancy']),
    L('ai', 'ai-mcp', 'Project 2: resources, prompts, real host', 60, ['Add a resource (policy document) and a prompt ("summarise claim")', 'Connect the server to VS Code or Claude Desktop', 'Run 3 real conversations that use your tools']),
    L('lld', 'lld-lru-ratelimiter', 'LLD: LRU cache & rate limiter', 60, ['Implement LRU (HashMap + DLL) in Java', 'Implement token bucket with pluggable strategy', 'Discuss thread safety']),
    L('az', 'az-waf', 'Azure Well-Architected Framework', 60, ['Five pillars with one design decision each', 'RTO/RPO, active-active vs active-passive', 'IaC with Bicep — read one sample']),
    L('react', 'react-advanced', 'React: build a mini dashboard', 60, ['Build a claims dashboard UI (list + filter + detail)', 'Memoise where it actually helps; measure']),
    L('beh', 'beh-leadership', 'Leadership stories', 60, ['Prepare: conflict, mentoring, influence without authority, ambiguity', 'One story each, 2 minutes, aloud']),
  ]},
  { day: 18, theme: 'Tries, reliability, multi-agent design', hours: 8.5, slots: [
    SR,
    L('dsa', 'dsa-tries-strings', 'Tries & strings', 60, ['Solve: Implement Trie (208)', 'Solve: Design Add and Search Words (211)', 'Read: Word Search II (212) approach']),
    L('dsa', 'mix:dsa', 'DSA mixed timed set', 60, ['3 random mediums from patterns done so far', '20 minutes each, talk aloud', 'Note which pattern you recognised and how fast']),
    L('sd', 'sd-observability', 'Reliability & observability', 60, ['SLI/SLO/SLA, error budgets, golden signals', 'Circuit breaker, retries with jitter, bulkheads', 'OpenTelemetry tracing']),
    L('ai', 'ai-agents', 'Multi-agent orchestration', 60, ['Sequential, concurrent, handoff, group chat patterns', 'SK ChatCompletionAgent; read about Microsoft Agent Framework', 'Design doc: claims triage with 3 agents']),
    L('ai', 'ai-agents', 'Project 3 kickoff: claims triage agents', 60, ['Create repo "claims-triage-agents"', 'Agent 1: intake (extract fields), Agent 2: policy checker, Agent 3: reviewer', 'Run them sequentially on 3 sample claims']),
    L('net', 'net-architecture', 'CQRS, events, microservices', 60, ['CQRS read models, domain vs integration events', 'Outbox in .NET', 'When not to use microservices']),
    R('sd', 'Scaler system design session', 60, 'Watch one Scaler session (chat/feed/notification). Write 3 takeaways and one thing you would design differently.'),
    R('beh', 'Mock behavioral: record yourself', 60, 'Record answers to: tell me about yourself, why did you leave, biggest impact, a conflict. Watch them back and write 3 improvements.'),
  ]},
  { day: 19, theme: 'Mocks begin: DSA + SD + agents on MCP', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 mediums in 60 min', 60, ['Pick 2 unseen mediums', 'Clarify → examples → approach → code → test, aloud', 'Write what slowed you down']),
    L('dsa', 'dsa-dp-2d', 'DP: harder problems', 60, ['Solve: Longest Palindromic Substring (5)', 'Solve: Interleaving String (97)']),
    L('sd', 'sd-staff', 'Staff-level design thinking', 60, ['Drive requirements & non-goals', 'Trade-off statements, evolution at 10×', 'Build vs buy, strangler fig migrations']),
    L('sd', 'mix:sd', 'SD mock: rate-limited API gateway', 60, ['45-minute mock on paper/whiteboard tool', 'Requirements → estimation → HLD → deep dive → trade-offs', 'Self-review against the checklist']),
    L('ai', 'ai-mcp-csharp', 'Project 3: agents call your MCP server', 60, ['Connect SK agents to your C# MCP server tools', 'Add an approval step before any "write" tool', 'Log tokens and tool calls']),
    L('ai', 'ai-eval-safety', 'Evals, guardrails, cost', 60, ['Build an eval set (10 cases) for Project 1 or 3', 'Guardrails and Responsible AI principles', 'Estimate monthly cost for 10k conversations']),
    L('az', 'mix:az', 'AZ-900 practice test', 60, ['Full practice assessment on MS Learn', 'Review every wrong answer', 'Book the exam date if scoring 80%+']),
    L('react', 'react-patterns', 'React: tests & error handling', 60, ['React Testing Library test for your dashboard', 'Error boundary for the detail view']),
    L('eng', 'eng-communication', 'English: mock self-intro v2', 30, ['Re-record your 2-minute intro', 'Compare with Day 1 recording']),
  ]},
  { day: 20, theme: 'LLD + SD mocks, Claude 101, project 3 demo', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems timed', 60, ['1 medium + 1 medium-hard', 'Aloud, timed, then compare with best solution']),
    L('dsa', 'dsa-graphs-adv', 'Graphs: harder problems', 60, ['Solve: Alien Dictionary (269) or Course Schedule II (210)', 'Solve: Swim in Rising Water (778)']),
    L('lld', 'mix:lld', 'LLD mock: movie ticket booking', 60, ['45 minutes: entities, seat locking, payments, patterns', 'Write core classes', 'Self-review']),
    L('sd', 'mix:sd', 'SD mock: distributed job scheduler', 60, ['Requirements, at-least-once execution, leases, retries', 'Storage, partitioning, observability']),
    L('ai', 'ai-agents', 'Project 3: finish & demo', 60, ['README + architecture diagram', 'Record a 2-minute demo video', 'Push to GitHub']),
    L('ai', 'ai-claude-101', 'Claude 101 course', 60, ['Complete the Claude 101 course modules', 'Practise prompt structure with XML tags', 'Compare tool use in Claude API vs Semantic Kernel']),
    L('net', 'net-modern', '.NET: performance interview questions', 60, ['Answer aloud: GC, async, LINQ costs, allocations', 'One BenchmarkDotNet comparison (string concat vs StringBuilder)']),
    L('eng', 'eng-communication', 'English: explain Project 3 in 2 minutes', 30, ['Problem → architecture → your decisions → result', 'Record once, cut fillers']),
    L('beh', 'beh-star', 'STAR polish', 30, ['Turn your 4 scenarios into 6–8 stories mapped to themes', 'Trim each to 2 minutes']),
    L('eq', 'eq-resilience', 'Consistency check-in', 30, ['Review your streak and habit points', 'Apply "never miss twice" to one weak habit']),
  ]},
  { day: 21, theme: 'Sunday — surprise test, feedback, portfolio', hours: 4.5, light: true, slots: sunday(3, [
    R('proj', 'Portfolio polish', 30, 'Update the READMEs of your AI projects: problem, architecture, what you learned, demo link. List what is still missing.'),
  ]) },

  // ───────────── WEEK 4 — Staff-level depth & mock loops ─────────────
  { day: 22, theme: 'Distributed KV store, MCP over HTTP, AZ-900', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems', 60, ['Timed, aloud', 'Log mistakes in your error notebook']),
    L('dsa', 'mix:dsa', 'DSA: weakest pattern revision', 60, ['Check dashboard accuracy; pick the weakest DSA module', 'Solve 2 more problems of that pattern']),
    L('sd', 'sd-consistency', 'Design: distributed key-value store', 60, ['Partitioning (consistent hashing), replication, quorums', 'Conflict resolution, hinted handoff, anti-entropy', 'Compare to Cosmos DB']),
    L('az', 'mix:az', 'AZ-900 full practice test #2', 60, ['Timed practice test', 'Review weak areas']),
    L('ai', 'ai-mcp-csharp', 'MCP over HTTP + deploy', 60, ['ModelContextProtocol.AspNetCore: WithHttpTransport() + MapMcp()', 'Containerise and deploy to Azure Container Apps', 'Add Entra ID auth notes to README']),
    L('react', 'react-advanced', 'React: interview Q&A', 60, ['Answer aloud: reconciliation, keys, memoisation, effects', 'Server Components in one paragraph']),
    L('ai', 'ai-azure-openai', 'Azure OpenAI in production', 60, ['APIM as AI gateway: token limits, load balancing across deployments', 'PTU vs pay-as-you-go, handling 429s', 'Managed identity end to end']),
    L('lld', 'lld-concurrency', 'Concurrency deep dive', 60, ['Producer-consumer both in Java and C#', 'Deadlock example + fix by lock ordering']),
    L('eng', 'eng-communication', 'English: mock design narration', 30, ['Narrate the KV store design for 5 minutes, recorded']),
  ]},
  { day: 23, theme: '.NET + Azure architecture depth, advanced RAG', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems', 60, ['Timed, aloud', 'Write complexity before coding']),
    L('dsa', 'dsa-dp-2d', 'DP mixed revision', 60, ['Re-solve 2 DP problems you struggled with, without looking', 'Write the recurrence first']),
    L('sd', 'mix:sd', 'SD mock: video streaming platform', 60, ['Upload pipeline, transcoding, CDN, metadata', 'Adaptive bitrate, view counts at scale']),
    L('net', 'mix:net', '.NET mock Q&A', 60, ['20 rapid questions across runtime, async, ASP.NET Core, EF Core', 'Answer aloud; note gaps']),
    L('az', 'az-arch', 'Design: Azure architecture for an insurance SaaS', 60, ['Draw it: Front Door, APIM, Container Apps, Service Bus, Cosmos DB, AI Search, Key Vault', 'Explain identity, networking, DR']),
    L('ai', 'ai-rag', 'Advanced RAG', 60, ['Hybrid search + semantic ranker', 'Query rewriting, chunk sizes experiment', 'Measure groundedness on your eval set']),
    L('react', 'react-patterns', 'React: feature end to end', 60, ['Add a claim-detail page with data fetching, loading and error states', 'One custom hook, one test']),
    L('beh', 'beh-star', 'Behavioral mock: 6 stories aloud', 60, ['Random order, 2 minutes each, recorded', 'Rate each 1–5 on clarity and impact']),
    L('eq', 'eq-resilience', 'Quick conclusions: pause practice', 30, ['Today in every quiz: read all options before choosing', 'Note one moment you jumped to a conclusion today']),
  ]},
  { day: 24, theme: 'LLD mock, design doc, agent from scratch', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems', 60, ['Timed, aloud']),
    L('dsa', 'dsa-tries-strings', 'Strings: harder problems', 60, ['Solve: Word Search II (212)', 'Solve: Minimum Window Substring (76)']),
    L('lld', 'mix:lld', 'LLD mock: elevator system', 60, ['State pattern, scheduling strategy, concurrency', 'Core classes in Java or C#']),
    L('sd', 'sd-staff', 'Write a design doc', 60, ['1-page design doc for Project 3: context, goals/non-goals, options, decision, risks, rollout', 'Add an ADR for one key decision']),
    L('ai', 'ai-agents', 'Build an agent loop from scratch', 60, ['No framework: call the chat API, parse tool calls, execute, loop', 'Add max-iterations and a token budget', 'Compare with Semantic Kernel']),
    L('react', 'mix:react', 'React mock Q&A', 60, ['20 rapid questions, answer aloud', 'Code a custom hook useDebounce from memory']),
    L('net', 'net-aspnetcore', 'ASP.NET Core in production', 60, ['Resilience handlers for HttpClient', 'Rate limiting middleware, health checks', 'OpenTelemetry traces and metrics']),
    L('az', 'az-waf', 'Well-Architected review of your design', 60, ['Review Day 23 Azure design against the 5 pillars', 'List 3 improvements']),
    L('eng', 'eng-communication', 'English: stakeholder update', 30, ['Write a 5-line status update with risk and ask', 'Read aloud']),
  ]},
  { day: 25, theme: 'Payments design, evals, publish your work', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems', 60, ['Timed, aloud']),
    L('dsa', 'dsa-greedy-intervals', 'Greedy revision', 60, ['Re-solve Meeting Rooms II and Gas Station without notes', '1 new greedy problem']),
    L('sd', 'mix:sd', 'SD mock: payment system', 60, ['Idempotency, ledger, PSP integration, reconciliation', 'Exactly-once illusions, retries, outbox']),
    L('ai', 'ai-eval-safety', 'Evals in CI', 60, ['Run your eval set from a script; fail if score drops', 'Add LLM-as-judge with a rubric', 'Track cost per run']),
    R('proj', 'Publish & share your work', 60, 'Make the AI project repos presentable (README, diagram, demo). Draft a LinkedIn post about what you built and learned. Paste the draft here.'),
    L('net', 'mix:net', '.NET architecture mock', 60, ['Explain clean architecture + DDD on your last product', 'Answer: monolith vs microservices for a 15-person team']),
    L('lld', 'mix:lld', 'LLD from memory: Splitwise or parking lot', 60, ['Redo one LLD case without notes in 40 minutes', 'Compare with your earlier version']),
    L('beh', 'beh-leadership', 'Staff behaviors & negotiation', 60, ['Influence, mentoring, delivering bad news', 'Prepare your salary-negotiation notes (range, total comp, walk-away)']),
    L('eq', 'eq-resilience', 'Resilience: rejection plan', 30, ['Write what you will do after a rejection (24-hour rule)', 'Re-read your evidence log']),
  ]},
  { day: 26, theme: 'Full mock day', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA round 1', 60, ['2 problems, 60 minutes, as a real interview']),
    L('dsa', 'mix:dsa', 'DSA round 2', 60, ['2 problems, different patterns']),
    L('sd', 'mix:sd', 'System design round', 60, ['Pick an unseen problem (e.g. ride-hailing, ticketing)', 'Full 45 minutes + self-review']),
    L('lld', 'mix:lld', 'LLD round', 60, ['Pick: Snake & Ladder, library, or vending machine', '45 minutes + code']),
    L('ai', 'mix:ai', 'AI round', 60, ['Explain RAG, agents, MCP, SK aloud with your projects as examples', '20 rapid questions']),
    L('az', 'mix:az', 'Azure round', 60, ['Mixed AZ-900 + architecture + Cosmos DB questions', 'Explain one Azure design end to end']),
    L('react', 'mix:react', 'React round', 60, ['Build a small component live in 30 minutes', 'Rapid Q&A']),
    R('beh', 'Revise previous interview preparations', 60, 'Compare your answers today with your old interview notes. What is clearly better now? What still needs work?'),
    L('eng', 'eng-communication', 'English: review recordings', 30, ['Watch 2 of today’s recordings', 'Fix the top 2 issues']),
  ]},
  { day: 27, theme: 'Staff-level ambiguity, final topic sweeps', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'DSA mock: 2 problems', 60, ['Timed, aloud']),
    L('dsa', 'mix:dsa', 'DSA: weakest pattern', 60, ['Use dashboard accuracy to pick it', '2 problems']),
    L('sd', 'sd-staff', 'SD mock: ambiguous Staff-level prompt', 60, ['"Our claims platform is slow and costly — fix it" — drive the problem', 'Prioritise, phase the plan, define metrics']),
    L('net', 'mix:net', '.NET deep revision', 60, ['Runtime, async, ASP.NET Core, EF Core — 1 page from memory each']),
    L('react', 'mix:react', 'React revision', 60, ['Hooks, performance, patterns — 1 page from memory']),
    L('ai', 'ai-mcp', 'MCP revision & extension', 60, ['Explain MCP architecture aloud in 3 minutes', 'Add one more tool to your server']),
    L('az', 'az-cosmosdb', 'Cosmos DB revision', 60, ['Partitioning, RUs, consistency levels from memory', 'Redesign the claims data model in 15 minutes']),
    L('beh', 'mix:beh', 'Full behavioral mock', 60, ['10 questions, recorded, then review', 'Include: why you left, biggest impact, failure, conflict']),
    L('eq', 'eq-resilience', 'Interview-day routine', 30, ['Write your interview-day routine: sleep, water, breathing, warm-up problem']),
  ]},
  { day: 28, theme: 'Sunday — surprise test, plan beyond Day 30', hours: 5, light: true, slots: sunday(4, [
    R('plan', 'Plan beyond Day 30', 60, 'Based on 4 weeks of data: what is strong, what is weak, which companies to apply to first, and your next 30-day plan.'),
  ]) },

  // ───────────── FINAL — Full loop & assessment ─────────────
  { day: 29, theme: 'Full interview loop simulation', hours: 9, slots: [
    SR,
    L('dsa', 'mix:dsa', 'Loop: DSA round', 60, ['2 problems, 60 minutes, camera on']),
    L('sd', 'mix:sd', 'Loop: system design round', 60, ['Unseen problem, 45 minutes + review']),
    L('lld', 'mix:lld', 'Loop: LLD round', 60, ['Unseen problem, 45 minutes + code']),
    L('net', 'mix:net', 'Loop: .NET & Azure round', 60, ['Rapid questions + one Azure design']),
    L('ai', 'mix:ai', 'Loop: AI round', 60, ['Walk through your 3 projects like a demo', 'Answer follow-ups on trade-offs']),
    L('beh', 'mix:beh', 'Loop: behavioral round', 60, ['Hiring-manager style, 45 minutes']),
    L('react', 'mix:react', 'Loop: React round', 60, ['Build a small component live in 30 minutes', 'Q&A']),
    R('plan', 'Loop debrief', 60, 'For each round today: score yourself 1–5, the biggest gap, and the one fix you will practise next.'),
    L('eng', 'eng-communication', 'English: final self-intro', 30, ['Record final intro; compare with Day 1 and Day 19']),
  ]},
  { day: 30, theme: 'Final assessment & next 30 days', hours: 9, slots: [
    SR,
    { track: 'test', kind: 'final', title: 'Final assessment (40 questions)', min: 90, tasks: ['40 questions across all tracks', 'No notes, one sitting'] },
    R('test', 'Final feedback review', 60, 'Go through every wrong answer of the final assessment. Write the corrected idea in your own words.'),
    { track: 'review', kind: 'weak', title: 'Weak-topic re-study', min: 60, tasks: ['The app picks your weakest module overall', 'Re-study and pass its quiz'] },
    L('dsa', 'mix:dsa', 'Final DSA timed set', 60, ['2 problems, timed']),
    L('sd', 'mix:sd', 'Final SD mock', 60, ['One full design you have not done before']),
    R('proj', 'Resume & portfolio update', 60, 'Update your resume and LinkedIn with: AI projects, MCP server, certifications done, Staff-level impact bullets with numbers. Paste your 3 best bullets here.'),
    R('plan', '30-day retrospective & next 30 days', 60, 'What changed in 30 days (skills, habits, focus, anger, confidence)? Your next 30-day plan, with application targets.'),
    L('eq', 'eq-resilience', 'Gratitude & reset', 30, ['Write 5 things you are grateful for from this month', 'Celebrate — you earned it']),
    L('eng', 'eng-communication', 'English: final check', 30, ['Explain your best project in 2 minutes, recorded']),
  ]},
]

// ═══════════════ Additions (v2): AWS, Principles & Patterns, Claude Agent SDK, RAG, drills ═══════════════
// New blocks are appended to each day so that saved progress (keyed by block position) stays valid.
// The warm-up is marked `early` so it is placed first in the morning.

/** Planned hours per day by original day number, before the Sunday swap (steeper ramp: 6 h → 10 h; Sundays 4.5–6 h; review days 4.5 h). */
export const HOURS = [
  6, 6, 6.5, 6.5, 7, 7, 4.5,
  7.5, 7.5, 8, 8, 8.5, 8.5, 5,
  9, 9, 9.5, 9.5, 10, 10, 5.5,
  10, 10, 10, 10, 10, 10, 6,
  10, 10, 4.5, 4.5, 4.5, 4.5, 4.5,
]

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
  'What did these 30 days of preparation change for you?',
  'Explain SOLID with one example from your work.',
  'How would you explain DynamoDB vs Cosmos DB?',
  'Describe an agent you built and how it uses subagents.',
  'What questions do you have for us? (ask 3 strong questions)',
]

const warmup = (day: number): Slot => ({
  track: 'warm', kind: 'reflect', early: true, min: 30,
  title: 'Warm-up: recall (10 min) + spoken English (20 min)',
  prompt: `Recall: ${day === 1 ? 'from memory, list the main skills and courses you have already completed in your career.' : `without notes, write what you learned on Day ${day - 1} — key ideas, then check your notes and mark what you missed.`} Speaking: answer aloud "${SPEAKING[(day - 1) % SPEAKING.length]}" — record 2 minutes, play it back, rate fluency, fillers and clarity (1–5). Write your ratings and one fix here.`,
  tasks: ['10 min: write yesterday’s learning from memory (no notes), then check', '20 min: record a 2-min answer to today’s question, play back, rate yourself, then read aloud for 5 min', 'Note: fillers counted, one phrase to improve'],
})

const TRIGGER = R('eq', 'Weekly trigger review (anger & impulsiveness)', 30,
  'Read this week’s anger/impulse log and "paused before reacting" checks. Which trigger came up most? What did you do, what will you do next time, and what is your one trigger to work on this week?',
  ['Open the Journal tab and read 7 days of anger/impulse notes', 'Count the days you paused before reacting', 'Pick one trigger and one concrete response for next week'])

const RULE = 'Before solving: write 3 clarifying questions + 2 possible approaches (no jumping to a conclusion)'
const withRule = (s: Slot): Slot =>
  s.kind === 'learn' && ['dsa', 'sd', 'lld'].includes(s.track) ? { ...s, tasks: [RULE, ...s.tasks] } : s

/** New 30-min topic blocks for Days 1–30. */
const EXTRA: Record<number, Slot[]> = {
  1: [L('pat', 'pat-principles', 'Principles: DRY, KISS, YAGNI', 30, ['What DRY really means (knowledge, not text)', 'KISS and YAGNI with one example each from your past code', 'Write 3 places in old code where you over-engineered or duplicated'])],
  2: [L('pat', 'pat-principles', 'Principles: SoC, Law of Demeter, composition', 30, ['Separation of concerns, "tell, don’t ask"', 'Law of Demeter — spot a.B().C().D() chains', 'Composition over inheritance: rewrite one inheritance example in C#'])],
  3: [L('pat', 'pat-solid', 'SOLID in C#: S and O', 30, ['SRP: split a PolicyService that rates, emails and renders PDFs', 'OCP: replace a switch with IPremiumRule implementations', 'Write the C# code'])],
  4: [L('pat', 'pat-solid', 'SOLID in C#: L, I and D', 30, ['LSP: Square/Rectangle and NotSupportedException smells', 'ISP: split a fat IRepository', 'DIP vs DI with ASP.NET Core'])],
  5: [L('pat', 'pat-creational', 'Patterns: Singleton & Factory Method (C#)', 30, ['Singleton with Lazy<T> vs a DI singleton', 'Factory Method: CreateClaimProcessor per product line', 'When not to use Singleton'])],
  6: [L('pat', 'pat-creational', 'Patterns: Abstract Factory & Builder (C#)', 30, ['Abstract Factory: cloud client family (storage, queue, secrets)', 'Builder for an InsurancePolicy with optional riders', 'Compare with WebApplication.CreateBuilder'])],
  7: [TRIGGER],
  8: [L('pat', 'pat-structural', 'Patterns: Adapter & Facade (C#)', 30, ['Adapter: wrap a legacy payment client behind IPaymentGateway', 'Facade: one ClaimSubmissionService over 5 services', 'Adapter vs Facade in one sentence'])],
  9: [L('aws', 'aws-compute', 'AWS: global infra & Azure ↔ AWS map', 30, ['Regions, AZs, edge locations', 'Make a 2-column Azure ↔ AWS service map (compute, storage, data, messaging, identity, network)', 'Keep it in your learning notes'])],
  10: [L('pat', 'pat-structural', 'Patterns: Decorator & Proxy (C#)', 30, ['Decorator: CachedPolicyRepository wrapping IPolicyRepository', 'Proxy: lazy-loading / protection proxy', 'DelegatingHandler as a decorator chain'])],
  11: [L('ai', 'ai-rag-search', 'Azure AI Search for RAG: index & vectors', 30, ['Create a search index with a vector field and metadata fields', 'Load your Project 1 chunks into it', 'Run a pure vector query and a keyword query; compare'])],
  12: [L('pat', 'pat-behavioral', 'Patterns: Strategy & State (C#)', 30, ['Strategy: IPremiumCalculator per product', 'State: claim lifecycle classes with transitions', 'Strategy vs State — who switches?'])],
  13: [L('aws', 'aws-compute', 'AWS compute: EC2, Auto Scaling, ECS/Fargate', 30, ['EC2 purchase options (on-demand, reserved, spot)', 'Auto Scaling group behind an ALB across AZs', 'ECS on Fargate vs Azure Container Apps'])],
  14: [TRIGGER],
  15: [L('aws', 'aws-dynamodb', 'DynamoDB: tables, keys, capacity', 30, ['Partition key vs partition + sort key', 'Query vs Scan; item size limit', 'On-demand vs provisioned — compare with Cosmos DB RU/s'])],
  16: [L('aws', 'aws-dynamodb', 'DynamoDB: GSI, LSI, consistency', 30, ['GSI vs LSI rules', 'Eventual vs strong reads', 'Hot partitions and how to avoid them'])],
  17: [L('aws', 'aws-dynamodb', 'DynamoDB: single-table design for claims', 30, ['List access patterns for policies + claims', 'Design PK/SK and one GSI', 'Compare with your Cosmos DB model from Day 15'])],
  18: [L('pat', 'pat-behavioral', 'Patterns: Observer & Command (C#)', 30, ['Observer with C# events and unsubscribe rules', 'Command with Execute/Undo', 'Map to pub/sub and MediatR'])],
  19: [L('aws', 'aws-compute', 'AWS Lambda deep dive', 30, ['Triggers, 15-min limit, cold starts', 'Reserved vs provisioned concurrency', 'Lambda vs Azure Functions'])],
  20: [L('ai', 'ai-claude-sdk', 'Claude Agent SDK: first agent', 30, ['Read the Agent SDK overview (code.claude.com/docs/en/agent-sdk)', 'Install the SDK and run query() with a simple prompt', 'Note how it differs from Semantic Kernel'])],
  21: [TRIGGER],
  22: [L('ai', 'ai-claude-sdk', 'Claude Agent SDK: tools, permissions, hooks', 30, ['Allowed tools and permission modes', 'Add a hook that logs every tool call', 'Block one risky action with a hook'])],
  23: [L('ai', 'ai-rag-search', 'Hybrid search + semantic ranker hands-on', 30, ['Turn on hybrid (BM25 + vector) for your index', 'Add the semantic ranker', 'Compare top-3 results for your 5 eval questions'])],
  24: [L('ai', 'ai-claude-sdk', 'Claude Agent SDK: custom tools via MCP', 30, ['Expose one custom tool through an in-process MCP server', 'Allow it in options and call it from a prompt', 'Log the tool input/output'])],
  25: [L('aws', 'aws-dynamodb', 'DynamoDB: streams, TTL, transactions, DAX', 30, ['Streams → Lambda vs Cosmos DB change feed', 'TTL for expiring data, transactions, DAX', 'One-page DynamoDB vs Cosmos DB comparison'])],
  26: [L('pat', 'mix:pat', 'Refactoring kata: principles + patterns', 30, ['Take a messy 100-line C# class (or old code)', 'Apply SRP, OCP and one pattern', 'Write before/after notes'])],
  27: [L('ai', 'ai-claude-sdk', 'Claude Agent SDK: subagents', 30, ['Define 2 subagents (e.g. policy-checker, reviewer) with their own prompts and tools', 'Let the main agent delegate to them', 'Compare with your SK multi-agent Project 3'])],
  28: [TRIGGER],
  29: [L('aws', 'aws-s3', 'AWS S3: classes, lifecycle, consistency', 30, ['Storage classes and lifecycle rules', 'Strong consistency, versioning, durability', 'Map to Azure Blob tiers'])],
  30: [L('aws', 'aws-s3', 'AWS S3: security, presigned URLs, events', 30, ['Block Public Access, bucket policies', 'Presigned URLs vs Azure SAS', 'S3 events → Lambda/SQS'])],
}

const sweep = (track: Track, label: string, min: Slot['min']): Slot =>
  L(track, `mix:${track}`, `30-day sweep: ${label}`, min, ['List every module of this track from memory', 'Open your learning-notes files for the track and fill gaps', 'Take the mixed quiz'])
const WEAK: Slot = { track: 'review', kind: 'weak', title: 'Weak-topic re-study', min: 60, tasks: ['The app picks your weakest module overall', 'Re-study it from your notes', 'Pass its quiz'] }

/** Review days 31–35: 30-day revisit + a sweep of every track + the remaining new topics. */
const REVIEW_DAYS: Day[] = [
  { day: 31, theme: 'Review week: DSA & patterns sweep, AWS messaging', hours: 4.5, light: true, slots: [
    SR,
    L('aws', 'aws-messaging', 'AWS messaging: SQS, SNS, EventBridge, Kinesis', 60, ['SQS visibility timeout, DLQ, Standard vs FIFO', 'SNS fan-out, EventBridge rules, Kinesis', 'Map each to Service Bus / Event Grid / Event Hubs']),
    L('pat', 'mix:pat', 'Patterns interview Q&A aloud', 30, ['Explain SOLID + 6 patterns aloud with C# examples', 'Record and review one answer']),
    sweep('dsa', 'DSA', 90),
    sweep('pat', 'Principles & Patterns', 30),
  ]},
  { day: 32, theme: 'Review week: system design & LLD sweep, AWS IAM', hours: 4.5, light: true, slots: [
    SR,
    L('aws', 'aws-iam-api', 'AWS IAM, API Gateway & Cognito', 60, ['Roles vs users, policy evaluation, SCPs', 'API Gateway auth options', 'Cognito vs Entra External ID']),
    sweep('sd', 'System Design', 60),
    sweep('lld', 'LLD', 30),
    WEAK,
  ]},
  { day: 33, theme: 'Review week: .NET, Azure & AWS sweep, AWS networking', hours: 4.5, light: true, slots: [
    SR,
    L('aws', 'aws-vpc', 'AWS networking: VPC, ELB, Route 53, CloudFront', 60, ['Public/private subnets, NAT, SG vs NACL', 'ALB vs NLB, Route 53 policies, CloudFront', 'VPC endpoints vs Azure Private Endpoints']),
    sweep('net', '.NET', 30),
    sweep('az', 'Azure', 30),
    sweep('aws', 'AWS', 30),
    WEAK,
  ]},
  { day: 34, theme: 'Review week: AI, React, behavioral sweep, Claude Agent SDK + MCP', hours: 4.5, light: true, slots: [
    SR,
    L('ai', 'ai-claude-sdk', 'Claude Agent SDK + your C# MCP server', 60, ['Connect your C# MCP server (Project 2) to an Agent SDK agent', 'Orchestrator + 2 subagents run claims triage end to end', 'Add the result to your Project 3 README']),
    sweep('ai', 'AI / Agents / MCP', 60),
    sweep('react', 'React', 30),
    sweep('beh', 'Behavioral', 30),
    sweep('eng', 'English', 30),
  ]},
  { day: 35, theme: 'Review week: RAG evaluation, AWS design, close', hours: 4.5, light: true, slots: [
    SR,
    L('ai', 'ai-rag-search', 'RAG evaluation & failure modes', 60, ['Measure recall@k and groundedness on your eval set', 'Fix one retrieval failure (chunking, hybrid, filters)', 'Write results in your Project 1 README']),
    L('aws', 'mix:aws', 'Design the claims platform on AWS', 30, ['Redraw your Azure design with AWS services', 'Note 3 differences that matter in an interview']),
    sweep('eq', 'EQ & Resilience', 30),
    WEAK,
    R('plan', 'Close the 35 days', 30, 'What stuck, what still slips, which topics you will keep revising weekly, and your application plan for the next 2 weeks.'),
  ]},
]

/**
 * The plan starts on a Tuesday, so each light test day is swapped with the day before it
 * to keep it on a Sunday (Days 6, 13, 20, 27). Content, hours and extras move together.
 */
const SWAP: Record<number, number> = { 6: 7, 7: 6, 13: 14, 14: 13, 20: 21, 21: 20, 27: 28, 28: 27 }

export const PLAN: Day[] = [...BASE, ...REVIEW_DAYS].map(d => {
  const day = SWAP[d.day] ?? d.day
  return {
    ...d,
    day,
    hours: HOURS[d.day - 1],
    slots: [...d.slots.map(withRule), ...(EXTRA[d.day] ?? []), warmup(day)],
  }
}).sort((a, b) => a.day - b.day)
