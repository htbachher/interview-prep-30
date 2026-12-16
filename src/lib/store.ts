import { useSyncExternalStore } from 'react'

export interface SlotState { status: 'done' | 'failed'; attempts: number; passedAt?: string; text?: string; late?: boolean }
export interface Stretch { id: string; slotKey: string; day: number; status: 'open' | 'done'; createdAt: string }
export interface QuizRecord { ts: string; day: number; key: string; qids: string[]; correct: boolean[]; passed: boolean }
export interface TestItem { qid: string; chosen: number; correct: boolean }
export interface TestResult { ts: string; items: TestItem[]; score: number }
export interface XpEvent { ts: string; day: number; amount: number; reason: string }
export interface HabitDay { water: number; [habit: string]: number | boolean }
export interface JournalDay { focus?: number; wins?: string; anger?: string; tomorrow?: string; wentWell?: string; didnt?: string; improve?: string }
export interface RecoveryState { status: 'done' | 'failed'; attempts: number }

export interface State {
  version: 1
  slots: Record<string, SlotState>
  stretches: Stretch[]
  quizzes: QuizRecord[]
  tests: Record<string, TestResult> // key: "w1".."w6", "final"
  xp: XpEvent[]
  habits: Record<number, HabitDay>
  journal: Record<number, JournalDay>
  focusDone: number
  badges: Record<string, string> // id → unlocked at
  /** next-day recovery blocks, keyed by the day they appear on */
  recovery: Record<number, RecoveryState>
}

// New key for the 45-day plan (started fresh on 16 Dec 2026).
const KEY = 'top1prep45.v1'
const empty = (): State => ({ version: 1, slots: {}, stretches: [], quizzes: [], tests: {}, xp: [], habits: {}, journal: {}, focusDone: 0, badges: {}, recovery: {} })

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...empty(), ...JSON.parse(raw) } : empty()
  } catch { return empty() }
}

let state = load()
const listeners = new Set<() => void>()

export function getState() { return state }
export function setState(fn: (s: State) => State) {
  state = fn(state)
  localStorage.setItem(KEY, JSON.stringify(state))
  listeners.forEach(l => l())
}
export function useStore(): State {
  return useSyncExternalStore(cb => { listeners.add(cb); return () => listeners.delete(cb) }, () => state)
}

export function exportJson(): string { return JSON.stringify(state, null, 2) }
export function importJson(text: string) {
  const parsed = JSON.parse(text)
  if (parsed?.version !== 1) throw new Error('Not a Top 1% prep backup file')
  setState(() => ({ ...empty(), ...parsed }))
}
export function resetAll() { setState(() => empty()) }

export const now = () => new Date().toISOString()
