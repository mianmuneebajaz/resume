# AI consultant and AI engineer portfolio sites: raw findings

Date checked: 2026-12-08. Every site was opened in Playwright at 1440x900 and scrolled to the bottom. Quotes are copied from the rendered page text. Screenshots are in /work/scratch/chat-jzdwx9qfbd/ as `pf-<name>-hero.png` (first screen) and `pf-<name>-full.jpg` (full page).

The target in each "borrow" and "avoid" line is a solo Applied AI Engineering Lead with a dark Astro static site that sells AI builds to small businesses.

## Pages that failed or were dropped

- jxnl.co (Jason Liu): Playwright got `net::ERR_CONNECTION_RESET` twice. WebFetch worked and showed the consulting, expert calls and training offers are now closed, so the page no longer sells anything. Dropped.
- parlance-labs.com (Hamel Husain): loads, but it now sells only a course ("Learn to build AI that works in production."). No consulting pitch. Dropped.
- liamottley.com: a link page with "I rebuild companies to be AI-native in 7 days, not 7 months." and social links. Too thin. Dropped.
- sagnikbhattacharya.com and lilachbullock.com: in the shared browser tab both landed on fractional.ai, while curl returned 200 from the real domains. Another session was probably driving the same tab, so I could not verify them. Not analysed.
- skylarpayne.com and v-squared.ai: no response from curl. Not analysed.

## Summary table

| # | Site | Who it serves | Background | Price shown | Main CTA text | Motion tech |
|---|------|---------------|------------|-------------|---------------|-------------|
| 1 | handledagency.co | Small business owners, Greenville SC | Dark (rgb 20,14,11) | Yes, from $1,000 | "BOOK A FREE CALL →" | AI image art, light CSS |
| 2 | datalumina.com | E-commerce brands | White with a navy hero card | No | "Request to work with us" | CSS keyframes, no JS libs |
| 3 | olie-website.pages.dev | SMBs with 10 to 500 staff | White / cream | Yes, $2,500 audit | "Book a free 30-min intro" | None, Astro 6.2.2 |
| 4 | kuanyu-dev.pages.dev | Anyone with a repetitive task, Singapore | White | Yes, S$400 | "Tell me the task" | Self-hosted webm slot |
| 5 | leftclick.ai | B2B and service businesses | Light grey | Yes, "start at $5K" | "Book a free growth call" | CSS marquee |
| 6 | samdyatt.com | Small teams, law firms, orgs | Off-white with a desk scene | No, first call free | "Book a free call" | CSS keyframes plus SVG and images |
| 7 | mmg-website-csc.pages.dev (MacNeil Media Group) | Funded startups and growing companies | Dark (rgb 10,10,15) | Pricing page linked | "Book a Technical Assessment" | Canvas 2D particle field, Astro |
| 8 | morningside.ai | Mid-size companies and enterprise | Dark (rgb 8,8,8) | No | "GET IN TOUCH" | Webflow, one Lottie |
| 9 | dvorson.github.io | Hiring managers and enterprise buyers | Off-white | No | "Read the CV" | WebGL2 hero canvas, Astro |
| 10 | nateherk.com | Learners and creators (education) | Light grey | No | "Watch on YouTube" | WebGL glass canvas, custom JS |

---

## 1. Handled (Keegan Sullivan), https://handledagency.co/

Note: https://handled.pages.dev/ redirects here.

