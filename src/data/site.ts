// Your personal info, used across the site.

/** One entry in the work graph. */
export interface Role {
  title: string;
  period: string; // written the way it should show, e.g. "Aug 2026 – now"
  text: string;
  /** Draws it as a branch off the role right below it. For work you do next to that role. */
  branch?: boolean;
}

export interface Job {
  company: string;
  period: string;
  about: string; // one sentence: what the company's product is
  roles: Role[]; // newest first. \u2011 in a text is a hyphen that never ends a line
}

export interface Education {
  degree: string;
  school: string;
  period: string;
}

export interface Award {
  title: string;
  from: string;
}

export interface Tools {
  group: string;
  items: string;
  plain?: boolean; // normal text instead of the code font
}

export const site = {
  name: 'Kymeas Panhavoan', // family name first
  description:
    'Kymeas Panhavoan, junior full-stack developer in Phnom Penh. Work, projects and how to reach me.', // default meta description
  // Home page. The space in "I build" doesn't break (\u00a0), so "I" never ends a line.
  headline: 'I’m Panhavoan. I\u00a0build systems that keep track of stock, bookings and invoices.',
  intro:
    'Junior full-stack developer at Innotech Solution in Phnom Penh, mostly on the backend with FastAPI and PostgreSQL.',

  email: 'kymeaspanhavoan@gmail.com',
  contactTitle: 'Questions about my projects or my work are welcome',
  replyTime: 'a few days', // "I reply within …"
  city: 'Phnom Penh',
  timeZone: 'Asia/Phnom_Penh', // for the clock in the footer
  utcOffset: 'UTC+7', // shown when the clock can't run
  socials: {
    github: 'https://github.com/Panhavoan-Kymeas',
    linkedin: 'https://www.linkedin.com/in/panhavoan-kymeas-28b241314',
  },
  // The PDF is public/resume.pdf (files in public/ are served as-is). No phone number: this copy is public.
  resume: '/resume.pdf',

  // Newest first.
  work: [
    {
      company: 'Innotech Solution',
      period: 'Mar 2026 – now',
      about: 'A multi-company ERP for distribution businesses, covering stock, sales and accounting.',
      roles: [
        {
          title: 'Also on the mobile app',
          period: 'Nov 2026 – now',
          text: 'Took its Android version into Google Play internal testing.',
          branch: true,
        },
        {
          title: 'Junior Full-Stack Developer',
          period: 'Aug 2026 – now',
          text: 'I build warehouse features across the API and the web app: receiving, put\u2011away, picking from bins and stock counts.',
        },
        {
          title: 'Junior Backend Developer',
          period: 'Mar – Aug 2026',
          text: 'Mostly backend, with some frontend: customer and supplier aging reports, invoicing, tax settings, and sale returns with their accounting entries.',
        },
      ],
    },
  ] as Job[],

  // Newest first.
  education: [
    {
      degree: 'Associate in Web & App Development',
      school: 'TUX Global Institute',
      period: '2025 – now',
    },
    {
      degree: 'Bachelor’s in Information Technology Engineering',
      school: 'Royal University of Phnom Penh',
      period: '2023 – 2026',
    },
    {
      degree: 'High school diploma (BacII)',
      school: 'Chea Sim Senthormuk School',
      period: '2018',
    },
  ] as Education[],

  awards: [
    { title: '2nd place', from: 'Engineering Day Competition, Royal University of Phnom Penh' },
    { title: 'National round', from: 'Huawei ICT Competition Cambodia' },
    { title: 'Python and data structures', from: 'Samsung Innovation Campus, 2024' },
    { title: 'Version Control certificate', from: 'Meta' },
  ] as Award[],

  tools: [
    { group: 'Backend', items: 'Python, FastAPI, PostgreSQL, SQLAlchemy, Redis, Celery' },
    { group: 'Web and mobile', items: 'TypeScript, React, Kotlin, Jetpack Compose' },
    { group: 'Tools', items: 'Git, Docker, Linux, Postman' },
    { group: 'Languages', items: 'Khmer (native), English (proficient)', plain: true },
  ] as Tools[],
};
