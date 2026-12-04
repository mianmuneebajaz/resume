# Claims to confirm

Muneeb, please tick each line or correct it before this goes live. Each line is a factual statement on the built site. Sources are in [content-sources.md](content-sources.md). Edit the content files under `src/content/` to change any of them.

## Numbers

- [ ] Email responder catalog has "about 100,000 products".
- [ ] "More than seven years" of experience (ticket says about 7 to 8).
- [ ] The Anyway portal: fixed prompt text for a Shuttle Health card "estimated at about 6,100 tokens" across three sessions. The site says this comes from the original three-agent design. Keep, update or remove.
- [ ] The Anyway portal: PHI check runs with "about 530 tokens of fixed context".
- [ ] The Anyway portal: "eight sample cards" in the evaluation set.
- [ ] The Anyway portal: "five agents" on the Shuttle Health board, named BA, Analyst, Developer, Code Review and QA.
- [ ] Education dates: Superior University April 2015 to December 2019; EVS Lahore February 2019 to August 2019.
- [ ] Shuttle Health "2019 to now".

## Role and scope

- [ ] Shuttle Health job title shown as "Full stack engineer". What is your actual title?
- [ ] You built each of the four case study systems yourself. If any was a team effort, say what your part was and the case study will say so.
- [ ] Email responder: prices are fetched by a lookup step (shown as a tool call) rather than placed in the prompt.
- [ ] Email responder: classification runs before drafting, and there is an explicit "should we respond" step.
- [ ] Email responder: is there a price check or other guard before sending? The demo shows one and labels it illustrative. If the real system has none, say so and the demo step can stay labelled as a proposal or be removed.
- [ ] Email responder stack: the site says only "LLM classification and drafting, product catalog lookup tool, email inbox integration". Which model, language and inbox provider?
- [ ] Email responder: is it in demo mode, live mode or both today? The outcome line does not say.
- [ ] Rule engine: card colour comes from the rules an order matches.
- [ ] Rule engine: support staff change rules without an engineering deploy.
- [ ] Rule engine: where is the AI in it? The ticket lists it as AI work. The site describes it as a rules system that support staff own and does not claim a model. If a model writes, suggests or applies rules, add that.
- [ ] Rule engine stack shown as "Shuttle Health platform, Laravel API, PostgreSQL, Web frontend". The README only confirms that for the main API. What does the rule engine itself run on?
- [ ] Voice Ops: questions are set per use case as configuration, not a new agent per use case.
- [ ] Voice Ops stack shown as "AI voice agent, Telephony, Shuttle Health platform". Which voice and telephony providers?
- [ ] Voice Ops and rule engine: both operate under Shuttle Health's PHI rules.
- [ ] Timeline: the rule engine and Shuttle Watch are listed as Shuttle Health work. The AI entry lists the email responder, Voice Ops and the Anyway portal, and does not say the others run on the harness.
- [ ] The Anyway portal: at a usage limit a session pauses and resumes on its own after the reset.
- [ ] React front end stage: "single page apps in React for client products".
- [ ] .NET stage: the Shifa Pharmacy and Al-Haram Dyeing systems were yours.
- [ ] Old site listed "AWS Certified Solutions Architect". It is not on the new site because nothing confirms it. Add it back only if you hold the certification, with the year.

## Outcomes without numbers

These outcome lines have no metric because none was given. A number for any of them would make the case study much stronger in interviews.

- [ ] Email responder: share of emails auto-drafted, share of drafts sent without edits, time saved, or price error rate.
- [ ] Rule engine: number of rules, orders per day, or time to first action on an order.
- [ ] Voice Ops: calls per week, share of calls that end with data or a committed deadline.
- [ ] The Anyway portal: cards completed, pull requests merged, or hours of agent work per week.

## Named clients and companies

- [ ] Shuttle Health is named in the timeline, two case studies and JSON-LD (`worksFor`). OK to name publicly?
- [ ] "Voice Ops" as a product name. OK to name publicly?
- [ ] Earlier clients named: Learning Upgrade (linked), Tourism Management System for Gilgit-Baltistan (linked), ZipClass, GSE Lingo, Shifa Pharmacy. All were on the old site. ZipClass and GSE Lingo domains no longer resolve, so they have no link.

## Private repositories

The site describes these and links none of them. Confirm each may be described:

- [ ] agent-box-portal ("Anyway"), including its security design (Tailscale only, socket proxy, AES-256-GCM env files).
- [ ] shuttle-health-agents (five agents, PHI check, eval cards, token estimates).
- [ ] anyway-chrome (Chrome extension).
- [ ] shuttle-watch (desktop monitoring app for Shuttle Health, AWS ECS, CloudWatch, Sentry).
- [ ] pr-autopilot (only as "dry run modes" in the capability map).

Public repositories linked: twentea, and the site's own source (resume). Arlo is a fork, so it is not presented as your work.

## Links

- [ ] LinkedIn: the site uses https://www.linkedin.com/in/muneebajaz/ (from the old site). The master README uses /in/mianmuneebajaz/. Both redirect to LinkedIn's sign-in wall for a logged-out browser, so I could not tell which is current. Confirm the right one.
