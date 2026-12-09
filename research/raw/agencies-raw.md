# AI agency website teardown, 2026-12-08

Ten live sites were analysed in a real browser. Each was loaded at 1280x800, scrolled, screenshotted and inspected for computed styles and animation tech. Quotes are copied from the page text. Screenshots are in /work/scratch/chat-jzdwx9qfbd/ as ag-<name>-hero.png and ag-<name>-mid.png.

Mix: 4 boutique (Morningside AI, NoCodeLab.ai, Monogram, Fractional AI), 4 mid (Makeitfuture, Azumo, Tribe AI, Space-O AI), 2 large (LeewayHertz, Distyl).

Failed or skipped:
- flowmondo.com returned a Cloudflare 403 block ("Sorry, you have been blocked") on both www and bare domain.
- leanware.co returned the same Cloudflare 403 block.
- lazarev.agency failed with net::ERR_QUIC_PROTOCOL_ERROR.
- spaceo.ai and makeitfuture.com each failed once with ERR_QUIC_PROTOCOL_ERROR and loaded on retry.
- Fractional AI now shows a top banner "Fractional AI is now Ode with Anthropic! Please visit our new website", so treat its site as legacy.
- azumo.com/pricing is a 404. The real pricing page is azumo.com/get-pricing, which was read with WebFetch, not the browser.

---

## 1. Morningside AI (boutique)

- URL: https://www.morningside.ai/
- Who it is for: companies from startups to enterprises that bought AI tools and saw no results. The logo row is labelled "FROM NEXT-GEN STARTUPS TO ESTABLISHED ENTERPRISES:". Case studies cover an Australian aged care provider, a New Zealand industrial distributor and an NBA franchise.
- Hero headline: "We don't just talk AI. We deliver it."
- Subhead: "We help companies identify AI opportunities that will actually transform their business, then we build it, deploy it, and train your team to use it."
- How it explains AI to non-technical buyers: it skips use cases and names the buyer's pain instead. "But months later, the tools sit unused. The pilots never scaled. And nobody can explain what ROI actually looks like." Then a three-step Identify, Develop, Adopt process: "Every project starts with clarity." and "From there, we find the 5% of opportunities worth building."
- Proof: client logos, two named testimonials (Marita at ASMUSS, Josh at Ashcroft Homes), a scrolling stats ticker ("13.4m views on YouTube", "90k in our online community", "2,700+ empowered through our programs", "48+ successful client engagements", "11+ industries served"), three case study cards. No ROI calculator, no demo, no pricing.
- Section order: hero, logo row, pain story told across five short H2s, "That's why we built Morningside.", three-step process, testimonials, stats ticker, case studies, FAQ, newsletter signup, closing line "AI is here. Most will react. The few with a plan will lead. We build for those few."
- CTA: one CTA used everywhere, "GET IN TOUCH" (white button, arrow chevron). No free audit offer and no pricing. The secondary conversion is a newsletter ("Practical AI. In your inbox.").
- Visual: near black background rgb(8,8,8), Poppins at 72px weight 300 for the H1, and a white to mint green gradient across the headline. Faint diagonal light shards sit behind the hero. The Identify, Develop and Adopt step icons are Lottie JSON files (Identify.json, Develop.json, Adopt.json) run through Webflow's Lottie integration. No canvas, no video, no GSAP global. The stats strip is a ticker from the lumious-components script.
- Borrow: the pain story written as a run of short headlines before any offer appears. It reads like the buyer's own thoughts and fits a dark site.
- Avoid: the vanity stats (YouTube views, community size). They prove audience, not delivery, and a solo builder has no equivalent anyway.

## 2. NoCodeLab.ai (boutique, UK)

