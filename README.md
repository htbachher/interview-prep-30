# Top 1% — 30-Day Interview Prep (+ 5-day review week)

A personal, hour-by-hour learning tracker for moving from **Technical Lead (.NET + Azure)** to a **Staff/Principal Engineer role at a product company**.

- **30 days + 5 review days**, Tue 15 Dec 2026 → Wed 13 Jan 2027, then review days 31–35 (Thu 14 → Mon 18 Jan 2027). Surprise tests on Sundays: Days 6, 13, 20, 27
- **Every hour planned**, 6:30 AM – 10:30 PM, with a break inside every block
- **Tick a task → answer 5 questions → need 4 right**, or it unchecks and adds a 45-min re-study block tonight
- **Spaced repetition** every day (topics from 1, 3, 7, 14 and 30 days ago + your weak modules); Days 31–35 sweep every track
- **Daily warm-up**: 10-min recall from memory + 20-min spoken English
- **Missed a day?** The next day gets a required 30-min recovery block with a quiz
- **Sunday surprise test** (20 questions) with feedback: what went right, what went wrong and why, discipline stats, next steps
- **Gamified**: XP and 8 levels (Rebooting → Top 1%), streaks, 16 badges, habit points

## Run it

```bash
npm install
npm run dev        # open the printed localhost URL
```

Other commands: `npm run build` (production build into `dist/`), `npm run check` (validates the plan and question banks), `npm run roadmap` (regenerates [docs/ROADMAP.md](docs/ROADMAP.md) after you edit the plan).

Progress is saved in your browser's local storage. **Export a backup every Sunday** from *How it works*.

## What's inside

| Area | Where |
|---|---|
| 30-day hour-by-hour plan | [src/data/plan.ts](src/data/plan.ts) → readable copy in [docs/ROADMAP.md](docs/ROADMAP.md) |
| Daily routine (walk, pooja, meals, reading, journal) | [src/data/routine.ts](src/data/routine.ts) |
| 631 questions in 78 modules | `src/data/q-*.ts` |
| Rules: quiz size, pass mark, stretch, XP, levels, badges | [src/lib/game.ts](src/lib/game.ts) (constants at the top) |
| Discipline, health and mindset system | [docs/DAILY-DISCIPLINE.md](docs/DAILY-DISCIPLINE.md) |
| Plan for your weaknesses | [docs/WEAKNESSES.md](docs/WEAKNESSES.md) |
| The 3 AI projects | [docs/AI-PROJECTS.md](docs/AI-PROJECTS.md) |
| Resources by track | [docs/RESOURCES.md](docs/RESOURCES.md) |

## Tracks covered

