import { useCallback, useState } from 'react'
import { useStore } from './lib/store.ts'
import { today, totalXp, level, streak, dayNumber, fmtDate } from './lib/game.ts'
import { LAST_DAY } from './data/index.ts'
import { DayView } from './components/DayView.tsx'
import { Tests } from './components/Tests.tsx'
import { PlanView, Dashboard, Journal, Guide } from './components/Pages.tsx'

type View = 'today' | 'plan' | 'dashboard' | 'tests' | 'journal' | 'guide'

export default function App() {
  const s = useStore()
  const [view, setView] = useState<View>('today')
  const [day, setDay] = useState(today())
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([])
  const toast = useCallback((msg: string) => {
    const id = Math.random()
    setToasts(t => [...t, { id, msg }])
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000)
  }, [])

  const xp = totalXp(s)
  const lv = level(xp)
  const n = dayNumber()
  const tabs: [View, string][] = [['today', 'Day'], ['plan', 'Roadmap'], ['dashboard', 'Dashboard'], ['tests', 'Tests & feedback'], ['journal', 'Journal'], ['guide', 'How it works']]

  return (
    <div className="app">
      <nav className="top">
        <div className="brand">Top 1% · 30-Day Prep</div>
        <div className="tabs">{tabs.map(([v, l]) => <button key={v} className={view === v ? 'active' : ''} onClick={() => { setView(v); if (v === 'today') setDay(today()) }}>{l}</button>)}</div>
        <div className="hud">
          <span title="Streak">🔥 {streak(s)}</span>
          <span className="lvl" title={lv.next ? `${lv.next - xp} XP to ${lv.nextName}` : ''}>
            Lv {lv.index} {lv.name}
            <span className="xpbar"><span style={{ width: `${lv.progress * 100}%` }} /></span>
            <b>{xp} XP</b>
          </span>
        </div>
      </nav>

      {n < 1 && <div className="banner">The plan starts on {fmtDate(1)}.</div>}
      {n > LAST_DAY && <div className="banner">All {LAST_DAY} days complete. Review your feedback and plan the next 30 days.</div>}

      <main>
        {view === 'today' && (
          <>
            <div className="daynav">
              <button disabled={day <= 1} onClick={() => setDay(day - 1)}>← {day > 1 ? `Day ${day - 1}` : "Previous"}</button>
              <button onClick={() => setDay(today())}>Today</button>
              <button disabled={day >= LAST_DAY} onClick={() => setDay(day + 1)}>{day < LAST_DAY ? `Day ${day + 1}` : "Next"} →</button>
            </div>
            <DayView key={day} day={day} onGo={v => setView(v as View)} toast={toast} />
          </>
        )}
        {view === 'plan' && <PlanView onOpen={d => { setDay(d); setView('today') }} />}
        {view === 'dashboard' && <Dashboard />}
        {view === 'tests' && <Tests />}
        {view === 'journal' && <Journal />}
        {view === 'guide' && <Guide />}
      </main>

      <div className="toasts">{toasts.map(t => <div key={t.id} className="toast">{t.msg}</div>)}</div>
    </div>
  )
}