- URL: https://nocodelab.ai/
- Who it is for: non-technical business leaders who want their own teams building with AI, plus accelerator programmes. The FAQ says "Most of our clients aren't. Manufacturing, professional services, fashion, education."
- Hero headline: "Build AI Capability. Embed new skills in your business." The first sentence is bold black and the second grey.
- Subhead: "We design the system, guide your team to run it, and step back when they are AI fluent."
- How it explains AI to non-technical buyers: a "Which of these sounds like you?" fork with two doors, and a frank note: "You've probably been sold AI before. A strategy that lived in a deck. An audit that recommended another audit. A training day nobody applied the following Monday."
- Proof: "TRUSTED BY 3,000+ BUSINESS LEADERS" logo row, then a "PROOF, NOT PROMISES" bento grid that pairs one quote with one big number ("1 day PER WEEK, BACK", "73% of their core ops process turned into productised, AI-powered IP.", "5wk from blank repo to working MVP, founder-built."). Clients are anonymised by role and city ("COO, Fashion PR Company, London"). The footer links to an "ROAI Calculator".
- Live demo: "Nova", an "AI Scoping Agent" chat panel on the home page. Copy: "Nova will help you scope it in about five minutes. 5 min conversation, pricing estimate included, no commitment." The nav also has "Talk to Nova".
- Section order: announcement bar (AI Leaders 100 nominations), hero, logo row, AI Leaders 100 promo, "which sounds like you" two-door picker, Nova scoping chat, tools list (Claude, ChatGPT, Lovable, Replit, Gemini), proof bento, two programme deep dives, "AN HONEST NOTE", newsletter, numbered FAQ, footer.
- CTA: "Book a Free Call" in the nav, "Explore our programmes" and "Join us at the Live Lab" in the hero, "Talk to Nova". Pricing is not shown. The FAQ answer to "What does it cost?" says "It depends on shape and scope."
- Visual: warm off-white background, Geist font, the H1 is only 30px. The hero art is a textured, Bauhaus style flat illustration in rust, black and cream. Animation is plain CSS keyframes (hero-fade-up, logo-fade-in, nova-bounce). No canvas, no video, no Lottie.
- Borrow: the AI scoping chat that returns a rough price. For a builder of AI agents, a live agent that scopes the job is both demo and lead form. Also the quote plus big number bento cards.
- Avoid: crowding the top with side promos (awards nominations, live events) before the offer is clear. The page sells three things before it sells the main one.

## 3. Monogram (boutique, applied AI studio, US)

- URL: https://monogram.io/
- Who it is for: enterprises. Case studies are Delta Air Lines and Google Maps Platform. Not an SMB seller, included for visuals and technical clarity.
- Hero headline (rendered in caps): "WE HELP BUILD THE NEXT GENERATION OF AI EXPERIENCES"
- Subhead: "WE HELP COMPANIES DESIGN, BUILD, AND DEPLOY AI SYSTEMS THAT CONNECT WITH REAL PRODUCTS, DATA, AND OPERATIONS."
- How it explains AI: concrete "shapes" of systems with production numbers. "Voice & conversational interfaces. Built on Amazon Connect, Lex, or GCP equivalents. Sub-2 second latency. Real customer transactions, not demos." And: "Have a workflow that does not fit a neat category? We'll build the agent around how your team actually works." This is written for technical buyers.
- Proof: client logo grid ("Trusted by the world's best organizations"), production stats inside service cards ("a 9-agent pipeline serving 800-1,000 daily users"), three case studies, a dated blog.
- Section order: hero, mission, three pillars (Design, Engineering, Service), logo grid, "A few shapes of agentic systems we ship", custom agents CTA, five-step numbered approach, featured work, thinking (blog), contact.
- CTA: "CONTACT US" as a neon yellow block in the nav, "START YOUR PROJECT" and "EXPLORE OUR WORK" in the hero. A floating widget offers "ASK AI ASSISTANT" and "OR JUST CALL". No pricing.
- Visual: pure black, Space Mono at 69px for a justified, all-caps headline, thin vertical grid lines splitting the page into columns, and raw GPS coordinates ("34.07062188658319, -84.27424250862218") as decoration. One WebGL canvas exists but was 0x0 at desktop, so the effect is mostly typographic. Animation is CSS (fadeInRight, fadeOutLeft). Next.js with Partytown.
- Borrow: the dark mono grid look suits a dark Astro site and an engineer's voice. The "ask the AI assistant or just call" pair is a good small widget.
- Avoid: copy aimed at engineers ("MCP-connected knowledge bases, vector stores"). A clinic owner will not parse it.

