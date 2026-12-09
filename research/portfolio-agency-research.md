# Portfolio and AI agency site research for mianmuneebajaz.com

Checked 2026-12-08 in a headless Chromium session (Playwright) plus web search. Quotes marked verbatim are copied from the rendered page text on that date. Where a page's own line used an em dash, I quoted a different line. Screenshots are in [references/](references/): `pf-*` for portfolios, `ag-*` for agencies, `cogent-*` for Cogent Labs, `cap-*` and `mcp-*` for trycap.dev. They are resized JPGs of the originals.

This report goes beyond `research/design.md` (2026-12-04), which covered temrysh.com, joelkahn.dev, kyh.io, arcmarumo.com, elsalaz.xyz, brittanychiang.com, rauno.me, Linear, Vercel, Resend, Raycast, Anthropic and the Awwwards portfolio category. None of those are repeated here.

One thing to settle first. The live site's contact heading is "Hiring an applied AI lead or AI solutions architect?", so it speaks to employers. The brief says the owner builds AI for businesses. Most patterns below are for winning clients. Where an option only fits one audience, I say so.

## Pages that failed or were dropped

- jxnl.co: `net::ERR_CONNECTION_RESET` twice in Playwright. WebFetch showed its consulting offer is closed. Dropped.
- parlance-labs.com: loads, but now sells only a course. Dropped.
- liamottley.com: a link page only. Dropped.
- sagnikbhattacharya.com, lilachbullock.com: the shared browser tab landed on fractional.ai, though curl got HTTP 200. Not verified, not analysed.
- skylarpayne.com, v-squared.ai: no response.
- flowmondo.com, leanware.co: Cloudflare 403 "Sorry, you have been blocked".
- lazarev.agency: `net::ERR_QUIC_PROTOCOL_ERROR`.
- spaceo.ai, makeitfuture.com: one QUIC error each, then loaded on retry.
- fractional.ai: loads, but a banner says "Fractional AI is now Ode with Anthropic! Please visit our new website". Treat it as legacy.
- azumo.com/pricing: 404. The real page is /get-pricing, read with WebFetch.

## Part 1. The three sites the owner already likes

### Cogent Labs, https://cogentlabs.co/

- Who it is for: SMBs with "roughly 5 to 60 people" whose owner uses AI but whose team does not.
- Hero, verbatim: "We deploy boring AI for SMBs, the kind that actually works." Eyebrow "REAL AI FOR GROWING SMBS". Subline: "Real AI your team actually uses, not another tool that sits untouched. Results in 5 days, not 5 months."
- Explaining AI: through the owner's own complaints, as numbered pain cards. "You gave the whole team AI licenses months ago. They use it to reword emails." and "\"Automate this\" has been on your list for two years." It defines its brand word: "To us, boring means no hype, no jargon, and no AI for AI's sake."
- Proof: a Claude Partner Network badge, two result cards with the number in the title ("EVO Systems: 30x faster order processing", "Paradigm: 90% less manual research"), a third card "YOUR BUSINESS HERE / The next case study could be yours", three named testimonials. Both case cards link to "Case study coming soon".
- Section order: hero, Claude Partner Network, "Sound Familiar?" pain cards, "Get your AI plan in 5 days" (three traits: Focused, Honest, Clear), Client Results, testimonials, "Here Is How We Define Boring", the Teardown offer, newsletter, free Scorecard, footer.
- CTA: a paid, fixed-price entry offer. "Book the $697 Teardown →". The guarantee: "Find 500+ hrs of automatable work a year, or you don't pay." Under every button: "Free 30-minute call first. We'll tell you honestly if it's worth doing." It has "This is for you if" and "This isn't for you if" lists, and a free lead magnet: "Get Your Free AI Scorecard".
- Visual: a cream page with navy type. The H1 mixes Helvetica Neue bold (52px, weight 700) with a light serif for the second half, and "actually works" has an orange underline. A fixed, full-viewport WebGL canvas draws a particle swarm that forms the word "boring" above the headline. The CSS has `prefers-reduced-motion` rules. It loads Clarity, Leadfeeder, two Facebook pixels, GA, GTM, PostHog with session recording, and a LeadConnector form, so it carries a lot of third-party script.
- Borrow: the paid audit with a guarantee, and the "for you / not for you" lists.
- Avoid: "Case study coming soon" links. A card that leads nowhere reads worse than no card. Also the tracking load.

### Devsinc, https://devsinc.com/

