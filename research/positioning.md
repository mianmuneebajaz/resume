# Positioning: full stack engineer who deploys AI into businesses

Research date: 2026-12-04. Job posting evidence is in [job-postings.md](job-postings.md), numbered #1 to #15 there. Design choices are in [design.md](design.md).

## The question the site answers

"When AI writes and validates the code, what does an experienced full stack engineer add?" (card #93, user's own words in the ticket).

The postings answer it for us. None of the fifteen asks for someone who types code fast. They ask for:

1. Scoping an ambiguous business problem into a workflow with success criteria: OpenAI FDE #7, Cohere #10, Scale #11, Google Senior FDE #2 ("leading technical discovery sessions"), Meta ATA #4 ("discover pain points, prototype solutions").
2. Evals that define "correct": 12 of 15 postings. Anthropic #9 wants eval suites "that become the customer's acceptance criteria".
3. Tools, MCP servers and the harness around a model: Google #1 and #2, Anthropic #9 ("MCP servers for common business systems"), Scale #11.
4. Production ownership: tracing, guardrails, deployment and customer communication: Google #1, Decagon #13, Cohere #10, OpenAI #7.

Paraform (https://www.paraform.com/insights/forward-deployed-ai-engineer, 2026-05-14) states the difference from classic engineering plainly: model outputs are non-deterministic, so debugging means evaluation and observability, not fixing one line.

So the site argues four things an engineer adds, in this order, each with a case study as evidence:

| What the engineer adds | Posting language | Evidence on the site |
|---|---|---|
| Find the work worth automating | "translate ambiguous business problems into agentic workflows" (#10, #11) | Rule engine: support staff own the rules |
| Decide what correct means | "evaluation pipelines", "acceptance criteria" (#1, #9) | The Anyway portal: sample cards as an eval set, checks before review |
| Build the harness | "MCP servers", "tool-use systems" (#4, #9) | The Anyway portal: workspace per project, knowledge bases, board |
| Own it in production | "observability", "guardrails", "production rollout" (#1, #7, #13) | Email responder: demo mode and live mode; Shuttle Watch monitoring app |

## Headline, pitch and narrative chosen

- Role line: **Forward Deployed AI Engineer.** Google uses "Forward Deployed Engineer, Applied AI" and calls the person "the Agent Engineer" (#1). OpenAI, Cohere, Scale, Palantir and Decagon use "forward deployed" (#7, #10, #11, #13, #15). "AI Engineer" alone is broad and is used for research-leaning roles too. "Forward deployed" says the engineer goes to the customer, which is the part Muneeb wants to sell. It also reads well for Meta, whose Agent Transformation Accelerator roles do the same work inside Meta with domain experts (#4, #5).
- Headline (H1): "I learn how a business works, then build the AI agents that do part of that work." It names the two halves recruiters look for, discovery and building, in plain words. It avoids claims about scale or results we cannot source.
- One line pitch: "Full stack engineer turned AI engineer. I sit with the people who run a workflow, find the steps where an agent helps, and build the agents, harnesses, tool servers and evals that keep it reliable in production."
- Narrative: seven to eight years of moving closer to the user (.NET desktop software, React front end, full stack at Shuttle Health since 2019, AI projects since the LLM wave). The AI work is not a pivot away from full stack. It is full stack plus the eval and harness work the postings ask for. Full stack is still named because Google #1, OpenAI #7, Cohere #10 and Sierra #14 ask for it.

### Alternatives considered

- "AI Engineer": rejected as the main title because it says nothing about customer work, and the user asked to be seen as someone who brings AI into companies.
- "Agent Engineer": strong match to Google #1 and Sierra #14, used in the copy and in the capability map. Kept out of the H1 because recruiters search "forward deployed" and "AI engineer" more than "agent engineer" today.
- "Applied AI Engineer": matches OpenAI #8, Anthropic #9 and Scale #12. Kept out of the title so the page does not stack three role names. Muneeb can swap the role line in `src/content/profile.ts` if he prefers it.

## Gaps against the postings

These are honest gaps between Muneeb's real projects and what the postings stress. The proposals in [proposed-case-studies.md](proposed-case-studies.md) close them. None of them is on the site.

1. Python. Most postings pair Python with TypeScript (#2, #3, #8, #9, #12, #15). His public work is TypeScript, C# and Swift.
2. Quantified evals. LLM-as-judge, golden datasets and regression suites are named by Meta #4 and Scale #11. The Anyway portal has a set of sample cards used as an eval set, but no scored eval pipeline is documented.
3. Tracing and cost metrics. Google #1 and #2 ask for tracing across services and token and cost metrics. The Anyway portal keeps a log of each session, which is a start.
4. RAG and retrieval. Named by seven postings. The email responder grounds replies in catalog lookups, which is retrieval, but no vector search is documented.
5. Written outcomes. No case study has a sourced metric yet. See [claims-to-confirm.md](claims-to-confirm.md).

## Interview preparation notes

From the loop research (section 3 of job-postings.md): decomposition rounds, coding that changes mid-round, LLM system design with eval design, and a project deep dive. Each case study on the site ends with "Decisions and tradeoffs" so it can be told in a deep dive. Practise each one as: the problem in one sentence, who used it, the constraint that shaped it, the design, how quality was checked, what failed and what you changed.
