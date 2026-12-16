import { PLAN, START_DATE, MODULES, modulesFor, qid, learnedModules, weekModules, weekOf, slotKey, dayOf, LAST_DAY, modulesUpTo } from '../data/index.ts'
import type { Slot } from '../data/types.ts'
import { getState, setState, now, type State, type TestItem } from './store.ts'

// ── Rules (your choices) ───────────────────────────────────────
export const QUIZ_SIZE = 5
export const QUIZ_PASS = 4
export const STRETCH_MIN = 45
export const TEST_SIZE = 20
export const FINAL_SIZE = 40
export const REFLECT_MIN_CHARS = 150
/** Answer buttons unlock after this many seconds — a nudge against quick conclusions. */
export const READ_DELAY_SEC = 3
export const SR_INTERVALS = [1, 3, 7, 14, 30]
/** Minutes for the next-day recovery block after a missed day. */
export const RECOVERY_MIN = 30

export const XP = { learnFirstTry: 50, learnRetake: 30, review: 40, weak: 50, reflect: 30, perfectDay: 100, perTestCorrect: 5, habit: 5, water8: 10 }

export const LEVELS: [number, string][] = [
  [0, 'Rebooting'], [500, 'Apprentice'], [1200, 'Practitioner'], [2200, 'Specialist'],
  [3500, 'Expert'], [5000, 'Architect'], [7000, 'Staff-Ready'], [9000, 'Top 1%'],
]

// ── Dates ──────────────────────────────────────────────────────
const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
export function dayNumber(date = new Date()): number {
  const [y, m, d] = START_DATE.split('-').map(Number)
  return Math.round((midnight(date) - new Date(y, m - 1, d).getTime()) / 86400000) + 1
}
export function dateOfDay(n: number): Date {
  const [y, m, d] = START_DATE.split('-').map(Number)
  return new Date(y, m - 1, d + n - 1)
}
export const fmtDate = (n: number) => dateOfDay(n).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })
export const today = () => Math.max(1, Math.min(LAST_DAY, dayNumber()))

// ── Accuracy & spaced repetition ───────────────────────────────
export function questionStats(s: State = getState()) {
  const stats: Record<string, { seen: number; right: number; lastWrong: boolean }> = {}
  const add = (id: string, ok: boolean) => {
    const x = (stats[id] ??= { seen: 0, right: 0, lastWrong: false })
    x.seen++; if (ok) x.right++; x.lastWrong = !ok
  }
  for (const q of s.quizzes) q.qids.forEach((id, i) => add(id, q.correct[i]))
  for (const t of Object.values(s.tests)) t.items.forEach(it => add(it.qid, it.correct))
  return stats
}

export function moduleAccuracy(s: State = getState()) {
  const st = questionStats(s)
  const acc: Record<string, { seen: number; right: number; pct: number }> = {}
  for (const [id, v] of Object.entries(st)) {
    const m = id.split('#')[0]
    const a = (acc[m] ??= { seen: 0, right: 0, pct: 0 })
    a.seen += v.seen; a.right += v.right
  }
  for (const a of Object.values(acc)) a.pct = Math.round((a.right / a.seen) * 100)
  return acc
}

/** Modules due for spaced review on a day: studied 1, 3, 7, 14, 30 days ago + up to 2 weak modules. */
export function reviewModules(day: number): { due: { m: string; ago: number }[]; weak: string[] } {
  const due: { m: string; ago: number }[] = []
  const seen = new Set<string>()
  for (const ago of SR_INTERVALS) for (const m of learnedModules(day - ago)) {
    if (!seen.has(m)) { seen.add(m); due.push({ m, ago }) }
  }
  const acc = moduleAccuracy()
  const weak = Object.entries(acc)
    .filter(([m, a]) => a.seen >= 3 && a.pct < 75 && !seen.has(m))
    .sort((a, b) => a[1].pct - b[1].pct).slice(0, 2).map(([m]) => m)
  return { due, weak }
}

/** Weakest module this week (or overall on the final day). */
export function weakestModule(day: number): string | null {
  const pool = day >= 46 ? modulesUpTo(day) : weekModules(weekOf(day))
  const acc = moduleAccuracy()
  const scored = pool.filter(m => acc[m]?.seen >= 3).sort((a, b) => acc[a].pct - acc[b].pct)
  if (scored.length) return scored[0]
  const studied = pool.filter(m => acc[m])
  return studied[0] ?? pool[0] ?? null
}

