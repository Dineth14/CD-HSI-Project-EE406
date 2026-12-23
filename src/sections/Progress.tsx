import { ArrowUpRight } from 'lucide-react'
import { SectionHead } from '../components/SectionHead'
import { Timeline } from '../components/Timeline'
import { resources } from '../content/resources/resources'
import { latestWeek, weeks } from '../lib/weekly'
import { allWeeks } from '../lib/weeks'
import { timeline } from '../content/project/timeline'
import { stages } from '../content/project/project'

export function TimelineSection() {
  return (
    <section className="section" id="timeline" aria-labelledby="timeline-h">
      <div className="wrap">
        <SectionHead num="07" title={<span id="timeline-h">Project timeline</span>} kicker="The 14-week plan as registered, with each deliverable marked in the week it is due." />
        <Timeline />
      </div>
    </section>
  )
}

const phaseTitle = (id: string) => stages.find((s) => s.id === id)?.title ?? id

export function JournalSection() {
  const recent = [...weeks].reverse().slice(0, 4)
  return (
    <section className="section" id="journal" aria-labelledby="journal-h">
      <div className="wrap">
        <SectionHead num="08" title={<span id="journal-h">Research journal</span>} kicker="A week-by-week record of what was done, found and decided." />
        <div className="jr-top">
          <p className="small">
            <span className="faint">Latest documented week </span>
            {latestWeek ? <a href={`#/journal/${latestWeek.slug}`}>Week {latestWeek.week}: {latestWeek.title}</a> : <span className="muted">none yet</span>}
          </p>
          <a className="btn btn-ghost" href="#/journal">Open the journal</a>
        </div>
        <nav className="wk-strip" aria-label="Week pages">
          {allWeeks.map((w) => (
            <a
              key={w.slug}
              href={`#/journal/${w.slug}`}
              className={`wk-tile ${w.entry ? 'is-written' : ''} ${w.when === 'current' ? 'is-now' : ''} ${w.when === 'upcoming' ? 'is-later' : ''}`}
              aria-label={`Week ${w.n}${w.entry ? `: ${w.entry.title}` : w.when === 'current' ? ', this week' : ', plan'}`}
              aria-current={w.when === 'current' ? 'date' : undefined}
            >
              <span className="mono">{String(w.n).padStart(2, '0')}</span>
            </a>
          ))}
        </nav>
        <p className="micro faint wk-strip-key">
          Filled: written up. Outlined: plan only.
          {timeline.currentWeek !== null && ` Week ${timeline.currentWeek} is the current teaching week (${timeline.weekDates[timeline.currentWeek]}).`}
          {timeline.gapNow && ` No teaching now: ${timeline.gapNow.label.toLowerCase()}, ${timeline.gapNow.dates}.`}
          {timeline.gapNow && timeline.gapNow.after < timeline.totalWeeks && ` Week ${timeline.gapNow.after + 1} starts ${timeline.weekDates[timeline.gapNow.after + 1].split(' – ')[0]}.`}
        </p>
        {recent.length === 0 ? (
          <div className="jr-empty">
            <p className="h3">The first entry is on its way.</p>
            <p className="small muted">Each week of EE406 gets one entry: activities, technical work, findings, decisions and the plan for the next week. Entries appear here as they are written.</p>
          </div>
        ) : (
          <ol className="jr-list">
            {recent.map((w) => (
              <li key={w.slug}>
                <a href={`#/journal/${w.slug}`} className="jr-item">
                  <span className="jr-wk mono">W{String(w.week).padStart(2, '0')}</span>
                  <span className="jr-main">
                    <span className="jr-title">{w.title}</span>
                    <span className="small muted">{w.summary}</span>
                  </span>
                  <span className="jr-meta small faint">{w.dates}<br />{phaseTitle(w.phase)}</span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}

export function Resources() {
  const pub = resources.filter((r) => r.published && r.href)
  const groups = [
    { phase: 'EE406', title: 'EE406 deliverables', empty: 'Reports, code and slides from EE406 will be listed here as they are released.' },
    { phase: 'EE405', title: 'From EE405, the work this project builds on', empty: '' },
  ] as const
  return (
    <section className="section" id="resources" aria-labelledby="resources-h">
      <div className="wrap">
        <SectionHead num="09" title={<span id="resources-h">Resources and deliverables</span>} />
        {groups.map((g) => {
          const items = pub.filter((r) => r.phase === g.phase)
          return (
            <div key={g.phase} className="rs-group">
              <h3 className="rs-h small faint">{g.title}</h3>
              {items.length === 0 ? (
                <p className="small muted rs-empty">{g.empty}</p>
              ) : (
                <ul className="rs-list">
                  {items.map((r) => (
                    <li key={r.href}>
                      <a className="rs-item" href={r.href} target="_blank" rel="noopener noreferrer">
                        <span className="rs-kind mono">{r.kind}</span>
                        <span className="rs-main">
                          <span className="rs-title">{r.title}</span>
                          {r.note && <span className="small muted">{r.note}</span>}
                        </span>
                        <ArrowUpRight className="rs-icon" aria-hidden="true" size={18} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
