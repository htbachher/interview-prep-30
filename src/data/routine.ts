import type { Slot } from './types.ts'

/** Fixed daily routine (6:30 AM – 10:30 PM). Study blocks are packed into the three windows. */
export interface LifeBlock { start: string; end: string; title: string; note?: string }

export const MORNING: LifeBlock[] = [
  { start: '06:30', end: '06:45', title: 'Wake up · 2 glasses of water · no phone', note: 'Read your goal sheet once.' },
  { start: '06:45', end: '07:30', title: 'Walk / Exercise / Yoga', note: 'Alternate: walk + stretching / yoga / strength.' },
  { start: '07:30', end: '08:00', title: 'Pooja + Inner Engineering practice', note: 'Quiet mind before deep work.' },
  { start: '08:00', end: '08:30', title: 'Breakfast', note: 'No bread, no cheese, no added sugar. Water.' },
]
export const LUNCH: LifeBlock = { start: '12:30', end: '13:30', title: 'Lunch + short rest', note: 'Away from screens. Water.' }
export const EVENING_WALK: LifeBlock = { start: '16:30', end: '17:30', title: 'Evening walk + fruit + water', note: 'Family time if possible.' }
export const DINNER: LifeBlock = { start: '19:30', end: '20:30', title: 'Dinner + family time', note: 'No arguments at the table — use STOP if triggered.' }
export const NIGHT: LifeBlock[] = [
  { start: '21:30', end: '22:00', title: 'Read a book (30 min)', note: 'Paper book, not phone.' },
  { start: '22:00', end: '22:20', title: 'Journal: went well / didn’t / one improvement, wins, anger log, focus score' },
  { start: '22:20', end: '22:30', title: 'Wind down — lights out by 10:30 PM' },
]
/** Stretch zone: re-study blocks created by failed quizzes start here (9:30 PM on days that use the evening study block). */
export const STRETCH_START = '20:30'
export const STRETCH_START_LATE = '21:30'

/** Study windows. The last one (8:30–9:30 PM) is used only on days longer than 9 hours. */
export const WINDOWS: [string, string][] = [['08:30', '12:30'], ['13:30', '16:30'], ['17:30', '19:30'], ['20:30', '21:30']]

export const toMin = (t: string) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }
export const toHHMM = (n: number) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`
export function fmt12(t: string) {
  const [h, m] = t.split(':').map(Number)
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`
}

export interface Placed { index: number; start: string; end: string }

/**
 * Packs slots into the study windows in plan order; when the next slot does not fit
 * in what is left of a window, a later slot that does fit is pulled forward.
 * Returns null if the day does not fit.
 */
export function packDay(slots: Slot[]): Placed[] | null {
  const order = slots.map((s, i) => ({ i, min: s.min as number, early: !!s.early }))
  const remaining = [...order.filter(r => r.early), ...order.filter(r => !r.early)]
  const out: Placed[] = []
  for (const [ws, we] of WINDOWS) {
    let t = toMin(ws)
    const end = toMin(we)
    while (remaining.length) {
      const k = remaining.findIndex(r => t + r.min <= end)
      if (k < 0) break
      const [r] = remaining.splice(k, 1)
      out.push({ index: r.i, start: toHHMM(t), end: toHHMM(t + r.min) })
      t += r.min
    }
  }
  return remaining.length ? null : out
}

/** Focus/break split for a block. */
export const focusSplit = (min: number) => (min >= 90 ? [80, 10] : min >= 60 ? [50, 10] : [25, 5])

export const BREAK_IDEAS = [
  'Drink a full glass of water',
  'Stand up, 10 neck & shoulder rolls',
  '20-20-20: look 20 ft away for 20 seconds',
  'Walk to the balcony, 10 slow breaths',
  'Refill your water bottle',
  'Stretch hamstrings and back for 2 minutes',
  'Box breathing: 4-4-4-4, five rounds',
]

/** When tonight's stretch zone starts: after the evening study block if the day uses it. */
export function stretchStart(slots: Slot[]): string {
  const placed = packDay(slots)
  return placed?.some(p => toMin(p.start) >= toMin('20:30')) ? STRETCH_START_LATE : STRETCH_START
}