- **Who it is for.** Owners of small local businesses. "Handled is Keegan Sullivan, building custom software in Greenville, South Carolina."
- **Hero headline.** "YOUR BUSINESS, HANDLED." The subline reads: "We build the software and automations your team keeps wishing somebody would build, for owners who'd rather fix the process than hire around it. Fixed price."
- **How it explains AI to non-technical buyers.** It sells outcomes in the owner's language and barely says "AI". Example: "YOUR MORNING, MINUS THE BUSYWORK. We find the repeatable stuff your team does by hand and build something that does it for them." The Command Center product sets clear safety limits: "One screen for the person in charge: what needs you today, what's slipping and what's working. It reads and drafts. It never sends, deletes or pays." There is also "REPLACE TASKS, NOT PEOPLE. Keep a human in the loop."
- **Proof patterns.** Google reviews come straight after the hero ("REAL REVIEWS, STRAIGHT OFF GOOGLE." plus "READ THEM ALL ON GOOGLE ↗" and "WORKED WITH US? LEAVE A REVIEW →"). A carousel shows "Four products we built and run ourselves. Open any of them on your phone and poke around." A before and after section lists SaaS tools that clients cancelled: "TOOLS OUR CLIENTS STOPPED PAYING FOR." gives "SQUARE ONLINE, canceled. Replaced with: ITS OWN STOREFRONT". A photo of the founder sits beside "The person you talk to on the first call is the person accountable for whether the thing works."
- **Section order.** Hero with a handshake image, Google reviews, three full-bleed promise panels ("YOUR MORNING, MINUS THE BUSYWORK.", "YOU OWN THE RECORD.", "REPLACE TASKS, NOT PEOPLE."), WHAT WE BUILD (priced list), PRODUCTS WE BUILT AND RUN (carousel), TOOLS OUR CLIENTS STOPPED PAYING FOR, HOW IT WORKS (3 steps), WHO YOU'LL WORK WITH, COMMON QUESTIONS, then the closing CTA "GOT A MESS? HAND IT OVER.", then the footer.
- **CTA style.** It books a free call through its own booking subdomain (book.handledagency.co), with a second, softer option for meeting locally. Buttons: "BOOK A FREE CALL →" and "GRAB A COFFEE →". Prices are on the homepage: "BUILD ... FROM $5,000", "COMMAND CENTER ... FROM $197/MO", "FRONT DOOR ... $1,000", "BUSINESS IN A BOX ... $7,500 + $1,997/MO". The payment terms are spelled out: "half to start, a quarter at the midpoint, a quarter at launch." The closing promise reads: "You'll get two or three ideas in writing, whether you hire us or not."
- **Standout visual.** A set of AI-generated photo panels, each showing a robot hand working with a tattooed human hand: a handshake, serving coffee, a turntable, sketching. Each panel sits on a strong single-colour field (oxblood, orange, teal). Headings use heavy condensed Archivo Variable at 96px, with monospace small caps for the nav. These are static images with light CSS motion, and the page has no canvas, GSAP or Lottie.
- **Borrow.** Put prices on the homepage as named, fixed-price packages, and back them with a "stopped paying for" before and after list. Small business buyers understand that list straight away.
- **Avoid.** Using AI-generated robot hand imagery as the main visual. It is memorable, but a robot hand reads as stock "AI" and spends the hero on art that says nothing about the work. On a dark site, a real artefact (a dashboard or an inbox) carries more meaning.

## 2. Datalumina (Dave and Joris Ebbelaar), https://www.datalumina.com/