## 4. Fractional AI (boutique, San Francisco engineering team, now "Ode with Anthropic")

- URL: https://www.fractional.ai/
- Who it is for: enterprises and private equity (nav has "For Enterprise" and "For Private Equity").
- Hero headline: "AI Transformation", subhead "Powered by engineering excellence".
- How it explains AI: a list of named agent types ("Voice Agent", "Data Structuring Agent", "Developer Agent", "Information Analysis Agent", "Content Moderation Agent", "API Integration Builder Agent") and result-led case study titles: "Reducing Hallucinations by Over 80%" (Zapier) and "10x'ing the Speed of Building Connectors" (Airbyte).
- Proof: logo row (Airbyte, Atropos Health and others), nine long named testimonials from CTOs and CEOs, two case studies with a number in the title.
- Section order: banner, hero, logo row, "Why choose Fractional AI?", enterprise and PE split, testimonial carousel, agent types carousel, projects, "Grounded in engineering excellence" four reasons, "Get AI into production" closing CTA.
- CTA: "Get Started" (blue pill) next to "Join Our Team" in the hero. "Request a Consult" in the footer. No pricing.
- Visual: very dark navy rgb(7,7,25), Manrope 72px, cyan to blue gradient on "Transformation", a dotted particle wave on the left of the hero, glassy pill nav. No canvas or video on the page. Six Webflow Lottie elements load, so motion is Lottie and the wave is probably an image. Swiper drives the carousels.
- Borrow: case study titles that lead with a measured result ("Reducing Hallucinations by Over 80%").
- Avoid: "Join Our Team" as the second hero button. A solo site has no hiring CTA, and on any site it splits attention from the buyer CTA.

## 5. Makeitfuture (mid, automation agency, UK, France, Romania)

- URL: https://www.makeitfuture.com/
- Who it is for: SMBs and ops teams. They sell AI agents on top of Make, n8n, Zapier, Airtable and HubSpot. "700+ Clients", "15000+ AI Automations".
- Hero headline: "Discover the AI future of your business". "AI future" has a hand-drawn orange underline. Eyebrow "AI AUTOMATION AGENCY".
- Subhead: "We help businesses worldwide plan, build and run AI agents, workflow automations and custom integrations, with development, training and ongoing support."
- How it explains AI to non-technical buyers: the best of the set. Each agent card opens with a plain outcome line, then says what it does. "Quotation Agent. Enquiry to branded quote in minutes. Reads the incoming request, pulls live products and pricing, builds a branded quote and handles the follow-up, turning days of back-and-forth into minutes, always inside your pricing rules." Team cards do the same: "Agents that process invoices, reconcile records, and handle documents the way your books expect, with a person approving anything that matters." The service menu also lists "AI Receptionists & Voice Assistants. Inbound call answering with booking, CRM updates and human transfer".
- Proof: partner badges (HubSpot, Zapier, Make, Airtable), a "PROOF" block of three outcome cards with the number first ("30% faster" AI WhatsApp order automation, "90% less manual work. From 100 hours to 10, every month", "10-20 hrs/week saved"), stats ("< 6 mo Time to ROI"), YouTube video testimonials, six written testimonials, a GDPR and EU trust section.
- Section order: hero with partner badges, proof cards, stats, four-step "How we build", what we do (AI and automation menus), example agents (ecommerce, marketing, sales), video testimonials, "AI & Automation for Every Team", pricing models, security and EU trust, testimonials, FAQ, final CTA "Ready to grow and agentify your business?".
- CTA: orange "BOOK A CALL" in the nav, "BOOK A STRATEGY CALL" in the hero and footer, "OUR AI SOLUTIONS" as a ghost button. A "PRICING PLANS" section lists "Project Based", "Monthly Subscription" and "Hourly Packages" with no figures, plus "Free consultation to discuss your goals". Calendly and HubSpot are on the page.
- Visual: dark teal hero over a light page body rgb(252,252,253), Poppins headline, orange accent, faint grid of squares behind the hero. Motion is CSS only (rise, lm-scroll marquee). No canvas, Lottie or GSAP.
- Borrow: the agent card formula, a one-line outcome headline followed by a two-sentence "reads X, does Y, inside your rules". It maps directly onto an email responder, an order rule engine and a clinic voice caller. Also proof cards that put the number first.
- Avoid: menu sprawl. The page lists more than 15 services and platform migrations, which reads like a catalogue. A solo seller with four builds should stay narrow.

