// Generates docs/ROADMAP.md from src/data/plan.ts. Run: npm run roadmap
import { writeFileSync } from 'node:fs'
import { PLAN, MODULES, TRACKS, START_DATE, weekOf } from '../src/data/index.ts'
import { packDay, fmt12 } from '../src/data/routine.ts'

const [y, m, d] = START_DATE.split('-').map(Number)
const date = (n: number) => new Date(y, m - 1, d + n - 1).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })

let md = `# 50-Day Roadmap (Wed 16 Dec 2026 → Wed 3 Feb 2027)\n\n_Generated from \`src/data/plan.ts\` — run \`npm run roadmap\` after editing the plan._\n\n`
md += `Every day also has a 20-min warm-up (9:40 AM) and 3 h of freelancing (4:45–7:45 PM).\n\n| Day | Date | Theme | Study hours |\n|---|---|---|---|\n`
for (const day of PLAN) md += `| ${day.day} | ${date(day.day)} | ${day.theme} | ${day.hours} |\n`
md += `\n**Total: ${PLAN.reduce((a, x) => a + x.hours, 0)} focused study hours.**\n`

for (const day of PLAN) {
  if (weekOf(day.day) !== weekOf(day.day - 1)) md += `\n---\n\n## ${weekOf(day.day) === 8 ? 'Final review & assessment' : `Week ${weekOf(day.day)}`}\n`
  md += `\n### Day ${day.day} — ${date(day.day)} — ${day.theme} (${day.hours} h)\n\n`
  const placed = packDay(day.slots, day.day)!.sort((a, b) => a.start.localeCompare(b.start))
  for (const p of placed) {
    const s = day.slots[p.index]
    const mod = s.m ? (s.m.startsWith('mix:') ? `mixed ${TRACKS[s.m.slice(4) as keyof typeof TRACKS].label}` : MODULES[s.m].name) : ''
    const gate = s.kind === 'reflect' ? 'write ≥150 chars' : s.kind === 'test' ? 'surprise test' : s.kind === 'final' ? 'final assessment' : 'quiz 4/5'
    md += `- **${fmt12(p.start)}–${fmt12(p.end)}** · ${TRACKS[s.track].label} · **${s.title}**${mod ? ` _(${mod})_` : ''} — ${gate}\n`
    for (const t of s.tasks) md += `  - [ ] ${t}\n`
    if (s.prompt) md += `  - ✍️ ${s.prompt}\n`
  }
}
writeFileSync(new URL('../docs/ROADMAP.md', import.meta.url), md)
console.log('docs/ROADMAP.md written')