- **Who it is for.** E-commerce brands with support teams on Gorgias, Zendesk or Gmail. Clients deal directly with two named founders.
- **Hero headline.** "We help e‑commerce brands scale support with AI agents". The subline reads: "Inside the helpdesk you already use and alongside the team you already have."
- **How it explains AI to non-technical buyers.** It explains the work as one concrete loop. The steps are "A ticket comes in", "The agent answers or drafts", "Your team checks and corrects", "The agent learns", and a "Your rules" table maps ticket types to actions: "Where is my order / Sends the tracking link", "Refund request / Sends the refund form", "Damaged order, double charge / Goes to your team, with a summary". The FAQ handles the fear of replacing staff: "No. They take the tickets that repeat, like order status and returns, so your team has time for the customers who need a person."
- **Proof patterns.** A row of integration logos sits under the hero (zendesk, gorgias, Help Scout, intercom, WhatsApp, shopify). A stat band reads "1M+ tickets handled", "79% of tickets handled without human input" and "24/7 running alongside your team". Three named founder testimonials have photos, and one includes an ROI figure: "delivered a 43% reduction in operational costs." Two founder photos say "When you work with us, you work with Dave directly."
- **Section order.** Hero, integration logo strip, "AI agents that work alongside your team" (4-step loop with a live WhatsApp demo and a rules table), stats band, "What clients say", "AI support is only as good as its setup" (founders), "Your competitors already answer with AI" (4 benefit cards with pixel charts), "Questions before you start" (11 FAQs), "Tell us about your support challenges" (CTA block), footer.
- **CTA style.** It asks for an application instead of offering a calendar: "Request to work with us", "Work with us", "See how it works". There is no price: "The amount depends on your volume, your channels and your systems. Tell us about your support and we'll give you a price after the first call." A time to value line states "How fast can we go live? In two weeks."
- **Standout visual.** The hero card has a grid of blue pixel squares on navy, and WhatsApp and email icons light up as a ticket moves through it. The "How it works" panel plays a chat: "Hi, where is my order?" becomes "It's on its way. Here's your tracking link." and is tagged "Answered by the agent". It is pure CSS: keyframes `hero-state-in`, `hero-state-ai`, `hero-state-done` and `hero-state-leave` run on a 16.8s loop, with `@property` and `animation-timeline` in the CSS. It has no canvas, GSAP, Lottie or Three.js. The site runs on Next.js (Turbopack chunks). Benefit cards reuse the same pixel squares as tiny bar charts, which keeps one visual language across the page.
- **Borrow.** The "Your rules" table, which pairs a ticket type with what the agent does and what goes to a human. It explains autonomy and guardrails to an owner in three rows, and you can build it as a static Astro component with CSS keyframes and no JS.
- **Avoid.** Leaving price off with no anchor at all. A solo seller to small businesses loses buyers who will not "request" without a ballpark. At minimum, give a "from" figure.

## 3. Olie, https://olie-website.pages.dev/

Note: this is a Cloudflare Pages preview URL (it links to hello@olie.com), so it may be a staging build. Built with Astro v6.2.2.

- **Who it is for.** "AI consulting for SMBs", aimed at businesses with 10 to 500 people. The founder has 30 years as a CTO, CFO and COO.
- **Hero headline.** "AI that actually moves the needle for your business."
- **How it explains AI to non-technical buyers.** A use case grid in plain language, under the heading "Real wins, not science projects." Example: "The knowledge in your team's head, on tap. Turn SOPs, contracts, manuals, and old emails into a private assistant your team can ask in plain English." It also answers owner objections directly ("The worries every owner brings to the first call."), with cards such as "We're too small for AI.", "It's going to cost a fortune.", "Our data is messy." and "How do I know it's actually working?" The answer to "Our data is messy.": "Everyone's is. We work with what you have, fix the parts that block real outcomes, and don't sell you a year-long data project you don't need."
- **Proof patterns.** Weak. There are no logos, testimonials or numbers. It relies on founder experience and a quote from Goldratt's The Goal. The "why AI fails" section lists three reasons: "Wrong problem picked", "Dies in the messy middle", "Nobody knows what changed".
- **Section order.** Hero, "WHY OLIE" (3 failure reasons), "WHERE TO LOOK" (constraint framing and quote), "WHERE SMBS ARE PUTTING AI TO WORK" (6 use cases), "WHAT WE HEAR MOST" (4 objections), "HOW WE WORK TOGETHER: 3 ways in." (priced tiers), "MEET THE FOUNDER: The Glue.", then the closing CTA "A 30-minute conversation. No slide deck. No sales pitch."
- **CTA style.** A free intro call, plus priced tiers. Buttons: "Book a free 30-min intro", "Book a consult", "Book a free intro". A price strip sits under the hero buttons: "Flat-fee audit · Monthly retainers from $2,000 · No long-term lock-in". Tiers: "AI Opportunity Audit ... $2,500 flat", "Strategy & Roadmap ... From $2,000/mo", "Build & Operate ... From $3,500/mo".
- **Standout visual.** Nothing notable. It uses a logo illustration in a card and a cream gradient hero, with no animations (zero running CSS animations, no canvas).
- **Borrow.** The objection cards, which quote the owner's own worry as the heading ("Our data is messy.") and answer it in two sentences. They map well to small business buyers.
- **Avoid.** Its stock phrasing ("moves the needle", "cut through the noise", "Less hype. More outcomes.") and the heavy em dash use in the copy. Lines like these could sit on any consultant's site.

