import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { animate, useReducedMotion } from 'motion/react'
import scene from '../content/project/heroScene.json'

const BASE = import.meta.env.BASE_URL
// Anchor points measured on the annotation (largest region: deepest interior pixel; one of its edge pixels).
const REGION_PT = { x: 0.63, y: 0.596 }
const EDGE_PT = { x: 0.744, y: 0.513 }
const pct = (v: number) => `${(v * 100).toFixed(1)}%`

/*
  Before/after comparison of one EE405 annotated scene.
  Left of the handle: acquisition t1. Right: acquisition t2 with the team's change annotation,
  split into its region (mint) and its edge pixels (amber). This is an annotation, not a model output.
*/
export function HeroViz() {
  const stage = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const [pos, setPos] = useState(reduce ? 50 : 94)
  const [region, setRegion] = useState(true)
  const [boundary, setBoundary] = useState(true)
  const [dragging, setDragging] = useState(false)

  // one orchestrated moment on load: the split sweeps from right to centre, revealing t2 and the annotation
  useEffect(() => {
    if (reduce) return
    const c = animate(94, 52, { duration: 1.7, delay: 0.35, ease: [0.22, 0.8, 0.24, 1], onUpdate: (v) => setPos(v) })
    return () => c.stop()
  }, [reduce])

  const fromPointer = (e: PointerEvent) => {
    const r = stage.current!.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)))
  }
  const onKey = (e: KeyboardEvent) => {
    const step = e.shiftKey ? 10 : 2
    if (e.key === 'ArrowLeft') setPos((p) => Math.max(0, p - step))
    else if (e.key === 'ArrowRight') setPos((p) => Math.min(100, p + step))
    else if (e.key === 'Home') setPos(0)
    else if (e.key === 'End') setPos(100)
    else return
    e.preventDefault()
  }
  const showRegionNote = region && REGION_PT.x * 100 > pos + 2
  const showEdgeNote = boundary && EDGE_PT.x * 100 > pos + 2
  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <figure className="viz" aria-labelledby="viz-cap">
      <div className="viz-frame">
        <div className="viz-ticks viz-ticks-x" aria-hidden="true">
          {ticks.map((t) => <span key={t} style={{ left: pct(t) }}>{Math.round(t * scene.width)}</span>)}
        </div>
        <div className="viz-ticks viz-ticks-y" aria-hidden="true">
          {ticks.map((t) => <span key={t} style={{ top: pct(t) }}>{Math.round(t * scene.height)}</span>)}
        </div>

        <div
          ref={stage}
          className={`viz-stage ${dragging ? 'is-dragging' : ''}`}
          style={{ aspectRatio: `${scene.width} / ${scene.height}` }}
          onPointerDown={(e) => { (e.target as Element).setPointerCapture?.(e.pointerId); setDragging(true); fromPointer(e) }}
          onPointerMove={(e) => dragging && fromPointer(e)}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
        >
          <img src={`${BASE}media/hero/after.webp`} alt="" className="viz-img" draggable={false} />
          <div className="viz-layer" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
            <img src={`${BASE}media/hero/region.png`} alt="" className={`viz-img viz-fade ${region ? '' : 'is-off'}`} draggable={false} />
            <img src={`${BASE}media/hero/boundary.png`} alt="" className={`viz-img viz-fade ${boundary ? '' : 'is-off'}`} draggable={false} />
          </div>
          <div className="viz-layer" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <img src={`${BASE}media/hero/before.webp`} alt="" className="viz-img" draggable={false} />
          </div>

          <span className="viz-chip viz-chip-l mono" style={{ opacity: pos > 12 ? 1 : 0 }}>t₁</span>
          <span className="viz-chip viz-chip-r mono" style={{ opacity: pos < 88 ? 1 : 0 }}>t₂ + annotation</span>

          <svg className="viz-notes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {showRegionNote && <line x1={REGION_PT.x * 100} y1={REGION_PT.y * 100} x2={REGION_PT.x * 100 + 6} y2={REGION_PT.y * 100 + 17} />}
            {showEdgeNote && <line x1={EDGE_PT.x * 100} y1={EDGE_PT.y * 100} x2={EDGE_PT.x * 100 + 6} y2={EDGE_PT.y * 100 - 19} />}
          </svg>
          {showRegionNote && (
            <>
              <span className="viz-dot viz-dot-region" style={{ left: pct(REGION_PT.x), top: pct(REGION_PT.y) }} />
              <span className="viz-note viz-note-region" style={{ left: pct(REGION_PT.x + 0.06), top: pct(REGION_PT.y + 0.17) }}>Changed region</span>
            </>
          )}
          {showEdgeNote && (
            <>
              <span className="viz-dot viz-dot-edge" style={{ left: pct(EDGE_PT.x), top: pct(EDGE_PT.y) }} />
              <span className="viz-note viz-note-edge" style={{ left: pct(EDGE_PT.x + 0.06), top: pct(EDGE_PT.y - 0.19) }}>Its boundary</span>
            </>
          )}

          <div
            className="viz-handle"
            style={{ left: `${pos}%` }}
            role="slider"
            tabIndex={0}
            aria-label="Compare the two acquisitions: move left to show more of t2"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(pos)}
            aria-valuetext={`${Math.round(pos)}% of the width shows t1`}
            onKeyDown={onKey}
          >
            <span className="viz-grip" aria-hidden="true"><i /><i /></span>
          </div>
        </div>
      </div>

      <div className="viz-bar">
        <div className="viz-toggles" role="group" aria-label="Annotation layers">
          <button className="toggle" aria-pressed={region} onClick={() => setRegion(!region)}><span className="sw sw-region" />Region</button>
          <button className="toggle" aria-pressed={boundary} onClick={() => setBoundary(!boundary)}><span className="sw sw-boundary" />Boundary</button>
        </div>
        <dl className="viz-stats mono">
          <div><dt>changed</dt><dd>{(scene.changed_fraction * 100).toFixed(1)}%</dd></div>
          <div><dt>of which on an edge</dt><dd className="amber">{(scene.edge_share_1px * 100).toFixed(1)}%</dd></div>
        </dl>
      </div>
      <figcaption id="viz-cap" className="viz-cap micro">
        A bi-temporal scene the EE405 team annotated by hand. Drag or use the arrow keys to compare t₁ and t₂. Amber marks annotated pixels
        that touch an unchanged neighbour: {(scene.edge_share_1px * 100).toFixed(0)}% of all changed pixels in this scene. Annotation, not a model prediction.
      </figcaption>
    </figure>
  )
}
