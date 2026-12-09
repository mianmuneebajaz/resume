import type { CapabilityGroup } from './types';

export const capabilities: CapabilityGroup[] = [
  {
    id: 'agents',
    title: 'AI that does the work',
    outcome: 'Finishes long tasks and stops when it needs a person.',
  },
  {
    id: 'tools',
    title: 'Connected to your systems',
    outcome: 'Reads and updates the tools your team already uses.',
  },
  {
    id: 'evals',
    title: 'Checks and safety',
    outcome: 'A clear pass or fail before anything reaches a customer.',
  },
  {
    id: 'discovery',
    title: 'Finding the right work',
    outcome: 'Picked with the people who do the work.',
  },
  {
    id: 'production',
    title: 'Built for production',
    outcome: 'The app, database and cloud the AI runs in.',
  },
];
