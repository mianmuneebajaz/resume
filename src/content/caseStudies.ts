import type { CaseStudy } from './types';

// Every fact here must trace to research/content-sources.md.
// Anything Muneeb has not confirmed is listed in research/claims-to-confirm.md.

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-email',
    index: '01',
    title: 'Automated email responder',
    context: 'Product query inbox',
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
      'Grounding: prices in a reply come from the catalog lookup, so the model writes the sentence but does not supply the number.',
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
    index: '02',
    title: 'Shuttle Health rule engine',
    context: 'Healthcare order workflow',
    summary:
      'Support staff write rules. Orders show up as colour coded cards, so support agents see what needs action and act on it.',
    problem:
      'Shuttle Health digitizes documentation, communication and workflow between providers, suppliers and patients. Support agents work through orders and need to see which ones need action, and why, without opening each one.',
    constraints: [
      'The people who know what makes an order urgent are support staff, not engineers. They need to change the rules without a deploy.',
      'Healthcare data: patient information has to stay inside the platform\'s PHI and logging rules.',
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
        ['agents'],
      ],
      nodes: [
        { id: 'staff', label: 'Support staff', note: 'write and edit rules', kind: 'human' },
        { id: 'rules', label: 'Rule set', kind: 'store' },
        { id: 'orders', label: 'Orders', kind: 'input' },
        { id: 'engine', label: 'Rule engine', note: 'evaluates each order', kind: 'tool' },
        { id: 'cards', label: 'Coloured cards', note: 'one per order', kind: 'output' },
        { id: 'agents', label: 'Support agents act', kind: 'human' },
      ],
      edges: [
        { from: 'staff', to: 'rules' },
        { from: 'rules', to: 'engine' },
        { from: 'orders', to: 'engine' },
        { from: 'engine', to: 'cards' },
        { from: 'cards', to: 'agents' },
      ],
    },
    quality: [
      'People stay in charge of the logic. Staff define the rules and support agents make the final call on each order.',
      'The colour on a card comes from a rule a person wrote, so anyone can trace why a card looks the way it does.',
      'Work happens inside the Shuttle Health platform and its PHI rules.',
    ],
    outcome:
      'Support agents work from cards that show which orders need action, and support staff change the rules behind those cards themselves.',
    decisions: [
      'Rules are data that staff edit, not code that engineers deploy. That moves the feedback loop to the people closest to the work.',
      'Colour is the interface. A support agent scanning a queue sees priority before reading a word.',
    ],
    stack: ['Shuttle Health platform', 'Laravel API', 'PostgreSQL', 'Web frontend'],
    repoNote: 'Private Shuttle Health repository. Described here, not linked.',
  },
  {
    id: 'case-voice',
    index: '03',
    title: 'Shuttle Health Voice Ops',
    context: 'AI patient follow up calls',
    summary:
      'An AI calling agent phones patients to collect their data, get a commitment to a deadline, and ask questions specific to each use case.',
    problem:
      'Some orders need information from the patient before they can move. Someone has to call, collect it, and agree on when the rest will arrive, and each use case needs different questions.',
    constraints: [
      'The caller talks to patients, so it handles personal health information and must stay inside the PHI rules.',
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
      'Questions are set per use case instead of improvised, so what the agent may ask is decided ahead of the call.',
      'Patient data is handled under the platform\'s PHI rules.',
    ],
    outcome:
      'Follow up calls run without a staff member dialling, and each call is built to end with the patient\'s data or a deadline the patient agreed to.',
    decisions: [
      'Ask for a commitment to a deadline, not only for the data. A patient who agrees to a date gives the team something to follow up on.',
      'Keep use case questions as configuration, so a new use case does not need a new agent.',
    ],
    stack: ['AI voice agent', 'Telephony', 'Shuttle Health platform'],
    repoNote: 'Private Shuttle Health repository. Described here, not linked.',
  },
  {
    id: 'case-harness',
    index: '04',
    title: 'The Anyway portal: an always-on agent harness',
    context: 'Agent infrastructure',
    summary:
      'A portal for an always-on box that runs Claude Code and Codex sessions in per-project containers, with a card board, MCP tools, knowledge bases and skills. This site was built by agents running on it.',
    problem:
      'Coding agents can work for long stretches, but a session tied to a laptop stops when the browser closes, agents on one machine can reach that machine\'s keys, and their output still needs review before it merges.',
    constraints: [
      'Agents must not see SSH keys or the Docker socket.',
      'Sessions have to survive a closed browser and a container restart.',
      'Work goes through review before it merges, the same as a teammate\'s.',
      'Sessions can hit a usage limit mid task.',
    ],
    built: [
      'One long-lived Docker container per project, with repos cloned under /work and no host mounts.',
      'A runner in each container that drives Claude Code through the Agent SDK. Events are stored in Postgres and replay from the last sequence number.',
      'A board: a card gets a fresh git worktree per repo, the agent works, the runner pushes the branch and the portal opens the pull request.',
      'An agentbox MCP server with knowledge base, board, schedule and notification tools. kb_note refuses text that looks like a token or contains a project env value.',
      'Knowledge bases as markdown in git. Pages cite code as repo@commit:path, and a script finds stale pages from those citations without spending tokens.',
      'At a usage limit a session pauses, waits for the limit to reset and resumes on its own, and the card says when.',
      'For Shuttle Health, five agents on one board (BA, Analyst, Developer, Code Review and QA) plus a PHI check that scans added lines before code review.',
      'A Chrome extension that turns any page into a backlog card, a session or an idea.',
    ],
    architecture: {
      caption: 'The Anyway portal. The browser talks only to the portal. Agents run in project containers and reach the portal through MCP tools.',
      rows: [
        ['browser', 'portal', 'db'],
        ['board', 'runner', 'mcp'],
        ['container', 'review', 'pr'],
      ],
      nodes: [
        { id: 'browser', label: 'Browser or PWA', note: 'over Tailscale', kind: 'input' },
        { id: 'portal', label: 'Portal API', note: 'Fastify', kind: 'tool' },
        { id: 'db', label: 'Postgres', note: 'events, cards', kind: 'store' },
        { id: 'board', label: 'Card board', kind: 'human' },
        { id: 'runner', label: 'Runner', note: 'Agent SDK', kind: 'model' },
        { id: 'mcp', label: 'agentbox MCP', note: 'kb, board, schedules', kind: 'tool' },
        { id: 'container', label: 'Project container', note: 'worktree per card', kind: 'store' },
        { id: 'review', label: 'Code Review and QA', note: 'PHI check first', kind: 'guard' },
        { id: 'pr', label: 'Pull request', kind: 'output' },
      ],
      edges: [
        { from: 'browser', to: 'portal' },
        { from: 'portal', to: 'db' },
        { from: 'board', to: 'runner' },
        { from: 'runner', to: 'mcp' },
        { from: 'runner', to: 'container' },
        { from: 'container', to: 'review' },
        { from: 'review', to: 'pr' },
      ],
    },
    quality: [
      'Isolation: every published port binds to 127.0.0.1, Tailscale is the only way in, only the API talks to Docker through a socket proxy, and containers reach GitHub through an agent socket without seeing the key.',
      'Env files are encrypted with AES-256-GCM.',
      'An evaluation set of eight sample cards, each with what a good run looks like, for the Shuttle Health agents.',
      'A PHI check agent that approves a change to Code Review or sends it back to the Developer.',
      'End to end scripts that run a fake agent through usage limits and schedules without spending tokens.',
      'Every card stops in Review for a person before anything merges.',
    ],
    outcome:
      'Agents run cards from backlog to pull request while the browser is closed, and every card stops for a person before merge.',
    decisions: [
      'One container per project, not per session, so repos and caches persist and a session can resume after a restart.',
      'Separate Shuttle Health agents instead of editing the shared defaults, because agents are global and project wording would leak into every other project.',
      'Procedures live in skills that load only when used. Prompts keep one line per work type.',
      'Measure fixed prompt cost per card. In the original three-agent Shuttle Health design it was estimated at about 6,100 tokens across three sessions, counted as characters divided by 4, and the larger cost turned out to be the repo rule files each session imports.',
      'The PHI check runs on a small, fast model with about 530 tokens of fixed context, and Code Review still runs the full check on a larger model.',
    ],
    stack: [
      'TypeScript',
      'Fastify',
      'Drizzle and Postgres',
      'React, Vite, Chakra UI',
      'Docker and dockerode',
      'Claude Agent SDK',
      'MCP',
      'Tailscale',
    ],
    repoNote: 'Private repository. Described here, not linked.',
  },
];
