# Top 1% — 50-Day Interview Prep

A personal, hour-by-hour learning tracker for moving from **Technical Lead (.NET + Azure)** to a **Staff/Principal Engineer role at a product company**.

- **50 days**, Wed 16 Dec 2026 → Wed 3 Feb 2027. Day 1 starts at 11 AM; every other day starts at 10 AM
- **3 deep-work blocks a day**: Block 1 10 AM–1 PM (DSA), Block 2 2–4 PM (system design / LLD), Block 3 from 8:45 PM (Azure, AWS, .NET, React, AI, behavioural, review) — 50 min focus + 10 min break every hour
- **3 hours of freelancing** every day, 4:45–7:45 PM
- **Tick a task → answer 5 questions → need 4 right**, or it unchecks and adds a 45-min re-study block tonight
- **Spaced repetition** every day (topics from 1, 3, 7, 14 and 30 days ago + your weak modules)
- **Daily warm-up** (9:40 AM): 15 min spoken English + 5 min planning
- **Missed a day?** The next day gets a required 30-min recovery block with a quiz
- **Sunday surprise test** (20 questions) on Days 5, 12, 19, 26, 33, 40, 47, with feedback: what went right, what went wrong and why, discipline stats, next steps
- **Review & mock days** 46, 48, 49 and a 40-question **final assessment** on Day 50
- **Gamified**: XP and 8 levels (Rebooting → Top 1%), streaks, 16 badges, habit points

## Run it

```bash
npm install
npm run dev        # open the printed localhost URL
```

Other commands: `npm run build` (production build into `dist/`), `npm run check` (validates the plan and question banks), `npm run roadmap` (regenerates [docs/ROADMAP.md](docs/ROADMAP.md) after you edit the plan).

Progress is saved in your browser's local storage (key `top1prep45.v1` — the 50-day plan started fresh). **Export a backup every Sunday** from *How it works*.

## What's inside

| Area | Where |
|---|---|
| 50-day hour-by-hour plan (generated from topic queues) | [src/data/plan.ts](src/data/plan.ts) → readable copy in [docs/ROADMAP.md](docs/ROADMAP.md) |
| Daily routine (walk, pooja, meals, reading, freelancing, journal) | [src/data/routine.ts](src/data/routine.ts) |
| 799 questions in 99 modules | `src/data/q-*.ts` |
| Rules: quiz size, pass mark, stretch, XP, levels, badges | [src/lib/game.ts](src/lib/game.ts) (constants at the top) |
| Discipline, health and mindset system | [docs/DAILY-DISCIPLINE.md](docs/DAILY-DISCIPLINE.md) |
| Plan for your weaknesses | [docs/WEAKNESSES.md](docs/WEAKNESSES.md) |
| The 3 AI projects | [docs/AI-PROJECTS.md](docs/AI-PROJECTS.md) |
| Resources by track | [docs/RESOURCES.md](docs/RESOURCES.md) |

## Tracks covered

