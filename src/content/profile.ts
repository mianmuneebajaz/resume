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
    'Muneeb Ajaz (Mian Muneeb Ajaz) is an applied AI engineering lead and AI solutions architect. He builds AI that takes repetitive work off business teams, such as answering product emails, checking orders and calling patients for missing details, with a person in charge of the decisions that matter.',
  knowsAbout: [
    'Enterprise AI transformation',
    'Intelligent automation',
    'AI enablement',
    'AI agents',
    'AI coding agents',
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
      'A company knows its own process but rarely knows which parts AI can take on. I learn the work from the people who do it, then pick the steps where the input is messy but the decision is the same each time.',
  },
  {
    title: 'Decide what "correct" means before shipping',
    body:
      'AI that writes an email or a change to an order still needs someone to say what a right answer looks like. I turn that into checks the work must pass, and a person signs off before anything goes out.',
  },
  {
    title: 'Give the AI safe limits',
    body:
      'AI should only touch what its job needs. I decide which systems it can read, what it can change, and where it has to stop and ask a person.',
  },
  {
    title: 'Own it in production',
    body:
      'New AI starts in draft mode, where a person approves every action. I watch how it does after launch and explain to the team what it handles and where it hands over.',
  },
];
