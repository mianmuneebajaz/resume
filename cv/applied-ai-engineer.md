# Muneeb Ajaz

Applied AI Engineering Lead

Lahore, Pakistan | <mianmuneebajaz@gmail.com> | <https://www.linkedin.com/in/muneebajaz/> | <https://github.com/mianmuneebajaz> | <https://mianmuneebajaz.com/>

## Summary

Applied AI Engineering Lead with 7+ years of production software experience, building AI systems since 2023 on a full stack base at Shuttle Health since 2019. Built an email responder that grounds replies in live prices from a catalog of about 100,000 products, an order rule engine that support staff own, Voice Ops AI calls that follow up with patients under health data rules, and the Anyway portal, where coding agents take tasks from backlog to a reviewed pull request. Scopes the work with the people who do it, gives the AI only the access its job needs, puts checks and human review before anything ships, and owns the system in production from draft mode to live.

## Experience

### Applied AI projects, 2023 to present

#### Automated email responder

- Built an email responder that classifies inbound product questions, decides whether each email needs a reply, and drafts the reply with current prices from a catalog of about 100,000 products.
- Grounded every price in live catalog data through a lookup tool call instead of the prompt, so the model writes the sentence but never supplies the number, and changing prices stay correct.
- Ordered the pipeline as classify, decide, look up, draft, so the expensive drafting step runs only on emails that need it.
- Designed demo and live modes with the send decision at the very end, so the team reviews real drafts against real email through the full pipeline before live sending is switched on.
- Made the same catalog lookup available to Claude or Codex, so the team and customers can ask questions of the product data in plain words.

#### Order rule engine

- Built an order rule engine with support staff, who write the rules that flag orders, so the people closest to the work change the logic without an engineering deploy.
- Rendered the order queue as color coded cards whose color comes from the rules each order matches, so support agents see priority before reading a word and can trace why a card looks the way it does.
- Kept rules running inside the platform, so order data and its personal data never leave it, and support agents make the final call on each order.

#### Voice Ops

- Built Voice Ops, an AI voice agent that phones patients when an order waits on their details, asks the questions set for that use case, collects the data and gets a commitment to a deadline.
- Defined a finish line for every call, the data collected or a date the patient agreed to, so each call gives the team something to follow up on.
- Kept use case questions as configuration decided before the call, so a new use case needs no new voice agent, and handled patient data under health data rules.

#### The Anyway portal

- Built the Anyway portal, a portal for an always-on machine that runs coding agent sessions per project, with a card board, knowledge bases and skills; agents running on it built https://mianmuneebajaz.com/.
- Isolated each project in its own workspace and instructions, so agents get the access their project needs and nothing more.
- Designed a card flow from backlog through build, checks and review to a branch and pull request, where checks can send a change back and every card stops for a person before anything merges.
- Built tools that let agents read and write knowledge bases, update the board, schedule follow ups and notify the owner, and that AI assistants connect to.
- Kept sessions running after the browser closes and resuming after a restart, and made sessions pause at a usage limit and resume on their own after the reset.
- Made knowledge bases cite the code they describe, so out of date pages can be found and fixed, and packaged procedures as skills an agent loads only when a task calls for them.
- Built a browser extension that turns any page into a backlog card, a session or an idea.

#### Agent setup for a team

- Mapped a team's ticket and release process onto coding agents, with data checks on every change before code review.

### Full Stack Engineer, Shuttle Health, 2019 to present

- Built full stack features across the API, the web app and the AWS cloud it runs on, for a healthcare platform that digitizes documentation, communication and workflow between providers, suppliers and patients.
- Worked in TypeScript, Node.js, Angular and PostgreSQL under HIPAA healthcare data rules.
- Built Shuttle Watch, a desktop app that puts service health, logs, error reports, alarms and deploys for every environment on one screen, using AWS ECS, CloudWatch, SSO and Sentry.

### Earlier work: .NET developer, then React front end

- Built a Windows Forms pharmacy system in C# and .NET with barcode point of sale, role based access, QR code receipts and accounting reports, and an accounting system for a dyeing business served from a central office server.
- Built React single page apps for client products, and worked on client projects including Learning Upgrade, an upskilling platform for English, math and job skills, and the tourism site and management system for Gilgit-Baltistan.

## Skills

- AI engineering: AI agents, AI coding agents (Claude, Codex), tool use, Model Context Protocol (MCP), voice agents, guardrails, evals as pass or fail checks, human review, draft and live modes, workflow automation
- Discovery: team interviews, process mapping, rules staff own, call scripts
- Languages and frameworks: TypeScript, JavaScript, Node.js, React, Angular, C#, .NET, ASP.NET, Windows Forms, Swift
- Data and cloud: PostgreSQL, SQL Server, AWS (ECS, CloudWatch, SSO), Docker, Sentry
- Health data: HIPAA, PHI logging rules

## Education

- Bachelor of Science, Computer Science, Superior University, April 2015 to December 2019
- Certified .NET Specialist, EVS Lahore, February 2019 to August 2019

## Open source

- twentea: free, open source eye-break app for macOS and Windows, in Swift on the Mac and .NET on Windows. <https://github.com/mianmuneebajaz/twentea>
- Prayer Summary for Raycast: menu bar prayer times, merged into Raycast.
