/*
  EE406 experimental results. Empty until experiments are run.
  Add one object per verified result table; the Outcomes section renders them automatically.
  Example:
  {
    title: 'Region metrics on WHU-CD (test split)',
    note: 'Mean of 3 seeds, threshold 0.5.',
    columns: ['Model', 'F1 (%)', 'IoU (%)', 'Boundary F1 (%)'],
    rows: [['Baseline', '…', '…', '…']],
    highlightRow: 1,
  }
*/

export type ResultTable = {
  title: string
  note?: string
  columns: string[]
  rows: (string | number)[][]
  highlightRow?: number
}

export const results: ResultTable[] = []
