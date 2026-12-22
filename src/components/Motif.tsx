import scene from '../content/project/heroScene.json'

/*
  The site motif: the outline of the largest change region in one EE405 team annotation
  (traced from the mask by tools/make_hero_assets.py). Region fill = mint, its edge = amber.
*/
export function MotifPath({ className, strokeWidth = 0.9, fill = true }: { className?: string; strokeWidth?: number; fill?: boolean }) {
  return (
    <svg className={className} viewBox={scene.motif_viewbox} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <path d={scene.motif_path} fill={fill ? 'color-mix(in srgb, var(--region) 16%, transparent)' : 'none'} stroke="var(--boundary)" strokeWidth={strokeWidth} strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/* Square symbol for the wordmark and favicon: a scene tile with the change outline inside. */
export function Symbol({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="2" fill="none" stroke="var(--line-strong)" strokeWidth="1.5" />
      <g transform="translate(4 11.5) scale(0.24)">
        <path d={scene.motif_path} fill="var(--region)" fillOpacity="0.85" stroke="var(--boundary)" strokeWidth="5" strokeLinejoin="round" />
      </g>
    </svg>
  )
}