## 4. Kuan Yu, https://kuanyu-dev.pages.dev/

- **Who it is for.** Individuals and small teams in Singapore with one recurring manual task. A sibling page, /fde.html, pitches him for forward deployed roles.
- **Hero headline.** "Make One Annoying Task Disappear". The subline reads: "Tell me the most annoying 30 minutes of your week."
- **How it explains AI to non-technical buyers.** It never mentions AI. The offer is one session and one tool: "We sit together, choose one recurring task, and build a small tool for it on your own machine. It is yours to keep." A three-row spec makes the deliverable concrete: "BRING One real example of the task.", "LEAVE WITH A working tool and a one-page cheat sheet." and "DONE WHEN You can use it without me."
- **Proof patterns.** A risk reversal instead of social proof: "If the manual work comes back, you get a full refund. The refund window is 30 days." A proof video slot (a self-hosted `clip-01.webm`) sits under "A real task, from manual to repeatable", with an honest placeholder: "Until it is ready, the page keeps this exact slot and ships without pretending there is evidence that does not exist yet."
- **Section order.** Hero with price and refund, offer description, BRING / LEAVE WITH / DONE WHEN table, proof clip, FAQ accordion ("What happens in the session?", "What counts as the task coming back?", "Is there a subscription?", "Why work with me?"), then an intake form, then the footer line "One task. One session. Yours to keep."
- **CTA style.** An inline intake form instead of a calendar. Button: "Tell me the task". The form asks "What is the most annoying 30 minutes of your week?" and has a "Send the task" submit button. The price is stated up front: "S$400 flat for one working session."
- **Standout visual.** Deliberately plain. It uses a Charter serif at 70px, monospace labels and hairline rules, with no scripts beyond `form.js`. It reads like a one-page contract.
- **Borrow.** The productised entry offer with a fixed price, a defined "done when" and a refund. A small business owner can say yes to it without a sales call. The question in the form field is also a better prompt than a blank "message" box.
- **Avoid.** Shipping with an empty proof slot. Saying so is honest, but the space would do more with even one short screen recording.

## 5. LeftClick (Nick Saraev), https://leftclick.ai/

