import { useState } from 'react'
import { architecture } from '../content/project/project'
import scene from '../content/project/heroScene.json'

const BASE = import.meta.env.BASE_URL
const N = architecture.nodes

type Mode = 'train' | 'infer'

/*
  Proposed structure from the registration form. The switch shows the one idea the diagram exists to explain:
  boundary supervision shapes the representation during training and is absent at inference.
*/
export function ArchitectureDiagram() {
  const [mode, setMode] = useState<Mode>('train')
  const train = mode === 'train'

  return (
    <figure className={`arch ${train ? 'is-train' : 'is-infer'}`}>
      <div className="arch-bar">
        <div className="seg" role="group" aria-label="Show the model during">
          <button aria-pressed={train} onClick={() => setMode('train')}>Training</button>
          <button aria-pressed={!train} onClick={() => setMode('infer')}>Inference</button>
        </div>
        <p className="small muted arch-hint" aria-live="polite">
          {train
            ? 'During training, a boundary loss shapes the boundary representation alongside the change-map loss.'
            : 'At inference both losses are gone. The deployed model runs only the path from images to change map.'}
        </p>
      </div>

      {/* desktop / tablet */}
      <svg className="arch-svg" viewBox="0 0 1200 470" role="img" aria-label="Proposed architecture: an image pair passes through an encoder and temporal feature operators into separate region and boundary representations, then an adaptive multi-scale decoder produces a binary change map. Boundary supervision and change-map supervision are used during training only.">
        <defs>
          <marker id="ah" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--line-strong)" />
          </marker>
          <marker id="ah-b" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L8 4 L0 8 z" fill="var(--boundary)" />
          </marker>
          <clipPath id="tile"><rect width="96" height="96" rx="2" /></clipPath>
        </defs>

        {/* edges */}
        <g className="arch-edges" fill="none" strokeWidth="1.5" markerEnd="url(#ah)">
          <path d="M136 120 C170 120 170 190 196 200" />
          <path d="M136 300 C170 300 170 250 196 240" />
          <path d="M346 220 L400 220" />
          <path d="M574 205 C610 190 600 135 632 128" className="e-region" />
          <path d="M574 235 C610 250 600 305 632 312" className="e-boundary" />
          <path d="M804 128 C840 128 830 200 862 212" className="e-region" />
          <path d="M804 312 C840 312 830 240 862 228" className="e-boundary" />
          <path d="M1016 220 L1058 220" />
        </g>
        <g className="arch-loss-edges" fill="none" strokeWidth="1.5" strokeDasharray="4 4">
          <path d="M718 346 L718 386" stroke="var(--boundary)" markerEnd="url(#ah-b)" />
          <path d="M1110 280 L1110 386" stroke="var(--muted)" markerEnd="url(#ah)" />
        </g>

        {/* inputs: the two acquisitions of the hero scene */}
        <g transform="translate(40 72)">
          <g clipPath="url(#tile)"><image href={`${BASE}media/hero/before.webp`} width="96" height="96" preserveAspectRatio="xMidYMid slice" /></g>
          <rect width="96" height="96" rx="2" className="n-frame" />
          <text x="0" y="-12" className="t-mono">t₁</text>
        </g>
        <g transform="translate(40 252)">
          <g clipPath="url(#tile)"><image href={`${BASE}media/hero/after.webp`} width="96" height="96" preserveAspectRatio="xMidYMid slice" /></g>
          <rect width="96" height="96" rx="2" className="n-frame" />
          <text x="0" y="118" className="t-mono">t₂</text>
        </g>

        <Box x={196} y={140} w={150} h={160} title={N.encoder} note={N.encoderNote} />
        <Box x={400} y={145} w={174} h={150} title={N.operators} note={N.operatorsNote} />
        <Box x={632} y={84} w={172} h={88} title={N.region} tone="region" />
        <Box x={632} y={268} w={172} h={88} title={N.boundary} tone="boundary" />
        <Box x={862} y={160} w={154} h={120} title={N.decoder} />

        {/* output: an illustrative binary map drawn with the site motif */}
        <g transform="translate(1062 172)">
          <rect width="96" height="96" rx="2" fill="#000" stroke="var(--line-strong)" />
          <g transform="translate(6 34) scale(0.84)">
            <path d={scene.motif_path} fill="#f2f5f8" />
          </g>
          <text x="0" y="-12" className="t-label">{N.output}</text>
        </g>

        {/* training-only supervision */}
        <g className="arch-loss" transform="translate(632 388)">
          <rect width="172" height="58" rx="3" className="loss-box loss-boundary" />
          <text x="14" y="25" className="t-title">{N.supervision}</text>
          <text x="14" y="44" className="t-note">{N.supervisionNote}</text>
        </g>
        <g className="arch-loss" transform="translate(984 388)">
          <rect width="206" height="58" rx="3" className="loss-box" />
          <text x="14" y="25" className="t-title">Change-map supervision</text>
          <text x="14" y="44" className="t-note">Training only</text>
        </g>
        <text x="632" y="462" className="t-note arch-gone">Removed at inference</text>
      </svg>

      {/* phones: the same structure, top to bottom */}
      <ol className="arch-v" aria-label="Proposed architecture, step by step">
        <li><strong>{N.inputs}</strong></li>
        <li><strong>{N.encoder}</strong><span>{N.encoderNote}</span></li>
        <li><strong>{N.operators}</strong><span>{N.operatorsNote}</span></li>
        <li className="split">
          <div className="v-region"><strong>{N.region}</strong></div>
          <div className="v-boundary"><strong>{N.boundary}</strong><em className="v-loss">+ {N.supervision.toLowerCase()} (training only)</em></div>
        </li>
        <li><strong>{N.decoder}</strong></li>
        <li><strong>{N.output}</strong><em className="v-loss">+ change-map supervision (training only)</em></li>
      </ol>

      <figcaption className="micro faint arch-cap">
        Structure as registered. Box contents that are still open (encoder, operators) are research questions, not decisions. The input tiles reuse the hero scene; the output map is a drawing.
      </figcaption>
    </figure>
  )
}

function Box({ x, y, w, h, title, note, tone }: { x: number; y: number; w: number; h: number; title: string; note?: string; tone?: 'region' | 'boundary' }) {
  // wrap the title on a word boundary into at most two lines
  const words = title.split(' ')
  const lines: string[] = []
  for (const wd of words) {
    const last = lines[lines.length - 1]
    if (last && (last + ' ' + wd).length * 8.6 < w - 26) lines[lines.length - 1] = last + ' ' + wd
    else lines.push(wd)
  }
  const noteLines: string[] = []
  if (note) {
    for (const wd of note.split(' ')) {
      const last = noteLines[noteLines.length - 1]
      if (last && (last + ' ' + wd).length * 6.7 < w - 26) noteLines[noteLines.length - 1] = last + ' ' + wd
      else noteLines.push(wd)
    }
  }
  return (
    <g transform={`translate(${x} ${y})`} className={`n ${tone ? 'n-' + tone : ''}`}>
      <rect width={w} height={h} rx="3" className="n-box" />
      {tone && <rect width="3" height={h} className="n-tick" />}
      {lines.map((l, i) => <text key={i} x="14" y={26 + i * 19} className="t-title">{l}</text>)}
      {noteLines.map((l, i) => <text key={i} x="14" y={26 + lines.length * 19 + 10 + i * 15} className="t-note">{l}</text>)}
    </g>
  )
}
