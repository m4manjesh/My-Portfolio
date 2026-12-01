# Manjesh M Pillai · Portfolio

Personal portfolio site built with **React 18 + TypeScript + Vite**. No UI library: hand-written CSS with custom properties, five colour schemes and light/dark mode.

## Run it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run dev      # opens http://localhost:5173 and reloads as you edit
npm run build    # type-checks, then builds the static site into dist/
npm run preview  # serves dist/ to check the production build
npm run lint
```

## Where things live

```
src/
├── data/
│   ├── content.ts      ← all the text: profile, case studies, jobs, skills, education, contact
│   └── palettes.ts     ← colour scheme list, default scheme, show/hide the picker
├── components/         ← one component per section (Hero, SelectedWork, About, Experience, …)
│   ├── Timeline.tsx    ← scroll-drawn timeline
│   └── CareerStrip.tsx ← proportional career bar, worked out from job dates
├── hooks/              ← useTheme, usePalette, useTimelineProgress, useScrolled, useStoredState
├── lib/dates.ts        ← month formatting and durations
└── styles/             ← global.css (layout and components), palettes.css (colour schemes)
public/
├── images/photo.webp   ← cut-out portrait used on the page
├── images/photo.jpg    ← original crop, used for link previews
└── resume.pdf          ← the CV behind "Download CV"
```

**Updating content:** edit `src/data/content.ts`. Add a job by adding an object to `jobs` (most recent first); the timeline and the career strip update themselves.

**Open to work:** in `src/data/content.ts`, set `availability.openToWork` to `true`. The badge above your name changes to "Open to front-end roles in the UK" with a pulsing green dot, and the contact heading becomes "Hiring a front-end developer? Let us talk."

**Picking a colour scheme:** in `src/data/palettes.ts`, set `DEFAULT_PALETTE` (for example `'ocean'`) and set `SHOW_PALETTE_PICKER = false`.

## Deploying

See [HOSTING.md](HOSTING.md). In short: push to GitHub and connect the repo to Netlify or Vercel, or enable GitHub Pages; the included workflow in `.github/workflows/deploy.yml` builds and publishes it on every push.