- Who it is for: enterprises buying engineering, Salesforce, Dynamics 365 and Shopify work. "1,200+ PROFESSIONALS ON BOARD".
- Hero: a carousel. The first slide's H1 was a press item, "IGI Insurance Partners with Devsinc". The main positioning line, as an H2, verbatim: "AI native teams. Enterprise outcomes, shipped today."
- Explaining AI: a two-column "LEGACY MODEL / Buy capacity" versus "AI NATIVE MODEL / Buy outcomes" table, for example "AI tooling embedded in delivery cuts timelines in half". Each service is one line: "Product Studio for Startups. From validation to a launch-ready MVP in 90 days."
- Proof: stat row ("15+ YEARS ON MARKET", "800+ ENGINEERS", "250+ ACTIVE CLIENTS"), client logos, three case studies with outcome titles, three long named client quotes under "CLIENT VOICES", certification counts per platform, Clutch and ISO badges, podcasts, press.
- Section order: news carousel, positioning, a product promo, "The shift" comparison table, services grid, transformation paragraph with stats, logos, case studies, client voices, certifications, recognition, podcasts, blog, newsroom, footer.
- CTA: "Talk to an Expert", "Let's Work Together", "Contact Us". No pricing.
- Visual: white page, a custom face (Hikasami), no canvas, video or Lottie on the home page.
- Borrow: the before and after comparison table, and client quotes that start with the client's own situation in numbers ("Managing over AED 12 billion in property sales...").
- Avoid: opening on a press release. A first-time visitor learns what Devsinc does only in the second block.

### Cap, https://trycap.dev/ (current visual model)

Rechecked only to anchor the comparison. H1 verbatim: "The CAPTCHA you host yourself. Bots and AI agents out, people in." Set in Recife Text at weight 300, 44px. The page draws 68 inline SVGs and 3 canvases, no video. Its section "Let your agent run it" is the MCP connect card. A "Copy prompt" button sits beside "Deploy in 5 minutes". Its closing line is "Add it to a form this afternoon.", which is a time-to-value promise worth copying in shape.

## Part 2. Personal portfolios (10)

| # | Site | Audience | Price shown | Main CTA, verbatim | Motion tech |
|---|---|---|---|---|---|
| 1 | handledagency.co | Small local businesses | Yes, from $1,000 | "BOOK A FREE CALL →" | Static AI images, light CSS |
| 2 | datalumina.com | Ecommerce support teams | No | "Request to work with us" | CSS keyframes only |
| 3 | olie-website.pages.dev | SMBs, 10 to 500 staff | Yes, $2,500 audit | "Book a free 30-min intro" | None, Astro 6.2.2 |
| 4 | kuanyu-dev.pages.dev | Anyone with one repeated task | Yes, S$400 | "Tell me the task" | None |
| 5 | leftclick.ai | B2B service businesses | Range, from $5K | "Book a free growth call" | CSS marquee |
| 6 | samdyatt.com | Small teams without IT | No | "Book a free call" | SVG, images, CSS keyframes |
| 7 | mmg-website-csc.pages.dev | Startups, growing firms | Pricing page | "Book a Technical Assessment" | 2D canvas particles, Astro |
| 8 | morningside.ai | Mid-size and enterprise | No | "GET IN TOUCH" | Webflow, one Lottie |
| 9 | dvorson.github.io | Hiring managers | No | "Read the CV" | WebGL2 canvas, Astro |
| 10 | nateherk.com | Learners (education brand) | No | "Watch on YouTube" | WebGL glass shader, custom JS |

### 1. Handled (Keegan Sullivan), https://handledagency.co/

- For: owners of small local businesses in Greenville, South Carolina.
- Hero, verbatim: "YOUR BUSINESS, HANDLED." Subline: "We build the software and automations your team keeps wishing somebody would build, for owners who'd rather fix the process than hire around it. Fixed price."
- Explaining AI: it barely says "AI". It states limits in owner language: "It reads and drafts. It never sends, deletes or pays." and "REPLACE TASKS, NOT PEOPLE. Keep a human in the loop."
- Proof: Google reviews right after the hero, four products it built and runs ("Open any of them on your phone and poke around."), and a before and after list, "TOOLS OUR CLIENTS STOPPED PAYING FOR.", for example "SQUARE ONLINE, canceled. Replaced with: ITS OWN STOREFRONT". A founder photo with "The person you talk to on the first call is the person accountable for whether the thing works."
- Section order: hero, Google reviews, three promise panels, priced "WHAT WE BUILD", products it runs, tools clients stopped paying for, three-step "HOW IT WORKS", who you'll work with, FAQ, closing "GOT A MESS? HAND IT OVER."
- CTA: free call plus "GRAB A COFFEE →". Prices on the home page: "FRONT DOOR ... $1,000", "BUILD ... FROM $5,000", "COMMAND CENTER ... FROM $197/MO". Payment terms in plain words: "half to start, a quarter at the midpoint, a quarter at launch." Closing promise: "You'll get two or three ideas in writing, whether you hire us or not."
- Visual: dark brown background, Archivo Variable condensed at 96px, AI-generated photos of a robot hand working with a human hand on strong colour fields. No canvas.
- Borrow: named fixed-price packages and the one-line safety limit.
- Avoid: robot-hand art. It is stock "AI" and says nothing about the work.