- **Who it is for.** "AI-driven growth systems for agencies and service businesses" (meta description). Team-led, with the founder's YouTube audience as the main draw.
- **Hero headline.** "The definitive AI growth partner for fast-moving B2B companies." The subline reads: "AI systems that generate leads, close deals, and scale operations. Built by a team that has done it across 20+ industries."
- **How it explains AI to non-technical buyers.** It talks in revenue outcomes, not features: "Nick & his team scaled Dental Media Corp from a regional shop to $2M/yr, built 1SecondCopy to $90K/mo with just 2 operators, and grew Maker School to $250K/mo using the same automations we sell to clients."
- **Proof patterns.** A heavy stat row in the hero: "$10M+ revenue generated", "20+ industries served", "1M+ followers worldwide", "7 yrs production AI". A scrolling logo marquee reads "NICK & HIS TEAM HAVE WORKED WITH" (Anthropic, MrBeast, Notion, Wix, HeyGen, VEED, Lightricks, Durable). Case cards use one-line outcomes ("$90,000/m, 2 operators."), and an embedded YouTube video sits on the page. "We use our own systems" works as proof that they rely on the same tools.
- **Section order.** Hero with stats, logo marquee, "$10M+ in revenue generated for clients.", "Some of our work." (3 cases), "Building with AI since 2019." (team bios), "We don't just advise. We build." (4 reasons), "And we teach, too." (audience stats), "From first call to launch." (4 steps), then "Ready to scale with AI?"
- **CTA style.** A free audit call on cal.com. Buttons: "Let's talk", "Book a free growth call", "Book a workshop". Step 1 is the audit: "Funnel map audit: A free 30-minute session where we audit your funnel, identify bottlenecks, and map out exactly where AI can move the needle." The price is shown as a range next to the final CTA: "Engagements typically start at $5K. Most projects range $10K-$50K." Fixed price is a selling point: "No hourly billing, no scope creep, no mystery invoices."
- **Standout visual.** Minimal. It uses DM Sans on light grey and a pill CTA with an arrow in a circle, and the only animation is a CSS `marqueeScroll` logo ticker (25s). Built on a custom static build with `interactions.js`.
- **Borrow.** Turning the free call into a named audit with a clear deliverable ("Funnel map audit"), and placing the price range right beside the last button.
- **Avoid.** Leaning on audience size ("1M+ followers") as proof. A solo engineer without a large following should lead with client outcomes, not reach.

## 6. Sam Dyatt, https://samdyatt.com/

- **Who it is for.** Small teams and organisations without IT staff, plus hiring managers. He sells app builds, AI workshops and IT.
- **Hero headline.** "I fix things, then I build new ones." The subline reads: "I'm Sam. Fifteen years in systems and IT, most recently supporting 65+ law firms. Now I also build apps for iPhone, Mac and the web, and help teams put AI to work."
- **How it explains AI to non-technical buyers.** It frames AI as a hands-on workshop with tangible outputs: "A hands-on session, on-site or over video. We look at how your team works, set up the tools, and your people build working examples before we finish." The deliverables are listed: "A map of where AI fits your work", "Tool setup and team training", "A written plan and a follow-up session".
- **Proof patterns.** A stat row: "15+ years in systems and IT", "65+ law firms supported", "3 apps shipped in 2026", "5 certifications, Apple to Fortinet". Shipped products have live links ("App Store ↗", "gettinsel.app ↗", "veritasvillage.org ↗"). A detailed experience timeline and a certifications list follow. There are no testimonials.
- **Section order.** Interactive desk hero, stats, "Things I've shipped." (3 products), "Fifteen years of keeping systems running." (experience, skills, certifications), "Need something built, set up or explained?" (3 services), "Smaller things, and what I do for fun." (side projects), "A bit about me.", then "Got a project or a role?"
- **CTA style.** A free short call on cal.com: "The first 20-minute call is free, and I'll tell you straight away whether I'm the right person for it." The page says "Pricing depends on the job." Buttons: "Book a call", "Book a free call", "Hire me", "Let's talk".
- **Standout visual.** The hero is a top-down desk scene on a wood background. A laptop shows the hero text on its screen, surrounded by a notebook, a screwdriver, a phone, a water bottle, fairy lights, a TARDIS, a wizard miniature, a sticky note reading "press ~ for the terminal" and an envelope with "Let's talk!". Every object is clickable ("click anything on the desk · press ~ for a terminal"), a hidden terminal accepts commands such as `resume`, and there is a mute toggle for sound. It is built with HTML, SVG (39 SVG elements), images and many CSS keyframes (`drop`, `roll`, `twinkle`, `bulbs`, `fly` and others), with no canvas or animation libraries, and it respects `prefers-reduced-motion`.
- **Borrow.** The terminal easter egg (press ~). A dark Astro site can ship one cheaply as a small island, and it signals engineering skill without bothering business buyers, who can ignore it.
- **Avoid.** A playful hero that hides the offer. A business owner has to scroll past the desk and the work history to reach "Hire me", and the services section sits halfway down the page.

