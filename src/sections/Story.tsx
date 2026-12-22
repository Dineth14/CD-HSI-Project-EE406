import { SectionHead } from '../components/SectionHead'
import { GapFigure } from '../components/GapFigure'
import { MotifPath } from '../components/Motif'
import { objectives, overview, problem } from '../content/project/project'

const BASE = import.meta.env.BASE_URL

export function Overview() {
  return (
    <section className="section" id="overview" aria-labelledby="overview-h">
      <div className="wrap">
        <SectionHead num="01" title={<span id="overview-h">Project overview</span>} />
        <div className="ov-grid">
          <div className="prose-col">
            <p className="lead ov-lead">{overview.lead}</p>
            {overview.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <aside className="ov-side">
            <ChangeSketch />
            <blockquote className="question">
              <p>{overview.question}</p>
              <footer className="micro faint">{overview.questionNote}</footer>
            </blockquote>
            <p className="small muted ov-app"><span className="faint">Intended application. </span>{overview.application}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

/* What a change detector does, drawn with the site's two colours: region inside, boundary at its edge. */
function ChangeSketch() {
  return (
    <figure className="sketch" aria-label="Sketch: two acquisitions of one place produce a change map whose region and boundary are learned separately.">
      <div className="sketch-row">
        <div className="sketch-tile"><img src={`${BASE}media/hero/before.webp`} alt="" loading="lazy" /><span className="mono">t₁</span></div>
        <div className="sketch-tile"><img src={`${BASE}media/hero/after.webp`} alt="" loading="lazy" /><span className="mono">t₂</span></div>
        <span className="sketch-arrow" aria-hidden="true" />
        <div className="sketch-map">
          <MotifPath className="sketch-motif" strokeWidth={1.6} />
          <span className="mono">change map</span>
        </div>
      </div>
      <figcaption className="micro faint">Two acquisitions in, one change map out. The fill is the region; the amber line is the boundary this project supervises.</figcaption>
    </figure>
  )
}

export function Problem() {
  return (
    <section className="section" id="problem" aria-labelledby="problem-h">
      <div className="wrap">
        <SectionHead num="02" title={<span id="problem-h">The research problem</span>} />
        <div className="pr-grid">
          <div className="prose-col">
            {problem.paragraphs.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
          </div>
          <GapFigure />
        </div>

        <p className="gap-statement" aria-label="Research gap">
          <span className="gap-mark" aria-hidden="true" />
          {problem.gap}
        </p>

        <figure className="ee405">
          <img src={`${BASE}${problem.ee405.image}`} alt="Grid of change detection examples: two input images, ground-truth change mask, baseline prediction, MambaRefine-CD prediction, error map, and predicted versus ground-truth boundaries." loading="lazy" width={1024} height={692} />
          <figcaption>
            <span className="micro faint">From EE405, published result</span>
            <span className="small muted">{problem.ee405.caption}</span>
            <span className="small">{problem.ee405.note}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

const TAG: Record<string, string> = { evaluation: 'Evaluation', boundary: 'Boundary', region: 'Region' }

export function Objectives() {
  return (
    <section className="section" id="objectives" aria-labelledby="objectives-h">
      <div className="wrap">
        <SectionHead num="03" title={<span id="objectives-h">Research objectives</span>} kicker="Derived from the eight activities in the registered plan." />
        <p className="obj-main">{objectives.main}</p>
        <ol className="obj-list">
          {objectives.specific.map((o, i) => (
            <li key={o.title} className="obj">
              <span className="obj-n mono">{String(i + 1).padStart(2, '0')}</span>
              <div className="obj-body">
                <h3 className="h3">{o.title}</h3>
                <p className="muted">{o.text}</p>
              </div>
              <div className="obj-serves">
                <span className={`obj-tag tag-${o.tag}`}>{TAG[o.tag]}</span>
                <span className="small muted">{o.serves}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