### 2. Datalumina, https://www.datalumina.com/

- For: ecommerce brands on Gorgias, Zendesk or Gmail. Two named founders.
- Hero, verbatim: "We help e‑commerce brands scale support with AI agents". Subline: "Inside the helpdesk you already use and alongside the team you already have."
- Explaining AI: one loop in four steps ("A ticket comes in", "The agent answers or drafts", "Your team checks and corrects", "The agent learns") and a "Your rules" table: "Where is my order / Sends the tracking link", "Damaged order, double charge / Goes to your team, with a summary". The FAQ answers the job fear: "They take the tickets that repeat, like order status and returns, so your team has time for the customers who need a person."
- Proof: integration logos, stat band ("79% of tickets handled without human input"), three founder testimonials with photos, one with "a 43% reduction in operational costs."
- CTA: application, not calendar. "Request to work with us". No price, but a time line: "How fast can we go live? In two weeks."
- Visual: navy hero card with a grid of blue pixel squares. A chat plays "Hi, where is my order?" then "It's on its way. Here's your tracking link." tagged "Answered by the agent". Pure CSS keyframes on a 16.8 s loop, `@property` and `animation-timeline`. No JS animation library. Benefit cards reuse the pixel squares as tiny bar charts.
- Borrow: the rules table. It is the clearest guardrail explanation in the whole set and it is static HTML.
- Avoid: no price anchor at all.

### 3. Olie, https://olie-website.pages.dev/

Possibly a staging build. Astro 6.2.2.
- For: SMBs with 10 to 500 people.
- Hero, verbatim: "AI that actually moves the needle for your business."
- Explaining AI: plain use cases ("Turn SOPs, contracts, manuals, and old emails into a private assistant your team can ask in plain English.") and objection cards whose heading is the owner's worry: "We're too small for AI.", "Our data is messy.", "How do I know it's actually working?" The answer to messy data: "Everyone's is. We work with what you have, fix the parts that block real outcomes, and don't sell you a year-long data project you don't need."
- Proof: none.
- CTA: "Book a free 30-min intro", and priced tiers: "AI Opportunity Audit ... $2,500 flat", "Strategy & Roadmap ... From $2,000/mo".
- Borrow: objection cards.
- Avoid: stock phrases such as "moves the needle".

### 4. Kuan Yu, https://kuanyu-dev.pages.dev/

- For: individuals and small teams in Singapore. A second page pitches him for forward deployed roles.
- Hero, verbatim: "Make One Annoying Task Disappear". Subline: "Tell me the most annoying 30 minutes of your week."
- Explaining AI: it never says AI. "We sit together, choose one recurring task, and build a small tool for it on your own machine. It is yours to keep." A three-row spec: "BRING One real example of the task.", "LEAVE WITH A working tool and a one-page cheat sheet.", "DONE WHEN You can use it without me."
- Proof: a refund instead of testimonials. "If the manual work comes back, you get a full refund." The proof video slot is empty with an honest note.
- CTA: an inline form whose field asks "What is the most annoying 30 minutes of your week?" Price up front: "S$400 flat for one working session."
- Visual: plain serif page, hairline rules.
- Borrow: the "done when" line and the question as the form prompt.
- Avoid: shipping an empty proof slot.

### 5. LeftClick (Nick Saraev), https://leftclick.ai/

- Hero, verbatim: "The definitive AI growth partner for fast-moving B2B companies."
- Proof: hero stats ("$10M+ revenue generated", "1M+ followers worldwide"), a logo marquee, one-line case cards ("$90,000/m, 2 operators.").
- CTA: a free named audit, "Funnel map audit", and the price range beside the last button: "Engagements typically start at $5K. Most projects range $10K-$50K." Also "No hourly billing, no scope creep, no mystery invoices."
- Visual: DM Sans on light grey, CSS marquee only.
- Borrow: a price range next to the final button.
- Avoid: follower counts as proof.

### 6. Sam Dyatt, https://samdyatt.com/

