import type { CapabilityGroup } from './types';

export const capabilities: CapabilityGroup[] = [
  {
    id: 'agents',
    title: 'AI assistants that do the work',
    outcome: 'Assistants that finish long tasks on their own and stop when they need a person.',
    items: [
      'Replies to customer emails, drafted for a person to send',
      'Order checks that flag the ones needing attention',
      'Phone calls that collect missing details from patients',
      'Coding help that keeps working while you are away',
    ],
  },
  {
    id: 'tools',
    title: 'Connected to your systems',
    outcome: 'AI that reads and updates the tools your team already uses.',
    items: [
      'Prices and stock pulled from your live product catalog',
      'Order and ticket systems the AI can read and update',
      'Alerts so the right person hears when something needs them',
      'A shared knowledge base the AI learns your business from',
    ],
  },
  {
    id: 'evals',
    title: 'Checks and safety',
    outcome: 'A clear pass or fail before anything reaches a customer or a patient.',
    items: [
      'A person approves before anything goes out',
      'Prices and facts checked against your data',
      'Draft mode first, live sending only when you are ready',
      'Work that fails a check goes back for another try',
    ],
  },
  {
    id: 'discovery',
    title: 'Finding the right work to automate',
    outcome: 'Picked with the people who do the work.',
    items: [
      'Rules your support staff write and change themselves',
      'Order queues sorted by colour so staff see what to act on first',
      'Call scripts set per use case by the care team',
      'A walk through your team\'s process to find the repetitive steps',
    ],
  },
  {
    id: 'production',
    title: 'Built to run in production',
    outcome: 'The app, database and cloud the AI runs in.',
    items: [
      'TypeScript, Node.js, React, Angular, .NET',
      'PostgreSQL, Docker, AWS (ECS, CloudWatch, SSO)',
      'Monitoring: logs, alarms, Sentry issues, deploys',
      'Healthcare data rules (HIPAA, PHI logging)',
    ],
  },
];
