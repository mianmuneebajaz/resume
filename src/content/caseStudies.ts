import type { CaseStudy } from './types';

// Every fact here must trace to research/content-sources.md.
// Anything Muneeb has not confirmed is listed in research/claims-to-confirm.md.

export const caseStudies: CaseStudy[] = [
  {
    id: 'case-email',
    word: 'emails',
    lead: 'Puts your product data to work',
    plain:
      "Built for a business with a catalog of about 100,000 products. When a customer emails to ask what something costs, the AI finds the products, checks today's prices and drafts the reply. The same lookup can connect to Claude or Codex, so your team and customers can ask your data questions in plain words.",
    steps: [
      'A customer emails to ask what two products cost.',
      "The AI finds both among 100,000 products and drafts a reply with today's prices.",
      'The team checks the draft, or lets replies send on their own once they trust them.',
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
      'Customers get the right prices without anyone searching the catalog, and your data answers questions wherever people ask them.',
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
    lead: 'Gives new support staff what the veterans know',
    plain:
      'Experienced support staff know which orders spell trouble. New hires do not. The team writes that know-how down as simple rules, such as "payment failed means red", and the system checks every order against them the moment it arrives. People decide the rules, and the system applies them to every order.',
    steps: [
      'A new order arrives in a queue of hundreds.',
      'The rules the team wrote check it at once and give it a colour.',
      'Anyone, even on their first day, sees which orders to act on first.',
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
      'New staff work like veterans from day one, every order is checked as it lands, and the team changes the rules when the business changes.',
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
    lead: 'Rebuilds the support team around AI calls',
    plain:
      'Follow up calls take up a support team. Here an AI caller does them. When an order waits on a patient, it phones them, asks the questions set for that case and agrees on a date for anything still missing. Staff move from dialling to handling the cases that need a person.',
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
      'Routine calls happen without anyone dialling, and the support team spends its time on the conversations that need a person.',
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
      'Tasks get done while nobody is watching, and nothing goes live until a person has checked it.',
    decisions: [
      'A workspace belongs to the project, not to one session, so a new session picks up where the last one stopped.',
      'Each project keeps its own instructions, so one project\'s rules do not leak into another.',
      'Procedures live in reusable skills, so a team writes a process down once and every project can use it.',
      'A card ends in a pull request and a person, never in a direct merge.',
    ],
    repoNote: 'Private repository. Described here, not linked.',
  },
];
