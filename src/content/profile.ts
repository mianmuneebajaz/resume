import type { Contribution, Profile } from './types';

export const profile: Profile = {
  name: 'Muneeb Ajaz',
  role: 'Forward Deployed AI Engineer',
  headline: 'I learn how a business works, then build the AI agents that do part of that work.',
  pitch:
    'Full stack engineer turned AI engineer. I sit with the people who run a workflow, find the steps where an agent helps, and build the agents, harnesses, tool servers and evals that keep it reliable in production.',
  location: 'Lahore, Pakistan',
  email: 'mianmuneebajaz@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muneebajaz/',
  github: 'https://github.com/mianmuneebajaz',
  siteUrl: 'https://mianmuneebajaz.com/',
  description:
    'Muneeb Ajaz is a forward deployed AI engineer. He builds agents, agent harnesses, MCP tool servers and evals for real business workflows: email triage, healthcare order rules and patient follow up calls.',
  knowsAbout: [
    'AI agents',
    'Agent harnesses',
    'Model Context Protocol',
    'LLM evaluation',
    'Guardrails',
    'Claude Code',
    'Voice agents',
    'Workflow automation',
    'TypeScript',
    'Node.js',
    'React',
    'PostgreSQL',
    'Docker',
    'AWS',
    '.NET',
  ],
};

/** The answer to "what does an engineer add when AI writes and validates code". */
export const contributions: Contribution[] = [
  {
    title: 'Find the work worth automating',
    body:
      'A company knows its own process but rarely knows which parts an agent can take on. I learn the workflow from the people who run it, then pick the steps where the input is messy but the decision is repeatable.',
    evidence: { label: 'Shuttle Health rule engine', href: '#case-rule-engine' },
  },
  {
    title: 'Decide what "correct" means before shipping',
    body:
      'A model that writes code or email still needs someone to define a right answer. I write that down as evals, sample cards and guard checks, so a change either passes or it does not.',
    evidence: { label: 'Agent harness: test cards and a PHI check', href: '#case-harness' },
  },
  {
    title: 'Build the harness around the model',
    body:
      'Agents need tools, permissions, sandboxes and a place to stop and ask. I build the containers, MCP tool servers, review steps and board that let agents keep working after the browser closes.',
    evidence: { label: 'Anyway, the portal this site was built in', href: '#case-harness' },
  },
  {
    title: 'Own it in production',
    body:
      'Code breaks after release, whoever wrote it. I ship behind a draft or dry run mode first, watch logs and errors after release, and explain to the team what the agent does and where it stops.',
    evidence: { label: 'Email responder: demo mode and live mode', href: '#case-email' },
  },
];
