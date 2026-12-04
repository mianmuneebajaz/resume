# Content source map

Every factual claim on the built site, and where it came from. Positioning statements (how Muneeb works, what an engineer adds) are opinion copy and are marked "positioning". Claims marked "inferred" restate a source in other words or draw a direct consequence from it. Muneeb must confirm those, and they are repeated in [claims-to-confirm.md](claims-to-confirm.md).

## Source keys

| Key | Source |
|---|---|
| T | Card #93 ticket text, "Real AI work Muneeb described" and "Career arc", and the user's own message (card context `requirements`) |
| OS | The old site, `resume@22e2bf3:docs/index.html` on the `site` branch |
| MR | `resume@00b8583:README.md` on `master` |
| ABP | `agent-box-portal@27898eb:README.md` (private) |
| SHA | Agent setup README for one employer project (private, not named here) |
| AC | `anyway-chrome@30e52dd:README.md` (private) |
| SW | `shuttle-watch@9ada1a0:README.md` (private) |
| PA | `pr-autopilot` README (private), read 2026-12-04 |
| TW | `twentea@b14fff2:README.md` (public) |
| GH | `gh repo list mianmuneebajaz` on 2026-12-04 (visibility of each repo) |
| CHK | Checks run on 2026-12-04: `curl` and a browser against each link |

## Hero and metadata

| Claim | Source |
|---|---|
| Name Muneeb Ajaz, alternate name Muhammad Muneeb Ajaz | OS (title, JSON-LD) |
| Role "Forward Deployed AI Engineer" | positioning, chosen in [positioning.md](positioning.md) from T |
| "Full stack engineer turned AI engineer" | T, career arc |
| Location Lahore, Pakistan | OS |
| Email mianmuneebajaz@gmail.com | OS |
| LinkedIn https://www.linkedin.com/in/muneebajaz/ | OS. MR uses /in/mianmuneebajaz/. Both return a LinkedIn redirect then the sign-in wall to a logged-out client (CHK), so the site keeps the old site's URL |
| GitHub https://github.com/mianmuneebajaz | OS, returns 200 (CHK) |
| JSON-LD alumniOf Superior University | OS |
| JSON-LD credential Certified .NET Specialist, EVS Lahore | OS, T |
| JSON-LD worksFor Shuttle Health | OS ("2019 - Present"), T ("Shuttle Health since 2019") |
| Hero graph nodes: inbox, orders, patient calls, catalog tool, rule engine, MCP server | T (the four projects, MCP servers) |

## "What does an engineer add" section

| Claim | Source |
|---|---|
| The four points and their wording | positioning, from T and [job-postings.md](job-postings.md) |
| "Agents keep working after the browser closes" | ABP ("keep going after the browser closes") |
| Evidence links point to the case studies below | site structure |

## Capability map

| Item | Source |
|---|---|
| Claude Code and Codex sessions in a workspace per project | ABP |
| Card boards that take work from backlog to a reviewed pull request | ABP |
| Worktree per task, branch and pull request at the end | ABP |
| Sessions that pause at a usage limit and resume on their own | ABP |
| MCP servers for knowledge bases, boards and notifications | ABP, T ("MCP servers") |
| Catalog lookup tools that ground answers in live data | T ("grounded in current prices from a catalog"), inferred that it is a tool |
| Tools that refuse secrets and token-like text | ABP |
| Browser extension that sends work to the agent box | AC |
| Sample cards as an evaluation set for agent prompts | SHA |
| Data checks on every change before code review | SHA |
| Draft-only and dry run modes before live sending | T (demo mode drafts, live mode sends), PA (dry run on by default) |
| Evidence rules: every claim cites a file, line or command | SHA |
| Rules that support staff write and change themselves | T (rule engine: support staff define rules). "Change themselves" inferred |
| Order queues as colour coded cards that support agents act on | T |
| Patient follow up calls with questions set per use case | T (use case specific questions) |
| Mapping a team's ticket and release process onto agents | SHA |
| TypeScript, Node.js, React, Angular, .NET | T, OS |
| PostgreSQL | T |
| Docker | OS |
| AWS (ECS, CloudWatch, SSO) | OS (AWS skills), SW |
| Monitoring: logs, alarms, Sentry issues, deploys | SW |
| Healthcare data rules (HIPAA, PHI logging) | OS (HIPAA Compliance) |

## Agent run demo

| Claim | Source |
|---|---|
| Flow: classify, decide whether to reply, look up prices, draft, hold the send in demo mode | T (email responder, demo vs live) |
| Price check guard step | T, technical notes ("a guard check") suggested it for the demo. Labelled illustrative on the page |
| Email, products, SKUs, prices, tool names | made up for the demo, labelled as such on the page |

## Case study 01: email responder

