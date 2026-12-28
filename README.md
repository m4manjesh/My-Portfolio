<div align="center">

# Manjesh M Pillai

**Front-End Developer · React · Remix · TypeScript**

The source code for my personal portfolio. **[View it live at m4manjesh.com](https://www.m4manjesh.com/)**.

[![Live site](https://img.shields.io/badge/live-m4manjesh.com-ff6b57?style=flat-square)](https://www.m4manjesh.com/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Deployed on Vercel](https://img.shields.io/badge/deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

</div>

---

## About me

I turn complex, data-heavy products into interfaces people can trust. I'm based in the UK and have 10+ years of front-end experience. Since 2022 I have been building **VIRTO**, IPG Automotive's suite of vehicle simulation apps, with React, Remix and TypeScript.

The portfolio's [Selected Work](https://www.m4manjesh.com/#work) includes:

- A shared sidebar, user menu and navigation for all nine VIRTO apps.
- The Material UI v5 to v7 upgrade across the suite.
- Simulation queues with sorting, live tab counts, status-driven actions and schema validation.
- Shared React and React Native components for Anokhi's web and mobile apps.

The site also covers my skills, experience and education. You can [download my CV](https://www.m4manjesh.com/resume.pdf).

## Site design and implementation

| Feature | How it works |
|---|---|
| **Typed portfolio content** | Profile details, case studies, skills, jobs and education live in [`src/data/content.ts`](./src/data/content.ts). Some UI labels and headings live in their components. |
| **Scroll-driven career chapters** | Work history uses the normal page scroll. A sticky index shows company names and role-specific icons, highlights the current role, and links to every entry. The cards and index are generated from the same job data. |
| **Custom hooks** | `useTimelineProgress` tracks the active chapter as you scroll (batched with `requestAnimationFrame`), `useTheme` handles light/dark mode, and `useStoredState` persists choices safely when storage is blocked. |
| **Light and dark themes** | The site follows the system preference by default. The header toggle remembers your choice locally, and CSS custom properties define the palettes without a UI library. |
| **Accessibility** | Semantic landmarks and headings, visible keyboard focus, and reduced-motion styles for animation and smooth scrolling. |
| **Responsive layout** | The desktop hero pairs the introduction with a framed portrait. On smaller screens, the portrait fades behind the text. |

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
│   ├── Experience.tsx  Timeline.tsx
│   ├── Education.tsx  Contact.tsx  Header.tsx  Footer.tsx
│   └── Section.tsx        Shared section wrapper
├── hooks/
│   ├── useTimelineProgress.ts
│   ├── useTheme.ts  useScrolled.ts
│   └── useStoredState.ts
├── lib/dates.ts           Month formatting
└── styles/global.css      Design tokens, layout and components
public/                    Photo, CV, robots.txt, sitemap.xml
```

## Running it locally

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
git clone https://github.com/m4manjesh/My-Portfolio.git
cd My-Portfolio
npm ci
npm run dev        # http://localhost:5173
```

Run `npm run lint` to check the code, `npm run build` to type-check and build the site, and `npm run preview` to serve that build locally.

## Get in touch

- **Email:** m4manjesh@gmail.com
- **LinkedIn:** [linkedin.com/in/manjesh-m-pillai](https://www.linkedin.com/in/manjesh-m-pillai)
- **GitHub:** [github.com/m4manjesh](https://github.com/m4manjesh)
- **Website:** [m4manjesh.com](https://www.m4manjesh.com/)

---

<sub>Design and code © Manjesh M Pillai.</sub>
