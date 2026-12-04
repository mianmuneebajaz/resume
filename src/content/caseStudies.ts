import type { CaseStudy } from './types';

// Every fact here must trace to research/content-sources.md.
// Anything Muneeb has not confirmed is listed in research/claims-to-confirm.md.

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-email',
    title: 'Automated email responder',
    summary:
      'Reads inbound product questions, decides whether a reply is needed, and drafts one with current prices from a catalog of about 100,000 products.',
    problem:
      'Customers email questions about products. A useful reply needs the right product and its current price, and the catalog has about 100,000 products. Some emails need no reply at all.',
    constraints: [
      'A wrong price in a sent email is a promise the business may have to keep, so prices must come from the catalog, not from the model.',
      'Not every email is a product question. Replying to the wrong ones is worse than not replying.',
      'The team has to trust the drafts before anything goes out on its own.',
    ],
    built: [
      'A classifier that labels each inbound email and decides whether it should get a reply.',
      'A catalog lookup step that finds the products the email asks about and reads their current prices.',
      'A drafting step that writes the reply from those looked-up prices.',
      'Two modes. Demo mode drafts only. Live mode sends.',
    ],
    architecture: {
      caption: 'Email responder pipeline. The mode switch is the last step, so demo and live runs share every other step.',
      rows: [
        ['inbox', 'classify', 'decide'],
        ['catalog', 'draft', 'mode'],
        ['hold', 'send'],
      ],
      nodes: [
        { id: 'inbox', label: 'Inbound email', kind: 'input' },
        { id: 'classify', label: 'Classify', note: 'product query or not', kind: 'model' },
        { id: 'decide', label: 'Respond?', note: 'skip if no reply needed', kind: 'guard' },
        { id: 'catalog', label: 'Catalog lookup', note: '~100,000 products', kind: 'tool' },
        { id: 'draft', label: 'Draft reply', note: 'uses looked-up prices', kind: 'model' },
        { id: 'mode', label: 'Mode switch', kind: 'guard' },
        { id: 'hold', label: 'Demo: draft held', kind: 'human' },
        { id: 'send', label: 'Live: send', kind: 'output' },
      ],
      edges: [
        { from: 'inbox', to: 'classify' },
        { from: 'classify', to: 'decide' },
        { from: 'decide', to: 'catalog' },
        { from: 'catalog', to: 'draft' },
        { from: 'draft', to: 'mode' },
        { from: 'mode', to: 'hold', label: 'demo' },
        { from: 'mode', to: 'send', label: 'live' },
      ],
    },
    quality: [
      'Prices in a reply come from the catalog lookup, so the model writes the sentence but does not supply the number.',
      'An explicit "should we respond" decision before any drafting work.',
      'Demo mode lets a person read real drafts against real email before live mode is switched on.',
    ],
    outcome:
      'Product questions get a drafted answer with catalog prices, and the business chooses when to let it send. Moving from demo to live is a setting, not a rebuild.',
    decisions: [
      'Put the send decision behind a mode switch at the very end, so demo runs exercise the full pipeline.',
      'Keep price lookup as a tool call instead of putting the catalog in the prompt. 100,000 products do not fit, and prices change.',
      'Classify first and draft second, so the expensive step only runs on emails that need it.',
    ],
    stack: ['LLM classification and drafting', 'Product catalog lookup tool', 'Email inbox integration'],
  },
  {
    id: 'case-rule-engine',
    title: 'Order rule engine',
    summary:
      'Support staff write rules. Orders show up as colour coded cards, so support agents see what needs action and act on it.',
    problem:
      'Support agents work through a queue of orders and need to see which ones need action, and why, without opening each one.',
    constraints: [
      'The people who know what makes an order urgent are support staff, not engineers. They need to change the rules without a deploy.',
      'Orders carry personal data, so the rules and cards have to stay inside the platform\'s data rules.',
      'A card has to tell a support agent what to do, not only that something is wrong.',
    ],
    built: [
      'A rule engine where support staff define rules over order data.',
      'Order cards that take their colour from the rules each order matches.',
      'A view where support agents work the cards and act on each order.',
    ],
    architecture: {
      caption: 'Rule engine flow. Staff own the rules, the engine applies them, support agents act on the result.',
      rows: [
        ['staff', 'rules'],
        ['orders', 'engine', 'cards'],
        ['people'],
      ],
      nodes: [
        { id: 'staff', label: 'Support staff', note: 'write and edit rules', kind: 'human' },
        { id: 'rules', label: 'Rule set', kind: 'store' },
        { id: 'orders', label: 'Orders', kind: 'input' },
        { id: 'engine', label: 'Rule engine', note: 'evaluates each order', kind: 'tool' },
        { id: 'cards', label: 'Coloured cards', note: 'one per order', kind: 'output' },
        { id: 'people', label: 'Support agents act', kind: 'human' },
      ],
      edges: [
        { from: 'staff', to: 'rules' },
        { from: 'rules', to: 'engine' },
        { from: 'orders', to: 'engine' },
        { from: 'engine', to: 'cards' },
        { from: 'cards', to: 'people' },
      ],
    },
    quality: [
      'People stay in charge of the logic. Staff define the rules and support agents make the final call on each order.',
      'The colour on a card comes from a rule a person wrote, so anyone can trace why a card looks the way it does.',
      'Rules run inside the platform, so order data never leaves it.',
    ],
    outcome:
      'Support agents work from cards that show which orders need action, and support staff change the rules behind those cards themselves.',
    decisions: [
      'Rules are data that staff edit, not code that engineers deploy. That moves the feedback loop to the people closest to the work.',
      'Colour carries the priority, so a support agent scanning a queue sees it before reading a word.',
    ],
    stack: ['Web app', 'Rules stored as editable data', 'Order database'],
    repoNote: 'Private repository. Described here, not linked.',
  },
  {
    id: 'case-voice',
    title: 'Voice Ops',
    summary:
      'An AI calling agent phones patients to collect their data, get a commitment to a deadline, and ask the questions set for each use case.',
    problem:
      'Some orders need information from the patient before they can move. Someone has to call, collect it, and agree on when the rest will arrive, and each use case needs different questions.',
    constraints: [
      'The caller talks to patients, so it handles personal health information and must follow health data rules.',
      'Each use case asks different questions, so the questions are set per use case rather than fixed for every call.',
      'A call only helps if it ends with something concrete: the data, or a date the patient agreed to.',
    ],
    built: [
      'Follow up calls placed by an AI voice agent.',
      'A call goal per use case: collect the patient\'s data, ask that use case\'s questions, and get a commitment to a deadline.',
    ],
    architecture: {
      caption: 'Voice Ops call. The use case decides the questions, the call returns data and a committed deadline.',
      rows: [
        ['order', 'usecase'],
        ['call', 'patient'],
        ['data', 'deadline'],
      ],
      nodes: [
        { id: 'order', label: 'Order needs follow up', kind: 'input' },
        { id: 'usecase', label: 'Use case questions', kind: 'store' },
        { id: 'call', label: 'AI voice agent', note: 'places the call', kind: 'model' },
        { id: 'patient', label: 'Patient', kind: 'human' },
        { id: 'data', label: 'Collected data', kind: 'output' },
        { id: 'deadline', label: 'Committed deadline', kind: 'output' },
      ],
      edges: [
        { from: 'order', to: 'call' },
        { from: 'usecase', to: 'call' },
        { from: 'call', to: 'patient', label: 'phone' },
        { from: 'call', to: 'data' },
        { from: 'call', to: 'deadline' },
      ],
    },
    quality: [
      'Every call has a defined finish line: the data collected and a deadline the patient agreed to.',
      'Questions are set per use case instead of improvised, so what the voice agent may ask is decided before the call.',
      'Patient data is handled under health data rules.',
    ],
    outcome:
      'Follow up calls run without a staff member dialling, and each call is built to end with the patient\'s data or a deadline the patient agreed to.',
    decisions: [
      'Ask for a commitment to a deadline, not only for the data. A patient who agrees to a date gives the team something to follow up on.',
      'Keep use case questions as configuration, so a new use case does not need a new voice agent.',
    ],
    stack: ['AI voice agent', 'Telephony', 'Per use case question sets'],
    repoNote: 'Private repository. Described here, not linked.',
  },
  {
    id: 'case-harness',
    title: 'The Anyway portal: an always-on agent harness',
    summary:
      'A portal for an always-on machine that runs Claude Code and Codex sessions per project, with a card board, tool servers, knowledge bases and skills. Agents running on it built this site.',
    problem:
      'Coding agents can work for long stretches, but a session tied to a laptop stops when the browser closes, an agent with broad access can reach things it should not, and its output still needs review before it merges.',
    constraints: [
      'Agents get the access their project needs and nothing more.',
      'Sessions have to survive a closed browser and a restart.',
      'Work goes through review before it merges, the same as a teammate\'s.',
      'Sessions can hit a usage limit mid task.',
    ],
    built: [
      'A workspace per project with its own repos, so agents on one project cannot touch another.',
      'Sessions that keep running after the browser closes and pick up where they stopped after a restart, so long tasks finish without anyone watching.',
      'A card board. Each card moves from backlog through build, checks and review, and ends as a branch and a pull request for a person to read.',
      'Tools that let agents read and write knowledge bases, update the board, schedule follow ups and notify the owner.',
      'Knowledge bases that cite the code they describe, so out of date pages can be found and fixed.',
      'Skills, which are written procedures an agent loads only when a task calls for them.',
      'At a usage limit a session pauses, waits for the limit to reset and resumes on its own, and the card says when.',
      'A browser extension that turns any page into a backlog card, a session or an idea.',
    ],
    quality: [
      'Every card stops in Review for a person before anything merges.',
      'Checks run before review and can send a change back for another pass.',
      'Sample cards, each with a description of a good run, test changes to how the agents work.',
      'End to end tests run a stand-in agent through usage limits and schedules, so the harness is tested without calling a model.',
      'Secrets stay out of agents\' reach, and the tools refuse to save text that looks like a credential.',
    ],
    outcome:
      'Agents run cards from backlog to pull request while the browser is closed, and every card stops for a person before merge.',
    decisions: [
      'One long-lived workspace per project, not per session, so repos and caches persist and a session can resume after a restart.',
      'Agents set up per project instead of editing the shared defaults, so one project\'s wording does not leak into another.',
      'Procedures live in skills that load only when used, so every session starts small.',
      'A card ends in a pull request and a person, never in a direct merge.',
    ],
    repoNote: 'Private repository. Described here, not linked.',
  },
];