## 6. Azumo (mid, nearshore AI dev shop, San Francisco and Latin America)

- URL: https://azumo.com/
- Who it is for: startups to Fortune 500 product teams buying engineering capacity. Technical buyers more than owners.
- Hero headline: "The Software Development Company for AI". A rotating line under it cycles "Get More Velocity." "Get More Value." "Get More Sleep."
- Subhead: "We design, build, and staff AI driven web, mobile and data solutions. SOC 2 compliant. U.S. time zone aligned."
- How it explains AI: a dated timeline of past AI work ("2019 Discovery VOICE · NLP Multilingual NLU-based trivia skill for Alexa and Google Assistant.") and a process strip "Roadmap, Plan, Code, Test, Ship" where Code is "AI writes. Engineers guide and judge."
- Proof: trust chips under the CTA ("SOC 2 Certified", "Time Zone Aligned", "4.9 stars on Clutch"), a logo wall over the hero photo (Meta, Omnicom, Discovery, Twitter, Wolters Kluwer), the 2016 to 2025 timeline, a CTO quote, "Certified Claude Architect".
- Section order: hero with logo wall, what we do (six services), timeline since 2016, AI-native development process, code review tooling, benefits, blog, FAQ, "Ready to Get Started?" closing CTA.
- CTA: "BOOK A CALL" plus "SEE PRICING" in the hero, "SCHEDULE A CALL" at the bottom, "CONTACT" in the nav. Pricing is shown on /get-pricing (read with WebFetch), headlined "Custom Development Services Pricing Made for Outcomes": software and AI development from $499 to $899 per "Delivery Unit", with Starter $899, Growth $699, Platform $499 per unit and a "Get Your Estimate" button.
- Visual: white body, dark navy hero over a stock photo of a man at a window, Cerebri Sans 72px bold, electric blue CTA. CSS keyframe rotation for the tagline (azv2-rotate-1/2/3). One small canvas powers a pixel-art chat mascot in the corner. Webflow.
- Borrow: a visible "See pricing" next to "Book a call", and a public unit price. Showing a starting price filters out bad leads for a solo builder.
- Avoid: the stock photo hero. It says nothing about what gets built and reads as generic.

## 7. Tribe AI (mid, enterprise AI consultancy, New York, San Francisco, Lisbon)

- URL: https://www.tribe.ai/
- Who it is for: Fortune 1000 enterprises ("TRIBE MAKES AI WORK IN THE ENTERPRISE.").
- Hero headline: "AI that ships, scales, and compounds."
- Subline: "We embed. We build. We don't stop until it's in production."
- How it explains AI: it does not explain use cases. It explains a method in three verbs, Map, Build, Activate. Example: "We redesign how your people and agents work, spread early wins, and create the champions who make it stick." Main problem statement: "Most companies have the tools, not the results."
- Proof: enterprise logo marquee under the hero (Koch, AAA, Cleveland Clinic, Hyatt, Kirkland & Ellis), "Deep partnerships with the frontier" lab partners, SOC 2 Type II note, insights and press. No numbers, no case study cards on the home page.
- Unusual element: an "ASK AN AI ABOUT TRIBE" footer with prefilled prompts for ChatGPT, Claude, Perplexity, Gemini and Grok, such as "How is Tribe AI different from McKinsey, Accenture, and other consulting firms for enterprise AI?"
- Section order: hero, logo marquee, problem statement with Map, Build, Activate cards, frontier partners, insights, in the news, closing CTA, "Ask an AI" footer.
- CTA: one CTA, "START A CONVERSATION". No pricing.
- Visual: the most distinctive of the set. Warm off-white rgb(250,250,248), a serif headline, dashed orbit ellipses drawn over the text, and blurred neon "comet" strokes (cyan, yellow to red) sliding behind the words. All five canvases are 2D, not WebGL: a full-viewport hero canvas, three 88px icon canvases, and a section-sized canvas. The Build card shows a dotted pixel-grid glyph and the section sits on a radial dial with coloured dots. Lenis smooth scroll, Next.js, CSS marquee for logos.
- Borrow: a hero motion done with a 2D canvas (orbits plus soft blurred strokes). It is light enough for a static Astro site and needs no three.js.
- Avoid: an abstract tagline with no plain statement of what you build. A small business owner leaves the hero not knowing what Tribe makes.

