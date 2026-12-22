import { problem } from '../content/project/project'

/* Interior vs boundary accuracy from the EE405 edge-band diagnostic, on one shared 0-100 scale. */
export function GapFigure() {
  const { interior, boundary, unit, caption } = problem.evidence
  const gap = (interior - boundary).toFixed(1)
  return (
    <figure className="gap">
      <div className="gap-rows" role="img" aria-label={`Interior ${interior} versus boundary ${boundary} ${unit}: a gap of ${gap} points.`}>
        <div className="gap-row">
          <span className="gap-label">Interior pixels</span>
          <div className="gap-track"><span className="gap-bar gap-bar-region" style={{ width: `${interior}%` }} /></div>
          <span className="gap-val mono">{interior.toFixed(1)}</span>
        </div>
        <div className="gap-row">
          <span className="gap-label">Pixels within 2 px of an edge</span>
          <div className="gap-track">
            <span className="gap-bar gap-bar-boundary" style={{ width: `${boundary}%` }} />
            <span className="gap-span" style={{ left: `${boundary}%`, width: `${interior - boundary}%` }}>
              <span className="mono">−{gap} points</span>
            </span>
          </div>
          <span className="gap-val mono amber">{boundary.toFixed(1)}</span>
        </div>
        <div className="gap-axis mono" aria-hidden="true">
          {[0, 25, 50, 75, 100].map((t) => <span key={t} style={{ left: `${t}%` }}>{t}</span>)}
          <em>{unit}</em>
        </div>
      </div>
      <figcaption className="micro faint">{caption}</figcaption>
    </figure>
  )
}
