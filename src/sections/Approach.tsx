import { ChevronDown } from 'lucide-react'
import { SectionHead } from '../components/SectionHead'
import { MethodPipeline } from '../components/MethodPipeline'
import { ArchitectureDiagram } from '../components/ArchitectureDiagram'
import { architecture, outcomes } from '../content/project/project'
import { results } from '../content/project/results'

export function Method() {
  return (
    <section className="section" id="method" aria-labelledby="method-h">
      <div className="wrap">
        <SectionHead num="04" title={<span id="method-h">Proposed methodology</span>} kicker="Eight stages, in the order registered. Select a stage to see what it covers and what it delivers." />
        <MethodPipeline />
      </div>
    </section>
  )
}

export function Architecture() {
  return (
    <section className="section" id="architecture" aria-labelledby="architecture-h">
      <div className="wrap">
        <SectionHead num="05" title={<span id="architecture-h">Technical approach</span>} kicker={architecture.intro} />
        <ArchitectureDiagram />
        <div className="details-grid">
          {architecture.details.map((d) => (
            <details key={d.title} className="det">
              <summary>
                <span>{d.title}</span>
                <ChevronDown aria-hidden="true" size={16} />
              </summary>
              <ul>{d.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Outcomes() {
  return (
    <section className="section" id="outcomes" aria-labelledby="outcomes-h">
      <div className="wrap">
        <SectionHead num="06" title={<span id="outcomes-h">Expected outcomes and contributions</span>} kicker="Each column has a different standing. Only the last one holds results, and it fills only when experiments are done." />
        <div className="oc-grid">
          <div className="oc-col">
            <h3 className="oc-h"><span className="oc-dot dot-proposed" />Proposed contributions</h3>
            <ul className="oc-list">{outcomes.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
          <div className="oc-col">
            <h3 className="oc-h"><span className="oc-dot dot-expected" />Expected outcomes</h3>
            <ul className="oc-list">{outcomes.expected.map((c) => <li key={c}>{c}</li>)}</ul>
            {outcomes.inProgress.length > 0 && (
              <>
                <h3 className="oc-h oc-h2"><span className="oc-dot dot-progress" />In progress</h3>
                <ul className="oc-list">{outcomes.inProgress.map((c) => <li key={c}>{c}</li>)}</ul>
              </>
            )}
          </div>
          <div className="oc-col oc-results">
            <h3 className="oc-h"><span className="oc-dot dot-verified" />Verified results</h3>
            {results.length === 0 ? (
              <p className="small muted oc-empty">
                No EE406 results yet. Experiments are planned for weeks 7 to 12; each result will appear here as a table with its dataset, split and settings.
              </p>
            ) : (
              results.map((r) => (
                <div key={r.title} className="res">
                  <p className="small"><strong>{r.title}</strong></p>
                  <div className="res-scroll">
                    <table className="res-table">
                      <thead><tr>{r.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                      <tbody>{r.rows.map((row, i) => <tr key={i} className={r.highlightRow === i ? 'hl' : ''}>{row.map((v, j) => <td key={j} className={j ? 'mono' : ''}>{v}</td>)}</tr>)}</tbody>
                    </table>
                  </div>
                  {r.note && <p className="micro faint">{r.note}</p>}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
