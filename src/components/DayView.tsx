import { useEffect, useState } from 'react'
import { dayOf, slotKey, MODULES, TRACKS, weekOf, LAST_DAY, modulesUpTo, SUNDAYS, FINAL_DAY } from '../data/index.ts'
import type { Slot } from '../data/types.ts'
import { MORNING, LUNCH, EVENING_WALK, FREELANCE, DINNER, nightBlocks, stretchStart, windowsFor, packDay, fmt12, toMin, toHHMM, focusSplit, BREAK_IDEAS, STRETCH_START as STRETCH_EARLY, type LifeBlock } from '../data/routine.ts'
import { useStore } from '../lib/store.ts'
import {
  dayNumber, fmtDate, quizModules, pickQuestions, recordQuiz, completeReflect, recordTest, reviewModules, weakestModule,
  QUIZ_SIZE, QUIZ_PASS, STRETCH_MIN, TEST_SIZE, FINAL_SIZE, REFLECT_MIN_CHARS, addFocusDone, syncBadges,
  recoveryFor, recordRecovery, RECOVERY_MIN,
} from '../lib/game.ts'
import { weekModules } from '../data/index.ts'
import { Quiz, type QuizAnswer } from './Quiz.tsx'
import { HabitPanel } from './HabitPanel.tsx'

interface Props { day: number; onGo: (view: string) => void; toast: (msg: string) => void }

type QuizCtx = { title: string; subtitle?: string; qids: string[]; index: number; mode: 'quiz' | 'test' | 'final' | 'recovery' }

