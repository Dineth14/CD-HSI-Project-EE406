/*
  Timeline status. The plan itself (activities, weeks, deliverables) lives in project.ts (stages).
  currentWeek: the EE406 teaching week you are in; it drives the "now" marker and "this week" labels.
  weekDates: calendar dates of each teaching week. Add a line as each week starts (breaks shift the dates).
  status: set a stage to 'done' or 'active' only when the journal shows it.
*/
import type { Stage } from './project'

export type StageStatus = 'planned' | 'active' | 'done'

export const timeline = {
  totalWeeks: 14,
  currentWeek: 4 as number | null,
  weekDates: {
    1: '30 Nov – 6 Dec 2026',
    2: '7 – 13 Dec 2026',
    3: '14 – 20 Dec 2026',
    4: '21 – 27 Dec 2026',
  } as Record<number, string>,
  status: {} as Partial<Record<Stage['id'], StageStatus>>,
  milestones: [
    { label: 'Registration form deadline', date: '11 Dec 2026' },
  ],
}