## 7. MacNeil Media Group (solo senior engineer), https://mmg-website-csc.pages.dev/

Note: a Cloudflare Pages URL, built with Astro.

- **Who it is for.** "Funded startups and growing companies" (meta description). One of its active clients is a hospitality group.
- **Hero headline.** "20 years of infrastructure. Now I build AI on top of it."
- **How it explains AI to non-technical buyers.** Through cost savings. A table compares SaaS tools with their open-source replacements (for example Zapier / Make against "n8n / Apache Airflow" at "Free + hosting"), followed by "No per-seat fees that scale against you." The results card reads: "$50K+/year saved by replacing 6+ SaaS tools with open source", credited to an active hospitality client with 10 properties.
- **Proof patterns.** Credential stats: "20+ YEARS ENGINEERING", "USPTO PATENT HOLDER", "10,000+ SERVERS MANAGED", "29+ SERVICES SELF-HOSTED". An employer logo row reads "ENGINEERING EXPERIENCE AT" (Salesforce, CVS Health, EMC Corporation and others). A certifications list follows. One AI case study describes an autonomous podcast: "28+ episodes produced with zero manual intervention per episode." There is a live status section ("Everything up. Always.") and a lead magnet ("The Technical Scaling Checklist").
- **Section order.** Hero, stats, employer logos, "What I do." (Architect, Automate, Build), "Selected Work", "How I work." (Assess, Plan, Build, Partner), "Open-source infrastructure. Enterprise reliability." (cost table), certifications, "Proven results.", "Everything up. Always.", "The Technical Scaling Checklist", "The Daily AI Briefing", then "Ready to scale your infrastructure?"
- **CTA style.** It sells an assessment first. Buttons: "Book a Technical Assessment", "View Case Studies", and "Book a Call" in the nav. A scarcity line sits under the hero saying it is accepting one or two new engagements for Q2 2026. The Q2 date was stale when checked in December 2026. A pricing page is linked from the nav.
- **Standout visual.** It is the closest match to the target brief: a dark Astro site (`rgb(10, 10, 15)`, Inter Variable at weight 900 and 96px) with a cyan to green gradient on the second half of the headline. A fixed, full-viewport `<canvas id="particle-canvas">` (2D context, `pointer-events-none`, z-0) draws a slow constellation of green and violet dots joined by thin lines behind all content. A large faint "M" monogram sits behind the hero, and cards fade up with a CSS `fadeInUp` keyframe.
- **Borrow.** The SaaS versus self-hosted cost table. It turns a technical choice into dollars, which a small business owner can act on.
- **Avoid.** The stock "network of dots" particle canvas and the dated scarcity line. Both read as template parts. A stale "accepting engagements for Q2 2026" in December also signals that nobody maintains the site.

## 8. Morningside AI (Liam Ottley), https://www.morningside.ai/