export function DayView({ day, onGo, toast }: Props) {
  const s = useStore()
  const d = dayOf(day)!
  const todayN = dayNumber()
  const locked = day > todayN
  const placed = packDay(d.slots, day)!
  const [quiz, setQuiz] = useState<QuizCtx | null>(null)
  const [reflect, setReflect] = useState<number | null>(null)
  const [timer, setTimer] = useState<{ key: string; endsAt: number; focusMin: number } | null>(null)

  const startQuiz = (index: number) => {
    const slot = d.slots[index]
    if (slot.kind === 'test' || slot.kind === 'final') {
      const final = slot.kind === 'final'
      const mods = final ? modulesUpTo(day) : weekModules(weekOf(day))
      setQuiz({ title: slot.title, subtitle: final ? `Everything from the ${LAST_DAY} days` : 'Surprise questions from this week', qids: pickQuestions(mods, final ? FINAL_SIZE : TEST_SIZE), index, mode: final ? 'final' : 'test' })
      return
    }
    const mods = quizModules(day, slot)
    const last = s.quizzes.filter(q => q.key === slotKey(day, index)).at(-1)?.qids ?? []
    setQuiz({ title: slot.title, subtitle: `${QUIZ_SIZE} questions · ${QUIZ_PASS} right to pass`, qids: pickQuestions(mods, QUIZ_SIZE, last), index, mode: 'quiz' })
  }

  const recovery = locked ? null : recoveryFor(s, day)
  const recState = s.recovery?.[day]
  const startRecovery = () => {
    if (!recovery) return
    const last = s.quizzes.filter(q => q.key === `rec-${day}`).at(-1)?.qids ?? []
    setQuiz({ title: `Recovery: Day ${recovery.missedDay}`, subtitle: `${QUIZ_SIZE} questions on what you missed · ${QUIZ_PASS} right to pass`, qids: pickQuestions(recovery.modules, QUIZ_SIZE, last), index: -1, mode: 'recovery' })
  }

  const finish = (answers: QuizAnswer[]) => {
    if (!quiz) return
    if (quiz.mode === 'recovery') {
      const ok = recordRecovery(day, answers.map(a => a.qid), answers.map(a => a.correct))
      toast(ok ? 'Recovery done ✅ — the day can count for your streak again' : 'Not yet — re-read the missed topics and retake')
    } else if (quiz.mode === 'quiz') {
      const ok = recordQuiz(day, quiz.index, answers.map(a => a.qid), answers.map(a => a.correct))
      toast(ok ? 'Passed ✅ XP earned' : `Not yet — ${STRETCH_MIN}-min re-study block added tonight`)
    } else {
      recordTest(day, quiz.mode === 'final' ? 'final' : `w${weekOf(day)}`, answers)
      toast('Test saved — open the Tests tab for your feedback')
    }
    syncBadges().forEach(b => toast(`Badge unlocked: ${b.icon} ${b.name}`))
  }

  // Build the timeline
  type Row = { start: string; end: string; life?: LifeBlock; slot?: number; free?: boolean }
  const rows: Row[] = [...MORNING, LUNCH, EVENING_WALK, FREELANCE, DINNER].map(b => ({ start: b.start, end: b.end, life: b }))
  rows.push(...placed.map(p => ({ start: p.start, end: p.end, slot: p.index })))
  const windows = windowsFor(day)
  windows.forEach(([ws, we], w) => {
    const used = placed.filter(p => toMin(p.start) >= toMin(ws) && toMin(p.end) <= toMin(we))
    if (w === 3) return // Block 3 only runs as long as the day needs it
    const last = used.length ? Math.max(...used.map(p => toMin(p.end))) : toMin(ws)
    if (last < toMin(we)) rows.push({ start: toHHMM(last), end: we, free: true })
  })
  rows.sort((a, b) => toMin(a.start) - toMin(b.start))

  const stretches = s.stretches.filter(x => x.day === day)
  const STRETCH_START = stretchStart(d.slots, day)
  const lateDay = STRETCH_START !== STRETCH_EARLY
  const recStart = toMin(STRETCH_START) + stretches.length * STRETCH_MIN
  const extraEnd = recStart + (recovery ? RECOVERY_MIN : 0)
  const NIGHT = nightBlocks(lateDay ? toHHMM(extraEnd) : '22:45')
  const done = d.slots.filter((_, i) => s.slots[slotKey(day, i)]?.status === 'done').length

  return (
    <div className="dayview">
      <header className="dayhead">
        <div>
          <div className="eyebrow">Day {day} of {LAST_DAY} · Week {weekOf(day)} · {fmtDate(day)}{day === todayN && ' · TODAY'}</div>
          <h2>{d.theme}</h2>
          <div className="muted">{d.hours} h focused study + 3 h freelancing{d.light ? (SUNDAYS.includes(day) ? ' (light Sunday)' : day === FINAL_DAY ? ' (final day)' : ' (review day)') : ''} · {done}/{d.slots.length} blocks done{day === 1 ? ' · today starts at 11 AM' : ''}</div>
        </div>
        {locked && <div className="pill warn">Locked until {fmtDate(day)} — no skipping ahead</div>}
      </header>

      <div className="daygrid">
        <section className="timeline">
          {recovery && (
            <div className={`recovery ${recState?.status === 'done' ? 'done' : ''}`}>
              <b>⚠️ Day {recovery.missedDay} was missed — recovery block required today</b>
              <div className="muted small">Missed: {recovery.missed.join(' · ')}</div>
              <div className="muted small">{RECOVERY_MIN} min tonight ({fmt12(toHHMM(recStart))}): re-read the missed topics, then pass a {QUIZ_SIZE}-question quiz ({QUIZ_PASS} right). Until then today does not count for your streak.</div>
              {recState?.status === 'done'
                ? <span className="pill ok">✓ recovered</span>
                : <button className="primary" onClick={startRecovery}>{recState ? 'Retake recovery quiz' : 'I’ve caught up — take recovery quiz'}</button>}
            </div>
          )}
          {rows.map((r, k) => {
            if (r.life) return <LifeRow key={k} b={r.life} />
            if (r.free) return <div key={k} className="row free"><Time a={r.start} b={r.end} /><div>Free time — rest, family, no screens</div></div>
            const i = r.slot!
            return <SlotCard key={k} day={day} index={i} slot={d.slots[i]} start={r.start} end={r.end} locked={locked}
              timer={timer} setTimer={setTimer} onQuiz={() => startQuiz(i)} onReflect={() => setReflect(i)} />
          })}

          {!(lateDay && stretches.length === 0) && <div className="row life"><Time a={STRETCH_START} b={toHHMM(toMin(STRETCH_START) + (lateDay ? stretches.length * STRETCH_MIN : Math.max(60, stretches.length * STRETCH_MIN)))} />
            <div>
              <b>Stretch zone</b>
              {stretches.length === 0
                ? <div className="muted">{lateDay ? 'No failed quizzes — go straight to your journal.' : 'No failed quizzes — light revision of today’s notes or family time.'}</div>
                : stretches.map((x, k) => {
                  const [dd, ii] = x.slotKey.split('-').map(Number)
                  const sl = dayOf(dd)!.slots[ii]
                  const st = toMin(STRETCH_START) + k * STRETCH_MIN
                  return (
                    <div key={x.id} className={`stretch ${x.status}`}>
                      <span>{fmt12(toHHMM(st))} · +{STRETCH_MIN} min re-study: <b>{sl.title}</b></span>
                      {x.status === 'open'
                        ? <button disabled={locked} onClick={() => startQuiz(ii)}>I’ve re-studied — retake quiz</button>
                        : <span className="pill ok">cleared</span>}
                    </div>
                  )
                })}
            </div>
          </div>}
          {recovery && (
            <div className="row life"><Time a={toHHMM(recStart)} b={toHHMM(recStart + RECOVERY_MIN)} />
              <div><b>Recovery block: Day {recovery.missedDay}</b> <span className="muted small">— see the box at the top</span></div></div>
          )}
          {lateDay && (stretches.length > 0 || recovery) && <div className="muted small note">Tonight’s extra time runs after Block 3, so lights-out moves later by the same amount.</div>}
          {NIGHT.map((b, k) => <LifeRow key={`n${k}`} b={b} />)}
        </section>

        <aside>
          <HabitPanel day={day} locked={locked} />
          {(d.slots.some(x => x.kind === 'test' || x.kind === 'final')) && <button className="wide-btn" onClick={() => onGo('tests')}>Open test feedback →</button>}
        </aside>
      </div>

      {quiz && <Quiz title={quiz.title} subtitle={quiz.subtitle} qids={quiz.qids} passMark={quiz.mode === 'quiz' ? QUIZ_PASS : undefined}
        onFinish={finish} onClose={() => setQuiz(null)} />}
      {reflect !== null && <ReflectModal day={day} index={reflect} slot={d.slots[reflect]} onClose={() => setReflect(null)} toast={toast} />}
    </div>
  )
}

