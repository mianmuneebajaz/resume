import type { CapabilityGroup } from './types';

export const capabilities: CapabilityGroup[] = [
  {
    id: 'agents',
    title: 'Agents and harnesses',
    outcome: 'Agents that run long tasks on their own and stop when they need a person.',
    items: [
      'Claude Code and Codex sessions in a workspace per project',
      'Card boards that take work from backlog to a reviewed pull request',
      'Worktree per task, branch and pull request at the end',
      'Sessions that pause at a usage limit and resume on their own',
    ],
    seenIn: [{ label: 'the Anyway portal', href: '#case-harness' }],
  },
  {
    id: 'tools',
    title: 'Tool servers and MCP',
    outcome: 'Models that act on real systems through narrow, typed tools.',
    items: [
      'MCP servers for knowledge bases, boards and notifications',
      'Catalog lookup tools that ground answers in live data',
      'Tools that refuse secrets and token-like text',
      'Browser extension that sends work to the agent box',
    ],
    seenIn: [
      { label: 'the Anyway portal', href: '#case-harness' },
      { label: 'Email responder', href: '#case-email' },
    ],
  },
  {
    id: 'evals',
    title: 'Evals and guardrails',
    outcome: 'A clear pass or fail before anything reaches a customer or a patient.',
    items: [
      'Sample cards as an evaluation set for agent prompts',
      'Data checks on every change before code review',
      'Draft-only and dry run modes before live sending',
      'Evidence rules that tie each claim to a file, line or command',
    ],
    seenIn: [
      { label: 'the Anyway portal', href: '#case-harness' },
      { label: 'Email responder', href: '#case-email' },
    ],
  },
  {
    id: 'discovery',
    title: 'Workflow discovery inside a business',
    outcome: 'Workflows chosen with the people who run them.',
    items: [
      'Rules that support staff write and change themselves',
      'Order queues as colour coded cards that support agents act on',
      'Patient follow up calls with questions set per use case',
      'Mapping a team\'s ticket and release process onto agents',
    ],
    seenIn: [
      { label: 'Rule engine', href: '#case-rule-engine' },
      { label: 'Voice Ops', href: '#case-voice' },
    ],
  },
  {
    id: 'production',
    title: 'Production full stack and cloud',
    outcome: 'The app, database and cloud the model runs in.',
    items: [
      'TypeScript, Node.js, React, Angular, .NET',
      'PostgreSQL, Docker, AWS (ECS, CloudWatch, SSO)',
      'Monitoring: logs, alarms, Sentry issues, deploys',
      'Healthcare data rules (HIPAA, PHI logging)',
    ],
    seenIn: [{ label: 'Experience', href: '#experience' }],
  },
];