- Hero, verbatim: "I fix things, then I build new ones."
- Explaining AI: a workshop with named outputs: "A map of where AI fits your work", "Tool setup and team training", "A written plan and a follow-up session".
- Proof: a stat row ("65+ law firms supported", "3 apps shipped in 2026"), live product links.
- CTA: "The first 20-minute call is free, and I'll tell you straight away whether I'm the right person for it."
- Visual: a top-down desk scene where every object is clickable, plus a hidden terminal ("press ~ for a terminal"). HTML, 39 SVGs, images and CSS keyframes. No canvas. Respects reduced motion.
- Borrow: a hidden terminal as a small easter egg for technical visitors.
- Avoid: a playful hero that pushes the offer halfway down the page.

### 7. MacNeil Media Group, https://mmg-website-csc.pages.dev/

Solo senior engineer, dark Astro site. The closest match to this owner's stack.
- Hero, verbatim: "20 years of infrastructure. Now I build AI on top of it."
- Explaining AI: by money. A table of SaaS tools against open-source replacements, then "$50K+/year saved by replacing 6+ SaaS tools with open source".
- Proof: credential stats, past-employer logos ("ENGINEERING EXPERIENCE AT"), a live status section ("Everything up. Always.").
- CTA: "Book a Technical Assessment". A capacity line still named Q2 2026 when checked in December.
- Visual: background rgb(10,10,15), Inter Variable 900 at 96px, cyan to green gradient on half the headline, a fixed full-screen 2D canvas of joined dots.
- Borrow: the cost table, and a status panel as proof that things stay up.
- Avoid: the stock dot-network canvas and a stale date. Both say "template".

### 8. Morningside AI, https://www.morningside.ai/

Also counted as an agency below.
- Hero, verbatim: "We don't just talk AI. We deliver it."
- Explaining AI: the buyer's pain in short big headlines: "But months later, the tools sit unused. The pilots never scaled. And nobody can explain what ROI actually looks like."
- CTA: "GET IN TOUCH" only, a mailto link. No price.
- Visual: rgb(8,8,8), Poppins weight 300 at 72px, gradient on the payoff phrase only, three Lottie step icons.
- Borrow: the pain story as a run of short headlines.
- Avoid: mailto-only CTA and vanity stats ("13.4m views on YouTube").

### 9. Anton Dvorson, https://dvorson.github.io/

Job-focused. Useful if the owner keeps an employer path.
- Hero, verbatim: "I design and build AI systems and the platforms they run on"
- Plain line, verbatim: "The demo is the easy part. The hard part is a system that still behaves at 2am on a Friday, six months after launch, when nobody remembers the details of how it was built."
- Proof: "78% FASTER MULTI-BRAND ONBOARDING", anonymised enterprise cases with stack and duration.
- CTA: "Read the CV".
- Visual: a WebGL2 grain canvas behind the hero, and a draggable text-reflow demo built on chenglou/pretext. Playfair Display headings on off-white.
- Borrow: the "2am on a Friday" style of plain sentence about reliability.
- Avoid: stack lists as the main proof for business buyers.

### 10. Nate Herk, https://www.nateherk.com/

An education brand, kept for the hero technique.
- Hero, verbatim: "AI automation made easy."
- Plain line: "I didn't come from a technical background, and you don't need to either."
- Visual: a fixed full-screen WebGL fluted-glass shader (`glass.js`, `scrollcraft.js`), no Three.js. One fragment shader, one canvas.
- Borrow: one shader on one canvas is affordable.
- Avoid: audience counts as the first thing in the hero.

## Part 3. AI agencies and consultancies (10, plus Cogent and Devsinc above)

| # | Site | Tier | Price shown | Main CTA, verbatim | Motion tech |
|---|---|---|---|---|---|
| 1 | morningside.ai | Boutique | No | "GET IN TOUCH" | Lottie icons |
| 2 | nocodelab.ai | Boutique | No | "Book a Free Call" | CSS keyframes |
| 3 | monogram.io | Boutique | No | "CONTACT US" | CSS, idle WebGL |
| 4 | fractional.ai | Boutique (legacy) | No | "Get Started" | Lottie |
| 5 | makeitfuture.com | Mid | Models only | "BOOK A STRATEGY CALL" | CSS only |
| 6 | azumo.com | Mid | Yes, per unit | "BOOK A CALL" + "SEE PRICING" | CSS, small canvas |
| 7 | tribe.ai | Mid | No | "START A CONVERSATION" | 2D canvas, Lenis |
| 8 | spaceo.ai | Mid, healthcare | No | "Book a Discovery Call" | None |
| 9 | leewayhertz.com | Large | No | "Get in touch" | Static render |
| 10 | distyl.ai | Large | No | none, email only | One WebGL object |

### 1. Morningside AI, https://www.morningside.ai/

Covered above. Section order: hero, logos, five-headline pain story, "That's why we built Morningside.", Identify, Develop, Adopt, testimonials, stats ticker, case studies, FAQ, newsletter, closing line.