// ── Picking questions ──────────────────────────────────────────
const shuffle = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }

/** Round-robin across modules; within a module prefer unseen, then previously wrong, avoid the last attempt’s questions. */
export function pickQuestions(modules: string[], n: number, avoid: string[] = []): string[] {
  const st = questionStats()
  const avoidSet = new Set(avoid)
  const score = (id: string) => {
    const x = st[id]
    return (avoidSet.has(id) ? 100 : 0) + (x ? (x.lastWrong ? 1 : 3) + x.right : 0) + Math.random()
  }
  const queues = shuffle(modules.filter(m => MODULES[m])).map(m =>
    MODULES[m].qs.map((_, i) => qid(m, i)).sort((a, b) => score(a) - score(b)))
  const out: string[] = []
  while (out.length < n && queues.some(q => q.length)) {
    for (const q of queues) { if (q.length && out.length < n) out.push(q.shift()!) }
  }
  return shuffle(out)
}

/** The modules a slot’s quiz draws from. */
export function quizModules(day: number, slot: Slot): string[] {
  if (slot.kind === 'review') {
    const { due, weak } = reviewModules(day)
    const ms = [...due.map(d => d.m), ...weak]
    return ms.length ? ms : learnedModules(day)
  }
  if (slot.kind === 'weak') { const w = weakestModule(day); return w ? [w] : [] }
  return slot.m ? modulesFor(slot.m) : []
}

// ── Actions ────────────────────────────────────────────────────
function addXp(s: State, day: number, amount: number, reason: string): State {
  return { ...s, xp: [...s.xp, { ts: now(), day, amount, reason }] }
}

function afterSlotDone(s: State, day: number): State {
  const all = dayComplete(s, day)
  const already = s.xp.some(e => e.day === day && e.reason === 'Perfect day')
  return all && !already ? addXp(s, day, XP.perfectDay, 'Perfect day') : s
}

export function recordQuiz(day: number, index: number, qids: string[], correct: boolean[]) {
  const key = slotKey(day, index)
  const slot = dayOf(day)!.slots[index]
  const passed = correct.filter(Boolean).length >= QUIZ_PASS
  setState(s => {
    const prev = s.slots[key]
    const attempts = (prev?.attempts ?? 0) + 1
    let n: State = { ...s, quizzes: [...s.quizzes, { ts: now(), day, key, qids, correct, passed }] }
    // any open re-study block for this task is used up by this attempt
    n.stretches = n.stretches.map(x => x.slotKey === key && x.status === 'open' ? { ...x, status: 'done' } : x)
    if (passed) {
      n.slots = { ...n.slots, [key]: { status: 'done', attempts, passedAt: now(), late: day < dayNumber() } }
      const amount = slot.kind === 'review' ? XP.review : slot.kind === 'weak' ? XP.weak : attempts === 1 ? XP.learnFirstTry : XP.learnRetake
      n = addXp(n, day, amount, `${slot.title}${attempts > 1 ? ' (retake)' : ''}`)
      n = afterSlotDone(n, day)
    } else {
      n.slots = { ...n.slots, [key]: { status: 'failed', attempts } }
      n.stretches = [...n.stretches, { id: `${key}-${attempts}`, slotKey: key, day, status: 'open', createdAt: now() }]
    }
    return n
  })
  return passed
}

// ── Missed-day recovery ────────────────────────────────────────
/**
 * A day counts as missed when any of its blocks was not done on that day (still open, or done late).
 * The next day then gets a required 30-min recovery block with a quiz on what was missed.
 */
export function recoveryFor(s: State, day: number): { missedDay: number; missed: string[]; modules: string[] } | null {
  const prev = day - 1
  const pd = dayOf(prev)
  if (!pd) return null
  const missedIdx = pd.slots.map((_, i) => i).filter(i => { const x = s.slots[slotKey(prev, i)]; return !x || x.status !== 'done' || x.late })
  if (!missedIdx.length) return null
  const mods = new Set<string>()
  for (const i of missedIdx) {
    const sl = pd.slots[i]
    if (sl.kind === 'learn' && sl.m) modulesFor(sl.m).forEach(m => mods.add(m))
  }
  let modules = [...mods]
  if (!modules.length) modules = learnedModules(prev)
  if (!modules.length) modules = weekModules(weekOf(prev))
  return { missedDay: prev, missed: missedIdx.map(i => pd.slots[i].title), modules }
}

