// Your personal info, used across the site. Lines marked TODO still need a real value.

export interface Experience {
  period: string; // e.g. "2024 — now" (a period containing "now" is marked current)
  role: string;
  company: string;
  result: string; // one concrete result and its impact
}

export interface Education {
  period: string; // e.g. "2022 — 2026", or "2023 — now"
  school: string;
  degree: string;
  note?: string; // optional line, e.g. a thesis or a relevant course
}

export const site = {
  name: 'Kymeas Panhavoan',
  initials: 'KP', // shown in the avatar tiles
  title: 'junior full-stack developer', // shown under your name in the sidebar
  description:
    'Kymeas Panhavoan — junior full-stack developer. Projects, writing and experience.', // default meta description
  intro:
    'Junior full-stack developer focused on the backend: APIs and stock data with FastAPI and PostgreSQL. This site is laid out like API documentation: clear, short and easy to scan.',
  email: 'kymeaspanhavoan@gmail.com',
  replyTime: 'a few days', // "I reply within …"
  location: 'Phnom Penh, Cambodia',
  timezone: 'UTC+7',
  focus: 'Python · FastAPI · PostgreSQL',
  // Green pill in the sidebar. Set `available: false` to hide it.
  available: false,
  status: 'Open to backend roles',
  contactNote: 'Questions about my projects or my work are welcome.',
  workingSince: 'Mar 2026', // shown in the GET /me panel on the home page
  socials: {
    github: 'https://github.com/Panhavoan-Kymeas',
    linkedin: 'https://www.linkedin.com/in/panhavoan-kymeas-28b241314',
  },
  // The PDF is public/resume.pdf (files in public/ are served as-is). No phone number: this copy is public.
  resume: '/resume.pdf',
  experience: [
    {
      period: 'Aug 2026 — now',
      role: 'Junior Full-Stack Developer',
      company: 'Innotech Solution',
      result:
        'Build warehouse features across the API and web app of a multi-company distribution ERP: receiving, put-away, bin-level picking and stock counts. Since November 2026, also work on the mobile app and took its Android version into Google Play internal testing.',
    },
    {
      period: 'Mar 2026 — Aug 2026',
      role: 'Junior Backend Developer',
      company: 'Innotech Solution',
      result:
        'Worked mainly on the ERP backend with FastAPI and PostgreSQL, with some frontend work: customer and supplier aging reports, invoicing, tax settings, and sale returns with their accounting entries.',
    },
  ] satisfies Experience[],
  // Your studies. The Education section on the home page is hidden while this is empty.
  education: [
    {
      period: '2025 — now',
      school: 'TUX Global Institute',
      degree: 'Associate in Web & App Development',
    },
    {
      period: '2023 — 2026',
      school: 'Royal University of Phnom Penh',
      degree: "Bachelor's degree in Information Technology Engineering",
    },
    {
      period: '2018',
      school: 'Chea Sim Senthormuk School',
      degree: 'High school diploma (BacII)',
    },
  ] as Education[],
};
