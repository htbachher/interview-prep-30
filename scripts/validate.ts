// Checks the plan: hours match, every day fits the routine, every quiz has enough questions.
// Run: npm run check
import { PLAN, MODULES, modulesFor } from '../src/data/index.ts'
import { LEFTOVER } from '../src/data/plan.ts'
import { packDay } from '../src/data/routine.ts'

let errors = 0
const err = (m: string) => { errors++; console.error('✗', m) }

if (PLAN.length !== 50) err(`plan has ${PLAN.length} days, expected 50`)
if (LEFTOVER.dsa || LEFTOVER.design.length || LEFTOVER.other.length) err(`content did not fit: ${JSON.stringify(LEFTOVER)}`)
let total = 0
for (const d of PLAN) {
  const mins = d.slots.reduce((a, s) => a + (s.early ? 0 : s.min), 0) // warm-up is outside the study hours
  total += mins
  if (mins !== d.hours * 60) err(`day ${d.day}: slots sum to ${mins / 60}h, declared ${d.hours}h`)
  if (!packDay(d.slots, d.day)) err(`day ${d.day}: does not fit into the study windows`)
  d.slots.forEach((s, i) => { if (!s.early && s.min % 30) err(`day ${d.day} slot ${i}: ${s.min} min is not a multiple of 30`) })
  d.slots.forEach((s, i) => {
    if (s.kind === 'learn') {
      if (!s.m) return err(`day ${d.day} slot ${i}: learn slot without module`)
      const ms = modulesFor(s.m)
      if (!ms.length || ms.some(m => !MODULES[m])) err(`day ${d.day} slot ${i}: unknown module ${s.m}`)
    }
    if (s.kind === 'reflect' && !s.prompt) err(`day ${d.day} slot ${i}: reflect slot without prompt`)
  })
}
for (const m of Object.values(MODULES)) {
  if (m.qs.length < 8) err(`module ${m.id}: only ${m.qs.length} questions`)
  m.qs.forEach((q, i) => {
    if (q[1].length !== 4) err(`${m.id}#${i}: needs 4 options`)
    if (q[2] < 0 || q[2] >= q[1].length) err(`${m.id}#${i}: bad answer index`)
    if (new Set(q[1]).size !== q[1].length) err(`${m.id}#${i}: duplicate options`)
  })
}
const used = new Set(PLAN.flatMap(d => d.slots.filter(s => s.m).flatMap(s => modulesFor(s.m!))))
for (const id of Object.keys(MODULES)) if (!used.has(id)) err(`module ${id} is never scheduled`)

const qCount = Object.values(MODULES).reduce((a, m) => a + m.qs.length, 0)
console.log(`${PLAN.length} days · ${total / 60} study hours · ${Object.keys(MODULES).length} modules · ${qCount} questions`)
console.log('Hours per day:', PLAN.map(d => d.hours).join(' '))
if (errors) { console.error(`${errors} problem(s)`); process.exit(1) } else console.log('✓ plan is valid')
// Every day must have exactly one early warm-up block, and day numbers must be 1..N in order.
PLAN.forEach((d, i) => {
  if (d.day !== i + 1) err(`day at position ${i} is numbered ${d.day}`)
  if (d.slots.filter(s => s.early).length !== 1) err(`day ${d.day}: expected one warm-up block`)
})
if (errors) process.exit(1)