export function recordRecovery(day: number, qids: string[], correct: boolean[]) {
  const passed = correct.filter(Boolean).length >= QUIZ_PASS
  setState(s => {
    const prev = s.recovery?.[day]
    let n: State = {
      ...s,
      quizzes: [...s.quizzes, { ts: now(), day, key: `rec-${day}`, qids, correct, passed }],
      recovery: { ...(s.recovery ?? {}), [day]: { status: passed ? 'done' : 'failed', attempts: (prev?.attempts ?? 0) + 1 } },
    }
    if (passed) n = afterSlotDone(n, day)
    return n
  })
  return passed
}

export function completeReflect(day: number, index: number, text: string) {
  const key = slotKey(day, index)
  const slot = dayOf(day)!.slots[index]
  setState(s => {
    const first = s.slots[key]?.status !== 'done'
    let n: State = { ...s, slots: { ...s.slots, [key]: { status: 'done', attempts: 1, passedAt: now(), text, late: day < dayNumber() } } }
    if (first) n = afterSlotDone(addXp(n, day, XP.reflect, slot.title), day)
    return n
  })
}

export function uncheck(day: number, index: number) {
  const key = slotKey(day, index)
  setState(s => { const slots = { ...s.slots }; delete slots[key]; return { ...s, slots } })
}

export function recordTest(day: number, testKey: string, items: TestItem[]) {
  const score = items.filter(i => i.correct).length
  const slotIndex = dayOf(day)!.slots.findIndex(s => s.kind === 'test' || s.kind === 'final')
  setState(s => {
    let n: State = { ...s, tests: { ...s.tests, [testKey]: { ts: now(), items, score } } }
    n.slots = { ...n.slots, [slotKey(day, slotIndex)]: { status: 'done', attempts: 1, passedAt: now() } }
    n = addXp(n, day, score * XP.perTestCorrect, testKey === 'final' ? 'Final assessment' : `Week ${testKey.slice(1)} surprise test`)
    return afterSlotDone(n, day)
  })
}

export const HABITS: { id: string; label: string; hint?: string }[] = [
  { id: 'walk', label: 'Walk / exercise / yoga' },
  { id: 'pooja', label: 'Pooja' },
  { id: 'inner', label: 'Inner Engineering practice' },
  { id: 'noSugar', label: 'No added sugar' },
  { id: 'noCheeseBread', label: 'No cheese, no bread' },
  { id: 'read', label: 'Read a book (20+ min)' },
  { id: 'calm', label: 'Calm day — no fights, used STOP when triggered' },
  { id: 'pause', label: 'Paused before reacting (anger / impulse) every time today' },
  { id: 'deepWork', label: 'Phone away in every study block' },
  { id: 'journal', label: 'Journal written' },
  { id: 'sleep', label: 'Lights out on time (after the journal)' },
  { id: 'freelance', label: 'Freelancing block done, on time' },
]

export function setHabit(day: number, id: string, value: number | boolean) {
  setState(s => {
    const cur = s.habits[day] ?? { water: 0 }
    const before = habitPoints(cur)
    const next = { ...cur, [id]: value }
    const delta = habitPoints(next) - before
    let n: State = { ...s, habits: { ...s.habits, [day]: next } }
    if (delta) n = addXp(n, day, delta, 'Habits')
    return n
  })
}
export function habitPoints(h: { water: number; [k: string]: number | boolean }) {
  return HABITS.filter(x => h[x.id] === true).length * XP.habit + ((h.water ?? 0) >= 8 ? XP.water8 : 0)
}

// ── Derived: XP, level, streak, badges ─────────────────────────
export function totalXp(s: State = getState()) { return s.xp.reduce((a, e) => a + e.amount, 0) }
export function level(xp: number) {
  let i = 0
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++
  const [base, name] = LEVELS[i]
  const next = LEVELS[i + 1]
  return { index: i + 1, name, base, next: next?.[0], nextName: next?.[1], progress: next ? (xp - base) / (next[0] - base) : 1 }
}

export const dayComplete = (s: State, day: number) =>
  !!dayOf(day) && dayOf(day)!.slots.every((_, i) => s.slots[slotKey(day, i)]?.status === 'done')
  && (!recoveryFor(s, day) || s.recovery?.[day]?.status === 'done')

