// All the words on the site live here. Edit this file to update the portfolio.

export interface Stat {
  value: string;
  label: string;
}

export interface CaseStudy {
  meta: string;
  title: string;
  body: string;
  result: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Job {
  title: string;
  company: string;
  location: string;
  /** ISO year-month, e.g. "2022-04" */
  start: string;
  /** ISO year-month, or null while it is your current job */
  end: string | null;
  icon: 'steering-wheel' | 'smartphone' | 'code-window';
  summary: string;
  points: string[];
  tags: string[];
}

export interface Qualification {
  when: string;
  title: string;
  detail: string;
  current?: boolean;
}

export interface Link {
  label: string;
  href: string;
}

export const profile = {
  firstName: 'Manjesh',
  fullName: 'Manjesh M Pillai',
  role: 'Front-End Developer',
  location: 'Bromsgrove, UK',
  currentCompany: 'IPG Automotive',
  intro:
    'I turn complex, data-heavy products into interfaces people can trust. Since 2022 I have been building VIRTO, IPG Automotive’s suite of vehicle simulation apps, with React, Remix and TypeScript.',
  photo: 'images/photo.webp',
  photoAlt: 'Portrait of Manjesh M Pillai',
  cv: 'resume.pdf',
  email: 'm4manjesh@gmail.com',
} as const;

/**
 * The small badge above your name, and the contact heading.
 * Set showHeroBadge to true to display the badge.
 * Set openToWork to true when you start looking for a new role.
 */
export const availability = {
  showHeroBadge: false,
  openToWork: false,
  openBadge: 'Open to front-end roles in the UK',
  currentBadge: 'Currently building automotive simulation tools',
  openContactHeading: ['Hiring a front-end developer?', 'Let us talk.'],
  currentContactHeading: ['Want to talk front-end?', 'Say hello.'],
};

export const stats: Stat[] = [
  { value: '11+', label: 'years in front-end' },
  { value: '10+', label: 'apps on navigation i built' },
  { value: '15+', label: 'client projects delivered' },
];

export const caseStudies: CaseStudy[] = [
  {
    meta: 'IPG Automotive · VIRTO',
    title: 'One navigation for nine apps',
    body: 'Every VIRTO app carried its own sidebar, user menu and navigation, so the suite felt like nine different products. I designed and built a single shared application shell that all nine now use.',
    result: 'one consistent experience across the suite, and far less duplicated code to maintain.',
  },
  {
    meta: 'IPG Automotive · VIRTO',
    title: 'Upgrading nine apps without breaking them',
    body: 'I led the move from Material UI v5 to v7 across the whole product suite, working through breaking changes and replacing deprecated APIs one app at a time.',
    result: 'the suite runs on the latest component library, and users saw no change in behaviour.',
  },
  {
    meta: 'IPG Automotive · VIRTO',
    title: 'Simulation data people can act on',
    body: 'Engineers manage long queues of vehicle simulations. I added sorting, live tab counts, status-driven actions, chart-ready results and schema validation, so bad data is caught before it reaches the backend.',
    result: 'clearer workflows and fewer errors, backed by unit and integration tests.',
  },
  {
    meta: 'Rootent Technologies · Anokhi',
    title: 'One component set for phone and web',
    body: 'For the Anokhi apps i built features in React Native and React, with reusable components shared across mobile and web, and helped ship releases to Google Play and the App Store.',
    result: 'a consistent look on every device, and faster delivery of new features.',
  },
];

export const about = {
  heading: 'Focused on the details users never notice',
  story:
    'I studied Economics and then Web Development & Graphic Design in Kerala, India, and have built for the web ever since. I spent more than seven years in Bengaluru delivering client websites, trading platforms and a cross-platform mobile app, before moving to the UK to build simulation software for vehicle engineers. The best front-end work often goes unnoticed: pages load quickly, forms catch errors early and upgrades ship without regressions.',
  principles: [
    { title: 'Build once, reuse everywhere.', text: 'Shared components and layouts keep every screen consistent and easier to maintain.' },
    { title: 'Validate at the boundaries.', text: 'Schema validation checks data on the way in and on the way out, so problems surface early.' },
    { title: 'Test what users rely on.', text: 'Unit and integration tests focus on the workflows that matter most, not just code coverage.' },
    { title: 'Work transparently.', text: 'Realistic estimates, thorough code reviews, clear documentation and regular demos.' },
  ],
};

export const skillGroups: SkillGroup[] = [
  {
    name: 'Front-end',
    skills: ['React', 'TypeScript', 'JavaScript (ES6+)', 'Remix / React Router v7', 'HTML5', 'CSS3', 'Responsive design'],
  },
  {
    name: 'UI & design systems',
    skills: ['Material UI', 'Storybook', 'Figma'],
  },
  { name: 'APIs, data & state', skills: ['REST APIs', 'GraphQL', 'Redux', 'Zod', "Webhooks"] },
  {
    name: 'Testing',
    skills: ['Vitest', 'Jest', 'React Testing Library'],
  },
  { name: 'Mobile', skills: ['React Native', 'App Store & Google Play releases'] },
  {
    name: 'Back-end & tooling',
    skills: ['Node.js', 'MongoDB', 'Docker', 'Git', 'GitHub workflows', 'pnpm', 'Monorepos'],
  },
  {
    name: 'Ways of working',
    skills: ['Agile delivery', 'Effort estimation', 'Code reviews', 'Technical documentation', 'Product demos'],
  },
  { name: 'AI-assisted development', skills: ['Claude Code', 'GitHub Copilot'] },
];

/** Most recent first */
export const jobs: Job[] = [
  {
    title: 'Front-End Developer',
    company: 'IPG Automotive UK Ltd',
    location: 'Solihull, UK',
    start: '2022-04',
    end: null,
    icon: 'steering-wheel',
    summary: 'Building VIRTO, a suite of automotive simulation apps used by vehicle engineers.',
    points: [
      'Led the Material UI v5 to v7 upgrade across all 9 apps.',
      'Designed the shared sidebar, user menu and navigation used suite-wide.',
      'Built reusable, test-covered components used across the VIRTO apps.',
      'Created APIs and integrated them into the front end.',
      'Migrated the CarMaker Composer 14 to 15 desktop integration and its APIs.',
      'Built simulation tables, queues, dashboard metrics and Zod-validated forms.',
      'Wrote unit and integration tests for components and Remix loaders and actions.',
    ],
    tags: ['React', 'TypeScript', 'Remix', 'Material UI', 'Zod', 'Vitest'],
  },
  {
    title: 'UI Developer',
    company: 'Rootent Technologies',
    location: 'Bengaluru, India',
    start: '2019-06',
    end: '2021-11',
    icon: 'smartphone',
    summary: 'Cross-platform features for the Anokhi mobile and web apps.',
    points: [
      'Built features in React Native, React, GraphQL and Redux.',
      'Created reusable components shared by mobile and web, with the design team.',
      'Shipped Google Play and App Store releases, including upgrades and performance fixes.',
    ],
    tags: ['React Native', 'React', 'GraphQL', 'Redux'],
  },
  {
    title: 'Front-End Developer',
    company: 'Domy Innovations Cafe',
    location: 'Bengaluru, India',
    start: '2014-07',
    end: '2019-04',
    icon: 'code-window',
    summary: 'Where it started: client websites, web tools and trading platforms.',
    points: [
      'Turned wireframes into responsive sites for more than 10 clients.',
      'Maintained web products for trading companies including Zerodha and FYERS.',
      'Took an active part in design discussions and built trading tools.',
    ],
    tags: ['AngularJS', 'JavaScript', 'jQuery', 'Bootstrap', 'PHP', 'WordPress'],
  },
];

export const experience = {
  heading: 'From Bengaluru to the West Midlands',
  indexLabel: 'Career chapters',
  scrollHint: 'Scroll from my current role back to where it started.',
};

export const education: Qualification[] = [
  {
    when: 'In progress',
    title: 'AWS Certified Developer – Associate',
    detail: 'Alongside Docker workflows and Amazon EKS fundamentals',
    current: true,
  },
  {
    when: '2013 – 2014',
    title: 'Diploma in Web Development & Graphic Design',
    detail: 'Faith InfoTech Academy, Technopark, Kerala, India',
  },
  { when: '2009 – 2012', title: 'BA Economics', detail: 'DB College, Sasthamcotta, Kerala, India' },
];

export const contact = {
  lead: 'The quickest way to reach me is by email. You can also find me on LinkedIn and GitHub.',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/manjesh-m-pillai' },
    { label: 'GitHub', href: 'https://github.com/m4manjesh' },
  ] satisfies Link[],
};

export const navLinks: Link[] = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#journey' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];
