# Top 1% — 30-Day Interview Prep

A personal, hour-by-hour learning tracker for moving from **Technical Lead (.NET + Azure)** to a **Staff/Principal Engineer role at a product company**.

- **30 days**, Mon 14 Dec 2026 → Tue 12 Jan 2027
- **Every hour planned**, 6:30 AM – 10:30 PM, with a break inside every block
- **Tick a task → answer 5 questions → need 4 right**, or it unchecks and adds a 45-min re-study block tonight
- **Spaced repetition** every day (topics from 1, 3, 7 and 14 days ago + your weak modules)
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
| 523 questions in 65 modules | `src/data/q-*.ts` |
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
| .NET | Runtime & GC, async, ASP.NET Core, EF Core, modern C#, clean architecture/DDD/CQRS | 6 |
| Azure | AZ-900 (3 modules), Cosmos DB, architecture building blocks, Well-Architected | 6 |
| React | Fundamentals, performance, patterns & TypeScript | 3 |
| AI | LLM basics, Azure OpenAI, Semantic Kernel, agents, MCP, MCP in C#, RAG, evals & safety, Claude 101 | 9 |
| Behavioral & soft skills | STAR stories, leadership + "why did you leave", English, emotional intelligence & resilience | 4 |

Plus writing blocks for things only you know: goals, your 3–4 high-impact scenarios, revising old interview notes, Zeux master classes, Scaler system design sessions, retrospectives.

## Study hours ramp

| Days | 1–2 | 3–4 | 5–6 | 7 (Sun) | 8–9 | 10–11 | 12–13 | 14 (Sun) | 15–16 | 17–18 | 19–20 | 21 (Sun) | 22–27 | 28 (Sun) | 29–30 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hours | 5 | 5.5 | 6 | 3.5 | 6.5 | 7 | 7.5 | 4 | 8 | 8.5 | 9 | 4.5 | 9 | 5 | 9 |

Complexity rises the same way: Week 1 foundations → Week 2 core patterns + first AI project → Week 3 advanced patterns + MCP → Week 4 Staff-level depth and mock interviews → Days 29–30 full interview loop and final assessment.

## Daily shape

| Time | Block |
|---|---|
| 6:30 | Wake · 2 glasses of water · no phone |
| 6:45 | Walk / exercise / yoga |
| 7:30 | Pooja + Inner Engineering practice |
| 8:00 | Breakfast (no bread, no cheese, no added sugar) |
| 8:30 – 12:30 | Study window 1 (deepest work) |
| 12:30 | Lunch + rest |
| 13:30 – 16:30 | Study window 2 |
| 16:30 | Evening walk, fruit, water |
| 17:30 – 19:30 | Study window 3 |
| 19:30 | Dinner + family |
| 20:30 | Stretch zone — re-study blocks from failed quizzes |
| 21:30 | Read a book |
| 22:00 | Journal: wins, anger/impulse log, focus score, tomorrow's first task |
| 22:30 | Lights out |

On lighter days the unused study time shows as free time.

## Certifications & courses on the plan

- **AZ-900** — 3 learning modules (Days 1–11) and 2 full practice tests (Days 19, 22). Book the exam once you score 80%+.
- **Azure Cosmos DB** — fundamentals (Day 9), claims data-model deep dive (Day 15), revision (Day 27).
- **Claude 101** — Day 20.
- **Zeux Innovation Master Classes** — Days 4 and 16.
- **Scaler System Design sessions** — Days 6, 12 and 18.
