// Single source of truth for the site's content.
// Keep blurbs to one line — the layout is designed to fit one screen.

export interface Project {
  title: string;
  blurb: string;
  href: string;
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
    blurb: 'On-device visa-prep Android app — zero-knowledge, nothing leaves the phone.',
    href: 'https://github.com/shan8tanu',
    stamp: 'Private',
  },
  {
    title: 'Atlas Wiki',
    blurb: 'Source-backed visa information for Indian passport holders.',
    href: 'https://github.com/shan8tanu/atlas-wiki',
  },
  {
    title: 'Autoform',
    blurb: 'Chrome extension that fills Google Forms from a profile using GPT.',
    href: 'https://github.com/shan8tanu/autoform',
  },
  {
    title: 'PDF → Markdown',
    blurb: 'Turns digital PDFs into clean Markdown optimised for language models.',
    href: 'https://github.com/shan8tanu/pdf-to-md',
  },
];