## 8. Space-O AI (mid, healthcare software and AI, since 2010)

- URL: https://www.spaceo.ai/
- Who it is for: hospitals, clinics, health systems and digital health startups. It is the only vertical, clinic-focused site in the set.
- Hero headline: "Healthcare Software Development Company for Custom Platforms and Practical AI". "Custom Platforms and Practical AI" sits on a lime highlighter band.
- Under the headline, three labelled lines: "What we do: Custom healthcare platforms for hospitals, clinics, health systems, and digital health startups." then "How we work" and "What you get".
- How it explains AI to non-technical buyers: a "Problems We Solve" section that tells each problem as a short scene with a number. "Patients Call Instead of Using the Portal. The registration flow requires seven steps before a patient can book a visit, so patients abandon the portal and call the front desk instead." It closes with the fix: "Space-O rebuilds these flows around one-tap booking, which cuts call center volume 30-50%." Another: "Space-O links documentation to billing directly and cuts denial rates from 22% to 9%."
- Proof: four stat tiles in the hero ("50+ Healthcare Projects Delivered", "2010 Established", "50+ Healthcare Developers", "4.8 Clutch rating · 75 verified client reviews"), logo row, named project case studies with tech stack chips (DentaSameDay dental practice software, MedCall Advisors, HealthCommons), technology partner logos.
- Section order: hero with stat tiles and photo, logos, what we build (six solution cards), problems we solve (six cards), services, projects, technology partners, differentiators, and more below.
- CTA: lime pill "Book a Discovery Call" (nav, hero, after problems) and "View Our Portfolio". Risk reducers under the button: "NDA and BAA signed first", "Reply within 24 hours", "No obligation to proceed". No pricing.
- Visual: white background, New Kansas serif headline at 36px, Poppins body, a photo of a doctor on a telehealth call. No canvas, video or Lottie. Next.js frontend over WordPress content.
- Borrow: the three risk reducers under the CTA, adapted for a solo builder (for example "Reply within 24 hours", "Fixed quote before any work", "You own the code"). Also problem cards that end in one hard number.
- Avoid: the long, SEO-shaped headline. It is written for Google, not a clinic owner.

## 9. LeewayHertz (large, a Hackett Group company)

- URL: https://www.leewayhertz.com/
- Who it is for: startups to Fortune 500, with an industry menu covering banking, manufacturing, retail, logistics and healthcare.
- Hero headline: "AI development company enabling innovation and rapid development", subhead "We build cutting-edge AI solutions for startups and enterprises".
- How it explains AI: long service paragraphs full of terms. Example: "Leveraging advanced AI agent development tools like crewAI and AutoGen Studio, we build intelligent AI agents capable of executing a multitude of tasks, including analysis, research, code generation, audits, and reviews." This is the opposite of plain language.
- Proof: stats row ("100+ AI Experts", "160+ Software Products Delivered", "50+ AI Solutions", "15+ Total Years of Experience"), "Big Brands Trust Us" logos, case studies, testimonials (including the CEO of Siemens), "As Mentioned in" press logos, news items (Hackett acquisition, Forbes top 10, Gartner Hype Cycle mention), engagement models, and a ZBrain product pop-up ("AI RISK CHECK").
- Section order: hero, trusted by, stats, services, big brands, industries, our work (ZBrain first), testimonials, as mentioned in, news, engagement models, "What Can We Build for You?", insights.
- CTA: "CONTACT US" in the nav, "Get in touch" in the hero, "Start a conversation" lower. No pricing.
- Visual: white site with a dark navy hero, Georgia serif headline at 46px white, an isometric 3D render of bar towers labelled by industry over a "GENERATIVE AND FOUNDATION MODELS" slab. That render is a static image; the four canvases on the page are 0x0. Barba and Lenis are referenced, Swiper runs carousels, WordPress.
- Borrow: the isometric illustration idea, where each industry is a labelled block on one shared base. It could show your four builds sitting on one shared AI stack.
- Avoid: jargon-heavy paragraphs and an unrelated service menu (the nav still lists "Covid-19 Technology Consulting" and "Crypto Wallet Development Solution").