- **Who it is for.** Startups up to enterprises, with case studies in aged care, industrial distribution and an NBA team.
- **Hero headline.** "We don't just talk AI. We deliver it." The subline reads: "We help companies identify AI opportunities that will actually transform their business, then we build it, deploy it, and train your team to use it."
- **How it explains AI to non-technical buyers.** A story of the buyer's pain told in big type before any offer: "You bought the AI tools. Read the case studies. Attended the webinars." followed by "But months later, the tools sit unused. The pilots never scaled. And nobody can explain what ROI actually looks like." and then "You're not behind. You're just stuck in the same place everyone gets stuck." The process has three steps (Identify, Develop, Adopt), with "we find the 5% of opportunities worth building."
- **Proof patterns.** Client logos under the hero (Sydney Roosters, BarkBox, Milwaukee Bucks, Citation, Dent Ops, Asmuss). Two named testimonials, for example "In just nine weeks, Morningside uncovered critical inefficiencies and clear opportunities for AI automation." (Marita, ASMUSS). A stat ticker: "13.4m views on YouTube", "48+ successful client engagements", "11+ industries served". Three case study cards follow.
- **Section order.** Hero, client logos, pain narrative in large H2s, "That's why we built Morningside.", "Our days consist of three things..." (Identify, Develop, Adopt), testimonials, stat ticker, case studies, FAQs, newsletter signup, then the closing "AI is here. Most will react. The few with a plan will lead. We build for those few."
- **CTA style.** A contact form or email with no calendar and no price. The button "GET IN TOUCH" repeats four times, and the only direct link is `mailto:info@morningside.ai`.
- **Standout visual.** Dark (`rgb(8, 8, 8)`) with a teal radial wash and faint diagonal light beams. The headline is Poppins at weight 300 and 72px, with a white to mint gradient across "We deliver it." Built on Webflow with jQuery, it has one Lottie element and a CSS ticker, and no canvas or GSAP.
- **Borrow.** The light-weight, large display headline with a gradient only on the payoff phrase. It looks premium on a dark background and costs nothing to build in CSS.
- **Avoid.** The hype closer ("The few with a plan will lead.") and a mailto-only CTA. A small business owner wants a calendar slot or a price, not a slogan.

## 9. Anton Dvorson, https://dvorson.github.io/

- **Who it is for.** Hiring managers and enterprise teams. It is more of a job-winning portfolio than a client funnel, though it has a /pricing page.
- **Hero headline.** "I design and build AI systems and the platforms they run on". The words "AI systems" are set in orange italic Playfair Display.
- **How it explains AI to non-technical buyers.** It mostly does not, since it addresses technical buyers. The clearest plain-English line is in the reflow demo: "The demo is the easy part. The hard part is a system that still behaves at 2am on a Friday, six months after launch, when nobody remembers the details of how it was built."
- **Proof patterns.** A stat row: "12+ YEARS OF ENTERPRISE DELIVERY", "Fortune-500 RETAIL, TELECOM & MEDIA CLIENTS", "78% FASTER MULTI-BRAND ONBOARDING", "25% CRASH RATE REDUCTION". Case cards anonymise the client ("MAJOR EUROPEAN TELECOM OPERATOR") but give the stack and duration (for example 6 months, May to October 2025). Two long-form articles follow, for example "Why Your RAG Implementation Isn't Working (And How to Fix It)".
- **Section order.** Hero, stats, "01 Selected work", "02 Writing", "SIDE EXPERIMENT: DOM-FREE TEXT REFLOW", "03 Get in touch" (form).
- **CTA style.** CV-first. Buttons: "Read the CV" and "Case studies", plus a contact form with a "Send message" button and an email address. No price on the homepage.
- **Standout visual.** Two pieces. A full-bleed `<canvas id="hero-canvas">` with a WebGL2 context sits behind the hero and draws a faint, grainy texture of noise or text. The second is an interactive demo built on chenglou/pretext: "Drag the orange block: lines are laid out with arithmetic, not DOM measurement." A paragraph of text reflows live around a block you drag. The site is Astro, with editorial styling: Playfair Display headings, monospace labels, and an off-white background (`rgb(250, 250, 248)`).
- **Borrow.** One small interactive demo that shows how you think, such as text reflowing around a draggable block. On an AI site, the equivalent is a tiny live demo a visitor can drag or type into.
- **Avoid.** Anonymised enterprise cases with stack lists as the main proof. Small business buyers cannot connect "Azure Cosmos DB (Gremlin)" to their own problems.

## 10. Nate Herk, https://www.nateherk.com/

Note: an education brand, not a builder for hire. Included for its hero technique and its "non-technical" positioning. Its "Work with Me" link goes to partnerships.

