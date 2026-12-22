import { motion, useReducedMotion } from 'motion/react'
import { ArrowDown } from 'lucide-react'
import { HeroViz } from '../components/HeroViz'
import { project } from '../content/project/project'
import { sectionHref } from '../lib/router'

export function Hero() {
  const reduce = useReducedMotion()
  const rise = (d: number) => (reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay: d, ease: [0.22, 0.8, 0.24, 1] as const } })

  return (
    <header className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <motion.div className="hero-author" {...rise(0.05)}>
            <img src={`${import.meta.env.BASE_URL}${project.author.photo}`} alt={`Portrait of ${project.author.name}`} width={72} height={72} />
            <div className="small">
              <p className="hero-author-name">{project.author.name}</p>
              <p className="muted">{project.author.role}, {project.university}</p>
              <p className="faint">{project.department}</p>
            </div>
          </motion.div>

          <motion.h1 className="display hero-h1" {...rise(0.12)}>{project.headline}</motion.h1>

          <motion.div {...rise(0.22)}>
            <p className="hero-title">{project.title}</p>
            <p className="hero-sum">{project.summary}</p>
          </motion.div>

          <motion.div className="hero-cta" {...rise(0.3)}>
            <a className="btn btn-primary" href={sectionHref('overview')}>Explore the research</a>
            <a className="btn btn-ghost" href={sectionHref('timeline')}>View progress</a>
          </motion.div>

          <motion.dl className="hero-meta small" {...rise(0.38)}>
            <div><dt className="faint">Course</dt><dd>{project.course}, {project.group}</dd></div>
            <div><dt className="faint">Status</dt><dd><span className="pulse" aria-hidden="true" />{project.status.label}<span className="faint">, {project.status.detail}</span></dd></div>
            <div><dt className="faint">Builds on</dt><dd>{project.continuesFrom}</dd></div>
          </motion.dl>
        </div>

        <div className="hero-viz">
          <HeroViz />
        </div>
      </div>
      <a className="scroll-cue small faint" href={sectionHref('overview')} aria-label="Scroll to the overview">
        <ArrowDown aria-hidden="true" size={16} />
      </a>
    </header>
  )
}
