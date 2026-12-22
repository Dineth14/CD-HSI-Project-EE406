import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { stages } from '../content/project/project'
import { timeline } from '../content/project/timeline'

const KIND: Record<string, string> = {
  study: 'Study', data: 'Data', design: 'Design', build: 'Build', experiment: 'Experiment', analysis: 'Analysis', report: 'Report',
}

/*
  The registered activities as a selectable pipeline. Desktop: list + detail panel.
  Mobile: the same list, each stage opens in place.
*/
export function MethodPipeline() {
  const [sel, setSel] = useState(0)
  const s = stages[sel]
  const status = (id: string) => timeline.status[id] ?? 'planned'

  return (
    <div className="pipe">
      <ol className="pipe-list" aria-label="Research stages">
        {stages.map((st, i) => {
          const on = i === sel
          return (
            <li key={st.id} className={`pipe-item ${on ? 'is-on' : ''} st-${status(st.id)}`}>
              <button
                className="pipe-btn"
                aria-expanded={on}
                aria-controls={`stage-${st.id}`}
                onClick={() => setSel(i)}
              >
                <span className="pipe-node" aria-hidden="true" />
                <span className="pipe-idx mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="pipe-title">{st.title}</span>
                <span className="pipe-weeks mono">wk {st.weeks[0]}–{st.weeks[1]}</span>
              </button>
              {/* mobile: details open in place */}
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    className="pipe-inline"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.22, 0.8, 0.24, 1] }}
                  >
                    <StageDetail i={i} />
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ol>

      <div className="pipe-panel" id={`stage-${s.id}`} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <StageDetail i={sel} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}

function StageDetail({ i }: { i: number }) {
  const s = stages[i]
  return (
    <div className="stage">
      <div className="stage-meta mono">
        <span>{KIND[s.kind]}</span>
        <span>Weeks {s.weeks[0]}–{s.weeks[1]} of 14</span>
      </div>
      <h3 className="h3">{s.title}</h3>
      <p className="muted">{s.summary}</p>
      <ul className="stage-list">
        {s.details.map((d) => <li key={d}>{d}</li>)}
      </ul>
      <div className="stage-out">
        <span className="micro faint">Deliverable</span>
        <span>{s.output}</span>
      </div>
      <WeekStrip from={s.weeks[0]} to={s.weeks[1]} />
    </div>
  )
}

function WeekStrip({ from, to }: { from: number; to: number }) {
  return (
    <div className="weekstrip" aria-hidden="true">
      {Array.from({ length: 14 }, (_, k) => k + 1).map((w) => (
        <span key={w} className={w >= from && w <= to ? 'on' : ''} />
      ))}
    </div>
  )
}