const Time = ({ a, b }: { a: string; b: string }) => <div className="time">{fmt12(a)}<br /><span className="muted">{fmt12(b)}</span></div>

function LifeRow({ b }: { b: LifeBlock }) {
  return <div className="row life"><Time a={b.start} b={b.end} /><div><b>{b.title}</b>{b.note && <div className="muted">{b.note}</div>}</div></div>
}

interface SlotProps {
  day: number; index: number; slot: Slot; start: string; end: string; locked: boolean
  timer: { key: string; endsAt: number; focusMin: number } | null
  setTimer: (t: { key: string; endsAt: number; focusMin: number } | null) => void
  onQuiz: () => void; onReflect: () => void
}

function SlotCard({ day, index, slot, start, end, locked, timer, setTimer, onQuiz, onReflect }: SlotProps) {
  const s = useStore()
  const key = slotKey(day, index)
  const st = s.slots[key]
  const color = TRACKS[slot.track].color
  const [focus, brk] = focusSplit(slot.min)
  const idea = BREAK_IDEAS[(day + index) % BREAK_IDEAS.length]
  const isQuiz = slot.kind === 'learn' || slot.kind === 'review' || slot.kind === 'weak'
  const isTest = slot.kind === 'test' || slot.kind === 'final'

  let detail: React.ReactNode = null
  if (slot.kind === 'review') {
    const { due, weak } = reviewModules(day)
    detail = <div className="due">Due today: {due.length ? due.map(x => <span key={x.m} className="chip">{MODULES[x.m].name} <i>({x.ago}d ago)</i></span>) : <i>nothing yet — revise yesterday’s notes</i>}
      {weak.map(m => <span key={m} className="chip weak">{MODULES[m].name} <i>(weak)</i></span>)}</div>
  } else if (slot.kind === 'weak') {
    const w = weakestModule(day)
    detail = <div className="due">Your weakest module: {w ? <span className="chip weak">{MODULES[w].name}</span> : <i>not enough data</i>}</div>
  } else if (slot.m) {
    detail = <div className="due"><span className="chip">{slot.m.startsWith('mix:') ? `Mixed: ${TRACKS[slot.m.slice(4) as keyof typeof TRACKS].label}` : MODULES[slot.m].name}</span></div>
  }

  return (
    <div className={`row slot ${st?.status ?? ''}`} style={{ borderLeftColor: color }}>
      <Time a={start} b={end} />
      <div className="slotbody">
        <div className="slottop">
          <span className="tag" style={{ background: color }}>{TRACKS[slot.track].label}</span>
          <b>{slot.title}</b>
          {st?.status === 'done' && <span className="pill ok">✓ done{st.late ? ' (late)' : ''}</span>}
          {st?.status === 'failed' && <span className="pill bad">unchecked — stretch tonight</span>}
        </div>
        {detail}
        {slot.prompt && <div className="prompt">✍️ {slot.prompt}</div>}
        <ul className="tasks">{slot.tasks.map((t, k) => <li key={k}>{t}</li>)}</ul>
        <div className="muted small">{focus} min focus + {brk} min break — break: {idea}</div>
        <div className="actions">
          <FocusTimer id={key} focusMin={focus} timer={timer} setTimer={setTimer} disabled={locked} />
          {isQuiz && st?.status !== 'done' && st?.status !== 'failed' && <button className="primary" disabled={locked} onClick={onQuiz}>Mark done → quiz</button>}
          {slot.kind === 'reflect' && <button className="primary" disabled={locked} onClick={onReflect}>{st?.status === 'done' ? 'Edit notes' : 'Write & mark done'}</button>}
          {isTest && st?.status !== 'done' && <button className="primary" disabled={locked} onClick={onQuiz}>Start {slot.kind === 'final' ? 'final assessment' : 'surprise test'}</button>}
        </div>
      </div>
    </div>
  )
}

