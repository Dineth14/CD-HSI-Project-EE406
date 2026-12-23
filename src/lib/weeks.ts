import { stages, type Stage } from '../content/project/project'
import { timeline } from '../content/project/timeline'
import { weeks as entries, type WeekEntry } from './weekly'

/*
  One page per teaching week (1-14). A week with a published journal entry shows the entry;
  every week also shows what the registered plan scheduled for it.
*/
export type When = 'past' | 'current' | 'upcoming' | 'unknown'

export type Week = {
  n: number
  slug: string
  dates?: string
  entry?: WeekEntry
  active: Stage[] // activities scheduled in this week
  due: Stage[] // activities whose deliverable is due this week
  when: When
}

export const weekSlug = (n: number) => `week-${String(n).padStart(2, '0')}`

const when = (n: number): When => {
  const c = timeline.currentWeek
  if (c !== null) return n < c ? 'past' : n === c ? 'current' : 'upcoming'
  return n <= timeline.lastStarted ? 'past' : 'upcoming' // in a break, before week 1 or after week 14
}

export const allWeeks: Week[] = Array.from({ length: timeline.totalWeeks }, (_, i) => {
  const n = i + 1
  const entry = entries.find((e) => e.week === n)
  return {
    n,
    slug: weekSlug(n),
    dates: entry?.dates || timeline.weekDates[n],
    entry,
    active: stages.filter((s) => s.weeks[0] <= n && n <= s.weeks[1]),
    due: stages.filter((s) => s.weeks[1] === n),
    when: when(n),
  }
})

// accepts the canonical week-05 slug and an entry's own file name
export function findWeek(slug: string): Week | undefined {
  const m = /^week-0*(\d+)$/.exec(slug)
  if (m) return allWeeks.find((w) => w.n === Number(m[1]))
  const e = entries.find((x) => x.slug === slug)
  return e ? allWeeks.find((w) => w.n === e.week) : undefined
}

export const WHEN_LABEL: Record<When, string> = { past: 'Past week', current: 'This week', upcoming: 'Upcoming', unknown: '' }
