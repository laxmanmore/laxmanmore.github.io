// All site content lives here. Edit this file to update the website.
// Note: client/project names are intentionally left out; each role describes
// the kind of work done at that company instead.

export const CAREER_START = new Date(2013, 7, 1) // Aug 2013

export const profile = {
  name: 'Laxman More',
  firstName: 'Laxman',
  role: 'Lead Ruby on Rails Engineer',
  location: 'Pune, India',
  email: 'laxmanmore8@gmail.com',
  // Set to a file in /public (e.g. '/Laxman_More_Resume.pdf') to show a resume button.
  resumeUrl: null as string | null,
  photo: '/profile.webp',
  tagline:
    'I design, build and scale dependable web applications with Ruby on Rails, PostgreSQL and modern JavaScript.',
  links: {
    linkedin: 'https://www.linkedin.com/in/laxmanmore',
    github: 'https://github.com/laxmanmore',
    contactForm:
      'https://docs.google.com/forms/d/e/1FAIpQLSeWqqVwIMM8CYAsQndcn4_x79UcaLSj7bCJG6GzrwUNUzTq2w/viewform',
  },
  about: [
    'I’m a Lead Ruby on Rails Engineer who has spent more than a decade turning business problems into well-structured, maintainable software. My sweet spot is the backend: clean domain models, REST APIs, background processing and the kind of performance work that makes an application feel fast.',
    'I enjoy owning features end to end, from the first conversation with a client or product manager to shipping and supporting it in production. Today, as a Lead Software Engineer at Onit, I build and improve a vendor collaboration portal used by law firms and corporate legal teams.',
  ],
  strengths: [
    { title: 'Backend architecture', text: 'Domain modelling, service design and APIs that stay easy to change.' },
    { title: 'Performance', text: 'Query tuning, caching and background jobs that keep apps responsive.' },
    { title: 'Ownership', text: 'End-to-end delivery, from requirements to production support.' },
    { title: 'Collaboration', text: 'Working closely with clients, PMs and cross-functional teams.' },
  ],
}

export type Job = {
  company: string
  location: string
  title: string
  start: string
  end: string
  current?: boolean
  summary: string
  highlights: string[]
  stack: string[]
}

export const experience: Job[] = [
  {
    company: 'Onit',
    location: 'Pune',
    title: 'Lead Software Engineer',
    start: 'May 2026',
    end: 'Present',
    current: true,
    summary:
      'Working on a vendor collaboration platform that brings corporate legal teams and outside counsel into one workspace, streamlining invoicing, budgets, matters and timekeeper management in place of scattered email threads and legacy portals.',
    highlights: [
      'Build and improve the vendor collaboration portal, delivering a smooth, bug-free experience for vendors and law firms.',
      'Resolve support-escalated tickets to unblock users quickly, working closely with the support team.',
    ],
    stack: ['Ruby on Rails', 'ReactJS', 'PostgreSQL', 'Sidekiq'],
  },
  {
    company: 'Encora Innovation Labs',
    location: 'Pune',
    title: 'Technical Lead',
    start: 'Apr 2022',
    end: 'Apr 2026',
    summary:
      'Led engineering on a B2B payments CRM platform that onboards companies, enrolls their suppliers, validates supplier data and manages payment information.',
    highlights: [
      'Wrote and reviewed technical design documents (TDDs) for scalable, maintainable solutions.',
      'Upgraded Ruby and Rails versions, keeping backward compatibility, resolving dependency issues and stabilising the application.',
      'Analysed and remediated security vulnerabilities reported in penetration tests.',
      'Delivered feature stories and bug fixes with a strong focus on code quality and best practices.',
      'Took part in story estimation, implementation and code reviews in an Agile team.',
    ],
    stack: ['Ruby 3.2', 'Rails 7.1', 'PostgreSQL', 'Sidekiq', 'JavaScript'],
  },
  {
    company: 'Onit',
    location: 'Pune',
    title: 'Senior Software Engineer',
    start: 'Dec 2019',
    end: 'Mar 2022',
    summary:
      'Built features for a legal e-billing portal that lets law firms submit invoices electronically to their clients, with a real-time dashboard to manage the full billing process.',
    highlights: [
      'Developed full-stack features across a Rails backend and a React frontend.',
      'Built dashboard views that give law firms real-time insight into their invoices.',
    ],
    stack: ['Ruby on Rails', 'ReactJS', 'PostgreSQL', 'JavaScript'],
  },
  {
    company: 'Cuelogic Technologies',
    location: 'Pune',
    title: 'Senior Software Engineer',
    start: 'Sep 2016',
    end: 'Nov 2019',
    summary:
      'Developed and maintained a call-centre sales application that agents use to reserve hotel rooms over the phone and complete bookings for travellers.',
    highlights: [
      'Built and maintained booking flows used daily by call-centre agents.',
      'Received the Surpassing Expectations Award (Sep 2018).',
    ],
    stack: ['Ruby on Rails', 'PostgreSQL', 'JavaScript'],
  },
  {
    company: 'Developscript LLC',
    location: 'Chennai',
    title: 'Software Engineer',
    start: 'Sep 2014',
    end: 'Aug 2016',
    summary:
      'Built several marketplace and auction web applications from the ground up.',
    highlights: [
      'A home-services marketplace where customers compare quotes from rated professionals.',
      'An aviation maintenance bidding platform for comparing engine-overhaul shops and prices.',
      'A reverse-auction procurement system that weighs seller reputation, not just the lowest bid.',
      'Received the Outstanding Contribution Award (Dec 2015).',
    ],
    stack: ['Ruby on Rails', 'MySQL', 'JavaScript'],
  },
  {
    company: 'Vertis Microsystems LLP',
    location: 'Pune',
    title: 'Software Trainee Engineer',
    start: 'Aug 2013',
    end: 'May 2014',
    summary:
      'Worked on a risk and incident-management compliance system for organisations handling safety, security and liability responsibilities.',
    highlights: ['Built features with Rails, Backbone.js, Redis and map integrations.'],
    stack: ['Ruby 2.0', 'Rails 4.1', 'PostgreSQL', 'Backbone.js', 'Redis'],
  },
]

export const skills: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Ruby', 'JavaScript'] },
  { group: 'Frameworks', items: ['Ruby on Rails', 'ReactJS'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'Redis'] },
  { group: 'Background & Testing', items: ['Sidekiq', 'Delayed Job', 'RSpec', 'Minitest'] },
  { group: 'UI / UX', items: ['HTML5', 'CSS', 'jQuery', 'Bootstrap', 'Material UI', 'AG Grid', 'DevExtreme Data Grid'] },
  { group: 'Cloud & DevOps', items: ['AWS', 'Docker'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'GitLab', 'Bitbucket', 'JIRA'] },
]

export const awards = [
  { title: 'Surpassing Expectations Award', org: 'Cuelogic Technologies', date: 'Sep 2018' },
  { title: 'Outstanding Contribution Award', org: 'Developscript LLC', date: 'Dec 2015' },
]

export const education = [
  { degree: 'Master of Computer Applications (MCA)', school: 'JSPM’s JICA, Pune', university: 'University of Pune' },
  { degree: 'B.Sc. Computer Science', school: 'S.V.M., Udgir', university: 'S.R.T.M. University, Nanded' },
]
