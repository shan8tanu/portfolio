// Single source of truth for the site's content.
// Edit here to update projects, career, and links — components read from this.

export interface Project {
  title: string;
  blurb: string;
  tags: string[];
  year: string;
  href: string;
  /** Shown as the small monospace label, e.g. the language/stack. */
  stack: string;
  /** Optional note rendered as a faint "stamp" — e.g. PRIVATE, FORK. */
  stamp?: string;
}

export interface Role {
  org: string;
  title: string;
  period: string;
  note: string;
}

export const PROFILE = {
  name: 'Shantanu Jahagirdar',
  // Headline thread that ties the work together.
  tagline: 'I build tools at the seam of travel, data, and automation.',
  intro:
    'Senior PM in the Founder’s Office at TravelPlus, where I put generative AI to work across finance, operations and HR. Before that, four years at Bain building ML pricing systems. I like turning messy manual workflows into quiet, reliable software.',
  location: 'Gurgaon, India',
  // Decimal coords for Gurgaon — used as an atlas-style label.
  coords: '28.46°N · 77.03°E',
  email: 'shantanu131@outlook.com',
  github: 'https://github.com/shan8tanu',
  linkedin: 'https://www.linkedin.com/in/jshantanu/',
  resume: '/resume.pdf',
};

// Featured work — rendered as editorial rows in order.
export const PROJECTS: Project[] = [
  {
    title: 'Dossily',
    blurb:
      'An Indian-first visa-prep Android app. On-device document validation, AI photo pre-checks and personalised checklists — zero-knowledge, nothing leaves the phone.',
    tags: ['Kotlin', 'Jetpack Compose', 'ML Kit', 'SQLCipher'],
    year: '2026',
    stack: 'Android',
    stamp: 'Private',
    href: 'https://github.com/shan8tanu',
  },
  {
    title: 'Atlas Wiki',
    blurb:
      'Factual, source-backed visa information for Indian passport holders — the data backbone behind Dossily, kept current from official sources.',
    tags: ['Python', 'Data pipeline'],
    year: '2025',
    stack: 'Python',
    href: 'https://github.com/shan8tanu/atlas-wiki',
  },
  {
    title: 'Autoform',
    blurb:
      'A Chrome extension that completes Google Forms from a customisable master profile using GPT — tedious forms, filled in one click.',
    tags: ['JavaScript', 'Chrome Extension', 'OpenAI'],
    year: '2024',
    stack: 'JavaScript',
    href: 'https://github.com/shan8tanu/autoform',
  },
  {
    title: 'PDF → Markdown',
    blurb:
      'A local web app that turns digital PDFs into clean, structured Markdown optimised for language models. Runs entirely on your machine.',
    tags: ['Python', 'LLM tooling'],
    year: '2024',
    stack: 'Python',
    href: 'https://github.com/shan8tanu/pdf-to-md',
  },
];

// Smaller repos linked as a compact row.
export const MORE_REPOS: { name: string; href: string }[] = [
  { name: 'personal-finance-dashboard', href: 'https://github.com/shan8tanu/personal-finance-dashboard' },
  { name: 'QuickAsk', href: 'https://github.com/shan8tanu/QuickAsk' },
  { name: 'daily-glance', href: 'https://github.com/shan8tanu/daily-glance' },
];

export const ROLES: Role[] = [
  {
    org: 'TravelPlus',
    title: 'Senior Program Manager · Founder’s Office',
    period: '2025 — now',
    note: 'Leading GenAI adoption across finance, ops & HR; driving IPO readiness.',
  },
  {
    org: 'Bain & Company',
    title: 'Senior Associate · Pricing CoE',
    period: '2022 — 2025',
    note: 'ML dynamic-pricing models and a B2C pricing optimizer; +37% margin on leaky itineraries.',
  },
  {
    org: 'MITACS · York University',
    title: 'Research Intern',
    period: '2021',
    note: 'Energy-efficient ML for detecting epileptic seizures from EEG signals.',
  },
];

export const AWARDS =
  'Spirit of BCN (2024) · Star Award for Innovation (2023) · MITACS Globalink Scholar · B.Tech EEE, BIT Mesra';
