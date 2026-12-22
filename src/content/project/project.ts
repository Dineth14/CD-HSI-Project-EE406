/*
  Research content for the main page. Edit text here; components only lay it out.
  Source of truth: EE406 Project Registration Form (E21), with continuity facts taken from the
  EE405 final report (Group 18, 17 Sep 2026). Nothing here is an EE406 result.
*/

export const project = {
  title: 'Representation-Level Structural Supervision for Remote Sensing Change Detection',
  shortTitle: 'Structural supervision for change detection',
  course: 'EE406 Undergraduate Project II',
  group: 'Group 18',
  academicYear: '2026/27',
  university: 'University of Peradeniya',
  department: 'Department of Electrical and Electronic Engineering',
  faculty: 'Faculty of Engineering',
  continuesFrom: 'EE405, Satellite Based Change Detection',
  headline: 'Teaching change detectors where change stops.',
  summary:
    'Deep change detectors find changed regions well but blur their edges. This project gives region and boundary information separate temporal representations and supervises boundary structure during training only, aiming for sharper change maps without an extra branch at inference.',
  // Shown in the hero. Keep it to facts you can stand behind.
  status: { label: 'In progress', detail: '14-week plan registered December 2026' },
  repository: '', // add the EE406 code repository URL when it is public
  previousPortfolio: 'https://dineth14.github.io/CD-HSI-Project/',
  // shown at the top of the hero
  author: { name: 'Dineth Perera', role: 'Undergraduate researcher', photo: 'media/team/perera.webp', github: 'https://github.com/Dineth14' },
  lastUpdated: '2026-12-22',
}

export const overview = {
  lead:
    'Change detection compares satellite images of the same place taken at different times and marks every pixel that changed: a new building, a cleared field, a flooded road.',
  paragraphs: [
    'Planners, disaster-response teams and environmental agencies use these change maps to measure how much land changed and where. That makes the outline of each change as important as its presence: an edge drawn a few pixels too wide inflates the reported area, and two buildings merged into one blob are counted as one.',
    'Our EE405 project built MambaRefine-CD, a bi-temporal detector with an explicit region–boundary refinement stage. It mapped changed regions accurately, but its boundaries remained the weakest part of every prediction. EE406 continues that work and asks where boundary quality should come from.',
  ],
  question:
    'Can boundary structure be learned inside the model’s representations, supervised only during training, so that change maps place their edges more faithfully across datasets without losing region accuracy or efficiency?',
  questionNote: 'Research question as we phrase it from the registered plan.',
  application: 'Mapping urban growth and land-cover change from optical satellite imagery.',
}

export const problem = {
  paragraphs: [
    'Current detectors, whether convolutional, Transformer or state-space (Mamba) based, are trained mainly with pixel-wise region losses. Edge pixels are few and ambiguous, so they contribute little to that objective, and errors concentrate there.',
    'Where boundaries are addressed, it is usually with refinement modules that also run at inference, as in our own EE405 model. Evaluation adds to the problem: region F1 and IoU say little about whether outlines are placed correctly or whether separate objects stay separate.',
  ],
  gap: 'Boundary quality is treated as something to repair after the representation is learned, not as a property the representation should carry.',
  evidence: {
    caption:
      'Two-pixel edge-band diagnostic on LoveDA semantic segmentation, MambaVision-T encoder (EE405 Study I, Publication 1). Segmentation, not change detection; shown because it isolates the boundary deficit under one protocol.',
    interior: 57.6,
    boundary: 29.5,
    unit: 'mIoU %',
  },
  ee405: {
    caption:
      'EE405 qualitative comparison from the MambaRefine-CD manuscript: the two input images, ground truth, an FPN baseline, MambaRefine-CD, the error map, and boundaries (yellow: ground truth, cyan: prediction).',
    image: 'media/ee405_mambarefine_qualitative.webp',
    note:
      'In EE405 the full model raised boundary F1 from 61.36% to 71.94% on DSIFN-CD while reaching 95.67% changed-class F1. The two figures come from separate evaluations, but the distance between them is the gap EE406 targets.',
  },
}

