import { SectionHead } from '../components/SectionHead'
import { students, supervisors, type Person } from '../content/team/team'
import { project } from '../content/project/project'

const BASE = import.meta.env.BASE_URL
// first given initial + surname initial: 'M.T. Firdous' -> MF, 'Prof. Roshan Godaliyadda' -> RG
const initials = (n: string) => { const p = n.replace(/^Prof\.\s*/, '').split(/[\s.]+/).filter(Boolean); return p[0][0] + p[p.length - 1][0] }

export function Team() {
  return (
    <section className="section" id="team" aria-labelledby="team-h">
      <div className="wrap">
        <SectionHead num="10" title={<span id="team-h">Research team</span>} kicker={`${project.group}, ${project.department}, ${project.faculty}, ${project.university}.`} />
        <div className="tm-block">
          <h3 className="tm-h small faint">Supervisors</h3>
          <ul className="tm-sup">{supervisors.map((p) => <PersonRow key={p.name} p={p} big />)}</ul>
        </div>
        <div className="tm-block">
          <h3 className="tm-h small faint">Students</h3>
          <ul className="tm-stu">{students.map((p) => <PersonRow key={p.name} p={p} />)}</ul>
        </div>
      </div>
    </section>
  )
}

function PersonRow({ p, big }: { p: Person; big?: boolean }) {
  return (
    <li className={`person ${big ? 'person-big' : ''}`}>
      {p.photo ? <img className="ph" src={`${BASE}${p.photo}`} alt="" loading="lazy" /> : <span className="ph ph-init mono" aria-hidden="true">{initials(p.name)}</span>}
      <div>
        <p className="person-name">{p.name}</p>
        <p className="small muted">{p.role}</p>
        <p className="micro faint">{p.affiliation}</p>
        {p.responsibilities && <ul className="small muted person-resp">{p.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>}
        {p.links && <p className="small person-links">{p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">{l.label}</a>)}</p>}
      </div>
    </li>
  )
}
