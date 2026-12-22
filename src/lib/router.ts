import { useEffect, useState } from 'react'

/*
  Hash routing so every page works as a direct link on GitHub Pages (no server rewrites):
    #/                 home
    #/journal          research journal
    #/journal/week-03  one entry
  Section links on the home page use #/s/<section-id>; they scroll without changing the page.
*/
export type Route = { page: 'home'; section?: string } | { page: 'journal' } | { page: 'week'; slug: string }

export function parse(hash: string): Route {
  const h = hash.replace(/^#\/?/, '')
  const [a, b] = h.split('/')
  if (a === 'journal' && b) return { page: 'week', slug: b }
  if (a === 'journal') return { page: 'journal' }
  if (a === 's' && b) return { page: 'home', section: b }
  return { page: 'home' }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

export const sectionHref = (id: string) => `#/s/${id}`

export const NAV = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem' },
  { id: 'method', label: 'Method' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'journal', label: 'Journal' },
  { id: 'team', label: 'Team' },
]
