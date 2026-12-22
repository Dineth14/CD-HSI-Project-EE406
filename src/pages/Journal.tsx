import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { stages } from '../content/project/project'
import { allWeeks, findWeek, WHEN_LABEL, type Week } from '../lib/weeks'

const weekTitle = (w: Week) => w.entry?.title ?? (w.active.length ? w.active.map((s) => s.title).join('; ') : 'No activity scheduled')

export function JournalPage() {
  const [phase, setPhase] = useState<string>('all')
  useEffect(() => { document.title = 'Research journal · Structural supervision for change detection' }, [])
  const shown = allWeeks.filter((w) => phase === 'all' || w.entry?.phase === phase || w.active.some((s) => s.id === phase))

  return (
    <main id="main" className="page frame">
      <div className="wrap">
        <p className="small"><a href="#/">Home</a> <span className="faint">/ Research journal</span></p>
        <h1 className="h2 page-h">Research journal</h1>
        <p className="muted prose-col">
          One page per EE406 week. Written-up weeks record what was done, found and decided; the others show what the registered plan schedules for them.
        </p>

        <div className="jr-filter" role="group" aria-label="Filter by research stage">
          <button className="toggle" aria-pressed={phase === 'all'} onClick={() => setPhase('all')}>All weeks</button>
          {stages.map((p) => <button key={p.id} className="toggle" aria-pressed={phase === p.id} onClick={() => setPhase(p.id)}>{p.title}</button>)}
        </div>

        <ol className="jr-timeline">
          {shown.map((w) => (
            <li key={w.slug}>
              <a className={`jr-item ${w.entry ? '' : 'jr-plan'} ${w.when === 'current' ? 'jr-now' : ''}`} href={`#/journal/${w.slug}`}>
                <span className="jr-wk mono">W{String(w.n).padStart(2, '0')}</span>
                <span className="jr-main">
                  <span className="jr-title">{weekTitle(w)}</span>
                  <span className="small muted">
                    {w.entry ? w.entry.summary : w.when === 'past' || w.when === 'current' ? 'Planned work shown; the write-up for this week is not published yet.' : 'Planned work from the registered plan.'}
                  </span>
                </span>
                <span className="jr-meta small faint">
                  {w.dates}{w.dates && <br />}
                  <span className={`jr-tag ${w.entry ? 'tag-written' : ''}`}>{w.entry ? 'Written up' : w.when === 'current' ? 'This week' : 'Plan'}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </main>
  )
}

export function WeekPage({ slug }: { slug: string }) {
  const w = findWeek(slug)
  useEffect(() => {
    document.title = w ? `Week ${w.n}${w.entry ? `: ${w.entry.title}` : ''} · Research journal` : 'Week not found · Research journal'
    window.scrollTo(0, 0)
  }, [w])

  if (!w) {
    return (
      <main id="main" className="page frame">
        <div className="wrap">
          <h1 className="h2 page-h">There is no such week</h1>
          <p className="muted">EE406 runs for 14 weeks. <a href="#/journal">Go to the journal</a> to see them all.</p>
        </div>
      </main>
    )
  }
  const e = w.entry
  const prev = allWeeks[w.n - 2]
  const next = allWeeks[w.n]
  const label = WHEN_LABEL[w.when]

  return (
    <main id="main" className="page frame">
      <article className="wrap wk">
        <p className="small"><a href="#/">Home</a> <span className="faint">/</span> <a href="#/journal">Research journal</a> <span className="faint">/ Week {w.n}</span></p>
        <header className="wk-head">
          <p className="mono faint small">Week {w.n} of 14{w.dates && `, ${w.dates}`}{label && `. ${label}`}</p>
          <h1 className="h2">{e ? e.title : `Week ${w.n}`}</h1>
          {e && <p className="lead">{e.summary}</p>}
          {e?.github && <p className="small"><a href={e.github} target="_blank" rel="noopener noreferrer">Code for this week</a></p>}
        </header>

        {e ? (
          <div className="md" dangerouslySetInnerHTML={{ __html: e.html }} />
        ) : (
          <p className="wk-pending small muted">
            {w.when === 'upcoming' ? 'This week has not started. Below is what the registered plan schedules for it.' : 'The write-up for this week is not published yet. Below is what the registered plan schedules for it.'}
          </p>
        )}

        <section className="wk-plan" aria-labelledby="plan-h">
          <h2 id="plan-h" className="wk-plan-h">Registered plan for week {w.n}</h2>
          {w.active.length === 0 ? <p className="small muted">No activity is scheduled in this week.</p> : (
            <ul className="wk-plan-list">
              {w.active.map((s) => (
                <li key={s.id}>
                  <span className="mono faint">wk {s.weeks[0]}–{s.weeks[1]}</span>
                  <span><strong>{s.title}</strong><span className="small muted">{s.summary}</span></span>
                </li>
              ))}
            </ul>
          )}
          {w.due.length > 0 && (
            <div className="wk-due">
              <span className="micro faint">Deliverable due this week</span>
              {w.due.map((s) => <span key={s.id}>{s.output.replace(/\s*\(week \d+\)$/, '')}</span>)}
            </div>
          )}
        </section>

        <nav className="wk-nav" aria-label="Other weeks">
          {prev ? <a href={`#/journal/${prev.slug}`}><ArrowLeft size={16} aria-hidden="true" /><span><span className="micro faint">Previous</span>Week {prev.n}{prev.entry && `: ${prev.entry.title}`}</span></a> : <span />}
          {next ? <a className="wk-next" href={`#/journal/${next.slug}`}><span><span className="micro faint">Next</span>Week {next.n}{next.entry && `: ${next.entry.title}`}</span><ArrowRight size={16} aria-hidden="true" /></a> : <span />}
        </nav>
      </article>
    </main>
  )
}