| Track | What | Quiz modules |
|---|---|---|
| DSA (Java) | Big-O → arrays, two pointers, sliding window, stacks, binary search, linked lists, trees, heaps, graphs, backtracking, DP, greedy, tries | 16 |
| System Design | Fundamentals, estimation, caching, databases, messaging, APIs, consistency, reliability, Staff-level trade-offs + 5 case studies (incl. insurance claims & payments) | 14 |
| LLD | SOLID, design patterns, parking lot, Splitwise, LRU / rate limiter, concurrency | 7 |
| Principles & Patterns (C#) | DRY, KISS, YAGNI, Law of Demeter, SOLID in C#, 12 key GoF patterns (Singleton, Factory Method, Abstract Factory, Builder, Adapter, Decorator, Facade, Proxy, Strategy, State, Observer, Command) | 5 |
| .NET | Runtime & GC, async, ASP.NET Core, EF Core, modern C#, clean architecture/DDD/CQRS | 6 |
| Azure | AZ-900 (3 modules), Cosmos DB, architecture building blocks, Well-Architected | 6 |
| AWS | Global infra & compute (EC2, Lambda, Fargate), DynamoDB, S3, SQS/SNS/EventBridge/Kinesis, IAM/API Gateway/Cognito, VPC/ELB/Route 53/CloudFront, Azure ↔ AWS mapping | 6 |
| React | Fundamentals, performance, patterns & TypeScript | 3 |
| AI | LLM basics, Azure OpenAI, Semantic Kernel, agents, MCP, MCP in C#, RAG, RAG with Azure AI Search & evaluation, Claude Agent SDK (agents & subagents), evals & safety, Claude 101 | 11 |
| Behavioral & soft skills | STAR stories, leadership + "why did you leave", English, emotional intelligence & resilience | 4 |

Plus writing blocks for things only you know: goals, your 3–4 high-impact scenarios, revising old interview notes, Zeux master classes, Scaler system design sessions, retrospectives.

## Study hours ramp

| Days | 1–2 | 3–4 | 5 | 6 (Sun) | 7 | 8–9 | 10–11 | 12 | 13 (Sun) | 14 | 15–16 | 17–18 | 19 | 20 (Sun) | 21–26 | 27 (Sun) | 28–30 | 31–35 (review) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hours | 6 | 6.5 | 7 | 4.5 | 7 | 7.5 | 8 | 8.5 | 5 | 8.5 | 9 | 9.5 | 10 | 5.5 | 10 | 6 | 10 | 4.5 |

The plan starts on a Tuesday, so each Sunday light day sits one day earlier than a plain 7-day count (Days 6, 13, 20, 27).

Total: 267.5 focused study hours. Every day includes the 30-min warm-up; every Sunday includes a 30-min trigger review.

Complexity rises the same way: Week 1 foundations → Week 2 core patterns + first AI project → Week 3 advanced patterns + MCP → Week 4 Staff-level depth and mock interviews → Days 29–30 full interview loop and final assessment → Days 31–35 review week (30-day revisit, a sweep of every track, last AWS / Claude Agent SDK / RAG topics).

## Daily shape

| Time | Block |
|---|---|
| 6:30 | Wake · 2 glasses of water · no phone |
| 6:45 | Walk / exercise / yoga |
| 7:30 | Pooja + Inner Engineering practice |
| 8:00 | Breakfast (no bread, no cheese, no added sugar) |
| 8:30 | Warm-up: recall + spoken English (30 min) |
| 9:00 – 12:30 | Study window 1 (deepest work) |
| 12:30 | Lunch + rest |
| 13:30 – 16:30 | Study window 2 |
| 16:30 | Evening walk, fruit, water |
| 17:30 – 19:30 | Study window 3 |
| 19:30 | Dinner + family |
| 20:30 – 21:30 | Study window 4 — only on days longer than 9 h (Days 17–30) |
| 20:30 (21:30 on 10-h days) | Stretch zone — re-study blocks from failed quizzes and the missed-day recovery block |
| 21:30 | Read a book |
| 22:00 | Journal: what went well, what didn't, one improvement, wins, anger/impulse log, focus score |
| 22:30 | Lights out |

On lighter days the unused study time shows as free time. On 10-hour days a failed quiz moves the stretch zone to 9:30 PM, so it uses your reading time that night.

## Certifications & courses on the plan

- **AZ-900** — 3 learning modules (Days 1–11) and 2 full practice tests (Days 19, 22). Book the exam once you score 80%+.
- **Azure Cosmos DB** — fundamentals (Day 9), claims data-model deep dive (Day 15), revision (Day 28).
- **Claude 101** — Day 21.
- **Zeux Innovation Master Classes** — Days 4 and 16.
- **Scaler System Design sessions** — Days 7, 12 and 18.
- **DRY, SOLID & design patterns (C#)** — Days 1–5, 7, 8, 10, 12, 18, 26, 31.
- **AWS (no certification)** — Days 9, 14, 15–17, 19, 25, 29–33, 35.
- **Claude Agent SDK** — Days 21, 22, 24, 28, 34.

All courses are recordings, so they sit in normal study blocks. Exams are not booked by the plan — book them yourself when practice scores are 80%+.
