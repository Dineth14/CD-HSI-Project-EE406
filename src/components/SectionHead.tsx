import type { ReactNode } from 'react'

export function SectionHead({ num, title, kicker }: { num: string; title: ReactNode; kicker?: ReactNode }) {
  return (
    <header className="sec-head">
      <div className="sec-num" aria-hidden="true">
        <span>{num}</span>
        <i />
      </div>
      <div>
        <h2 className="h2">{title}</h2>
        {kicker && <p className="sec-kicker">{kicker}</p>}
      </div>
    </header>
  )
}
