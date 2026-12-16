import { useState } from 'react'
import { getQuestion, PLAN, weekOf, slotKey, TRACKS, SUNDAYS, FINAL_DAY } from '../data/index.ts'
import { useStore, type State } from '../lib/store.ts'
import { TEST_SIZE } from '../lib/game.ts'

const KEYS: [string, string][] = [...SUNDAYS.map((d, i): [string, string] => [`w${i + 1}`, `Week ${i + 1} (Day ${d})`]), ['final', `Final assessment (Day ${FINAL_DAY})`]]

export function Tests() {
  const s = useStore()
  const available = KEYS.filter(([k]) => s.tests[k])
  const [sel, setSel] = useState<string | null>(available.at(-1)?.[0] ?? null)
  if (!available.length) return (
    <div className="page"><h2>Surprise tests & feedback</h2>
      <p>Every Sunday (Days {SUNDAYS.join(', ')}) there is a {TEST_SIZE}-question surprise test on that week’s topics, and on Day {FINAL_DAY} a 40-question final assessment. Your feedback — what you got right, what you got wrong and why, and what to do next — appears here after each test.</p></div>
  )
  return (
    <div className="page">
      <h2>Surprise tests & feedback</h2>
      <div className="tabs small">{available.map(([k, l]) => <button key={k} className={sel === k ? 'active' : ''} onClick={() => setSel(k)}>{l} · {s.tests[k].score}/{s.tests[k].items.length}</button>)}</div>
      {sel && <Feedback s={s} k={sel} />}
    </div>
  )
}

function Feedback({ s, k }: { s: State; k: string }) {
  const t = s.tests[k]
  const pct = Math.round((t.score / t.items.length) * 100)
  const week = k === 'final' ? null : Number(k.slice(1))
  const days = PLAN.filter(d => (week ? weekOf(d.day) === week : d.day <= FINAL_DAY))

  const byModule: Record<string, { name: string; track: string; right: number; total: number }> = {}
  for (const it of t.items) {
    const { module } = getQuestion(it.qid)
    const m = (byModule[module.id] ??= { name: module.name, track: module.track, right: 0, total: 0 })
    m.total++; if (it.correct) m.right++
  }
  const mods = Object.values(byModule).sort((a, b) => (b.total - b.right) - (a.total - a.right))
  const weak = mods.filter(m => m.right < m.total)
  const strong = mods.filter(m => m.right === m.total)
  const byTrack: Record<string, { right: number; total: number }> = {}
  for (const m of mods) { const t = (byTrack[m.track] ??= { right: 0, total: 0 }); t.right += m.right; t.total += m.total }

  // Discipline during the period
  const planned = days.reduce((a, d) => a + d.slots.length, 0)
  const doneBlocks = days.reduce((a, d) => a + d.slots.filter((_, i) => s.slots[slotKey(d.day, i)]?.status === 'done').length, 0)
  const failed = s.quizzes.filter(q => days.some(d => d.day === q.day) && !q.passed).length
  const hab = days.map(d => s.habits[d.day]).filter(Boolean)
  const count = (f: (h: NonNullable<typeof hab[number]>) => boolean) => hab.filter(f).length
  const focus = days.map(d => s.journal[d.day]?.focus).filter((x): x is number => typeof x === 'number')
  const avgFocus = focus.length ? (focus.reduce((a, b) => a + b, 0) / focus.length).toFixed(1) : '–'

  const verdict = pct >= 90 ? 'Excellent — interview-ready on these topics.' : pct >= 75 ? 'Good. A few gaps to close.' : pct >= 60 ? 'Average. Revisit the weak modules before moving on.' : 'Below target. Slow down: re-study the weak modules this week before adding new topics.'

  return (
    <div className="feedback">
      <div className={`result ${pct >= 75 ? 'good' : 'bad'}`}><b>{t.score}/{t.items.length} ({pct}%)</b> — {verdict}</div>

      <div className="cols">
        <div className="panel">
          <h3>📊 By track</h3>
          <ul>{Object.entries(byTrack).map(([t, v]) => <li key={t}>{TRACKS[t as keyof typeof TRACKS].label}: <b>{v.right}/{v.total}</b> {v.right / v.total >= 0.75 ? '✅' : '⚠️'}</li>)}</ul>
          <h3>✅ What went right</h3>
          {strong.length ? <p>{strong.map(m => m.name).join(' · ')}</p> : <p className="muted">No module fully correct yet.</p>}
          <h3>❌ What went wrong</h3>
          {weak.length ? <ul>{weak.map(m => <li key={m.name}><b>{m.name}</b> — {m.total - m.right} wrong of {m.total}</li>)}</ul> : <p className="muted">Nothing — every answer was right.</p>}
        </div>
        <div className="panel">
          <h3>🧭 Discipline in this period</h3>
          <ul>
            <li>Study blocks done: <b>{doneBlocks}/{planned}</b> ({Math.round((doneBlocks / planned) * 100)}%)</li>
            <li>Failed quizzes (stretches): <b>{failed}</b></li>
            <li>Days with 8 glasses of water: <b>{count(h => h.water >= 8)}</b>/{days.length}</li>
            <li>Calm days (no fights): <b>{count(h => h.calm === true)}</b> · No added sugar: <b>{count(h => h.noSugar === true)}</b></li>
            <li>Walk/yoga days: <b>{count(h => h.walk === true)}</b> · Reading days: <b>{count(h => h.read === true)}</b></li>
            <li>Average focus score: <b>{avgFocus}</b>/10</li>
          </ul>
          <h3>Next steps</h3>
          <ol>
            {weak.slice(0, 3).map(m => <li key={m.name}>Re-study <b>{m.name}</b>: read the explanations below, then redo 2 problems/questions on it.</li>)}
            {doneBlocks / planned < 0.8 && <li>Consistency below 80%: start each day with the hardest block and never miss twice.</li>}
            {count(h => h.water >= 8) < days.length / 2 && <li>Water: keep a 1-litre bottle on the desk and finish it before lunch.</li>}
            {count(h => h.calm === true) < days.length / 2 && <li>Anger: rehearse your STOP signal every morning; log every trigger in the journal.</li>}
            {!weak.length && doneBlocks / planned >= 0.8 && <li>Keep the pace — raise difficulty: timed problems and mock rounds.</li>}
          </ol>
        </div>
      </div>

      <h3>Every question</h3>
      <ol className="review">
        {t.items.map(it => {
          const { q, module } = getQuestion(it.qid)
          return (
            <li key={it.qid} className={it.correct ? 'ok' : 'no'}>
              <div className="qtext">{it.correct ? '✔' : '✘'} {q[0]} <span className="muted">· {module.name} · {TRACKS[module.track].label}</span></div>
              {!it.correct && <div>Your answer: <s>{q[1][it.chosen]}</s></div>}
              <div>Correct: <b>{q[1][q[2]]}</b></div>
              <div className="muted">{q[3]}</div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
