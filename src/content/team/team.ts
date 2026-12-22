/*
  Team and supervisors. Names and affiliations from the EE406 registration form and the EE405 report.
  Responsibilities are not stated in the registration form, so none are listed. Add them when agreed.
  photo: path under public/, e.g. 'media/team/perera.jpg'. Leave '' to show initials.
*/

export type Person = {
  name: string
  role: string
  affiliation: string
  responsibilities?: string[]
  photo?: string
  links?: { label: string; href: string }[]
}

export const students: Person[] = [
  { name: 'M.T. Firdous', role: 'Undergraduate researcher', affiliation: 'Department of Electrical and Electronic Engineering' },
  {
    name: 'J.D.T. Perera', role: 'Undergraduate researcher', affiliation: 'Department of Electrical and Electronic Engineering',
    photo: 'media/team/perera.webp',
    links: [{ label: 'GitHub', href: 'https://github.com/Dineth14' }],
  },
  { name: 'S.M.O.T. Samarakoon', role: 'Undergraduate researcher', affiliation: 'Department of Electrical and Electronic Engineering' },
]

export const supervisors: Person[] = [
  { name: 'Prof. Roshan Godaliyadda', role: 'Main supervisor', affiliation: 'Department of Electrical and Electronic Engineering' },
  { name: 'Prof. Parakrama Ekanayake', role: 'Supervisor', affiliation: 'Department of Electrical and Electronic Engineering' },
  { name: 'Prof. Vijitha Herath', role: 'Supervisor', affiliation: 'Department of Electrical and Electronic Engineering' },
]