export function streak(s: State = getState()) {
  let d = Math.min(LAST_DAY, dayNumber())
  if (d < 1) return 0
  if (!dayComplete(s, d)) d-- // today still in progress
  let n = 0
  while (d >= 1 && dayComplete(s, d)) { n++; d-- }
  return n
}
export function bestStreak(s: State = getState()) {
  let best = 0, cur = 0
  for (const d of PLAN) { cur = dayComplete(s, d.day) ? cur + 1 : 0; best = Math.max(best, cur) }
  return best
}

export const BADGES: { id: string; icon: string; name: string; desc: string; test: (s: State) => boolean }[] = [
  { id: 'first', icon: '🌱', name: 'First Step', desc: 'Pass your first quiz', test: s => s.quizzes.some(q => q.passed) },
  { id: 'perfect', icon: '⭐', name: 'Perfect Day', desc: 'Finish every block of a day', test: s => PLAN.some(d => dayComplete(s, d.day)) },
  { id: 'streak3', icon: '🔥', name: 'On Fire', desc: '3-day streak', test: s => bestStreak(s) >= 3 },
  { id: 'streak7', icon: '⚡', name: 'Unstoppable', desc: '7-day streak', test: s => bestStreak(s) >= 7 },
  { id: 'streak14', icon: '🛡️', name: 'Iron Discipline', desc: '14-day streak', test: s => bestStreak(s) >= 14 },
  { id: 'comeback', icon: '💪', name: 'Comeback', desc: 'Pass a quiz you failed earlier', test: s => Object.values(s.slots).some(x => x.status === 'done' && x.attempts > 1) },
  { id: 'memory', icon: '🧠', name: 'Memory Master', desc: 'Pass 10 spaced reviews', test: s => s.quizzes.filter(q => q.passed && !q.key.startsWith('rec-') && dayOf(q.day)?.slots[Number(q.key.split('-')[1])]?.kind === 'review').length >= 10 },
  { id: 'sharp', icon: '🎯', name: 'Sharp Shooter', desc: '90%+ in a weekly surprise test', test: s => Object.entries(s.tests).some(([k, t]) => k !== 'final' && t.score >= 18) },
  { id: 'hydrated', icon: '💧', name: 'Hydrated', desc: '8 glasses of water on 7 days', test: s => Object.values(s.habits).filter(h => h.water >= 8).length >= 7 },
  { id: 'calm', icon: '🕊️', name: 'Calm Mind', desc: '7 calm days (no fights)', test: s => Object.values(s.habits).filter(h => h.calm === true).length >= 7 },
  { id: 'sugar', icon: '🍃', name: 'Sugar-Free Week', desc: '7 days without added sugar', test: s => Object.values(s.habits).filter(h => h.noSugar === true).length >= 7 },
  { id: 'deep', icon: '⏱️', name: 'Deep Worker', desc: 'Complete 20 focus timers', test: s => s.focusDone >= 20 },
  { id: 'dsa', icon: '🧩', name: 'Pattern Hunter', desc: 'Pass a quiz in every DSA module', test: s => passedAll(s, 'dsa') },
  { id: 'sd', icon: '🏛️', name: 'Architect', desc: 'Pass a quiz in every System Design module', test: s => passedAll(s, 'sd') },
  { id: 'agent', icon: '🤖', name: 'Agent Builder', desc: 'Pass every AI / agents / MCP module', test: s => passedAll(s, 'ai') },
  { id: 'final', icon: '🏆', name: 'Finisher', desc: 'Complete the final assessment', test: s => !!s.tests.final },
]

function passedAll(s: State, track: string) {
  const passed = new Set<string>()
  for (const q of s.quizzes) if (q.passed && !q.key.startsWith('rec-')) {
    const [d, i] = q.key.split('-').map(Number)
    const slot = dayOf(d)?.slots[i]
    if (slot?.kind === 'learn' && slot.m && !slot.m.startsWith('mix:')) passed.add(slot.m)
  }
  return Object.values(MODULES).filter(m => m.track === track).every(m => passed.has(m.id))
}

/** Unlocks newly earned badges; returns the new ones. */
export function syncBadges(): typeof BADGES {
  const s = getState()
  const fresh = BADGES.filter(b => !s.badges[b.id] && b.test(s))
  if (fresh.length) setState(st => ({ ...st, badges: { ...st.badges, ...Object.fromEntries(fresh.map(b => [b.id, now()])) } }))
  return fresh
}

export function addFocusDone() { setState(s => ({ ...s, focusDone: s.focusDone + 1 })) }
