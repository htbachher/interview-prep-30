import { useStore, setState, type JournalDay } from '../lib/store.ts'
import { HABITS, setHabit, habitPoints, syncBadges } from '../lib/game.ts'

export function HabitPanel({ day, locked }: { day: number; locked: boolean }) {
  const s = useStore()
  const h = s.habits[day] ?? { water: 0 }
  const j = s.journal[day] ?? {}
  const setJ = (patch: Partial<JournalDay>) => setState(st => ({ ...st, journal: { ...st.journal, [day]: { ...(st.journal[day] ?? {}), ...patch } } }))
  const toggle = (id: string, v: boolean | number) => { setHabit(day, id, v); syncBadges() }

  return (
    <div className="panel">
      <h3>Daily discipline <span className="muted small">+{habitPoints(h)} XP</span></h3>
      <div className="water">
        <span>💧 Water</span>
        {Array.from({ length: 8 }, (_, k) => (
          <button key={k} disabled={locked} className={`glass ${k < h.water ? 'full' : ''}`} title={`${k + 1} glasses`}
            onClick={() => toggle('water', h.water === k + 1 ? k : k + 1)} />
        ))}
        <span className="muted small">{h.water}/8</span>
      </div>
      <ul className="habits">
        {HABITS.map(x => (
          <li key={x.id}>
            <label><input type="checkbox" disabled={locked} checked={h[x.id] === true} onChange={e => toggle(x.id, e.target.checked)} /> {x.label}</label>
          </li>
        ))}
      </ul>

      <h3>Evening journal</h3>
      <label className="small">Focus today (1–10)
        <input type="range" min={1} max={10} disabled={locked} value={j.focus ?? 5} onChange={e => setJ({ focus: Number(e.target.value) })} /> <b>{j.focus ?? '–'}</b>
      </label>
      <textarea rows={2} disabled={locked} placeholder="What went well today?" value={j.wentWell ?? ''} onChange={e => setJ({ wentWell: e.target.value })} />
      <textarea rows={2} disabled={locked} placeholder="What didn’t go well?" value={j.didnt ?? ''} onChange={e => setJ({ didnt: e.target.value })} />
      <textarea rows={2} disabled={locked} placeholder="One improvement for tomorrow" value={j.improve ?? ''} onChange={e => setJ({ improve: e.target.value })} />
      <textarea rows={3} disabled={locked} placeholder="3 wins today (confidence log)" value={j.wins ?? ''} onChange={e => setJ({ wins: e.target.value })} />
      <textarea rows={3} disabled={locked} placeholder="Anger / impulsive moment? Trigger → what I did → what I’ll do next time" value={j.anger ?? ''} onChange={e => setJ({ anger: e.target.value })} />
      <textarea rows={2} disabled={locked} placeholder="Tomorrow’s first task" value={j.tomorrow ?? ''} onChange={e => setJ({ tomorrow: e.target.value })} />
    </div>
  )
}
