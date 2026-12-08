import type { CaseStudy } from './types';

// Every fact here must trace to research/content-sources.md.
// Anything Muneeb has not confirmed is listed in research/claims-to-confirm.md.

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-email',
    word: 'emails',
    lead: 'Answers customer price questions',
    plain:
      "When a customer emails to ask what something costs, the AI finds the product in a catalog of about 100,000 items, checks today's price and writes the reply. The team reads the drafts first and switches on sending once they trust them.",
    steps: [
      'A customer emails to ask what two products cost.',
      "The AI finds both in a catalog of 100,000 products and writes a reply with today's prices.",
      'The team reads the draft, or lets it send on its own once they trust it.',
    ],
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
    word: 'orders',
    lead: 'Shows which orders need attention',
    plain:
      'Support staff write simple rules, such as "payment failed means red". Every order shows up as a coloured card, so the team sees what needs attention first without opening each order.',
    steps: [
      'Hundreds of orders wait in one long queue.',
      'Rules the support staff wrote give each order a colour.',
      'The team sees at a glance which orders to act on first.',
    ],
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
    word: 'calls',
    lead: "Phones patients so staff don't have to",
    plain:
      'When an order is stuck waiting on a patient, an AI caller phones them, asks the questions for that case and agrees on a date for anything still missing. Nobody on the team has to dial.',
    steps: [
      'An order is stuck until the patient sends a few details.',
      'An AI caller phones the patient and asks the questions for that case.',
      'The call ends with the details, or a date the patient agreed to.',
    ],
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
    word: 'code',
    lead: "Lets AI work on tasks while you're away",
    plain:
      'A home base for AI coding helpers. You put a task on a board, the AI works on it in its own space even when your laptop is closed, and a person reviews the result before it goes live. AI assistants can connect to it to read and update the board.',
    steps: [
      'A task goes on the board.',
      'The AI works on it in its own space, even with the laptop closed.',
      'A person reviews the change before it goes live.',
    ],
    title: 'The Anyway portal',
    summary:
      'A portal for an always-on machine that runs coding agent sessions per project, with a card board, knowledge bases and skills. Agents running on it built this site.',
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
      'Each project\'s agents see only that project\'s workspace.',
    ],
    outcome:
      'Agents run cards from backlog to pull request while the browser is closed, and every card stops for a person before merge.',
    decisions: [
      'A workspace belongs to the project, not to one session, so a new session picks up where the last one stopped.',
      'Each project keeps its own instructions, so one project\'s rules do not leak into another.',
      'Procedures live in reusable skills, so a team writes a process down once and every project can use it.',
      'A card ends in a pull request and a person, never in a direct merge.',
    ],
    repoNote: 'Private repository. Described here, not linked.',
  },
];
