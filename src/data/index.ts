import type { Question, Track, Day, Slot } from './types.ts'
import { DSA } from './q-dsa.ts'
import { SD, LLD } from './q-design.ts'
import { NET, AZ, REACT } from './q-stack.ts'
import { AI, BEH } from './q-ai-soft.ts'
import { PLAN, START_DATE } from './plan.ts'

export { PLAN, START_DATE }

export interface Module { id: string; track: Track; name: string; qs: Question[] }

const groups: [Track, Record<string, { name: string; qs: Question[] }>][] = [
  ['dsa', DSA], ['sd', SD], ['lld', LLD], ['net', NET], ['az', AZ], ['react', REACT], ['ai', AI], ['beh', BEH],
]

export const MODULES: Record<string, Module> = {}
for (const [track, bank] of groups) {
  for (const [id, b] of Object.entries(bank)) {
    const t: Track = id === 'eng-communication' ? 'eng' : id === 'eq-resilience' ? 'eq' : track
    MODULES[id] = { id, track: t, name: b.name, qs: b.qs }
  }
}

export const TRACKS: Record<Track, { label: string; color: string }> = {
  dsa: { label: 'DSA (Java)', color: '#4f7cff' },
  sd: { label: 'System Design', color: '#9b5cff' },
  lld: { label: 'LLD', color: '#c34fd6' },
  net: { label: '.NET', color: '#5b8def' },
  az: { label: 'Azure', color: '#0aa5d8' },
  react: { label: 'React', color: '#18b6a4' },
  ai: { label: 'AI / Agents / MCP', color: '#e0812b' },
  beh: { label: 'Behavioral', color: '#d4a017' },
  eng: { label: 'English', color: '#6c9a3b' },
  eq: { label: 'EQ & Resilience', color: '#d9577a' },
  proj: { label: 'Courses & Projects', color: '#8a6d3b' },
  plan: { label: 'Planning', color: '#7a7f8c' },
  review: { label: 'Spaced Review', color: '#2f9e5b' },
  test: { label: 'Tests', color: '#e04848' },
}

/** Modules a quiz key refers to ("mix:dsa" → every DSA module). */
export function modulesFor(m: string): string[] {
  if (m.startsWith('mix:')) {
    const t = m.slice(4) as Track
    return Object.values(MODULES).filter(x => x.track === t).map(x => x.id)
  }
  return [m]
}

export const qid = (module: string, i: number) => `${module}#${i}`
export function getQuestion(id: string): { module: Module; q: Question } {
  const [m, i] = id.split('#')
  const module = MODULES[m]
  return { module, q: module.qs[Number(i)] }
}

export const dayOf = (n: number): Day | undefined => PLAN.find(d => d.day === n)
export const slotKey = (day: number, i: number) => `${day}-${i}`
export const weekOf = (day: number) => Math.min(5, Math.ceil(day / 7))

/** Explicit (non-mix) modules studied on a given day. */
export function learnedModules(day: number): string[] {
  const d = dayOf(day)
  if (!d) return []
  return [...new Set(d.slots.filter((s: Slot) => s.kind === 'learn' && s.m && !s.m.startsWith('mix:')).map(s => s.m!))]
}

/** All modules covered in a week (mix slots expand to their whole track). */
export function weekModules(week: number): string[] {
  const out = new Set<string>()
  for (const d of PLAN.filter(d => weekOf(d.day) === week)) {
    for (const s of d.slots) if (s.kind === 'learn' && s.m) modulesFor(s.m).forEach(m => out.add(m))
  }
  return [...out]
}
