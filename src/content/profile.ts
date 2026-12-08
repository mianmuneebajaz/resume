import type { Contribution, Profile } from './types';

export const profile: Profile = {
  name: 'Muneeb Ajaz',
  alternateNames: ['Mian Muneeb Ajaz', 'mianmuneebajaz', 'Muhammad Muneeb Ajaz', 'M Muneeb Ajaz'],
  role: 'Applied AI Engineering Lead',
  focus: ['AI Solutions Architect', 'Enterprise AI Transformation', 'Intelligent Automation & AI Enablement'],
  headline: 'I learn how your business runs, then build AI that takes the repetitive work off your team.',
  pitch:
    'Answering customer emails, sorting orders, phoning patients for missing details. I sit with the people who do the work, find the steps AI can take over safely, and build it so a person stays in charge of the decisions that matter.',
  location: 'Lahore, Pakistan',
  email: 'mianmuneebajaz@gmail.com',
  linkedin: 'https://www.linkedin.com/in/muneebajaz/',
  github: 'https://github.com/mianmuneebajaz',
  siteUrl: 'https://mianmuneebajaz.com/',
  description:
    'Muneeb Ajaz (Mian Muneeb Ajaz) is an applied AI engineering lead and AI solutions architect. He builds agents, agent harnesses, MCP tool servers and evals for real business workflows such as product email replies and patient follow up calls.',
  knowsAbout: [
    'Enterprise AI transformation',
    'Intelligent automation',
    'AI enablement',
    'AI agents',
    'Agent harnesses',
    'Model Context Protocol',
    'LLM evaluation',
    'Guardrails',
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
    evidence: { label: 'Order rule engine', href: '#case-rule-engine' },
  },
  {
    title: 'Decide what "correct" means before shipping',
    body:
      'A model that writes code or email still needs someone to define a right answer. I write that down as checks and guard steps, so a change either passes or it does not, and every card stops for a person before merge.',
    evidence: { label: 'The Anyway portal: checks and review before merge', href: '#case-harness' },
  },
  {
    title: 'Build the harness around the model',
    body:
      'Agents need tools, permissions, sandboxes and a place to stop and ask. I build the workspaces, tools, review steps and board that let agents keep working after the browser closes.',
    evidence: { label: 'The Anyway portal, where this site was built', href: '#case-harness' },
  },
  {
    title: 'Own it in production',
    body:
      'I ship behind a draft or dry run mode first, watch logs and errors after release, and explain to the team what the agent does and where it stops.',
    evidence: { label: 'Email responder: demo mode and live mode', href: '#case-email' },
  },
];
