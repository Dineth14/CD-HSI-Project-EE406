import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Symbol } from './Motif'
import { NAV, sectionHref } from '../lib/router'


export function Nav({ onHome }: { onHome: boolean }) {
  const [active, setActive] = useState<string>('')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const current = onHome ? active : 'journal'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // active section = the last section whose top has passed 40% of the viewport
  useEffect(() => {
    if (!onHome) return
    const ids = ['overview', 'problem', 'objectives', 'method', 'architecture', 'outcomes', 'timeline', 'journal', 'resources', 'team']
    const map: Record<string, string> = { objectives: 'problem', outcomes: 'architecture', resources: 'journal' }
    const onScroll = () => {
      let cur = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = map[id] ?? id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onHome])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`} aria-label="Main">
      <div className="wrap nav-inner">
        <a className="wordmark" href="#/" aria-label="Home: Structural supervision for change detection">
          <Symbol size={26} />
          <span className="wm-text">
            <span>Structural Supervision</span>
            <span className="faint">for Change Detection</span>
          </span>
        </a>
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={n.id === 'journal' && !onHome ? '#/journal' : sectionHref(n.id)} aria-current={current === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <button className="nav-menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
        </button>
      </div>
      {open && (
        <div id="mobile-menu" className="mobile-menu">
          <ul>
            {NAV.map((n, i) => (
              <li key={n.id}>
                <a href={sectionHref(n.id)} onClick={() => setOpen(false)}>
                  <span className="mono faint">{String(i + 1).padStart(2, '0')}</span>
                  {n.label}
                </a>
              </li>
            ))}
            <li><a href="#/journal" onClick={() => setOpen(false)}><span className="mono faint">J</span>Full research journal</a></li>
          </ul>
        </div>
      )}
    </nav>
  )
}