| Claim | Source |
|---|---|
| Classifies inbound product query emails | T |
| Decides whether to respond | T |
| Drafts replies grounded in current prices | T |
| Catalog of about 100,000 products | T |
| Demo mode drafts only, live mode sends | T |
| Price lookup is a tool call, not catalog in the prompt | inferred |
| Classification runs before drafting | inferred from T's order |
| A wrong price in a sent email is costly; team must trust drafts first | inferred (constraint framing) |
| Stack: LLM classification and drafting, catalog lookup, inbox integration | inferred from T |

## Case study 02: order rule engine

The site does not name the employer for this project, and neither does this map.

| Claim | Source |
|---|---|
| Support staff define rules | T |
| Orders render as colour coded cards that support agents act on | T |
| Card colour comes from the rules an order matches | inferred |
| Staff change rules without a deploy | inferred |
| Orders carry personal data; rules run inside the platform | inferred |
| Stack: web app, rules stored as editable data, order database | inferred from T |

## Case study 03: Voice Ops

The site does not name the employer for this project, and neither does this map.

| Claim | Source |
|---|---|
| AI calling follow ups that phone patients | T |
| Collect patient data, get a commitment to a deadline, ask use case specific questions | T |
| Questions set per use case as configuration | inferred |
| Health data rules apply | inferred from "patients" in T |
| Stack: AI voice agent, telephony, per use case question sets | inferred from T |

## Case study 04: the Anyway portal

Described by features only. No architecture, framework, database, network, security scheme, model choice or prompt detail appears on the site or here.

| Claim | Source |
|---|---|
| Name "Anyway" | ABP title, T ("called anyway by the user") |
| Portal for an always-on machine running Claude Code and Codex sessions per project | ABP, T |
| Card board, tool servers, knowledge bases, skills | T, ABP |
| This site was built by agents running on it | T ("the agent harness this card runs in") |
| Workspace per project, so one project's agents cannot touch another | ABP |
| Sessions keep running after the browser closes and resume after a restart | ABP |
| Card moves from backlog through build, checks and review to a branch and pull request | ABP |
| Tools for knowledge bases, the board, schedules and notifications | ABP |
| Knowledge bases cite the code they describe, so stale pages can be found | ABP |
| Skills load only when a task calls for them | ABP, SHA |
| At a usage limit a session pauses, waits for the reset and resumes on its own, and the card says when | ABP |
| Browser extension creates a card, session or idea from any page | AC |
| Every card stops in Review for a person | SHA |
| Checks before review can send a change back | SHA |
| Sample cards with a description of a good run | SHA |
| End to end tests with a stand-in agent, no model calls | ABP |
| Secrets stay out of agents' reach; tools refuse credential-like text | ABP |
| One workspace per project, not per session | ABP |
| Agents set up per project instead of editing shared defaults | SHA |

## Experience and education

| Claim | Source |
|---|---|
| More than seven years | T ("about 7 to 8 years") |
| Order: .NET, React front end, full stack, AI | T |
| Windows Forms pharmacy system: barcode POS, role based access, QR receipts, accounting reports | OS (Shifa Pharmacy) |
| Accounting system for a dyeing business on a central office server | OS (Al-Haram Dyeing) |
| C#, ASP.NET, SQL Server | OS skills list |
| React single page apps for client products | T (React front end), "for client products" inferred from OS project list |
| Shuttle Health 2019 to now, full stack across API, web app and cloud | T, OS. Job title "Full stack engineer" inferred |
| TypeScript, Node.js, Angular, PostgreSQL | T |
| AWS at Shuttle Health | OS (AWS skills), SW |
| AI projects since the LLM wave | T |
| Shuttle Watch desktop app (service health, logs, error reports, alarms and deploys on one screen), listed under the Shuttle Health entry, not under AI work | SW |
| Learning Upgrade, link and description | OS, link returns 200 (CHK) |
| Gilgit-Baltistan tourism system, link | OS, link returns 200 (CHK) |
| ZipClass, GSE Lingo, Shifa Pharmacy descriptions | OS. ZipClass and GSE Lingo domains no longer resolve (CHK), so they are listed without links |
| twentea: free, open source eye-break app for macOS and Windows; Swift and .NET | TW, public per GH |
| Superior University, BS Computer Science, April 2015 to December 2019 | OS, T |
| EVS Lahore, Certified .NET Specialist, February 2019 to August 2019 | OS, T |

## Removed from the old site

- Phone number (decision in card context).
- The ".NET specialist" bio, the skills grid, the Core Expertise list and the tag cloud (T scope 2).
- "AWS Certified Solutions Architect" from the old Core Expertise list. No source confirms the certification, so it is not on the new site. Listed in claims-to-confirm.
- FireStreetPizza and WWW Gaming. FireStreetPizza's domain no longer resolves (CHK). WWW Gaming was dropped to keep the list short.