| Track | What | Quiz modules |
|---|---|---|
| DSA (Java) | **NeetCode 150** in roadmap order (arrays & hashing → two pointers → stack → binary search → sliding window → linked list → trees → tries → heap → backtracking → graphs → 1-D DP → intervals & greedy → advanced graphs → 2-D DP → bits & math) + 4 timed sets + **10 extra hard problems** = 160 problems | 17 |
| System Design | **Alex Xu Vol 1** (all 16 chapters) and **Vol 2** (all 13 chapters), **6 Scaler sessions**, caching, databases, messaging, APIs, consistency, reliability, microservices & cloud patterns, Staff-level design docs, insurance claims platform | 27 |
| LLD | OOP & interview structure, **9 LLD problems** (parking lot, LRU + rate limiter, Splitwise, elevator, movie booking, vending/ATM, games, logger/pub-sub, library/hotel), concurrency, **3 case studies from your own work** practised with Claude | 12 |
| Principles & Patterns (C#) | DRY, KISS, YAGNI, SoC, Law of Demeter, SOLID, **Head First Design Patterns (2nd ed.) chapters 1–13** with a C# exercise after each | 7 |
| .NET | Runtime & GC, async, ASP.NET Core, EF Core, modern C#, clean architecture/DDD/CQRS | 6 |
| Azure | AZ-900 (3 modules + 2 practice tests), Cosmos DB, architecture building blocks, Well-Architected | 6 |
| AWS | Global infra & compute, DynamoDB, S3, messaging, IAM/API Gateway/Cognito, VPC, Azure ↔ AWS mapping | 6 |
| React | Fundamentals, performance, patterns & TypeScript | 3 |
| AI | LLM basics, Azure OpenAI, Semantic Kernel, agents, MCP, MCP in C#, RAG, Azure AI Search, Claude Agent SDK (agents & subagents), evals & safety, Claude 101 + 3 projects | 11 |
| Behavioural & soft skills | 4 STAR scenarios, leadership + "why did you leave", English, emotional intelligence & resilience | 4 |

Plus writing blocks for things only you know: goals, your 4 high-impact scenarios, revising old interview notes, Zeux master classes, Scaler sessions, retrospectives, job-search plan.

## Study hours ramp (freelancing not included)

| Days | 1–2 | 3–4 | 6–7 | 8–9 | 10–11 | 13–14 | 15–16 | 17–18 | 20–45 | Sundays | 46 | 48–49 | 50 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Hours | 4 | 4.5 | 5 | 5.5 | 6 | 6.5 | 7 | 7.5 | **8** | 3.5–4 | 8 | 7 | 5 |

Hours rise every alternate day until the 8-hour peak on Day 20; after that the difficulty rises instead (harder LeetCode patterns, Vol 2 designs, mocks). Total: **330.5 focused study hours** + the 20-min warm-up every day.

Why it changed from the first proposal: covering NeetCode 150, both Alex Xu volumes, all 13 Head First chapters, 9 LLD problems, 3 case studies and every earlier topic needed about 330 hours — so the peak went from 7 to 8 hours and the plan from 45 to 50 days (your decisions).

## Daily shape

| Time | Block |
|---|---|
| 7:30 | Wake · 2 glasses of water · no phone |
| 7:45 | Walk / exercise / yoga |
| 8:30 | Pooja + Inner Engineering practice |
| 9:00 | Breakfast (no bread, no cheese, no added sugar) |
| 9:20 | Read a book (20 min) |
| 9:40 | Warm-up: spoken English + plan the day (20 min) |
| **10:00 – 13:00** | **Block 1 — DSA (Java)**, your hardest work at your best hours |
| 13:00 | Lunch + rest |
| **14:00 – 16:00** | **Block 2 — System design / LLD / Head First** |
| 16:00 | Evening walk, fruit, water |
| **16:45 – 19:45** | **Freelancing (3 h)** |
| 19:45 | Dinner + family |
| **20:45 – up to 23:45** | **Block 3 — lighter topics + spaced review** (as long as the day needs: none on short days, 3 h on 8-hour days) |
| after Block 3 | Stretch zone — re-study blocks from failed quizzes and the missed-day recovery block |
| 22:45 or after Block 3 | Journal (10 min), then lights out — 11 PM on short days, midnight on 8-hour days |

The plan packs each day's blocks into these windows automatically, so a block may hold a mix (for example DSA + one SD chapter in Block 1).

## Where things are

- **Alex Xu Vol 1** — Days 1–29 · **Vol 2** — Days 34–45
- **Head First Design Patterns** — chapters 1–13 across Days 8–32
- **LLD problems** — Days 14–41 · **Case studies from your work** — Days 23, 34, 43 (built from your STAR scenarios on Days 1, 4, 7, 8)
- **Scaler sessions** — Days 9, 17, 24, 32, 38, 44
- **Zeux Innovation Master Classes** — Days 10 and 27
- **AZ-900** — learning modules Days 2–18, practice tests Days 31 and 38 (book the exam yourself at 80%+)
- **Azure Cosmos DB** — Days 16 and 24
- **AWS (no certification)** — Days 11–44
- **AI projects** — Project 1 Days 17–23, Project 2 Days 25–27, Project 3 Days 30–36
- **Claude 101** — Day 34 · **Claude Agent SDK** — Days 35–44
- **Extra hard problems** — Days 44–45 and review days 46, 48

All courses are recordings, so they sit in normal study blocks. Exams are not booked by the plan — book them yourself when practice scores are 80%+.
