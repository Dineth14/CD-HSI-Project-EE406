import { Hero } from '../sections/Hero'
import { Objectives, Overview, Problem } from '../sections/Story'
import { Architecture, Method, Outcomes } from '../sections/Approach'
import { JournalSection, Resources, TimelineSection } from '../sections/Progress'
import { Team } from '../sections/People'

export function Home() {
  return (
    <>
      <Hero />
      <main id="main" className="frame">
        <Overview />
        <Problem />
        <Objectives />
        <Method />
        <Architecture />
        <Outcomes />
        <TimelineSection />
        <JournalSection />
        <Resources />
        <Team />
      </main>
    </>
  )
}