## 10. Distyl AI (large, enterprise, reported $1.8B valuation)

- URL: https://distyl.ai/ (redirects to https://www.distyl.ai/)
- Who it is for: Fortune 500 companies in telecom, healthcare, manufacturing, insurance and retail.
- Hero headline: "Architecting the AI-Native Enterprise"
- Subhead: "Distyl partners with the most ambitious enterprises to design and operationalize their AI transformations."
- How it explains AI: through outcomes at scale rather than use cases. "Distyl delivers production AI systems in weeks or months across some of the world's most complex operating environments." Its product menu has one line each, for example "JOURNEY. AI voice layer for digital experiences".
- Proof: "150M+ end users reached by our AI systems", "Trusted by Fortune 500s", "Measurable outcomes in weeks", media logos (World Economic Forum, The Information headline "AI Consulting Startup Founded By Ex-Palantir Raises At $1.8B Valuation"), research blog posts.
- Section order: event pill (NeurIPS 2026), hero, a thesis line about every business becoming an AI business, three proof claims, recent media, blog, newsletter, footer with product menu.
- CTA: there are no buttons. The page shows email addresses ("INQUIRE@DISTYL.AI") and a newsletter "SUBSCRIBE". No pricing.
- Visual: warm parchment rgb(247,242,232), Tiempos Headline at weight 100, navy text, IBM-style mono nav labels. The hero object is a rotating 3D sculpture drawn in a 490x490 WebGL canvas with a speckled stone texture. Lenis smooth scroll, Next.js.
- Borrow: a single contained WebGL object in a fixed square beside the headline, instead of a full-screen effect. It is cheaper to run and easier to fit on mobile.
- Avoid: no visible CTA button. That works for a firm with inbound demand, not for a solo builder who needs bookings.

---

## Patterns across the set

- CTA wording: "Book a call" variants dominate (Makeitfuture, Azumo, NoCodeLab, Space-O). Enterprise firms use softer lines ("Start a conversation", "Get in touch", "Get Started"). Nobody offers a free audit as the main CTA. NoCodeLab's Nova scoping chat is the only interactive pre-sales tool.
- Pricing: only Azumo publishes figures ($499 to $899 per Delivery Unit). Makeitfuture names its pricing models without numbers. The other eight hide price.
- Proof that works for non-technical buyers: outcome cards with the number first (Makeitfuture, NoCodeLab, Space-O). Logo walls and press logos dominate the enterprise sites.
- Plain-language use cases: Makeitfuture and Space-O do this best, describing the job in the buyer's words and ending on a result. LeewayHertz and Monogram write for engineers.
- Dark sites: Morningside, Monogram and Fractional are dark. The most memorable visuals (Tribe, Distyl) are on warm off-white with serif headlines.
- Animation tech seen: Webflow Lottie (Morningside, Fractional), 2D canvas (Tribe), a WebGL object (Distyl), CSS keyframes (Makeitfuture, NoCodeLab, Azumo, Monogram). No site exposed a GSAP or three.js global.

## Top takeaways for a solo Applied AI Engineering Lead on a dark Astro site

1. Write each build as a Makeitfuture-style card. Start with the outcome line, then say what it reads, what it does and what rule it stays inside. For example, a clinic voice caller card can open with booking and reminder calls handled, then name the human handoff.
2. Put a number on every proof card and lead with it, as NoCodeLab and Makeitfuture do.
3. Add Space-O style risk reducers under the main CTA.
4. Show a starting price or a "see pricing" link, as Azumo does. Few competitors do, so it stands out.
5. Consider a small live agent in the Nova style that scopes a job and returns a rough estimate. It doubles as a demo of what you build.
6. For the hero, a 2D canvas effect (Tribe) or one contained WebGL object (Distyl) beats a full-screen shader on cost and mobile behaviour.
