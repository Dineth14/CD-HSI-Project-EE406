/*
  Public resources. Only list things that exist and are meant to be public.
  published: false hides an item (use it to prepare EE406 deliverables before release).
  The registration form is deliberately not listed: it contains personal information.
  Files you host yourself go in public/docs/ and use href 'docs/<file>'.
*/

export type Resource = {
  title: string
  kind: 'Report' | 'Preprint' | 'Code' | 'Model weights' | 'Website' | 'Slides' | 'Dataset' | 'Video' | 'Document'
  href: string
  note?: string
  phase: 'EE406' | 'EE405'
  published: boolean
}

export const resources: Resource[] = [
  {
    title: 'MambaRefine-CD: MambaVision with Region-Boundary Temporal Refinement',
    kind: 'Preprint', phase: 'EE405', published: true, href: 'https://arxiv.org/abs/2607.04403',
    note: 'Perera, Firdous, Samarakoon, Godaliyadda, Ekanayake, Herath. Accepted poster, MERCON 2026.',
  },
  {
    title: 'A Controlled Benchmark of Visual State-Space Backbones with Domain-Shift and Boundary Analysis for Remote-Sensing Segmentation',
    kind: 'Preprint', phase: 'EE405', published: true, href: 'https://arxiv.org/abs/2604.18721',
    note: 'Wasalathilaka, Perera, Samarakoon, Wijenayake, Godaliyadda, Herath, Ekanayake. Accepted poster, IEEE IGARSS 2026.',
  },
  { title: 'MambaRefine-CD source code', kind: 'Code', phase: 'EE405', published: true, href: 'https://github.com/Dineth14/MambaRefine-CD' },
  { title: 'MambaRefine-CD model weights', kind: 'Model weights', phase: 'EE405', published: true, href: 'https://huggingface.co/dineth18/MambaRefine-CD' },
  {
    title: 'EE405 final project report', kind: 'Report', phase: 'EE405', published: true,
    href: 'https://dineth14.github.io/CD-HSI-Project/assets/Project_Report.pdf', note: 'PDF, about 10 MB.',
  },
  { title: 'EE405 weekly portfolio', kind: 'Website', phase: 'EE405', published: true, href: 'https://dineth14.github.io/CD-HSI-Project/' },

  // EE406 deliverables: switch published to true and set href when each one is ready.
  { title: 'Literature review summary', kind: 'Document', phase: 'EE406', published: false, href: '' },
  { title: 'Benchmark setup and evaluation scripts', kind: 'Code', phase: 'EE406', published: false, href: '' },
  { title: 'Final report', kind: 'Report', phase: 'EE406', published: false, href: '' },
  { title: 'Final presentation slides', kind: 'Slides', phase: 'EE406', published: false, href: '' },
]
