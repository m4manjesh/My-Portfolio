<div align="center">

# Manjesh M Pillai

**Front-End Developer · React · TypeScript · Remix**

The source code for my personal portfolio, live at **[m4manjesh.com](https://www.m4manjesh.com/)**

[![Live site](https://img.shields.io/badge/live-m4manjesh.com-ff6b57?style=flat-square)](https://www.m4manjesh.com/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

<br>

<img src="docs/desktop.jpg" alt="Portfolio home page on desktop" width="820">

</div>

---

## About me

I am a front-end developer based in the UK with more than 10 years of experience building responsive, data-heavy web and mobile applications. Since 2022 I have been building **VIRTO**, IPG Automotive's suite of vehicle simulation apps, with React, TypeScript, Remix and Material UI.

Some things I have done there:

- Led the **Material UI v5 to v7 migration** across all 9 VIRTO applications.
- Designed the **shared application shell** (sidebar, user menu, navigation) that every VIRTO app now uses.
- Built simulation tables, queues and dashboards with **Zod-validated** data flows, covered by **Vitest** and **React Testing Library**.

Full details are on the site, or you can [download my CV](https://www.m4manjesh.com/resume.pdf).

## What this project shows

This is a small project, but I built it the way I build production front-ends.

| | |
|---|---|
| **Content as typed data** | Every word on the site lives in one file, [`src/data/content.ts`](src/data/content.ts), with TypeScript interfaces for jobs, case studies, skills and education. Components only render; they hold no copy. |
| **Derived, not hard-coded** | The career strip works out each block's width from job start and end dates, and inserts gaps between roles automatically. Adding a job updates the timeline and the strip with no other changes. |
| **Custom hooks** | `useTimelineProgress` draws the timeline line as you scroll (batched with `requestAnimationFrame`), `useTheme` handles light/dark mode, and `useStoredState` persists choices safely when storage is blocked. |
| **Design tokens, no UI library** | Hand-written CSS built on custom properties. Light and dark themes are just token swaps, using `color-mix()` for derived shades. |
| **Accessible by default** | Semantic landmarks and headings, visible focus states, `aria` labels on icon buttons, and `prefers-reduced-motion` respected for every animation. |
| **Light and fast** | No runtime dependencies beyond React. About 52 KB of JavaScript gzipped, a WebP portrait, and fonts loaded with `display=swap`. |
| **Responsive** | Designed for phone, tablet and desktop. On phones the portrait sits faded behind the introduction. |

<div align="center">
<img src="docs/timeline.jpg" alt="Career strip and scroll-drawn timeline" width="560">
&nbsp;
<img src="docs/mobile-dark.jpg" alt="Home page on a phone in dark mode" width="200">
</div>

## Tech stack

- **React 18** with function components and hooks
- **TypeScript** in strict mode
- **Vite 5** for development and builds
- **ESLint** with the React Hooks rules
- Plain **CSS** with custom properties
- **Vercel** for hosting, with a custom domain and automatic deploys from `main`

## Project structure

```
src/
├── data/
│   └── content.ts         All site text, typed
├── components/            One component per section
│   ├── Hero.tsx  Portrait.tsx  SelectedWork.tsx  About.tsx
│   ├── Experience.tsx  CareerStrip.tsx  Timeline.tsx
│   ├── Education.tsx  Contact.tsx  Header.tsx  Footer.tsx
│   └── Section.tsx        Shared section wrapper
├── hooks/
│   ├── useTimelineProgress.ts
│   ├── useTheme.ts  useScrolled.ts
│   └── useStoredState.ts
├── lib/dates.ts           Month formatting and durations
└── styles/global.css      Design tokens, layout and components
public/                    Photo, CV, robots.txt, sitemap.xml
docs/                      Screenshots used in this README
```

## Running it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/m4manjesh/My-Portfolio.git
cd My-Portfolio
npm install
npm run dev        # http://localhost:5173
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Type-checks, then builds the static site into `dist/` |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Runs ESLint |

## Editing the content

- **Text, jobs, skills, links:** edit [`src/data/content.ts`](src/data/content.ts). Jobs are listed most recent first.
- **Open to work:** set `availability.openToWork` to `true`. The badge above my name and the contact heading change to say I am looking.
- **Colours:** change the colour tokens at the top of [`src/styles/global.css`](src/styles/global.css). There is one set for light mode and one for dark mode.
- **Photo and CV:** replace the files in `public/images/` and `public/resume.pdf`.

## Deployment

The site deploys to **Vercel** automatically on every push to `main`.

`npm run build` produces a fully static site in `dist/`. Because Vite's `base` is set to `'./'`, the same build also works on Netlify, GitHub Pages or any other static host, including from a sub-path.

## Get in touch

- **Email:** m4manjesh@gmail.com
- **LinkedIn:** [linkedin.com/in/manjesh-m-pillai](https://www.linkedin.com/in/manjesh-m-pillai)
- **Website:** [m4manjesh.com](https://www.m4manjesh.com/)

---

<sub>Design and code © Manjesh M Pillai. Feel free to read the code and borrow ideas; please do not republish the site, its text or my photo as your own.</sub>