export const objectives = {
  main:
    'Develop and evaluate a change detection framework that learns region and boundary information through separate temporal representations, uses boundary supervision only during training, and is assessed with region, boundary and object-level metrics on several public benchmarks.',
  specific: [
    {
      title: 'One yardstick for every model',
      text: 'Prepare several public change detection benchmarks under standard splits and one evaluation pipeline that reports region, boundary and object-level metrics.',
      serves: 'Makes every later comparison fair and repeatable.',
      tag: 'evaluation',
    },
    {
      title: 'Separate what changed from where it ends',
      text: 'Investigate separate temporal feature representations for region learning and for boundary learning.',
      serves: 'Tests the central idea that boundaries need their own representation.',
      tag: 'boundary',
    },
    {
      title: 'Supervise structure, keep inference lean',
      text: 'Design an adaptive multi-scale decoder in which boundary supervision is applied during training only.',
      serves: 'Aims for boundary-aware features without an extra inference-time branch.',
      tag: 'boundary',
    },
    {
      title: 'Choose temporal operators by evidence',
      text: 'Evaluate candidate temporal feature operators to find effective region and boundary combinations, and test generalisation across datasets.',
      serves: 'Replaces a fixed design choice with a measured one.',
      tag: 'region',
    },
    {
      title: 'Compare against the field',
      text: 'Benchmark against representative CNN, Transformer, edge-aware and Mamba-based detectors, with inference-efficiency profiling and component ablations.',
      serves: 'Shows which component earns its place and at what cost.',
      tag: 'evaluation',
    },
    {
      title: 'Measure what a map user sees',
      text: 'Analyse boundary localisation, object-level correspondence and changed-area accuracy, with qualitative visual comparisons.',
      serves: 'Connects the method to the quantities change maps are used for.',
      tag: 'evaluation',
    },
  ],
}

export type Stage = {
  id: string
  title: string
  weeks: [number, number]
  summary: string
  details: string[]
  output: string
  kind: 'study' | 'data' | 'design' | 'build' | 'experiment' | 'analysis' | 'report'
}

// The eight registered activities, in order. Weeks are teaching weeks of the EE406 plan.
export const stages: Stage[] = [
  {
    id: 'review', title: 'Literature and EE405 boundary analysis', weeks: [1, 3], kind: 'study',
    summary: 'Survey recent visual state-space, boundary-aware and foundation-model change detectors, and analyse where EE405 boundaries failed.',
    details: ['Visual state-space (Mamba) change detectors', 'Boundary-aware and edge-guided methods', 'Foundation-model approaches', 'Boundary localisation limits observed in EE405'],
    output: 'Literature summary and updated problem formulation (week 3)',
  },
  {
    id: 'benchmarks', title: 'Benchmarks and unified evaluation', weeks: [2, 4], kind: 'data',
    summary: 'Prepare several public remote-sensing change detection benchmarks and one evaluation pipeline.',
    details: ['Standard splits for each benchmark', 'Region metrics (EE405 reported F1 and IoU)', 'Boundary metrics (EE405 reported boundary F1 and boundary IoU)', 'Object-level metrics: correspondence between predicted and reference changes'],
    output: 'Standardised benchmark setup and evaluation scripts (week 4)',
  },
  {
    id: 'design', title: 'Region and boundary representation design', weeks: [4, 6], kind: 'design',
    summary: 'Study separate temporal representations for regions and boundaries and design the adaptive multi-scale decoder with training-only boundary supervision.',
    details: ['Separate temporal features for region and boundary learning', 'Adaptive multi-scale decoder', 'Boundary supervision active in training, absent at inference'],
    output: 'System architecture and temporal representation design plan (week 6)',
  },
  {
    id: 'build', title: 'Implementation and initial training', weeks: [5, 8], kind: 'build',
    summary: 'Implement the proposed framework and run first training on the prepared benchmarks.',
    details: ['End-to-end training pipeline', 'First runs under the unified evaluation'],
    output: 'Working implementation of the framework (week 8)',
  },
  {
    id: 'operators', title: 'Temporal operator study and cross-dataset tests', weeks: [7, 9], kind: 'experiment',
    summary: 'Evaluate candidate temporal feature operators to find effective region and boundary combinations, then test generalisation across datasets.',
    details: ['Candidate operators compared under one protocol', 'Region and boundary pairings', 'Train on one benchmark, test on another'],
    output: 'Report on operator selection and generalisation (week 9)',
  },
  {
    id: 'benchmarking', title: 'Comparative benchmarking and ablations', weeks: [9, 11], kind: 'experiment',
    summary: 'Compare with representative CNN, Transformer, edge-aware and Mamba-based detectors; profile inference efficiency; ablate each component.',
    details: ['Four model families as comparators', 'Inference efficiency profiling', 'Component ablation studies'],
    output: 'Benchmark results, efficiency summary and ablation findings (week 11)',
  },
  {
    id: 'analysis', title: 'Boundary, object and area analysis', weeks: [11, 12], kind: 'analysis',
    summary: 'Analyse boundary localisation, object-level correspondence and changed-area accuracy, with qualitative visual comparisons.',
    details: ['Boundary localisation error', 'Object-level correspondence', 'Changed-area accuracy', 'Qualitative visual comparisons'],
    output: 'Structural, object-level and area results with visual comparisons (week 12)',
  },
  {
    id: 'report', title: 'Report, manuscript and presentation', weeks: [12, 14], kind: 'report',
    summary: 'Write the final report and a research manuscript draft, clean up the code repository and prepare the final presentation.',
    details: ['Final EE406 report', 'Journal manuscript draft', 'Documented code repository', 'Final presentation slides'],
    output: 'Report, documented repository, manuscript draft and slides (week 14)',
  },
]

