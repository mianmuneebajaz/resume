import type { ClientProject, EducationEntry, TimelineEntry } from './types';

// Ordered oldest first: .NET, front end, full stack, AI.
export const timeline: TimelineEntry[] = [
  {
    period: 'Start',
    title: '.NET developer',
    body: 'Pharmacy and accounting systems for local businesses.',
    tags: ['C#', '.NET', 'Windows Forms', 'ASP.NET', 'SQL Server'],
  },
  {
    period: 'Next',
    title: 'React front end',
    body: 'Single page apps for client products.',
    tags: ['React', 'JavaScript', 'TypeScript'],
  },
  {
    period: '2019 to now',
    title: 'Full stack engineer at',
    org: { label: 'Shuttle Health', href: 'https://www.shuttle.health/' },
    body: 'A healthcare platform for providers, suppliers and patients.',
    tags: ['TypeScript', 'Node.js', 'Angular', 'PostgreSQL', 'AWS', 'HIPAA'],
  },
  {
    period: 'Since 2023',
    title: 'AI engineer',
    body: 'Email, order and voice AI for real teams, and the Anyway portal.',
    tags: ['Agents', 'MCP', 'Evals', 'Voice'],
  },
];

/** Earlier client work. Links only where the site still resolves. */
export const clientProjects: ClientProject[] = [
  {
    name: 'Learning Upgrade',
    href: 'https://lms.learningupgrade.com',
    body: 'Upskilling in English, math and job skills.',
  },
  {
    name: 'Visit Gilgit-Baltistan',
    href: 'https://visitgilgitbaltistan.gov.pk',
    body: 'Tourism site and management system for the region.',
  },
  {
    name: 'ZipClass',
    body: 'Exercise classes from instructors, anywhere.',
  },
  {
    name: 'GSE Lingo',
    body: 'Online bingo on a 25 square card.',
  },
  {
    name: 'Shifa Pharmacy',
    body: 'Barcode point of sale and accounting.',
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
    body: 'Eye-break app for macOS and Windows.',
  },
  {
    name: 'Prayer Summary for Raycast',
    href: 'https://github.com/raycast/script-commands/pull/1013',
    body: 'Menu bar prayer times, merged into Raycast.',
  },
];
