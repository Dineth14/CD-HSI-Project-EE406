# EE406 project website

Portfolio site for **Representation-Level Structural Supervision for Remote Sensing Change Detection**
(EE406 Undergraduate Project II, Group 18, University of Peradeniya).

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, Lucide icons. It builds to static files and deploys
to GitHub Pages. Routing uses the URL hash (`#/journal/week-03`), so every page works as a direct link
without server configuration.

## Install and run

Needs Node.js 20 or newer (built with Node 22).

```bash
npm install        # once
npm run dev        # local site at http://localhost:5173
npm run build      # type-check and build into dist/
npm run preview    # serve the built dist/ locally
npm run lint       # oxlint
```

## Where things live

| What | File |
|---|---|
| Title, summary, overview, problem, objectives, stages, architecture text, outcomes | `src/content/project/project.ts` |
| Timeline status (current week, stage status) | `src/content/project/timeline.ts` |
| Verified EE406 results (tables) | `src/content/project/results.ts` |
| Team and supervisors | `src/content/team/team.ts` |
| Resources and deliverables | `src/content/resources/resources.ts` |
| Weekly journal entries | `src/content/weekly/*.md` |
| Images and documents | `public/` (served as-is) |
| Colours, type scale, spacing | `src/styles/tokens.css` |
| Component styles | `src/styles/components.css` |

Components only lay content out. Change words in the content files, not in components.

## Add a weekly journal entry

Every teaching week (1 to 14) already has a page at `#/journal/week-01` ... `#/journal/week-14`. A week
without a published entry shows what the registered plan schedules for it. Publishing an entry adds your
write-up on top of that plan.

Week dates and the current week come from `src/content/project/timeline.ts`, which holds the faculty calendar
(approved 24.08.2026): teaching-week Mondays plus the year-end break, mid-semester exams and exam weeks. The site works
out the current week from today's date in Sri Lanka, so it needs no weekly edit. Change it only if the faculty
revises the calendar.

1. Copy `src/content/weekly/_template.md` to `src/content/weekly/week-05.md` (weeks 1 and 2 already exist).
   The `week` number decides which week page it appears on.
2. Fill in the frontmatter:
   - `week`: the number, used for ordering and previous/next links
   - `title`, `dates`, `summary`
   - `phase`: one of `review`, `benchmarks`, `design`, `build`, `operators`, `benchmarking`, `analysis`, `report` (the stage ids in `project.ts`; drives the journal filter)
   - `updated`: ISO date of your last edit; the footer's "Last updated" uses the newest date on the site
   - `github`: optional link to a commit, branch or pull request
   - `published: true` when it is ready. Entries with `published: false`, and any file starting with `_`, never appear.
3. Write the body in Markdown. Keep only the sections you need. Leave out "Supervisor feedback" unless feedback was actually given.
4. Run `npm run dev` and open `#/journal` to check it.

The home page shows the four newest entries and marks the latest documented week automatically.
Entries are your own Markdown and are rendered as HTML, so do not paste untrusted HTML into them.

## Add images and documents

- Journal figures: put them in `public/media/weekly/week-01/` and reference them as
  `![What the figure shows](media/weekly/week-01/figure-1.png)` (no leading slash).
- Documents (PDF reports, slides): put them in `public/docs/` and add a resource with `href: 'docs/report.pdf'`.
- Team photos: `public/media/team/<name>.jpg` (square, about 320 px; `perera.webp` is a crop of the Semester 6 portfolio photo), then set `photo: 'media/team/<name>.jpg'` in `team.ts`. Without a photo, initials are shown.
- Prefer WebP or optimised PNG/JPEG under about 300 KB each.

Do not add the project registration form or any file containing signatures, student IDs or contact details.

## Update project content

- **Progress:** set `currentWeek` in `timeline.ts` to show a "now" marker on the timeline, and mark stages
  `'active'` or `'done'` in `status` (for example `status: { review: 'done', benchmarks: 'active' }`).
  Only mark what the journal can show.
- **Results:** add a table object to `results.ts` (the file has an example). The "Verified results" column
  renders it. Add only numbers you have measured, with dataset, split and settings in `note`.
- **In-progress outcomes:** move items into `outcomes.inProgress` in `project.ts`.
- **Resources:** set `published: true` and an `href` on an EE406 deliverable when it is public.
- **Code repository:** set `project.repository` in `project.ts`; a footer link appears.
- **Team responsibilities:** add `responsibilities: ['...']` to a person in `team.ts` once agreed.
- **Last updated:** change `project.lastUpdated` when you edit non-journal content.

## Change the design

Design tokens are in `src/styles/tokens.css`. Colour carries meaning across the site, so keep the roles:

| Token | Role |
|---|---|
| `--color-region` (mint `#5DE4C7`) | changed regions, verified or completed things |
| `--color-boundary` (amber `#E8B04B`) | boundaries and edges, the project's subject; deliverables |
| `--color-signal` (blue `#78A9FF`) | interaction: focus rings, link underlines, the "now" marker |

Fonts are Geist and Geist Mono, bundled through `@fontsource-variable` (no external requests).
Geist Mono is used only for real technical values (weeks, metrics, pixel coordinates).

The hero images, overlays and the site motif are generated from an EE405 team annotation by
`tools/make_hero_assets.py` (reads `SEM - 6/FYP/CD-HSI-Project/assets/week7/`, read-only).
`tools/make_social_images.py` rebuilds `public/og-image.png` and `public/apple-touch-icon.png`.
Both need Python with Pillow (the first also needs numpy, scipy and contourpy).

## Deploy to GitHub Pages

The site is published from https://github.com/Dineth14/CD-HSI-Project-EE406 at
https://dineth14.github.io/CD-HSI-Project-EE406/.

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it
(Settings → Pages → Source is set to GitHub Actions). To update the site, commit and push:

```bash
git add -A
git commit -m "Week 3 journal entry"
git push
```

The Actions tab shows each deploy. If you rename the repository, update the three absolute URLs
(`og:url`, `og:image`, `canonical`) in `index.html`.

`vite.config.ts` uses `base: './'`, so the build works under any repository name.

## Content rules this site follows

- Every number on the site comes from the EE405 report or a published EE405 paper, labelled as such.
  No EE406 results exist yet; the site says so instead of showing placeholders.
- The timeline uses the week numbers registered on the project form, with no invented dates or percentages.
- Team roles are given as "Undergraduate researcher" because responsibilities have not been assigned.
