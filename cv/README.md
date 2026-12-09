# CV

Two CVs built from the same facts. Every fact comes from the site's content files in `src/content/` and the local `research/` notes. [sources.md](sources.md) maps each line to its source.

## Which variant to send

`applied-ai-engineer.md` and `applied-ai-engineer.pdf` target Applied AI engineer, forward deployed engineer (FDE), agent engineer and AI solutions roles. Examples are Google's Forward Deployed Engineer, Applied AI, Meta's Agent Transformation Accelerator roles, and applied AI or FDE roles at AI labs such as OpenAI, Anthropic, Cohere and Scale. It leads with the email responder, the order rule engine, Voice Ops and the Anyway portal, and puts Shuttle Health full stack work after them.

`software-engineer.md` and `software-engineer.pdf` target generalist software engineer roles: full stack, back end, front end and product engineering at Google, Meta, Amazon and similar companies. It leads with Shuttle Health full stack work, lists the AI systems as one strength, then earlier .NET and React client work and open source. It fits on one page.

Both share the same header, education, open source and contact details.

## Rebuild the PDFs

The build needs pandoc, Chromium and the Carlito font, a free font with Calibri's metrics. On Debian or Ubuntu:

```bash
sudo apt-get install -y pandoc chromium poppler-utils fonts-crosextra-carlito
```

From the repository root, this rebuilds both PDFs in place:

```bash
cv/build.sh
```

`build.sh` turns each Markdown file into HTML with pandoc, using `template.html` and `cv.css`, then prints it to a US Letter PDF with headless Chromium. The layout is one column with dates on the right of each role line, and Carlito embeds as a normal TrueType font so applicant tracking systems can read the text. The HTML goes to a temporary folder that is deleted afterwards. To check that the text extracts in reading order:

```bash
pdftotext -layout cv/applied-ai-engineer.pdf /dev/stdout | less
```

## Facts left out because they are unconfirmed

These come from `research/claims-to-confirm.md`, a local file kept out of git. Each one would strengthen the CV once Muneeb confirms it.

- AWS Certified Solutions Architect. The old site listed it, but nothing confirms it. Add it with the year if held.
- The real Shuttle Health job title. The CVs use "Full Stack Engineer", the title the site shows.
- Who built each AI system. The CVs say "Built" for all of them. If any was a team effort, the bullet should say what Muneeb's part was.
- Which employer or client the AI systems were for. The site names none, so the CVs list them as projects with no employer.
- Outcome metrics. None are sourced, so no bullet has a result number. The strongest additions would be:
  * Email responder: share of emails drafted, share of drafts sent without edits, time saved or price error rate.
  * Order rule engine: number of rules, orders per day or time to first action on an order.
  * Voice Ops: calls per week, or share of calls that end with the data or a committed deadline.
  * The Anyway portal: cards completed, pull requests merged or hours of agent work per week.
- Email responder stack: which model, language and inbox provider.
- Email responder: whether it runs in demo mode, live mode or both today, and whether a price check or other guard runs before sending.
- Order rule engine: where the AI is in it. The CVs describe it as a rules system staff own and claim no model. Also its stack.
- Voice Ops: which voice and telephony providers.
- LinkedIn URL. The CVs use /in/muneebajaz/ from the site. The master README uses /in/mianmuneebajaz/.

The CVs do use some claims that are on the live site but still sit in claims-to-confirm, saying no more than the site says: the catalog of about 100,000 products, 7+ years, the education dates, Shuttle Health 2019 to present, the price lookup as a tool call, classification before drafting, card colour from matched rules, rule changes without a deploy, rules running inside the platform, Voice Ops questions as configuration, health data rules for Voice Ops, the usage limit pause in the Anyway portal, React single page apps for client products, and the Shifa Pharmacy and dyeing accounting systems. A correction to any of them means editing both CVs and sources.md.

## Also left out on purpose

- The proposed case studies P1 to P8 in `research/proposed-case-studies.md`. They are not built.
- The gaps listed in `research/positioning.md`: Python, scored eval pipelines, tracing and cost metrics, and RAG with vector search.
- Phone number and street address.
