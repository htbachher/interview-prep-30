import { useEffect, useMemo, useState } from 'react'
import { getQuestion } from '../data/index.ts'
import { READ_DELAY_SEC } from '../lib/game.ts'

export interface QuizAnswer { qid: string; chosen: number; correct: boolean }

interface Props {
  title: string
  subtitle?: string
  qids: string[]
  passMark?: number // undefined → test mode (no pass/fail)
  onFinish: (answers: QuizAnswer[]) => void
  onClose: () => void
}

/** Shuffles options once per question so position never gives the answer away. */
function useShuffled(qids: string[]) {
  return useMemo(() => qids.map(id => {
    const { q, module } = getQuestion(id)
    const order = q[1].map((_, i) => i).sort(() => Math.random() - 0.5)
    return { id, module: module.name, text: q[0], options: order.map(i => q[1][i]), order, orig: q[1], origAnswer: q[2], answer: order.indexOf(q[2]), explain: q[3] }
  }), [qids])
}

export function Quiz({ title, subtitle, qids, passMark, onFinish, onClose }: Props) {
  const items = useShuffled(qids)
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswer[]>([])
  const [wait, setWait] = useState(READ_DELAY_SEC)
  const [done, setDone] = useState(false)

  useEffect(() => {
    setWait(READ_DELAY_SEC)
    const t = setInterval(() => setWait(w => (w > 0 ? w - 1 : 0)), 1000)
    return () => clearInterval(t)
  }, [i])

  if (!items.length) return (
    <div className="modal"><div className="card">
      <h3>{title}</h3><p>No questions available for this block yet.</p>
      <button onClick={onClose}>Close</button>
    </div></div>
  )

  const choose = (k: number) => {
    const it = items[i]
    // store the option's original index so feedback pages can show it
    const next = [...answers, { qid: it.id, chosen: it.order[k], correct: k === it.answer }]
    setAnswers(next)
    if (i + 1 < items.length) setI(i + 1)
    else { setDone(true); onFinish(next) }
  }

  if (done) {
    const right = answers.filter(a => a.correct).length
    const passed = passMark === undefined ? null : right >= passMark
    return (
      <div className="modal"><div className="card wide">
        <h3>{title}</h3>
        <div className={`result ${passed === false ? 'bad' : 'good'}`}>
          <b>{right} / {items.length}</b>
          {passed === true && <span> — Passed. Task checked ✅</span>}
          {passed === false && <span> — Not yet. Task unchecked. A 45-min re-study block was added to today’s stretch zone (8:45 PM, or right after Block 3). Re-study, then retake.</span>}
        </div>
        <ol className="review">
          {items.map((it, k) => {
            const a = answers[k]
            return (
              <li key={it.id} className={a.correct ? 'ok' : 'no'}>
                <div className="qtext">{a.correct ? '✔' : '✘'} {it.text} <span className="muted">· {it.module}</span></div>
                {!a.correct && <div>Your answer: <s>{it.orig[a.chosen]}</s></div>}
                <div>Correct: <b>{it.orig[it.origAnswer]}</b></div>
                <div className="muted">{it.explain}</div>
              </li>
            )
          })}
        </ol>
        <button className="primary" onClick={onClose}>Close</button>
      </div></div>
    )
  }

  const it = items[i]
  return (
    <div className="modal"><div className="card wide">
      <div className="quizhead">
        <div><h3>{title}</h3>{subtitle && <div className="muted">{subtitle}</div>}</div>
        <div className="muted">Question {i + 1} / {items.length}</div>
      </div>
      <div className="bar"><div style={{ width: `${(i / items.length) * 100}%` }} /></div>
      <p className="qtext big">{it.text}</p>
      <div className="muted small">{it.module}</div>
      <div className="options">
        {it.options.map((o, k) => (
          <button key={k} disabled={wait > 0} onClick={() => choose(k)}>{String.fromCharCode(65 + k)}. {o}</button>
        ))}
      </div>
      <div className="muted small">{wait > 0 ? `Read every option… ${wait}s` : 'Choose one. No going back.'}</div>
      <button className="link" onClick={() => { if (confirm('Leave the quiz? This attempt will not count.')) onClose() }}>Leave</button>
    </div></div>
  )
}