function FocusTimer({ id, focusMin, timer, setTimer, disabled }: { id: string; focusMin: number; timer: SlotProps['timer']; setTimer: SlotProps['setTimer']; disabled: boolean }) {
  const [, tick] = useState(0)
  const mine = timer?.key === id
  useEffect(() => {
    if (!mine) return
    const t = setInterval(() => {
      tick(x => x + 1)
      if (timer && Date.now() >= timer.endsAt) {
        clearInterval(t); setTimer(null); addFocusDone()
        document.title = 'Break time!'
        alert('Focus block complete. Take your break: water + stretch.')
        document.title = 'Top 1% — 50-Day Prep'
      }
    }, 1000)
    return () => clearInterval(t)
  }, [mine, timer, setTimer])
  if (!mine) return <button disabled={disabled || !!timer} onClick={() => setTimer({ key: id, endsAt: Date.now() + focusMin * 60000, focusMin })}>▶ Focus {focusMin} min</button>
  const left = Math.max(0, Math.round((timer!.endsAt - Date.now()) / 1000))
  return <span className="timer">⏱ {Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')} <button className="link" onClick={() => setTimer(null)}>stop</button></span>
}

function ReflectModal({ day, index, slot, onClose, toast }: { day: number; index: number; slot: Slot; onClose: () => void; toast: (m: string) => void }) {
  const s = useStore()
  const [text, setText] = useState(s.slots[slotKey(day, index)]?.text ?? '')
  const ok = text.trim().length >= REFLECT_MIN_CHARS
  return (
    <div className="modal"><div className="card wide">
      <h3>{slot.title}</h3>
      <p className="prompt">{slot.prompt}</p>
      <textarea rows={12} value={text} onChange={e => setText(e.target.value)} placeholder="Write in your own words…" />
      <div className="muted small">{text.trim().length} / {REFLECT_MIN_CHARS} characters minimum</div>
      <div className="actions">
        <button className="primary" disabled={!ok} onClick={() => { completeReflect(day, index, text); syncBadges().forEach(b => toast(`Badge unlocked: ${b.icon} ${b.name}`)); toast('Saved ✅'); onClose() }}>Save & mark done</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div></div>
  )
}
