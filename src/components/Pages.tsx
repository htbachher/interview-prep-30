import { useRef } from 'react'
import { PLAN, MODULES, TRACKS, slotKey, weekOf, LAST_DAY } from '../data/index.ts'
import type { Track } from '../data/types.ts'
import { useStore, exportJson, importJson, resetAll } from '../lib/store.ts'
import {
  totalXp, level, streak, bestStreak, BADGES, LEVELS, moduleAccuracy, dayComplete, dayNumber, fmtDate,
  QUIZ_SIZE, QUIZ_PASS, STRETCH_MIN, XP, SR_INTERVALS, READ_DELAY_SEC, REFLECT_MIN_CHARS, RECOVERY_MIN,
} from '../lib/game.ts'

export function PlanView({ onOpen }: { onOpen: (day: number) => void }) {
  const s = useStore()
  const todayN = dayNumber()
  return (
    <div className="page">
      <h2>50-day roadmap</h2>
      <p className="muted">Study hours rise every alternate day (4 h on Day 1 → 8 h from Day 20), plus 3 h of freelancing every day. Block 1 (10 AM–1 PM) is DSA, Block 2 (2–4 PM) is system design / LLD, Block 3 (from 8:45 PM) is lighter topics and review. Sundays are lighter, with the surprise test. Days 46, 48 and 49 are review & mock-interview days; Day 50 is the final assessment.</p>
      {[1, 2, 3, 4, 5, 6, 7, 8].map(w => (
        <div key={w}>
          <h3>{w === 8 ? 'Final review & assessment' : `Week ${w}`}</h3>
          <div className="plangrid">
            {PLAN.filter(d => weekOf(d.day) === w).map(d => {
              const done = d.slots.filter((_, i) => s.slots[slotKey(d.day, i)]?.status === 'done').length
              const cls = dayComplete(s, d.day) ? 'complete' : d.day === todayN ? 'today' : d.day > todayN ? 'future' : done ? 'partial' : 'missed'
              const tracks = [...new Set(d.slots.map(x => x.track))] as Track[]
              return (
                <button key={d.day} className={`daycard ${cls}`} onClick={() => onOpen(d.day)}>
                  <div className="eyebrow">Day {d.day} · {fmtDate(d.day)}</div>
                  <b>{d.theme}</b>
                  <div className="muted small">{d.hours} h · {done}/{d.slots.length} done</div>
                  <div className="dots">{tracks.map(t => <span key={t} title={TRACKS[t].label} style={{ background: TRACKS[t].color }} />)}</div>
                </button>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}

export function Dashboard() {
  const s = useStore()
  const xp = totalXp(s)
  const lv = level(xp)
  const acc = moduleAccuracy(s)
  const tracks = (Object.keys(TRACKS) as Track[]).filter(t => Object.values(MODULES).some(m => m.track === t))
  const todayN = Math.min(LAST_DAY, dayNumber())
  const pastDays = PLAN.filter(d => d.day <= todayN)
  const planned = pastDays.reduce((a, d) => a + d.slots.length, 0)
  const done = pastDays.reduce((a, d) => a + d.slots.filter((_, i) => s.slots[slotKey(d.day, i)]?.status === 'done').length, 0)
  const studyMin = PLAN.reduce((a, d) => a + d.slots.reduce((b, x, i) => b + (s.slots[slotKey(d.day, i)]?.status === 'done' ? x.min : 0), 0), 0)

  return (
    <div className="page">
      <h2>Dashboard</h2>
      <div className="stats">
        <Stat label="Level" value={`${lv.index}. ${lv.name}`} sub={lv.next ? `${lv.next - xp} XP to ${lv.nextName}` : 'Max level'} />
        <Stat label="Total XP" value={xp} />
        <Stat label="Streak" value={`${streak(s)} 🔥`} sub={`best ${bestStreak(s)}`} />
        <Stat label="Blocks done (to date)" value={`${done}/${planned}`} sub={planned ? `${Math.round((done / planned) * 100)}%` : ''} />
        <Stat label="Study hours logged" value={(studyMin / 60).toFixed(1)} />
        <Stat label="Focus timers" value={s.focusDone} />
      </div>

      <h3>Level ladder</h3>
      <div className="ladder">{LEVELS.map(([x, n], i) => <span key={n} className={i + 1 <= lv.index ? 'reached' : ''}>{n}<i>{x}</i></span>)}</div>

      <h3>Badges</h3>
      <div className="badges">
        {BADGES.map(b => <div key={b.id} className={`badge ${s.badges[b.id] ? 'on' : ''}`} title={b.desc}><span>{b.icon}</span><b>{b.name}</b><i>{b.desc}</i></div>)}
      </div>

      <h3>Accuracy by module</h3>
      <p className="muted small">From every quiz and test answer. Below 75% means the module is pulled into your spaced reviews automatically.</p>
      {tracks.map(t => (
        <div key={t} className="trackacc">
          <div className="tracklabel" style={{ color: TRACKS[t].color }}>{TRACKS[t].label}</div>
          {Object.values(MODULES).filter(m => m.track === t).map(m => {
            const a = acc[m.id]
            return (
              <div key={m.id} className="accrow">
                <span>{m.name}</span>
                <div className="accbar"><div style={{ width: `${a?.pct ?? 0}%`, background: !a ? '#ccc' : a.pct >= 75 ? '#2f9e5b' : a.pct >= 50 ? '#e0a42b' : '#e04848' }} /></div>
                <span className="muted small">{a ? `${a.pct}% (${a.seen})` : '—'}</span>
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
const Stat = ({ label, value, sub }: { label: string; value: React.ReactNode; sub?: string }) =>
  <div className="stat"><div className="muted small">{label}</div><b>{value}</b>{sub && <div className="muted small">{sub}</div>}</div>

export function Journal() {
  const s = useStore()
  const days = PLAN.filter(d => s.journal[d.day] || d.slots.some((_, i) => s.slots[slotKey(d.day, i)]?.text))
  return (
    <div className="page">
      <h2>Journal & reflections</h2>
      {!days.length && <p className="muted">Your reflections, STAR stories, wins and anger log will collect here.</p>}
      {days.map(d => {
        const j = s.journal[d.day]
        return (
          <div key={d.day} className="panel">
            <h3>Day {d.day} · {fmtDate(d.day)} {j?.focus ? <span className="muted small">focus {j.focus}/10</span> : null}</h3>
            {j?.wentWell && <p><b>Went well:</b> {j.wentWell}</p>}
            {j?.didnt && <p><b>Didn’t go well:</b> {j.didnt}</p>}
            {j?.improve && <p><b>One improvement:</b> {j.improve}</p>}
            {j?.wins && <p><b>Wins:</b> {j.wins}</p>}
            {j?.anger && <p><b>Anger/impulse log:</b> {j.anger}</p>}
            {j?.tomorrow && <p><b>Tomorrow:</b> {j.tomorrow}</p>}
            {d.slots.map((x, i) => s.slots[slotKey(d.day, i)]?.text && (
              <details key={i}><summary>{x.title}</summary><p className="pre">{s.slots[slotKey(d.day, i)]!.text}</p></details>
            ))}
          </div>
        )
      })}
    </div>
  )
}

export function Guide() {
  const file = useRef<HTMLInputElement>(null)
  const download = () => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([exportJson()], { type: 'application/json' }))
    a.download = `top1-prep-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
  }
  return (
    <div className="page guide">
      <h2>How it works</h2>
      <ol>
        <li><b>Every hour is planned.</b> Each block is {`50`} min focus + 10 min break (30-min blocks: 25 + 5). Use the ▶ Focus timer and keep your phone in another room.</li>
        <li><b>Tick → quiz.</b> “Mark done” opens {QUIZ_SIZE} multiple-choice questions. Get {QUIZ_PASS} right and the block is checked. Fewer, and it stays unchecked and a {STRETCH_MIN}-min re-study block is added to tonight’s stretch zone (8:45 PM, or right after Block 3 on long days — lights-out moves later by the same amount). After re-studying, retake — you get fresh questions where possible.</li>
        <li><b>Read before answering.</b> Answer buttons unlock after {READ_DELAY_SEC} seconds — practice against quick conclusions.</li>
        <li><b>Writing blocks</b> (goals, STAR stories, course notes) need at least {REFLECT_MIN_CHARS} characters in your own words instead of a quiz.</li>
        <li><b>Spaced repetition.</b> A 30-min review every day pulls the topics you studied {SR_INTERVALS.join(', ')} days ago, plus any module under 75% accuracy.</li>
        <li><b>Sunday surprise test.</b> 20 questions from the week, then feedback: what went right, what went wrong and why, discipline stats and next steps. Then a weak-topic block on your worst module.</li>
        <li><b>XP.</b> First-try pass {XP.learnFirstTry}, retake pass {XP.learnRetake}, review {XP.review}, weak-topic {XP.weak}, writing {XP.reflect}, perfect day +{XP.perfectDay}, {XP.perTestCorrect} per correct test answer, {XP.habit} per habit, {XP.water8} for 8 glasses of water.</li>
        <li><b>Daily warm-up (9:40–10 AM).</b> 15 min of spoken English (record a 2-minute answer to the day’s interview question, play it back, rate yourself, read aloud) + 5 min to plan the day. Writing yesterday’s learning from memory is the first step of the daily spaced review.</li>
        <li><b>3 questions before solving.</b> Every DSA, system design and LLD block starts with: write 3 clarifying questions and 2 possible approaches before you solve.</li>
        <li><b>Missed day → recovery.</b> If any block of yesterday was not done on the day, today gets a required {RECOVERY_MIN}-min recovery block with a quiz on what you missed. Today does not count for your streak until you pass it.</li>
        <li><b>No skipping ahead.</b> Future days are locked. Missed days can still be completed (marked late) but break the streak.</li>
        <li><b>Review & mock days (46, 48, 49).</b> 6 extra hard problems, mock rounds (DSA, SD, LLD, AI, .NET, behavioural) and a sweep of every track with a mixed quiz. Day 50 is the 40-question final assessment.</li>
        <li><b>Case studies from your work.</b> Your 4 STAR scenarios (first week) feed three LLD case studies, practised with Claude as the interviewer.</li>
      </ol>
      <h3>Your data</h3>
      <p className="muted">Progress is saved in this browser only. Export a backup every Sunday.</p>
      <div className="actions">
        <button onClick={download}>Export backup</button>
        <button onClick={() => file.current?.click()}>Import backup</button>
        <input ref={file} type="file" accept="application/json" hidden onChange={async e => {
          const f = e.target.files?.[0]; if (!f) return
          try { importJson(await f.text()); alert('Backup restored.') } catch (err) { alert(String(err)) }
        }} />
        <button className="danger" onClick={() => { if (confirm('Erase ALL progress in this browser? Export a backup first. This cannot be undone.')) resetAll() }}>Reset everything</button>
      </div>
    </div>
  )
}