### 2. NoCodeLab.ai, https://nocodelab.ai/

- For: non-technical business leaders. FAQ: "Most of our clients aren't. Manufacturing, professional services, fashion, education."
- Hero, verbatim: "Build AI Capability. Embed new skills in your business."
- Explaining AI: honesty about past bad buys: "You've probably been sold AI before. A strategy that lived in a deck. An audit that recommended another audit. A training day nobody applied the following Monday."
- Proof: "PROOF, NOT PROMISES" cards pairing one quote with one big number ("1 day PER WEEK, BACK", "5wk from blank repo to working MVP, founder-built."). Clients anonymised by role and city.
- Live demo: "Nova", an AI scoping chat on the home page: "5 min conversation, pricing estimate included, no commitment."
- CTA: "Book a Free Call", "Talk to Nova". Price: "It depends on shape and scope."
- Visual: warm off-white, Geist, textured flat illustration, CSS keyframes.
- Borrow: an assistant that scopes a job and gives a rough price. For an AI builder it is both demo and lead form.
- Avoid: awards and event promos above the main offer.

### 3. Monogram, https://monogram.io/

- For: enterprises (Delta, Google Maps Platform).
- Hero, verbatim: "WE HELP BUILD THE NEXT GENERATION OF AI EXPERIENCES"
- Explaining AI: system types with production numbers. "Sub-2 second latency. Real customer transactions, not demos."
- CTA: "CONTACT US" in a neon yellow block, a floating widget with "ASK AI ASSISTANT" and "OR JUST CALL".
- Visual: black, Space Mono 69px justified caps, thin vertical column lines, GPS coordinates as decoration.
- Borrow: "ask the assistant or just call" as a pair. The mono column grid suits the current hairline frame.
- Avoid: engineer words such as "vector stores" for business buyers.

### 4. Fractional AI, https://www.fractional.ai/

- Hero, verbatim: "AI Transformation", subhead "Powered by engineering excellence".
- Proof: case study titles that start with a result: "Reducing Hallucinations by Over 80%", "10x'ing the Speed of Building Connectors".
- CTA: "Get Started" beside "Join Our Team".
- Borrow: result-first case titles.
- Avoid: a hiring button in the hero.

### 5. Makeitfuture, https://www.makeitfuture.com/

- For: SMBs and ops teams. Builds on Make, n8n, Zapier.
- Hero, verbatim: "Discover the AI future of your business"
- Explaining AI: the best plain-language card in either set. Verbatim: "Quotation Agent. Enquiry to branded quote in minutes. Reads the incoming request, pulls live products and pricing, builds a branded quote and handles the follow-up, turning days of back-and-forth into minutes, always inside your pricing rules." And for finance: "with a person approving anything that matters." It lists "AI Receptionists & Voice Assistants. Inbound call answering with booking, CRM updates and human transfer".
- Proof: number-first cards ("90% less manual work. From 100 hours to 10, every month"), "< 6 mo Time to ROI", video testimonials, GDPR section.
- CTA: "BOOK A STRATEGY CALL". Pricing section names "Project Based", "Monthly Subscription", "Hourly Packages" with no figures.
- Visual: dark teal hero, hand-drawn orange underline on "AI future", CSS only.
- Borrow: the card formula. Outcome line, then "reads X, does Y, inside your rules". It fits the email responder almost word for word.
- Avoid: 15+ services. A catalogue dilutes a narrow offer.

### 6. Azumo, https://azumo.com/

- Hero, verbatim: "The Software Development Company for AI", with a rotating line "Get More Velocity." "Get More Value." "Get More Sleep."
- Proof: chips under the CTA ("SOC 2 Certified", "4.9 stars on Clutch"), logo wall, a dated timeline of AI work since 2016.
- CTA: "BOOK A CALL" next to "SEE PRICING". /get-pricing shows $499 to $899 per "Delivery Unit".
- Borrow: a pricing link beside the call button.
- Avoid: the stock photo hero.

### 7. Tribe AI, https://www.tribe.ai/

- Hero, verbatim: "AI that ships, scales, and compounds."
- Explaining AI: a method (Map, Build, Activate), not use cases. "Most companies have the tools, not the results."
- Proof: enterprise logos (Koch, Cleveland Clinic, Hyatt), SOC 2. Footer "ASK AN AI ABOUT TRIBE" with prefilled prompts for ChatGPT, Claude, Perplexity, Gemini and Grok.
- CTA: "START A CONVERSATION" only.
- Visual: the most distinctive in the set. Serif headline on warm off-white, dashed orbit ellipses, blurred neon streaks moving behind the words. Five 2D canvases, no WebGL. Lenis smooth scroll.
- Borrow: the "ask an AI about me" footer with prefilled prompts. Cheap, and it fits an AI engineer who already ships an MCP card.
- Avoid: a tagline that never says what they build.

