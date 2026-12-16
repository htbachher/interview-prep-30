import type { Slot } from './types.ts'

/**
 * Fixed daily routine (7:30 AM – lights out after the journal: 11 PM, or midnight on 8-hour days).
 * Deep-work blocks: Block 1 10:00–1:00 (DSA), Block 2 2:00–4:00 (SD / LLD), Block 3 from 8:45 PM (up to 3 h: lighter topics + review).
 * Freelancing: 4:45–7:45 PM. Day 1 (Wed 16 Dec) starts at 11 AM.
 */
export interface LifeBlock { start: string; end: string; title: string; note?: string }

export const MORNING: LifeBlock[] = [
  { start: '07:30', end: '07:45', title: 'Wake up · 2 glasses of water · no phone', note: 'Read your goal sheet once.' },
  { start: '07:45', end: '08:30', title: 'Walk / Exercise / Yoga', note: 'Alternate: walk + stretching / yoga / strength.' },
  { start: '08:30', end: '09:00', title: 'Pooja + Inner Engineering practice', note: 'Quiet mind before deep work.' },
  { start: '09:00', end: '09:20', title: 'Breakfast', note: 'No bread, no cheese, no added sugar. Water.' },
  { start: '09:20', end: '09:40', title: 'Read a book (20 min)', note: 'Paper book, not phone.' },
]
export const LUNCH: LifeBlock = { start: '13:00', end: '14:00', title: 'Lunch + short rest', note: 'Away from screens. Water.' }
export const EVENING_WALK: LifeBlock = { start: '16:00', end: '16:45', title: 'Evening walk + fruit + water', note: 'Family time if possible.' }
export const FREELANCE: LifeBlock = { start: '16:45', end: '19:45', title: 'Freelancing (3 h)', note: 'Client work. Same rhythm: 50 min work + 10 min break, water at every break.' }
export const DINNER: LifeBlock = { start: '19:45', end: '20:45', title: 'Dinner + family time', note: 'No arguments at the table — use STOP if triggered.' }
/** Journal + lights out. Starts at 10:45 PM, or later when Block 3 / extra re-study runs late (8-hour days end at 11:45 PM). */
export function nightBlocks(start: string): LifeBlock[] {
  const t = Math.max(toMin(start), toMin('22:45'))
  return [
    { start: toHHMM(t), end: toHHMM(t + 10), title: 'Journal: went well / didn’t / one improvement, wins, anger log, focus score' },
    { start: toHHMM(t + 10), end: toHHMM(t + 15), title: `Wind down — lights out by ${fmt12(toHHMM(t + 15))}`, note: 'Wake-up stays at 7:30 AM. No screens in bed.' },
  ]
}
/** Stretch zone: re-study blocks from failed quizzes. 8:45 PM when Block 3 is free, else right after Block 3. */
export const STRETCH_START = '20:45'
export const BLOCK3_START = '20:45'

/** Study windows: warm-up window (early slots only), then Block 1, 2, 3. */
export function windowsFor(day: number): [string, string][] {
  return day === 1
    ? [['10:40', '11:00'], ['11:00', '13:00'], ['14:00', '16:00'], ['20:45', '23:45']]
    : [['09:40', '10:00'], ['10:00', '13:00'], ['14:00', '16:00'], ['20:45', '23:45']]
}
export const BLOCK_NAMES = ['Warm-up', 'Block 1', 'Block 2', 'Block 3']

export const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
export const toHHMM = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
export function fmt12(t: string) {
  const [hh, m] = t.split(':').map(Number)
  const h = hh % 24
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export interface Placed { index: number; start: string; end: string }

/**
 * Packs slots into the study windows in plan order. The first window takes only the warm-up (early) slot.
 * When the next slot does not fit in what is left of a window, a later slot that does fit is pulled forward.
 * Returns null if the day does not fit.
 */
export function packDay(slots: Slot[], day: number): Placed[] | null {
  const order = slots.map((s, i) => ({ i, min: s.min, early: !!s.early }))
  const out: Placed[] = []
  const [warm, ...blocks] = windowsFor(day)
  let t = toMin(warm[0])
  for (const r of order.filter(r => r.early)) {
    if (t + r.min > toMin(warm[1])) return null
    out.push({ index: r.i, start: toHHMM(t), end: toHHMM(t + r.min) }); t += r.min
  }
  const rest = order.filter(r => !r.early)
  // First-fit with backtracking: each slot (in plan order: DSA, then SD/LLD, then the rest) goes to the earliest block with room.
  const cap = blocks.map(([ws, we]) => toMin(we) - toMin(ws))
  const pick: number[] = []
  const place = (k: number): boolean => {
    if (k === rest.length) return true
    for (const b of cap.keys()) {
      if (rest[k].min <= cap[b]) {
        cap[b] -= rest[k].min; pick[k] = b
        if (place(k + 1)) return true
        cap[b] += rest[k].min
      }
    }
    return false
  }
  if (!place(0)) return null
  blocks.forEach(([ws], b) => {
    let t = toMin(ws)
    rest.forEach((r, k) => { if (pick[k] === b) { out.push({ index: r.i, start: toHHMM(t), end: toHHMM(t + r.min) }); t += r.min } })
  })
  return out
}

/** Focus/break split: 50 min focus + 10 min break per hour; 30-min blocks 25 + 5; 20-min warm-up has no break. */
export const focusSplit = (min: number) => (min >= 60 ? [50, 10] : min >= 30 ? [25, 5] : [min, 0])

export const BREAK_IDEAS = [
  'Drink a full glass of water',
  'Stand up, 10 neck & shoulder rolls',
  '20-20-20: look 20 ft away for 20 seconds',
  'Walk to the balcony, 10 slow breaths',
  'Refill your water bottle',
  'Stretch hamstrings and back for 2 minutes',
  'Box breathing: 4-4-4-4, five rounds',
]

/** When tonight's stretch zone starts: right after Block 3 if the day uses it, else 8:45 PM. */
export function stretchStart(slots: Slot[], day: number): string {
  const late = (packDay(slots, day) ?? []).filter(p => toMin(p.start) >= toMin(BLOCK3_START))
  return late.length ? toHHMM(Math.max(...late.map(p => toMin(p.end)))) : STRETCH_START
}
