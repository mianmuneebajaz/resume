# Sources for every CV line

Every factual line in both CVs, and where it comes from on the `site` branch of this repository. Read a source with `git show origin/site:<path>`. Lines marked "pre-AI site" come from commit `2896296`, an earlier commit on the `site` branch whose content files hold longer sourced descriptions that were later trimmed. Read those with `git show 2896296:<path>`.

Each entry names the content file and the key inside it, then the row in `research/content-sources.md` (CS) and that row's source key (T, OS, ABP, SW, SHA, AC, TW and so on, defined at the top of CS).

Short names used below:

- profile: `src/content/profile.ts`
- experience: `src/content/experience.ts`
- caseStudies: `src/content/caseStudies.ts`, with the case id (`case-email`, `case-rule-engine`, `case-voice`, `case-harness`) and the field
- capabilities: `src/content/capabilities.ts`, with the group id
- CS: `research/content-sources.md`, with the section and row

## Shared lines, in both CVs

| CV line | Source |
|---|---|
| Name "Muneeb Ajaz" | profile `name`. CS "Hero and metadata", row "Name Muneeb Ajaz" (OS) |
| "Applied AI Engineering Lead" | profile `role` |
| Lahore, Pakistan | profile `location`. CS "Hero and metadata", row "Location" (OS) |
| mianmuneebajaz@gmail.com | profile `email`. CS "Hero and metadata", row "Email" (OS) |
| https://www.linkedin.com/in/muneebajaz/ | profile `linkedin`. CS "Hero and metadata", row "LinkedIn" (OS) |
| https://github.com/mianmuneebajaz | profile `github`. CS "Hero and metadata", row "GitHub" (OS, CHK) |
| https://mianmuneebajaz.com/ | profile `siteUrl` |
| 7+ years | CS "Experience and education", row "More than seven years" (T) |
| Full Stack Engineer, Shuttle Health, 2019 to present | experience `timeline[2]` (title "Full stack engineer at", org Shuttle Health, period "2019 to now"). CS "Experience and education", row "Shuttle Health 2019 to now" (T, OS; title inferred). CS "Hero and metadata", row "JSON-LD worksFor Shuttle Health" |
| Applied AI projects, 2023 to present, with no employer | experience `timeline[3]` (title "AI engineer", period "Since 2023", no org). CS "Experience and education", row "AI projects since the LLM wave" (T). CS case study 02 and 03 notes: "The site does not name the employer" |
| Full stack across the API, the web app and the AWS cloud, for a platform that digitizes documentation, communication and workflow between provider, supplier and patient | pre-AI site experience `timeline[2].body`. Current experience `timeline[2].body` ("A healthcare platform for providers, suppliers and patients"). CS "Experience and education", row "Shuttle Health 2019 to now, full stack across API, web app and cloud" (T, OS) |
| TypeScript, Node.js, Angular, PostgreSQL at Shuttle Health | experience `timeline[2].tags`. CS row "TypeScript, Node.js, Angular, PostgreSQL" (T) |
| AWS at Shuttle Health | experience `timeline[2].tags`. CS row "AWS at Shuttle Health" (OS, SW) |
| HIPAA healthcare data rules at Shuttle Health | experience `timeline[2].tags` ("HIPAA"). Pre-AI site experience `timeline[2].body` ("under healthcare data rules"). CS "Capability map", row "Healthcare data rules (HIPAA, PHI logging)" (OS) |
| Shuttle Watch: desktop app that puts service health, logs, error reports, alarms and deploys for every environment on one screen | pre-AI site experience `timeline[2].body`. CS "Experience and education", row "Shuttle Watch desktop app ... listed under the Shuttle Health entry" (SW) |
| Shuttle Watch uses AWS ECS, CloudWatch, SSO and Sentry | CS "Capability map", rows "AWS (ECS, CloudWatch, SSO)" (OS, SW) and "Monitoring: logs, alarms, Sentry issues, deploys" (SW) |
| .NET developer, then React front end | experience `timeline[0].title`, `timeline[1].title`. CS row "Order: .NET, React front end, full stack, AI" (T) |
| Windows Forms pharmacy system in C# and .NET with barcode point of sale, role based access, QR code receipts and accounting reports | pre-AI site experience `timeline[0].body` and `clientProjects` "Shifa Pharmacy". Current experience `clientProjects` "Shifa Pharmacy". CS row "Windows Forms pharmacy system: barcode POS, role based access, QR receipts, accounting reports" (OS) |
| Accounting system for a dyeing business served from a central server on the office network | pre-AI site experience `timeline[0].body`. CS row "Accounting system for a dyeing business on a central office server" (OS) |
| React single page apps for client products | experience `timeline[1].body`. CS row "React single page apps for client products" (T, inferred from OS) |
| Learning Upgrade, an upskilling platform for English, math and job skills | experience `clientProjects` "Learning Upgrade". CS row "Learning Upgrade, link and description" (OS) |
| Tourism site and management system for Gilgit-Baltistan | experience `clientProjects` "Visit Gilgit-Baltistan". CS row "Gilgit-Baltistan tourism system" (OS) |
| ZipClass, an exercise class platform; GSE Lingo, an online bingo game (software engineer CV only) | experience `clientProjects` "ZipClass", "GSE Lingo". CS row "ZipClass, GSE Lingo, Shifa Pharmacy descriptions" (OS) |
| Bachelor of Science, Computer Science, Superior University, April 2015 to December 2019 | experience `education[0]`. CS row "Superior University, BS Computer Science" (OS, T) |
| Certified .NET Specialist, EVS Lahore, February 2019 to August 2019 | experience `education[1]`. CS row "EVS Lahore, Certified .NET Specialist" (OS, T) |
| twentea: free, open source eye-break app for macOS and Windows, Swift on the Mac and .NET on Windows | experience `openSource` "twentea". Pre-AI site experience `openSource` (full description). CS row "twentea" (TW, GH) |
| Prayer Summary for Raycast: menu bar prayer times, merged into Raycast | experience `openSource` "Prayer Summary for Raycast" (links https://github.com/raycast/script-commands/pull/1013) |

## Skills lines, in both CVs

| CV line | Source |
|---|---|
| AI agents, AI coding agents, Model Context Protocol (MCP), guardrails, voice agents, workflow automation | profile `knowsAbout` |
| Claude, Codex | capabilities `tools` items ("Claude and Codex"). caseStudies `case-email.plain` |
| Tool use | caseStudies `case-email.decisions[1]` ("Keep price lookup as a tool call"). CS case study 01, row "Price lookup is a tool call" (inferred) |
| Evals as pass or fail checks (Applied AI CV only) | experience `timeline[3].tags` ("Evals"). capabilities `evals` outcome ("A clear pass or fail before anything reaches a customer") |
| Human review, draft and live modes | capabilities `evals` items ("Person approves", "Draft mode"). CS "Capability map", rows "Every card stops for a person before merge" (ABP) and "Draft-only and dry run modes before live sending" (T, PA) |
| Discovery: team interviews, process mapping, rules staff own, call scripts (Applied AI CV only) | capabilities `discovery` items |
| TypeScript, JavaScript, Node.js, React, Angular, C#, .NET, ASP.NET, Windows Forms | capabilities `production` items. experience `timeline[0..2].tags`. CS rows "TypeScript, Node.js, React, Angular, .NET" (T, OS) and "C#, ASP.NET, SQL Server" (OS) |
| Swift | pre-AI site experience `openSource` twentea ("Swift on the Mac"). CS row "twentea" (TW) |
| PostgreSQL, SQL Server, Docker, Sentry | capabilities `production` items. experience `timeline[0].tags`. CS rows "PostgreSQL" (T), "Docker" (OS), "C#, ASP.NET, SQL Server" (OS), "Monitoring" (SW) |
| AWS (ECS, CloudWatch, SSO) | CS "Capability map", row "AWS (ECS, CloudWatch, SSO)" (OS, SW) |
| HIPAA, PHI logging rules | capabilities `production` items ("HIPAA"). CS "Capability map", row "Healthcare data rules (HIPAA, PHI logging)" (OS) |

## Applied AI CV

### Summary

| CV line | Source |
|---|---|
| Applied AI Engineering Lead with 7+ years, building AI systems since 2023 on a full stack base at Shuttle Health since 2019 | profile `role`. experience `timeline[2]`, `timeline[3]`. CS rows "More than seven years" (T), "Full stack engineer turned AI engineer" (T) |
| Email responder that grounds replies in live prices from a catalog of about 100,000 products | caseStudies `case-email.summary`. CS case study 01, rows "Drafts replies grounded in current prices" and "Catalog of about 100,000 products" (T) |
| Order rule engine that support staff own | caseStudies `case-rule-engine.summary`. capabilities `discovery` ("Rules staff own"). CS case study 02, row "Support staff define rules" (T) |
| Voice Ops AI calls that follow up with patients under health data rules | caseStudies `case-voice.summary`, `case-voice.quality[2]`. CS case study 03, rows "AI calling follow ups that phone patients" (T) and "Health data rules apply" (inferred) |
| The Anyway portal, where coding agents take tasks from backlog to a reviewed pull request | caseStudies `case-harness.summary`, `case-harness.built[2]`. CS case study 04, row "Card moves from backlog through build, checks and review to a branch and pull request" (ABP) |
| Scopes the work with the people who do it | profile `pitch` ("I sit with the people who do the work"). profile `contributions[0]`. capabilities `discovery` |
| Gives the AI only the access its job needs | profile `contributions[2]` ("It reads and changes only what its job needs"). caseStudies `case-harness.constraints[0]` |
| Puts checks and human review before anything ships | profile `contributions[1]` ("The work must pass checks, and a person signs off"). capabilities `evals` |
| Owns the system in production from draft mode to live | profile `contributions[3]` ("Draft mode first, then I watch it live and brief the team") |

### Automated email responder

| CV line | Source |
|---|---|
| Built an email responder that classifies inbound product questions, decides whether each email needs a reply, and drafts the reply with current prices from a catalog of about 100,000 products | caseStudies `case-email.summary`, `case-email.built[0..2]`. CS case study 01, rows "Classifies inbound product query emails", "Decides whether to respond", "Drafts replies grounded in current prices", "Catalog of about 100,000 products" (T) |
| Grounded every price in live catalog data through a lookup tool call instead of the prompt, so the model writes the sentence but never supplies the number, and changing prices stay correct | caseStudies `case-email.quality[0]`, `case-email.decisions[1]`, `case-email.constraints[0]`. CS case study 01, row "Price lookup is a tool call, not catalog in the prompt" (inferred). CS "Capability map", row "Catalog lookup tools that ground answers in live data" (T) |
| Ordered the pipeline as classify, decide, look up, draft, so the expensive drafting step runs only on emails that need it | caseStudies `case-email.decisions[2]`, `case-email.quality[1]`. CS case study 01, row "Classification runs before drafting" (inferred from T). CS "Agent run demo", row "Flow: classify, decide whether to reply, look up prices, draft" (T) |
| Designed demo and live modes with the send decision at the very end, so the team reviews real drafts against real email through the full pipeline before live sending is switched on | caseStudies `case-email.built[3]`, `case-email.decisions[0]`, `case-email.quality[2]`. CS case study 01, row "Demo mode drafts only, live mode sends" (T) |
| Made the same catalog lookup available to Claude or Codex, so the team and customers can ask questions of the product data in plain words | caseStudies `case-email.plain` ("The same lookup can connect to Claude or Codex, so your team and customers can ask your data questions in plain words") |

### Order rule engine

| CV line | Source |
|---|---|
| Built an order rule engine with support staff, who write the rules that flag orders, so the people closest to the work change the logic without an engineering deploy | caseStudies `case-rule-engine.built[0]`, `case-rule-engine.constraints[0]`, `case-rule-engine.decisions[0]`. CS case study 02, rows "Support staff define rules" (T) and "Staff change rules without a deploy" (inferred) |
| Rendered the order queue as color coded cards whose color comes from the rules each order matches, so support agents see priority before reading a word and can trace why a card looks the way it does | caseStudies `case-rule-engine.built[1..2]`, `case-rule-engine.quality[1]`, `case-rule-engine.decisions[1]`. CS case study 02, rows "Orders render as colour coded cards that support agents act on" (T) and "Card colour comes from the rules an order matches" (inferred) |
| Kept rules running inside the platform, so order data and its personal data never leave it, and support agents make the final call on each order | caseStudies `case-rule-engine.quality[0]`, `case-rule-engine.quality[2]`, `case-rule-engine.constraints[1]`. CS case study 02, row "Orders carry personal data; rules run inside the platform" (inferred) |

### Voice Ops

| CV line | Source |
|---|---|
| Built Voice Ops, an AI voice agent that phones patients when an order waits on their details, asks the questions set for that use case, collects the data and gets a commitment to a deadline | caseStudies `case-voice.summary`, `case-voice.plain`, `case-voice.built`. CS case study 03, rows "AI calling follow ups that phone patients" and "Collect patient data, get a commitment to a deadline, ask use case specific questions" (T) |
| Defined a finish line for every call, the data collected or a date the patient agreed to, so each call gives the team something to follow up on | caseStudies `case-voice.quality[0]`, `case-voice.constraints[2]`, `case-voice.decisions[0]`. CS case study 03, row "Collect patient data, get a commitment to a deadline" (T) |
| Kept use case questions as configuration decided before the call, so a new use case needs no new voice agent, and handled patient data under health data rules | caseStudies `case-voice.decisions[1]`, `case-voice.quality[1..2]`. CS case study 03, rows "Questions set per use case as configuration" (inferred) and "Health data rules apply" (inferred) |

### The Anyway portal

| CV line | Source |
|---|---|
| Built the Anyway portal, a portal for an always-on machine that runs coding agent sessions per project, with a card board, knowledge bases and skills; agents running on it built https://mianmuneebajaz.com/ | caseStudies `case-harness.summary`. CS case study 04, rows "Portal for an always-on machine running coding agent sessions per project" (ABP, T), "Card board, knowledge bases, skills" (T, ABP), "This site was built by agents running on it" (T) |
| Isolated each project in its own workspace and instructions, so agents get the access their project needs and nothing more | caseStudies `case-harness.built[0]`, `case-harness.constraints[0]`, `case-harness.decisions[1]`. CS case study 04, rows "Workspace per project" (ABP) and "Each project keeps its own instructions" (ABP) |
| Designed a card flow from backlog through build, checks and review to a branch and pull request, where checks can send a change back and every card stops for a person before anything merges | caseStudies `case-harness.built[2]`, `case-harness.quality[0..1]`, `case-harness.decisions[3]`. CS case study 04, rows "Card moves from backlog through build, checks and review to a branch and pull request" (ABP), "Every card stops in Review for a person" (SHA), "Checks before review can send a change back" (SHA) |
| Built tools that let agents read and write knowledge bases, update the board, schedule follow ups and notify the owner, and that AI assistants connect to | caseStudies `case-harness.built[3]`, `case-harness.plain` ("AI assistants can connect to it to read and update the board"). CS case study 04, row "Tools for knowledge bases, the board, schedules and notifications" (ABP) |
| Kept sessions running after the browser closes and resuming after a restart, and made sessions pause at a usage limit and resume on their own after the reset | caseStudies `case-harness.built[1]`, `case-harness.built[6]`. CS case study 04, rows "Sessions keep running after the browser closes and resume after a restart" (ABP) and "At a usage limit a session pauses, waits for the reset and resumes on its own" (ABP) |
| Made knowledge bases cite the code they describe, so out of date pages can be found and fixed, and packaged procedures as skills an agent loads only when a task calls for them | caseStudies `case-harness.built[4..5]`, `case-harness.decisions[2]`. CS case study 04, rows "Knowledge bases cite the code they describe" (ABP) and "Skills load only when a task calls for them" (ABP, SHA) |
| Built a browser extension that turns any page into a backlog card, a session or an idea | caseStudies `case-harness.built[7]`. CS case study 04, row "Browser extension creates a card, session or idea from any page" (AC) |

### Agent setup for a team

| CV line | Source |
|---|---|
| Mapped a team's ticket and release process onto coding agents, with data checks on every change before code review | CS "Capability map", rows "Mapping a team's ticket and release process onto agents" (SHA) and "Data checks on every change before code review" (SHA). SHA is an employer project the site does not name, so the CV names no employer |

### Shuttle Health and earlier work

| CV line | Source |
|---|---|
| Built full stack features across the API, the web app and the AWS cloud it runs on, for a healthcare platform that digitizes documentation, communication and workflow between providers, suppliers and patients | see the shared lines above |
| Worked in TypeScript, Node.js, Angular and PostgreSQL under HIPAA healthcare data rules | see the shared lines above |
| Built Shuttle Watch | see the shared lines above |
| .NET pharmacy and dyeing accounting systems, React single page apps, Learning Upgrade and Gilgit-Baltistan client projects | see the shared lines above |

## Software engineer CV

### Summary

| CV line | Source |
|---|---|
| Full stack engineer with 7+ years of production software experience | experience `timeline[2].title`. CS rows "More than seven years" (T) and "Full stack engineer turned AI engineer" (T) |
| At Shuttle Health since 2019, building across the API, the web app and the AWS cloud of a healthcare platform in TypeScript, Node.js, Angular and PostgreSQL under HIPAA rules | see the shared lines above |
| Since 2023 has also built AI systems that take repetitive work off business teams, with a person in charge of the decisions that matter | experience `timeline[3]` ("Since 2023"). profile `headline` ("build AI that takes the repetitive work off your team") and `description` ("with a person in charge of the decisions that matter") |
| Started in C# and .NET, then React | experience `timeline[0..1]`. CS row "Order: .NET, React front end, full stack, AI" (T) |

### Experience

| CV line | Source |
|---|---|
| Built full stack features in TypeScript, Node.js, Angular and PostgreSQL across the API, the web app and the AWS cloud, for a healthcare platform ..., under HIPAA healthcare data rules | see the shared lines above |
| Built Shuttle Watch ..., using AWS ECS, CloudWatch, SSO and Sentry | see the shared lines above |
| Built an email responder that classifies inbound product questions, decides whether to reply, and drafts replies with current prices from a lookup tool over a catalog of about 100,000 products, in a draft only demo mode or a live mode that sends | caseStudies `case-email.summary`, `case-email.built`, `case-email.decisions[1]`. CS case study 01, rows "Classifies inbound product query emails", "Decides whether to respond", "Drafts replies grounded in current prices", "Catalog of about 100,000 products", "Demo mode drafts only, live mode sends" (T) and "Price lookup is a tool call" (inferred) |
| Built an order rule engine where support staff write rules as editable data, and orders show as color coded cards that support agents act on, with no engineering deploy needed to change a rule | caseStudies `case-rule-engine.summary`, `case-rule-engine.decisions[0]`, `case-rule-engine.stack` ("Rules stored as editable data"). CS case study 02, rows "Support staff define rules", "Orders render as colour coded cards" (T) and "Staff change rules without a deploy" (inferred) |
| Built Voice Ops, an AI voice agent that phones patients to collect missing details, ask the questions set for each use case and get a commitment to a deadline, under health data rules | caseStudies `case-voice.summary`, `case-voice.plain`, `case-voice.quality[2]`. CS case study 03, rows "AI calling follow ups", "Collect patient data, get a commitment to a deadline, ask use case specific questions" (T) and "Health data rules apply" (inferred) |
| Built the Anyway portal, where coding agents run per project in isolated workspaces, keep working after the browser closes, and take each card through checks to a pull request a person reviews; agents running on it built https://mianmuneebajaz.com/ | caseStudies `case-harness.summary`, `case-harness.built[0..2]`, `case-harness.quality[0]`. CS case study 04, rows "Workspace per project" (ABP), "Sessions keep running after the browser closes" (ABP), "Card moves from backlog through build, checks and review to a branch and pull request" (ABP), "Every card stops in Review for a person" (SHA), "This site was built by agents running on it" (T) |
| Built a Windows Forms pharmacy system ..., an accounting system for a dyeing business ..., React single page apps for client products, and client projects | see the shared lines above |
