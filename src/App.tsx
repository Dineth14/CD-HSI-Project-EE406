import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import { useRoute } from './lib/router'
import { Nav } from './components/Nav'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { JournalPage, WeekPage } from './pages/Journal'
import { project } from './content/project/project'

export default function App() {
  const route = useRoute()

  // section links (#/s/<id>) scroll the home page; page changes start at the top
  useEffect(() => {
    if (route.page !== 'home') return
    document.title = `${project.shortTitle.replace(/^./, (c) => c.toUpperCase())} · EE406, University of Peradeniya`
    if (!route.section) return
    requestAnimationFrame(() => {
      const el = document.getElementById(route.section!)
      if (!el) return
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      el.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' })
    })
  }, [route])

  // a section link whose hash is already current fires no hashchange, so scroll by hand
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest?.('a[href^="#/s/"]') as HTMLAnchorElement | null
      if (!a || a.getAttribute('href') !== window.location.hash) return
      e.preventDefault()
      const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document.getElementById(a.getAttribute('href')!.slice(4))?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto' })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  const skip = (e: React.MouseEvent) => {
    e.preventDefault()
    const m = document.getElementById('main')
    m?.focus()
    m?.scrollIntoView()
  }

  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#main" onClick={skip}>Skip to content</a>
      <Nav onHome={route.page === 'home'} />
      {route.page === 'home' && <Home />}
      {route.page === 'journal' && <JournalPage />}
      {route.page === 'week' && <WeekPage slug={route.slug} />}
      <Footer />
    </MotionConfig>
  )
}