### 8. Space-O AI, https://www.spaceo.ai/

- For: hospitals, clinics, digital health. The only clinic-focused site.
- Hero, verbatim: "Healthcare Software Development Company for Custom Platforms and Practical AI"
- Explaining AI: problem scenes that end in a number. "Patients Call Instead of Using the Portal. The registration flow requires seven steps before a patient can book a visit, so patients abandon the portal and call the front desk instead." Fix: "cuts call center volume 30-50%".
- CTA: "Book a Discovery Call" with three risk reducers under it: "NDA and BAA signed first", "Reply within 24 hours", "No obligation to proceed".
- Borrow: the risk reducers, and the scene-then-number card.
- Avoid: an SEO-shaped headline.

### 9. LeewayHertz, https://www.leewayhertz.com/

- Hero, verbatim: "AI development company enabling innovation and rapid development"
- Explaining AI: jargon ("Leveraging advanced AI agent development tools like crewAI and AutoGen Studio...").
- Visual: a static isometric render of industry towers standing on one "GENERATIVE AND FOUNDATION MODELS" slab.
- Borrow: the idea of separate builds standing on one shared base.
- Avoid: jargon, and a stale menu that still lists "Covid-19 Technology Consulting".

### 10. Distyl AI, https://www.distyl.ai/

- Hero, verbatim: "Architecting the AI-Native Enterprise"
- Proof: "150M+ end users reached by our AI systems", press.
- CTA: no buttons, only email addresses.
- Visual: parchment background, Tiempos Headline weight 100, one rotating stone sculpture in a 490x490 WebGL canvas beside the headline.
- Borrow: one contained 3D object in a fixed square, not a full-screen effect.
- Avoid: no CTA button.

## Patterns across all 23 sites

- Sites that sell to small businesses show prices (Handled, Olie, Kuan Yu, LeftClick, Cogent). Enterprise sites hide them. Only Azumo among the agencies publishes figures.
- The free call works best when it has a name and a written output: "Funnel map audit", "You'll get two or three ideas in writing, whether you hire us or not.", Cogent's paid $697 Teardown with a guarantee.
- The clearest AI explanations for owners show one loop with a human checkpoint and a rule: Datalumina's rules table, Handled's "It never sends, deletes or pays.", Makeitfuture's "always inside your pricing rules".
- Proof cards lead with a number (Cogent, Makeitfuture, NoCodeLab, Space-O, Fractional).
- Risk reversal and ownership lines are common: "It is yours to keep.", "YOU OWN THE RECORD.", refunds and guarantees.
- Motion is mostly CSS keyframes. Canvas appears on 8 of 23 sites: Cogent (WebGL particle word), Tribe (2D), Distyl (one WebGL object), MacNeil (2D dots), Dvorson and Nate Herk (WebGL backdrops), Azumo (small mascot), Cap (3 small). No site exposed GSAP or a Three.js global.
- Tech-looking dark sites drift to the same template (dot network, cyan gradient). The memorable ones have one idea tied to the message: Cogent's swarm spells the brand word, Datalumina's grid carries a real ticket.

## Part 4. Pick list for mianmuneebajaz.com

Facts used: Applied AI Engineering Lead who builds AI for businesses; an email responder that answers price questions from a 100k product catalog; an order rule engine with colour coded cards; an AI voice caller that phones patients; "Anyway", an always-on portal where AI coding helpers work on board tasks and connect to AI assistants over MCP. Anything in [square brackets] needs a figure or fact from the owner.

### (a) Hero concepts

1. **"Boring" in the owner's words.** H1: "I build AI that does the dull work in your business, and does it right." Sub: "Answering price questions, checking orders, calling patients. Real systems running for real businesses." Visual: the current serif H1 over one animated card. Source: Cogent.
2. **Task first.** H1: "Tell me the job your team repeats every day. I'll build the AI that does it." The form field sits in the hero and asks "What is the most annoying 30 minutes of your team's week?" Source: Kuan Yu.
3. **Live inbox.** H1: "A customer asks the price. The answer goes out in [N] seconds." The hero card plays one real-looking email: question in, product found in a 100,000 item catalog, reply drafted. Source: Datalumina's chat loop, built as the existing AgentDemo.
4. **Four jobs, one engineer.** H1: "Email, orders, phone calls, and the code behind them." Four small cards cycle below it: inbox, order card turning green or red, a phone call, the Anyway board. Source: Makeitfuture cards plus Cap's mini UIs.
5. **Swarm word.** A particle swarm spells one plain word per section, "emails", "orders", "calls", "code", then "you" at the contact section. H1: "Practical AI for small businesses, built and run by one engineer." Source: Cogent.
6. **Safety line.** H1: "AI that drafts, checks and calls. You stay in charge." Sub lists what it never does without a person [owner to confirm the real limits for each build]. Source: Handled.
7. **Before and after.** Split hero. Left "Before": "[N] hours a week answering price emails." Right "After": "Answered in [N] seconds, checked by your team." Source: Devsinc's legacy versus AI table.
8. **Two doors.** Only if both audiences stay. H1 as in concept 1, then two buttons: "I run a business" and "I'm hiring". Each scrolls to its own section. Source: NoCodeLab's "which sounds like you" fork.

