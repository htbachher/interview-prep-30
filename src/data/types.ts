export type Track =
  | 'dsa' | 'sd' | 'lld' | 'pat' | 'net' | 'az' | 'aws' | 'react' | 'ai'
  | 'beh' | 'eng' | 'eq' | 'warm' | 'proj' | 'plan' | 'review' | 'test'

/** [question, options, index of correct option, short explanation] */
export type Question = [string, string[], number, string]

/**
 * kind:
 *  learn   – study block, quiz-gated (5 MCQs, need 4)
 *  reflect – writing block (min 150 chars), no quiz (for things only you know: your stories, your courses)
 *  review  – spaced-repetition block; modules picked automatically (1-3-7-14-30 day rule + weak modules)
 *  weak    – re-study of this week's weakest module, quiz-gated
 *  test    – weekly surprise test (20 MCQs from this week's modules)
 *  final   – final assessment (40 MCQs from everything)
 */
export type SlotKind = 'learn' | 'reflect' | 'review' | 'weak' | 'test' | 'final'

export interface Slot {
  track: Track
  kind: SlotKind
  title: string
  /** minutes: 20 (warm-up) or a multiple of 30 */
  min: number
  /** quiz pool: a module id, or "mix:<track>" to sample the whole track */
  m?: string
  tasks: string[]
  /** for reflect blocks: what to write */
  prompt?: string
  /** placed first in the day (the morning warm-up) */
  early?: boolean
}

export interface Day {
  day: number
  theme: string
  /** planned study hours (sum of slot minutes / 60) */
  hours: number
  light?: boolean
  slots: Slot[]
}

export interface ModuleMeta {
  id: string
  track: Track
  name: string
}
