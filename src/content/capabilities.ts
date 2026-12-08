import type { CapabilityGroup } from './types';

export const capabilities: CapabilityGroup[] = [
  {
    id: 'agents',
    title: 'AI that does the work',
    outcome: 'Finishes long tasks and stops when it needs a person.',
    items: ['Email replies', 'Order checks', 'Patient calls', 'Coding tasks'],
  },
  {
    id: 'tools',
    title: 'Connected to your systems',
    outcome: 'Reads and updates the tools your team already uses.',
    items: ['Product catalogs', 'Order systems', 'Tickets', 'Alerts', 'Knowledge bases', 'Claude and Codex'],
  },
  {
    id: 'evals',
    title: 'Checks and safety',
    outcome: 'A clear pass or fail before anything reaches a customer.',
    items: ['Person approves', 'Fact checks', 'Draft mode', 'Retry on fail'],
  },
  {
    id: 'discovery',
    title: 'Finding the right work',
    outcome: 'Picked with the people who do the work.',
    items: ['Team interviews', 'Process mapping', 'Rules staff own', 'Call scripts'],
  },
  {
    id: 'production',
    title: 'Built for production',
    outcome: 'The app, database and cloud the AI runs in.',
    items: ['TypeScript', 'Node.js', 'React', 'Angular', '.NET', 'PostgreSQL', 'Docker', 'AWS', 'Sentry', 'HIPAA'],
  },
];