### (b) Section ideas with example copy

1. **Sound familiar?** Four pain cards in the buyer's voice.
   - "Customers email to ask a price, and someone digs through the catalog to answer."
   - "Every order gets checked by hand before it ships."
   - "Your front desk spends the morning phoning patients."
   - "You have a list of small software jobs nobody has time for."
2. **What I built, in plain words.** One card per build, in the Makeitfuture formula (outcome line, what it reads, what it does, the rule it stays inside).
   - Email responder: "Price questions answered in [time], not [time]. Reads the customer's email, finds the product among 100,000, and writes the reply with the right price. [Owner: does a person approve before send?]"
   - Order rule engine: "Problem orders flagged before they ship. Checks each order against your rules and shows it as a card: green to go, amber to look at, red to stop. [Owner: confirm the colours and what each means.]"
   - Voice caller: "Patients get a call, your staff get [time] back. Phones patients, has the conversation, and passes anything unusual to a person. [Owner: what the calls are for, e.g. reminders or follow-ups, and the handoff rule.]"
   - Anyway: "A workspace where AI helpers pick up tasks from a board and keep working while you sleep. You can ask about progress from the AI assistant you already use."
3. **Your rules.** A three-column table per build: "When this happens", "The AI does this", "A person does this". Example row for email: "Customer asks a price / Finds the item and drafts the reply / [Approves and sends, or spot checks]". Source: Datalumina.
4. **What changed.** Number-first result cards: "[N] hours a week back", "[N]% of price emails answered without a person", "[N] patient calls a day", "[N] orders checked a day". Leave a card out rather than ship "coming soon".
5. **What it never does.** One short list per build. "It never [sends / charges / cancels] without a person." [Owner to supply the true limits.] Source: Handled.
6. **How we'd work.** Four steps. "1. A 30-minute call. You tell me the job. 2. I write down what I'd build, what it costs and how long. 3. I build it and run it next to your team for [two] weeks. 4. You keep it. The code and the data are yours." [Owner to confirm ownership terms.]
7. **Worries I hear.** Objection cards. "Is my business too small for this?", "What if it gets something wrong?", "Our product list is a mess.", "Do I need to change my software?" Each answered in two sentences. Source: Olie.
8. **This is for you if / not for you if.** "For you if a job repeats every day, it follows rules you could write down, and mistakes cost you money. Not for you if you want a chatbot on your website and nothing else." [Owner to edit.] Source: Cogent.
9. **Ask an AI about me.** Footer buttons that open ChatGPT, Claude and Perplexity with a prefilled question such as "What has Muneeb Ajaz built, and would he fit a clinic that wants to automate patient calls?" Pairs with the existing MCP card and an llms.txt. Source: Tribe.
10. **How this page is made.** For technical visitors only, at the bottom: page weight, JS size, Lighthouse scores, and that the animations are CSS. Source: temrysh.com in design.md.

### (c) Animation and interaction ideas, ranked by impact against build cost

| Rank | Idea | Impact | Cost | How to build in Astro |
|---|---|---|---|---|
| 1 | Email card plays one price question end to end | High, it shows the real product | Low | HTML and CSS keyframes on a loop, like Datalumina's 16.8 s chat. No JS. Already close to the current AgentDemo. |
| 2 | Order card turns green, amber or red as rules check it | High, colour coded cards explain the rule engine instantly | Low | CSS keyframes. Add a text label to each colour so colour is never the only cue. |
| 3 | Rules table rows light up in turn | Medium to high, it explains the guardrails | Very low | CSS `animation-delay` per row, or `animation-timeline: view()` on scroll. |
| 4 | Voice call card with a waveform and a live transcript line | High, it is the most unusual build | Low to medium | SVG bars scaled with CSS, transcript lines revealed by keyframes. Optional short audio sample on click only, never autoplay. |
| 5 | MCP connect card: "Ask your assistant how the board is going" | Medium, strong for technical visitors | Low | Reuse the existing Cap-style connect card. Two chat bubbles and a board card ticking to done. |
| 6 | "Ask about my work" assistant that scopes a job and gives a rough range | Very high if it works | High, it needs a server and model costs | A Cloudflare Worker or similar behind one island. Ship last. Fall back to a form. Source: NoCodeLab Nova. |
| 7 | Particle swarm spelling a word per section | High, memorable | Medium to high | One WebGL or 2D canvas, points sampled from text drawn to an offscreen canvas, loaded after `load` with `client:idle`. Static SVG word for reduced motion. Budget under 15 KB of JS. Source: Cogent. |
| 8 | Hidden terminal on "~" | Low for buyers, fun for engineers | Low | A small island that lists the builds as commands. Source: Sam Dyatt. |

