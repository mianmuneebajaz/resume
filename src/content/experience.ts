import type { ClientProject, EducationEntry, TimelineEntry } from './types';

// Ordered oldest first: .NET, front end, full stack, AI.
export const timeline: TimelineEntry[] = [
  {
    period: 'Start',
    title: '.NET developer',
    body:
      'Desktop and web software in C# and .NET: a Windows Forms pharmacy system with barcode point of sale and role based access, and an accounting system for a dyeing business, served from a central server on the office network.',
    tags: ['C#', '.NET', 'Windows Forms', 'ASP.NET', 'SQL Server'],
  },
  {
    period: 'Next',
    title: 'React front end',
    body: 'Moved to the browser: single page apps in React for client products.',
    tags: ['React', 'JavaScript', 'TypeScript'],
  },
  {
    period: '2019 to now',
    title: 'Full stack engineer at',
    org: { label: 'Shuttle Health', href: 'https://www.shuttle.health/' },
    body:
      'Shuttle Health digitizes the documentation, communication and workflow between provider, supplier and patient. Full stack work across the API, the web app and the cloud it runs on, under healthcare data rules. Also Shuttle Watch, a desktop app that puts service health, logs, error reports, alarms and deploys for every environment on one screen.',
    tags: ['TypeScript', 'Node.js', 'Angular', 'PostgreSQL', 'AWS', 'HIPAA'],
  },
  {
    period: 'Since the LLM wave',
    title: 'AI engineer',
    body:
      'AI work since the LLM launch wave: an email responder that drafts replies with prices from a product catalog, Voice Ops follow up calls to patients, and the Anyway portal, an always-on agent harness that runs cards from backlog to pull request.',
    tags: ['Agents', 'MCP', 'Evals', 'Voice'],
  },
];

/** Earlier client work. Links only where the site still resolves. */
export const clientProjects: ClientProject[] = [
  {
    name: 'Learning Upgrade',
    href: 'https://lms.learningupgrade.com',
    body: 'Learning platform that helps learners upskill in English, math and job skills.',
  },
  {
    name: 'Tourism Management System for Gilgit-Baltistan',
    href: 'https://visitgilgitbaltistan.gov.pk',
    body: 'Tourism site and management system for the Gilgit-Baltistan region of Pakistan.',
  },
  {
    name: 'ZipClass',
    body: 'Platform for instructors to bring exercise classes and workouts to people wherever they are.',
  },
  {
    name: 'GSE Lingo',
    body: 'Online bingo game played on a 25 square scorecard.',
  },
  {
    name: 'Shifa Pharmacy',
    body: 'Windows Forms pharmacy system with barcode point of sale, QR code receipts and accounting reports.',
  },
];

export const education: EducationEntry[] = [
  { school: 'Superior University', award: 'Bachelor of Science, Computer Science', period: 'April 2015 to December 2019' },
  { school: 'EVS Lahore', award: 'Certified .NET Specialist', period: 'February 2019 to August 2019' },
];

export const openSource = [
  {
    name: 'twentea',
    href: 'https://github.com/mianmuneebajaz/twentea',
    body: 'Free, open source eye-break app for macOS and Windows. Swift on the Mac, .NET on Windows.',
  },
  {
    name: 'Raycast script commands: Prayer Summary',
    href: 'https://github.com/raycast/script-commands/pull/1013',
    body: 'Menu bar command that shows the current prayer and a countdown to the next one, using the Aladhan API. Merged into the Raycast script-commands repo.',
  },
];
