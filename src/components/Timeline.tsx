import { stages } from '../content/project/project'
import { gaps, timeline } from '../content/project/timeline'

const STATUS_LABEL = { planned: 'Planned', active: 'In progress', done: 'Completed' } as const

/* Gantt view of the registered 14-week plan. Bars = activities; diamonds = deliverable weeks. */
export function Timeline() {
  const W = timeline.totalWeeks
  const weeks = Array.from({ length: W }, (_, i) => i + 1)
  const cur = timeline.currentWeek
  const gapNow = timeline.gapNow
  const col = (w: number) => `${((w - 1) / W) * 100}%`
  const at = (x: number) => `calc(var(--tl-name) + (100% - var(--tl-name)) * ${x / W})` // x in weeks from the left edge
  const span = (a: number, b: number) => `${timeline.weekDates[a].split(' – ')[0]} – ${timeline.weekDates[b].split(' – ')[1]}`

  return (
    <div className="tl">
      <div className="tl-legend small muted">
        <span><i className="lg lg-planned" />Planned</span>
        <span><i className="lg lg-active" />In progress</span>
        <span><i className="lg lg-done" />Completed</span>
        <span><i className="lg lg-deliv" />Deliverable due</span>
        <span><i className="lg lg-gap" />No teaching (break or exams)</span>
      </div>

      <div className="tl-grid" role="table" aria-label="EE406 plan by teaching week">
        <div className="tl-row tl-head" role="row">
          <div className="tl-name" role="columnheader">Activity</div>
          <div className="tl-track" role="columnheader" aria-label="Weeks 1 to 14">
            {weeks.map((w) => <span key={w} className="tl-wk mono" style={{ left: col(w), width: `${100 / W}%` }} title={timeline.weekDates[w]}>{w}</span>)}
          </div>
        </div>
        {stages.map((s, i) => {
          const st = timeline.status[s.id] ?? 'planned'
          const [a, b] = s.weeks
          return (
            <div className="tl-row" role="row" key={s.id}>
              <div className="tl-name" role="rowheader">
                <span className="mono faint">{String(i + 1).padStart(2, '0')}</span>
                <span>{s.title}</span>
              </div>
              <div className="tl-track" role="cell">
                {weeks.map((w) => <span key={w} className="tl-cell" style={{ left: col(w), width: `${100 / W}%` }} />)}
                <span
                  className={`tl-bar st-${st}`}
                  style={{ left: col(a), width: `${((b - a + 1) / W) * 100}%` }}
                  title={`${s.title}: weeks ${a}–${b} (${span(a, b)}), ${STATUS_LABEL[st]}`}
                >
                  <span className="sr-only">Weeks {a} to {b}, {span(a, b)}, {STATUS_LABEL[st]}. Deliverable in week {b}: {s.output}</span>
                </span>
                <span className="tl-deliv" style={{ left: `calc(${((b - 0.5) / W) * 100}% - 5px)` }} title={s.output} aria-hidden="true" />
              </div>
            </div>
          )
        })}
        {gaps.filter((g) => g.after < W && g !== gapNow).map((g) => (
          <div key={g.after} className="tl-gap" style={{ left: at(g.after) }} title={`${g.label}, ${g.dates}`} aria-hidden="true"><span className="mono">{g.short}</span></div>
        ))}
        {cur !== null && <div className="tl-now" style={{ left: at(cur - 0.5) }}><span className="mono">week {cur}</span></div>}
        {gapNow && <div className="tl-now" style={{ left: at(gapNow.after) }}><span className="mono">{gapNow.short} now</span></div>}
      </div>

      {/* phones */}
      <ol className="tl-list">
        {stages.map((s) => (
          <li key={s.id}>
            <span className="mono faint">wk {s.weeks[0]}–{s.weeks[1]}, {span(s.weeks[0], s.weeks[1])}, {STATUS_LABEL[timeline.status[s.id] ?? 'planned'].toLowerCase()}</span>
            <strong>{s.title}</strong>
            <span className="small muted">{s.output}</span>
          </li>
        ))}
      </ol>

      <p className="micro faint tl-note">
        Weeks are EE406 teaching weeks as registered on the project form (registration deadline {timeline.milestones[0].date}), dated by the faculty academic calendar approved on 24 August 2026: week 1 starts {timeline.weekDates[1].split(' – ')[0]} 2026. {gaps.map((g) => `${g.label}: ${g.dates}.`).join(' ')}
      </p>
    </div>
  )
}
