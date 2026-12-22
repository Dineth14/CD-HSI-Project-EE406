import { ArrowUp } from 'lucide-react'
import { project } from '../content/project/project'
import { Symbol } from './Motif'
import { NAV, sectionHref } from '../lib/router'
import { weeks } from '../lib/weekly'

// last updated = the newest date found in the content (project file or a journal entry's "updated" field)
const lastUpdated = [project.lastUpdated, ...weeks.map((w) => w.updated).filter(Boolean)].sort().pop()!
const fmt = (iso: string) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-grid">
        <div className="foot-id">
          <Symbol size={30} />
          <p className="small">{project.title}</p>
          <p className="micro faint">
            {project.course}, {project.group}, {project.academicYear}
            <br />
            {project.department}, {project.university}
          </p>
        </div>
        <nav className="foot-nav small" aria-label="Footer">
          <ul>
            {NAV.map((n) => <li key={n.id}><a href={sectionHref(n.id)}>{n.label}</a></li>)}
            <li><a href={sectionHref('resources')}>Resources</a></li>
          </ul>
        </nav>
        <div className="foot-links small">
          <ul>
            {project.repository && <li><a href={project.repository} target="_blank" rel="noopener noreferrer">EE406 code repository</a></li>}
            <li><a href="https://github.com/Dineth14/MambaRefine-CD" target="_blank" rel="noopener noreferrer">MambaRefine-CD on GitHub</a></li>
            <li><a href={project.previousPortfolio} target="_blank" rel="noopener noreferrer">Semester 6 portfolio (EE405)</a></li>
          </ul>
          <button className="totop" onClick={() => { window.scrollTo({ top: 0, behavior: 'smooth' }); history.replaceState(null, '', '#/') }}>
            <ArrowUp aria-hidden="true" size={15} />Back to top
          </button>
        </div>
      </div>
      <div className="wrap foot-base micro faint">
        <span>Last updated {fmt(lastUpdated)}</span>
        <span>The site motif is the outline of a change region from an EE405 team annotation.</span>
      </div>
    </footer>
  )
}