export const architecture = {
  intro:
    'The registered plan fixes the structure below; the encoder and the temporal operators are deliberately left open, because choosing them is part of the experiments.',
  nodes: {
    inputs: 'Image pair, times t₁ and t₂',
    encoder: 'Encoder',
    encoderNote: 'To be selected. EE405 used one MambaVision encoder shared by both dates.',
    operators: 'Temporal feature operators',
    operatorsNote: 'Candidates compared in weeks 7–9. EE405 used signed and absolute differences.',
    region: 'Region representation',
    boundary: 'Boundary representation',
    decoder: 'Adaptive multi-scale decoder',
    supervision: 'Boundary supervision',
    supervisionNote: 'Training only',
    output: 'Binary change map',
  },
  details: [
    {
      title: 'Evaluation metrics',
      items: ['Region metrics for the changed class (EE405 reported F1 and IoU)', 'Boundary metrics (EE405 reported boundary F1 and boundary IoU)', 'Object-level correspondence between predicted and reference changes', 'Changed-area accuracy', 'Inference efficiency'],
    },
    {
      title: 'Data',
      items: ['Several public remote-sensing change detection benchmarks, selected in weeks 2–4', 'EE405 used DSIFN-CD and WHU-CD', 'Cross-dataset tests: train on one benchmark, evaluate on another'],
    },
    {
      title: 'Comparators',
      items: ['CNN-based detectors', 'Transformer-based detectors', 'Edge-aware detectors', 'Mamba-based detectors'],
    },
  ],
}

export const outcomes = {
  contributions: [
    'A way to supervise boundary structure at the representation level of a change detector, used during training only.',
    'A unified evaluation pipeline that reports region, boundary and object-level quality across several benchmarks.',
    'A controlled comparison with CNN, Transformer, edge-aware and Mamba-based detectors, including efficiency and ablations.',
  ],
  expected: [
    'Working implementation of the framework',
    'Report on temporal operator selection and cross-dataset generalisation',
    'Benchmark, efficiency and ablation results',
    'Boundary, object-level and changed-area analysis with visual comparisons',
    'Final report, documented code, journal manuscript draft and presentation',
  ],
  // Move an item here when the work has started (and say so in the journal).
  inProgress: [] as string[],
}
