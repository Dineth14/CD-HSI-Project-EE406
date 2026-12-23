/*
  Timeline status. The plan itself (activities, weeks, deliverables) lives in project.ts (stages).
  Dates follow the Faculty of Engineering academic calendar approved at the Faculty Board on 24.08.2026
  (E/21, semester 7). The current week is worked out from today's date in Sri Lanka, so nothing needs editing
  as the weeks pass.
  status: set a stage to 'done' or 'active' only when the journal shows it.
*/
import type { Stage } from './project'

export type StageStatus = 'planned' | 'active' | 'done'

// Monday of each EE406 teaching week
const WEEK_START: Record<number, string> = {
  1: '2026-11-30', 2: '2026-12-07', 3: '2026-12-14', 4: '2026-12-28', 5: '2027-01-04', 6: '2027-01-11', 7: '2027-01-18',
  8: '2027-01-25', 9: '2027-02-08', 10: '2027-02-15', 11: '2027-02-22', 12: '2027-03-01', 13: '2027-03-08', 14: '2027-03-15',
}

// weeks without teaching, placed after the teaching week they follow
export const gaps = [
  { after: 3, label: 'Year-end break', short: 'break', start: '2026-12-21', days: 7, dates: '21 – 27 Dec 2026' },
  { after: 8, label: 'Mid-semester examinations', short: 'mid exams', start: '2027-02-01', days: 7, dates: '1 – 7 Feb 2027' },
  { after: 14, label: 'Study week and end-semester examinations', short: 'exams', start: '2027-03-22', days: 19, dates: '22 Mar – 9 Apr 2027' },
]

const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const day = (iso: string, plus = 0) => new Date(Date.parse(iso + 'T00:00:00Z') + plus * 864e5)
const fmt = (d: Date, year: boolean) => `${d.getUTCDate()} ${MON[d.getUTCMonth()]}${year ? ' ' + d.getUTCFullYear() : ''}`
function range(iso: string) {
  const a = day(iso), b = day(iso, 6)
  const sameYear = a.getUTCFullYear() === b.getUTCFullYear()
  if (sameYear && a.getUTCMonth() === b.getUTCMonth()) return `${a.getUTCDate()} – ${fmt(b, true)}`
  return `${fmt(a, !sameYear)} – ${fmt(b, true)}`
}

export const weekDates: Record<number, string> = Object.fromEntries(Object.entries(WEEK_START).map(([n, iso]) => [n, range(iso)]))

// today in Sri Lanka, as YYYY-MM-DD
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Colombo' }).format(new Date())
const inSpan = (iso: string, days: number) => today >= iso && today < day(iso, days).toISOString().slice(0, 10)

const current = Object.entries(WEEK_START).find(([, iso]) => inSpan(iso, 7))
const gapNow = gaps.find((g) => inSpan(g.start, g.days)) ?? null
const lastStarted = Object.entries(WEEK_START).filter(([, iso]) => iso <= today).length

export const timeline = {
  totalWeeks: 14,
  // the teaching week in progress, or null in a break, before week 1 or after week 14
  currentWeek: current ? Number(current[0]) : null,
  // the non-teaching period in progress, if any
  gapNow,
  // teaching weeks that have started (0 before 30 Nov 2026, 14 once week 14 has begun)
  lastStarted,
  weekDates,
  status: {} as Partial<Record<Stage['id'], StageStatus>>,
  milestones: [
    { label: 'Registration form deadline', date: '11 Dec 2026' },
  ],
}
