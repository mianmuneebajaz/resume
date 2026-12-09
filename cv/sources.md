# Sources for every CV line

Every factual line in both CVs, and where it comes from on the `site` branch of this repository. Read a source with `git show origin/site:<path>`. Lines marked "pre-AI site" come from commit `2896296`, an earlier commit on the `site` branch whose content files hold longer sourced descriptions that were later trimmed. Read those with `git show 2896296:<path>`.

Each entry names the content file and the key inside it, then the row in `research/content-sources.md` (CS) and that row's source key (T, OS, ABP, SW, SHA, TW and so on, defined at the top of CS).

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
| https://mianmuneebajaz.com/ | profile `siteUrl` |
| https://www.linkedin.com/in/muneebajaz/ | profile `linkedin`. CS "Hero and metadata", row "LinkedIn" (OS) |
| https://github.com/mianmuneebajaz | profile `github`. CS "Hero and metadata", row "GitHub" (OS, CHK) |
| 7+ years of production software experience | CS "Experience and education", row "More than seven years" (T) |
| Applied AI projects, 2023 to present, with no employer | experience `timeline[3]` (title "AI engineer", period "Since 2023", no org). CS "Experience and education", row "AI projects since the LLM wave" (T). CS case study 02 and 03 notes: "The site does not name the employer" |
| Full Stack Engineer, Shuttle Health, 2019 to present | experience `timeline[2]` (title "Full stack engineer at", org Shuttle Health, period "2019 to now"). CS "Experience and education", row "Shuttle Health 2019 to now" (T, OS; title inferred). CS "Hero and metadata", row "JSON-LD worksFor Shuttle Health" |
| Built full stack features across the API, web app and AWS cloud of a healthcare platform | pre-AI site experience `timeline[2].body` ("Full stack work across the API, the web app and the cloud it runs on"). experience `timeline[2].body` ("A healthcare platform for providers, suppliers and patients") and `timeline[2].tags` ("AWS"). CS "Experience and education", rows "Shuttle Health 2019 to now, full stack across API, web app and cloud" (T, OS) and "AWS at Shuttle Health" (OS, SW) |
| Worked in TypeScript, Node.js, Angular and PostgreSQL under HIPAA healthcare data rules | experience `timeline[2].tags`. Pre-AI site experience `timeline[2].body` ("under healthcare data rules"). CS rows "TypeScript, Node.js, Angular, PostgreSQL" (T) and "Healthcare data rules (HIPAA, PHI logging)" (OS) |
| Built Shuttle Watch, a desktop app showing service health, logs, errors, alarms and deploys on one screen | pre-AI site experience `timeline[2].body`. CS "Experience and education", row "Shuttle Watch desktop app ... listed under the Shuttle Health entry" (SW) |
| .NET developer, then React front end | experience `timeline[0].title`, `timeline[1].title`. CS row "Order: .NET, React front end, full stack, AI" (T) |
| Built a Windows Forms pharmacy system in C# and .NET with barcode point of sale and accounting reports | pre-AI site experience `timeline[0].body` and `clientProjects` "Shifa Pharmacy". experience `clientProjects` "Shifa Pharmacy" ("Barcode point of sale and accounting"). CS row "Windows Forms pharmacy system: barcode POS, role based access, QR receipts, accounting reports" (OS) |
| Built an accounting system for a dyeing business, served from a central office server | pre-AI site experience `timeline[0].body`. CS row "Accounting system for a dyeing business on a central office server" (OS) |
| Built React single page apps for client products | experience `timeline[1].body`. CS row "React single page apps for client products" (T, inferred from OS) |
| Learning Upgrade | experience `clientProjects` "Learning Upgrade". CS row "Learning Upgrade, link and description" (OS) |
| Gilgit-Baltistan tourism site and system | experience `clientProjects` "Visit Gilgit-Baltistan" ("Tourism site and management system for the region"). CS row "Gilgit-Baltistan tourism system" (OS) |
| Bachelor of Science, Computer Science, Superior University, April 2015 to December 2019 | experience `education[0]`. CS row "Superior University, BS Computer Science" (OS, T) |
| Certified .NET Specialist, EVS Lahore, February 2019 to August 2019 | experience `education[1]`. CS row "EVS Lahore, Certified .NET Specialist" (OS, T) |
| twentea: free eye-break app for macOS and Windows, in Swift and .NET, linked to https://github.com/mianmuneebajaz/twentea | experience `openSource` "twentea". Pre-AI site experience `openSource` ("Free, open source eye-break app for macOS and Windows. Swift on the Mac, .NET on Windows"). CS row "twentea" (TW, GH) |
| Prayer Summary for Raycast: menu bar prayer times, merged into Raycast | experience `openSource` "Prayer Summary for Raycast" (links https://github.com/raycast/script-commands/pull/1013) |

## Skills lines

| CV line | Source |
|---|---|
| AI agents, coding agents, Model Context Protocol (MCP), voice agents, guardrails | profile `knowsAbout` ("AI agents", "AI coding agents", "Model Context Protocol", "Voice agents", "Guardrails") |
| Claude, Codex | capabilities `tools` items ("Claude and Codex"). caseStudies `case-email.plain` |
| Tool use | caseStudies `case-email.decisions[1]` ("Keep price lookup as a tool call"). CS case study 01, row "Price lookup is a tool call" (inferred) |
| Evals as pass or fail checks (Applied AI CV only) | experience `timeline[3].tags` ("Evals"). capabilities `evals` outcome ("A clear pass or fail before anything reaches a customer") |
| Human review; draft and live modes (draft and live modes in the Applied AI CV only) | capabilities `evals` items ("Person approves", "Draft mode"). CS "Capability map", rows "Every card stops for a person before merge" (ABP) and "Draft-only and dry run modes before live sending" (T, PA) |
| Discovery: team interviews, process mapping, rules staff own, call scripts (Applied AI CV only) | capabilities `discovery` items |
| TypeScript, JavaScript, Node.js, React, Angular, C#, .NET, ASP.NET | capabilities `production` items. experience `timeline[0..2].tags`. CS rows "TypeScript, Node.js, React, Angular, .NET" (T, OS) and "C#, ASP.NET, SQL Server" (OS) |
| Swift | pre-AI site experience `openSource` twentea ("Swift on the Mac"). CS row "twentea" (TW) |
| PostgreSQL, SQL Server, Docker, Sentry | capabilities `production` items. experience `timeline[0].tags`. CS rows "PostgreSQL" (T), "Docker" (OS), "C#, ASP.NET, SQL Server" (OS), "Monitoring: logs, alarms, Sentry issues, deploys" (SW) |
| AWS (ECS, CloudWatch, SSO) | CS "Capability map", row "AWS (ECS, CloudWatch, SSO)" (OS, SW) |
| HIPAA | capabilities `production` items. experience `timeline[2].tags`. CS "Capability map", row "Healthcare data rules (HIPAA, PHI logging)" (OS) |

## Applied AI CV

### Summary

| CV line | Source |
|---|---|
| Applied AI Engineering Lead with 7+ years of production software experience | profile `role`. CS row "More than seven years" (T) |
| Since 2023 has built AI systems that take repetitive work off business teams | experience `timeline[3]` ("Since 2023"). profile `headline` ("build AI that takes the repetitive work off your team") |
| An email responder grounded in live prices | caseStudies `case-email.summary`. CS case study 01, row "Drafts replies grounded in current prices" (T) |
| An order rule engine that support staff own | caseStudies `case-rule-engine.summary`. capabilities `discovery` ("Rules staff own"). CS case study 02, row "Support staff define rules" (T) |
| Voice Ops calls to patients | caseStudies `case-voice.summary`. CS case study 03, row "AI calling follow ups that phone patients" (T) |
| The Anyway portal for coding agents | caseStudies `case-harness.summary`. CS case study 04, row "Portal for an always-on machine running coding agent sessions per project" (ABP, T) |
| Scopes the work with the people who do it | profile `pitch` ("I sit with the people who do the work"). profile `contributions[0]`. capabilities `discovery` |
| Puts checks and human review before anything ships | profile `contributions[1]` ("The work must pass checks, and a person signs off"). capabilities `evals` |
| Owns it in production | profile `contributions[3]` ("Own it in production. Draft mode first, then I watch it live and brief the team") |
| Full stack engineer at Shuttle Health since 2019 | experience `timeline[2]`. CS row "Shuttle Health 2019 to now" (T, OS) |

### Automated email responder

| CV line | Source |
|---|---|
| Built an email responder that classifies product questions, decides whether to reply and drafts the answer | caseStudies `case-email.built[0..2]`. CS case study 01, rows "Classifies inbound product query emails", "Decides whether to respond", "Drafts replies grounded in current prices" (T) |
| Grounded prices in live data from a catalog of about 100,000 products through a lookup tool call, not the prompt | caseStudies `case-email.summary`, `case-email.quality[0]`, `case-email.decisions[1]`. CS case study 01, rows "Catalog of about 100,000 products" (T) and "Price lookup is a tool call, not catalog in the prompt" (inferred). CS "Capability map", row "Catalog lookup tools that ground answers in live data" (T) |
| Ran classification first, so the costly drafting step runs only on emails that need a reply | caseStudies `case-email.decisions[2]`. CS case study 01, row "Classification runs before drafting" (inferred from T) |
| Designed a draft only demo mode and a live mode, so the team reviews real drafts before anything sends | caseStudies `case-email.built[3]`, `case-email.quality[2]`. CS case study 01, row "Demo mode drafts only, live mode sends" (T) |
| Made the same lookup available to Claude or Codex for plain language questions about the product data | caseStudies `case-email.plain` ("The same lookup can connect to Claude or Codex, so your team and customers can ask your data questions in plain words") |

### Order rule engine

| CV line | Source |
|---|---|
| Built an order rule engine where support staff write and change the rules, with no engineering deploy | caseStudies `case-rule-engine.built[0]`, `case-rule-engine.constraints[0]`, `case-rule-engine.decisions[0]`. CS case study 02, rows "Support staff define rules" (T) and "Staff change rules without a deploy" (inferred) |
| Showed orders as color coded cards set by the rules each order matches, so priority is visible at a glance | caseStudies `case-rule-engine.built[1]`, `case-rule-engine.decisions[1]`. CS case study 02, rows "Orders render as colour coded cards that support agents act on" (T) and "Card colour comes from the rules an order matches" (inferred) |
| Kept rules and order data inside the platform, with support agents making the final call on each order | caseStudies `case-rule-engine.quality[0]`, `case-rule-engine.quality[2]`. CS case study 02, row "Orders carry personal data; rules run inside the platform" (inferred) |

### Voice Ops

| CV line | Source |
|---|---|
| Built Voice Ops, an AI voice agent that phones patients to collect the details an order is waiting on | caseStudies `case-voice.summary`, `case-voice.problem`, `case-voice.plain`. CS case study 03, rows "AI calling follow ups that phone patients" and "Collect patient data" (T) |
| Set the questions per use case as configuration, so a new use case needs no new voice agent | caseStudies `case-voice.decisions[1]`. CS case study 03, row "Questions set per use case as configuration" (inferred) |
| Ended every call with the data or a deadline the patient agreed to, under health data rules | caseStudies `case-voice.quality[0]`, `case-voice.quality[2]`. CS case study 03, rows "Collect patient data, get a commitment to a deadline" (T) and "Health data rules apply" (inferred) |

### The Anyway portal

| CV line | Source |
|---|---|
| Built the Anyway portal, where coding agents run per project; agents on it built mianmuneebajaz.com | caseStudies `case-harness.summary` ("Agents running on it built this site"). CS case study 04, rows "Portal for an always-on machine running coding agent sessions per project" (ABP, T) and "This site was built by agents running on it" (T) |
| Isolated each project in its own workspace and instructions, so agents get only the access their project needs | caseStudies `case-harness.built[0]`, `case-harness.constraints[0]`, `case-harness.decisions[1]`. CS case study 04, rows "Workspace per project" (ABP) and "Each project keeps its own instructions" (ABP) |
| Designed a card flow from backlog through checks to a pull request that a person reviews | caseStudies `case-harness.built[2]`, `case-harness.quality[0]`. CS case study 04, rows "Card moves from backlog through build, checks and review to a branch and pull request" (ABP) and "Every card stops in Review for a person" (SHA) |
| Built agent tools for knowledge bases, the board, schedules and notifications that AI assistants connect to | caseStudies `case-harness.built[3]`, `case-harness.plain` ("AI assistants can connect to it to read and update the board"). CS case study 04, row "Tools for knowledge bases, the board, schedules and notifications" (ABP) |
| Kept sessions running after the browser closes, resuming after a restart and after a usage limit resets | caseStudies `case-harness.built[1]`, `case-harness.built[6]`. CS case study 04, rows "Sessions keep running after the browser closes and resume after a restart" (ABP) and "At a usage limit a session pauses, waits for the reset and resumes on its own" (ABP) |
| Added knowledge bases that cite the code they describe, and skills agents load only when needed | caseStudies `case-harness.built[4..5]`. CS case study 04, rows "Knowledge bases cite the code they describe" (ABP) and "Skills load only when a task calls for them" (ABP, SHA) |

### Agent workflow setup

| CV line | Source |
|---|---|
| Mapped a team's ticket and release process onto coding agents, with data checks on every change | CS "Capability map", rows "Mapping a team's ticket and release process onto agents" (SHA) and "Data checks on every change before code review" (SHA). SHA is an employer project the site does not name, so the CV names no employer |

### Earlier work

| CV line | Source |
|---|---|
| Built React single page apps for client products, and worked on Learning Upgrade and the Gilgit-Baltistan tourism site | see "Built React single page apps", "Learning Upgrade" and "Gilgit-Baltistan" in the shared lines |

## Software engineer CV

### Summary

| CV line | Source |
|---|---|
| Full stack engineer with 7+ years of production software experience | experience `timeline[2].title`. CS row "More than seven years" (T) |
| At Shuttle Health since 2019, building a healthcare platform in TypeScript, Node.js, Angular, PostgreSQL and AWS under HIPAA rules | experience `timeline[2]` (period, body, tags). CS rows "Shuttle Health 2019 to now", "TypeScript, Node.js, Angular, PostgreSQL" (T), "AWS at Shuttle Health" (OS, SW) |
| Since 2023 has also built AI systems that take repetitive work off business teams | experience `timeline[3]` ("Since 2023"). profile `headline` |
| Started in C# and .NET, then React | experience `timeline[0..1]`. CS row "Order: .NET, React front end, full stack, AI" (T) |

### Applied AI projects

| CV line | Source |
|---|---|
| Built an email responder that drafts product replies with live prices from a catalog of about 100,000 products | caseStudies `case-email.summary`. CS case study 01, rows "Drafts replies grounded in current prices" and "Catalog of about 100,000 products" (T) |
| Built an order rule engine where support staff write the rules and orders show as color coded cards | caseStudies `case-rule-engine.summary`. CS case study 02, rows "Support staff define rules" and "Orders render as colour coded cards" (T) |
| Built Voice Ops, an AI voice agent that phones patients for missing order details, under health data rules | caseStudies `case-voice.summary`, `case-voice.problem`, `case-voice.quality[2]`. CS case study 03, rows "AI calling follow ups that phone patients" (T) and "Health data rules apply" (inferred) |
| Built the Anyway portal, which runs coding agents per project and ends each task in a reviewed pull request | caseStudies `case-harness.summary`, `case-harness.built[2]`, `case-harness.decisions[3]`. CS case study 04, rows "Card moves from backlog through build, checks and review to a branch and pull request" (ABP) and "Every card stops in Review for a person" (SHA) |

### Earlier work

| CV line | Source |
|---|---|
| Worked on client projects: Learning Upgrade, the Gilgit-Baltistan tourism system, ZipClass and GSE Lingo | experience `clientProjects`. CS rows "Learning Upgrade", "Gilgit-Baltistan tourism system" and "ZipClass, GSE Lingo, Shifa Pharmacy descriptions" (OS) |