- **Who it is for.** Non-technical people who want to learn AI automation, and sponsors.
- **Hero headline.** "AI automation made easy." The subline reads: "I help people master AI agents, build automations, and turn their skills into income."
- **How it explains AI to non-technical buyers.** It leads with the founder's background: "I didn't come from a technical background, and you don't need to either."
- **Proof patterns.** Audience stats above the headline: "1,000,000+ YouTube subscribers" and "450,000+ AI Automation Society members". A press list ("Forbes Named one of the top AI sources for business owners"), awards ("n8n Verified Expert Partner"), event photos and a #1 bestseller book.
- **Section order.** Stats and hero with a cut-out portrait, "What I'm up to", "Recognition" (press, awards), "I didn't come from a technical background...", "Same job in every room." (photos), "Becoming AI Native" (book), then "New YouTube videos every week."
- **CTA style.** It points to free content. Buttons: "Watch on YouTube", "Join AI Automation Society", "Work with Me". No booking.
- **Standout visual.** A fixed full-viewport `<canvas id="glass" class="nh-glass">` with a WebGL context renders a fluted, ribbed-glass refraction effect. Blue light bands smear through vertical glass ridges behind a portrait cut-out. Custom scripts `glass.js` and `scrollcraft.js` drive it, using `requestAnimationFrame` and `IntersectionObserver`, with no Three.js or GSAP. The CTA animates in with the Web Animations API.
- **Borrow.** A fluted-glass WebGL backdrop is one fragment shader on one canvas. On a dark Astro site it could sit behind a hero card and drift with the pointer, without any library.
- **Avoid.** Audience counts as the first thing in the hero. For a builder selling to clinics and shops, the first numbers should be client outcomes.

---

## Patterns across the set

- **Prices on the page.** Prices on the page are common among the sites that sell to small businesses (Handled, Olie, Kuan Yu, LeftClick). The enterprise-leaning sites hide them (Datalumina, Morningside, Dvorson).
- **Free calls as named audits.** The free call is usually framed as an audit or a scoping session with a written output, for example "Funnel map audit", "You'll get two or three ideas in writing, whether you hire us or not." and "AI Opportunity Audit ... $2,500 flat".
- **Plain-English mechanisms beat the word "AI".** The strongest non-technical explanations show one loop with human checkpoints (Datalumina's rules table, Handled's "It reads and drafts. It never sends, deletes or pays.") rather than listing capabilities.
- **Risk reversal and ownership language.** Examples are "YOU OWN THE RECORD.", "It is yours to keep.", "Yours to keep, with or without us." and Kuan Yu's 30-day refund.
- **Motion tech.** Most of the motion is CSS keyframes. Canvas appears on three sites: one 2D particle field (MacNeil) and two WebGL backdrops (Dvorson, Nate Herk). None of the ten load GSAP, Three.js or Framer Motion. One Webflow site uses Lottie.
- **Dark sites in the set.** Handled, MacNeil and Morningside. Handled shows dark can carry warmth with strong colour fields and photography. MacNeil shows the risk of the generic dark tech look (particle network, cyan gradient).

## Screenshot files

All in /work/scratch/chat-jzdwx9qfbd/:
pf-handled-hero.png, pf-handled-full.jpg, pf-datalumina-hero.png, pf-datalumina-full.jpg, pf-olie-hero.png, pf-olie-full.jpg, pf-kuanyu-hero.png, pf-kuanyu-full.jpg, pf-leftclick-hero.png, pf-leftclick-full.jpg, pf-samdyatt-hero.png, pf-samdyatt-full.jpg, pf-macneil-hero.png, pf-macneil-full.jpg, pf-morningside-hero.png, pf-morningside-full.jpg, pf-dvorson-hero.png, pf-dvorson-full.jpg, pf-nateherk-hero.png, pf-nateherk-full.jpg, plus dropped sites pf-parlance-*, pf-liamottley-*.
