import { marked } from 'marked'

export type WeekEntry = {
  slug: string
  week: number
  title: string
  dates: string
  phase: string
  summary: string
  github?: string
  updated?: string
  html: string
}

// Every Markdown file in src/content/weekly is bundled; "_" files and unpublished entries are skipped.
const files = import.meta.glob('../content/weekly/*.md', { query: '?raw', import: 'default', eager: true }) as Record<string, string>

function parseFrontmatter(raw: string): { data: Record<string, string | number | boolean>; body: string } {
  const m = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/.exec(raw)
  if (!m) return { data: {}, body: raw }
  const data: Record<string, string | number | boolean> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const kv = /^([A-Za-z_][\w-]*):\s*(.*)$/.exec(line)
    if (!kv) continue
    let v = kv[2].replace(/\s+#.*$/, '').trim()
    if (/^".*"$|^'.*'$/.test(v)) v = v.slice(1, -1)
    data[kv[1]] = v === 'true' ? true : v === 'false' ? false : /^-?\d+(\.\d+)?$/.test(v) ? Number(v) : v
  }
  return { data, body: m[2] }
}

export const weeks: WeekEntry[] = Object.entries(files)
  .filter(([path]) => !path.split('/').pop()!.startsWith('_'))
  .map(([path, raw]) => {
    const { data, body } = parseFrontmatter(raw)
    return { data, body, slug: path.split('/').pop()!.replace(/\.md$/, '') }
  })
  .filter(({ data }) => data.published === true)
  .map(({ data, body, slug }) => ({
    slug,
    week: Number(data.week),
    title: String(data.title ?? slug),
    dates: String(data.dates ?? ''),
    phase: String(data.phase ?? ''),
    summary: String(data.summary ?? ''),
    github: data.github ? String(data.github) : undefined,
    updated: data.updated ? String(data.updated) : undefined,
    html: marked.parse(body, { async: false }) as string,
  }))
  .sort((a, b) => a.week - b.week)

export const latestWeek = weeks.length ? weeks[weeks.length - 1] : null