Rules that hold for all of them: content visible before script runs, a pause control on anything that loops longer than 5 seconds, `prefers-reduced-motion` shows the final frame, no smooth scroll library, no preloader.

### (d) Proof and trust for a solo engineer with no big logos

- **Systems running now.** Name each build and how long it has run: "Answering price emails since [month year]". Running time is proof a solo engineer has and an agency logo does not show.
- **Volume numbers.** "[N] emails answered", "[N] orders checked", "[N] calls placed". The 100k catalog size is a usable number today.
- **Short screen recordings.** 10 to 20 second muted clips of the real tools, with names blurred. A recording beats a mockup (Kuan Yu shows what an empty slot costs).
- **One named quote per build.** Even one line from the business owner or manager, with first name, role and business type, or anonymised by role and city as NoCodeLab does.
- **The rules and limits table.** Saying what the AI will not do builds trust with owners who fear mistakes.
- **Ownership and exit.** "You keep the code and the data. If we stop working together, it keeps running." [Owner to confirm.]
- **Risk reducers under the button.** "Reply within 24 hours", "Fixed price before any work starts", "NDA on request". Source: Space-O.
- **Before and after list.** "Tools or tasks this replaced" in Handled's format, for example "Checking every order by hand. Replaced with: [the rule engine]".
- **Live status.** A small "Running" panel for Anyway or the responder with uptime [only if the owner can expose a safe public status].
- **Writing.** One honest write-up per build with "what I'd do differently", as recommended in design.md.

### (e) CTA and offer framing

1. **Paid fixed-price audit with a guarantee.** "The Busywork Audit: $[price]. Two calls, one written plan naming each task, the hours it takes and what AI can do about it. If I can't find [N] hours a week to save, you don't pay." Source: Cogent's "$697 Teardown".
2. **Free call with a written output.** "Book a free 30-minute call. You'll get two or three ideas in writing, whether you hire me or not." Source: Handled.
3. **One task, fixed price.** "One job automated for $[price]. Done when your team uses it without me. If the manual work comes back within 30 days, you get your money back." Source: Kuan Yu.
4. **Packages with "from" prices.** "Email responder from $[price]", "Order checks from $[price]", "Patient calls from $[price] plus $[monthly]". Source: Handled, Olie.
5. **Price range beside the last button.** "Most projects cost $[low] to $[high]. Fixed price, agreed before I start." Source: LeftClick.
6. **Task-first form instead of a calendar.** One field: "What job does your team repeat every day?" Then name and email. Source: Kuan Yu.
7. **Two paths.** "Book a call" and, for technical buyers, "Connect your AI assistant" using the MCP card. Or "Ask the assistant / or just email me", as Monogram does.
8. **Employer path, if kept.** A quieter second line under the main CTA: "Hiring? Read the CV" with the role keywords. Source: Dvorson, Joel Kahn in design.md.

Under whichever button is chosen, add two or three risk reducers from (d).

## Sources (all checked 2026-12-08)

https://cogentlabs.co/, https://devsinc.com/, https://trycap.dev/, https://handledagency.co/, https://www.datalumina.com/, https://olie-website.pages.dev/, https://kuanyu-dev.pages.dev/, https://leftclick.ai/, https://samdyatt.com/, https://mmg-website-csc.pages.dev/, https://www.morningside.ai/, https://dvorson.github.io/, https://www.nateherk.com/, https://nocodelab.ai/, https://monogram.io/, https://www.fractional.ai/, https://www.makeitfuture.com/, https://azumo.com/ and https://azumo.com/get-pricing, https://www.tribe.ai/, https://www.spaceo.ai/, https://www.leewayhertz.com/, https://www.distyl.ai/. Raw notes: [raw/portfolios-raw.md](raw/portfolios-raw.md) and [raw/agencies-raw.md](raw/agencies-raw.md).
