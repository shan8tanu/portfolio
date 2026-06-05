// Single source of truth for the site's content.
// Keep blurbs to one line — the layout is designed to fit one screen.

export interface Project {
  title: string;
  blurb: string;
  href: string;
  lang: string; // short stack label, e.g. "Python"
  // Two-stop gradient for the card banner.
  from: string;
  to: string;
  stamp?: string; // e.g. "Private"
}

export interface Role {
  org: string;
  title: string;
  period: string;
}

export const PROFILE = {
  name: 'Shantanu Jahagirdar',
  // Short intro, stefanzweifel.dev style — kept to ~2 lines so the page fits one screen.
  intro:
    'Senior PM in the Founder’s office at TravelPlus. I build tools at the seam of travel, data and automation — and ship small side projects.',
  location: 'Gurgaon, India',
  email: 'shantanu131@outlook.com',
  github: 'https://github.com/shan8tanu',
  linkedin: 'https://www.linkedin.com/in/jshantanu/',
  resume: '/resume.pdf',
};

export const ROLES: Role[] = [
  {
    org: 'TravelPlus',
    title: 'Senior Program Manager, Founder’s Office',
    period: '2025 — now',
  },
  {
    org: 'Bain & Company',
    title: 'Senior Associate, Pricing CoE',
    period: '2022 — 2025',
  },
  {
    org: 'MITACS · York University',
    title: 'Research Intern',
    period: '2021',
  },
];

export const PROJECTS: Project[] = [
  {
    title: 'Dossily',
    lang: 'Android · Kotlin',
    blurb: 'On-device visa-prep Android app — validation, AI photo checks and checklists. Zero-knowledge: nothing leaves the phone.',
    href: 'https://github.com/shan8tanu',
    from: '#12b54a',
    to: '#0e9f6e',
    stamp: 'Private',
  },
  {
    title: 'Atlas Wiki',
    lang: 'Python',
    blurb: 'Source-backed visa information for Indian passport holders — the data backbone behind Dossily.',
    href: 'https://github.com/shan8tanu/atlas-wiki',
    from: '#4f46e5',
    to: '#6366f1',
  },
  {
    title: 'Autoform',
    lang: 'JavaScript',
    blurb: 'Chrome extension that fills Google Forms from a customisable profile using GPT — tedious forms, one click.',
    href: 'https://github.com/shan8tanu/autoform',
    from: '#f59e0b',
    to: '#f97316',
  },
  {
    title: 'PDF → Markdown',
    lang: 'Python',
    blurb: 'Turns digital PDFs into clean, structured Markdown optimised for language models. Runs locally.',
    href: 'https://github.com/shan8tanu/pdf-to-md',
    from: '#ef4444',
    to: '#f43f5e',
  },
  {
    title: 'Finance Dashboard',
    lang: 'TypeScript',
    blurb: 'Self-hosted tool that parses PDF bank statements, auto-categorises transactions and visualises them in a dark UI.',
    href: 'https://github.com/shan8tanu/personal-finance-dashboard',
    from: '#0d9488',
    to: '#14b8a6',
  },
  {
    title: 'QuickAsk',
    lang: 'Python',
    blurb: 'Select text anywhere, hit a hotkey, and get AI transformations inline — no browser, powered by OpenAI/Anthropic.',
    href: 'https://github.com/shan8tanu/QuickAsk',
    from: '#7c3aed',
    to: '#a855f7',
  },
  {
    title: 'Daily Glance',
    lang: 'TypeScript',
    blurb: 'An AI habit tracker you update by natural language — it just asks “what changed?” instead of re-entering everything.',
    href: 'https://github.com/shan8tanu/daily-glance',
    from: '#0ea5e9',
    to: '#38bdf8',
  },
];
