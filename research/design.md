# Design research for the portfolio rebuild

Researched 2026-12-04. Every URL below loaded with HTTP 200 in a headless Chromium session on that date. Fonts, colors, canvas and library notes come from computed styles and loaded resources, not from guesses. Page weights are rough first-load transfer from one desktop run at 1280x800, so treat them as orders of magnitude, not Lighthouse scores.

Starting point: the Awwwards portfolio category (https://www.awwwards.com/websites/website_category_portfolio/). On this date it listed Garcy Studio (Site of the Day, Dec 4 2026), Kiss Branding (SOTD, Dec 3) and Arc Marumo (SOTD and Developer Award, Nov 29) as winners, plus nominees such as Artem Gavrysh and Joel Kahn. Most nominees are designer or agency sites. I kept the ones closest to an engineer audience and added AI product sites.

## Reference sites

### 1. Artem Gavrysh, product engineer (https://temrysh.com/)

The closest match to what you are building. It is a dark page (#070A10) with a raw WebGL scene of glass spheres around a light source. The scroll is split into four chapters, "Noise", "Core", "Whole" and "Live", and the scene changes per chapter, so the 3D tells the same story as the copy: scattered ideas get pulled into one product.

- Type: a large grotesk headline (Hanken Grotesk), IBM Plex Mono at 11px for labels and nav, Fraunces as an accent serif. Three font files, still small.
- Technical work: five numbered "plates", each with the same template of a one-line summary, then "What I did", "Result" and "Stack" behind an expander. A footer section, "How this page is made", shows live frame rate and transfer size and says the runtime is raw WebGL and GLSL with no other dependencies.
- Performance: the measured LCP element is the H1 text, not the canvas, at about 0.4 s. CLS was 0, total transfer about 93 KB in 5 requests. The CSS has prefers-reduced-motion rules.
- Borrow: chapters that map scroll position to a story beat; text as the LCP element with the canvas painting behind it; the same template for every project; a "how this page is made" panel with real numbers, which suits an engineer.
- Avoid: 11px mono labels. They pass contrast (about 9:1) but fail on size for many readers. No skip link was detected.

### 2. Joel Kahn, principal AI product designer (https://joelkahn.dev/)

The best example of a recruiter-facing AI portfolio. The hero states the role and what he builds ("agents, design systems and evals"), then puts "Book a 30-min intro call", CV download, LinkedIn, GitHub and email in the first viewport. The background is a warm terracotta with a serif headline and a bold sans subtitle. The portrait is a claymation image sequence played at 12 frames per second, a cheap way to get a 3D look without a live 3D scene.

- Technical work: case studies open as overlays with tabs, and each has its own link and a "Copy link" button. The template runs "The project in numbers", "The challenge", "How I worked", "Three design decisions", "Results", "What I'd do differently" and "What I'd measure next". The technical write-ups use numbered steps, diagrams and short recordings of the real tools instead of mockups.
- An "Ask" bar at the bottom gives prewritten answers in a chat format. It does not call a live model.
- Borrow: the case study template, especially "What I'd do differently" and "What I'd measure next", which read as senior judgment. Contact and CV in the first viewport.
- Avoid: overlays as the main way to read case studies. In Astro, give each case study a real page at its own URL and add the overlay as an optional enhancement. One of three loads failed with a QUIC protocol error, so the host may be flaky.

### 3. Kaiyu Hsu, engineering and research (https://www.kyh.io)

A single 560px column on a very dark green (oklch 0.07 0.06 165) with one variable font, Geist. Work and projects are plain bulleted lists with a bold name, one line and a link.

- The standout idea is a "For agents" section that links to llms.txt, a Markdown view of the page, a sitemap and an OpenAPI description. An AI engineer's site should do this.
- Borrow: llms.txt and a Markdown version of each case study, generated at build time from the same Astro content collection. One variable font for everything.
- Avoid: decorative canvas particles drawn over body text (it currently has a holiday snow effect with string lights). About 510 KB on first load for a text page is more than needed.

### 4. Arc Marumo, Awwwards SOTD and Developer Award, Nov 29 2026 (https://www.arcmarumo.com/)

A near-black (#111111) page with cream text (#FCF8EF), a pixel display face (NeueBit) and Neue Montreal Mono. The home page is a centered project carousel. It tells keyboard users in plain text to "Use the left and right arrow keys to move between projects, and Enter to open the one in the centre". A bottom status bar shows a clock, a B&W toggle and a loading state.

- Borrow: writing keyboard instructions on the page; the status bar look, which would suit the replayed agent run timeline (step counter, elapsed time, token count).
- Avoid: a home page that shows one project at a time with no section headings. A recruiter needs to scan everything in one pass. The project title is set at half opacity, which comes out at about 4.6:1, just over the line.

### 5. Andrés Salazar, creative developer (https://elsalaz.xyz/)

A Three.js (r186) site with Lenis smooth scrolling, seven canvases, nine videos and a custom display face (Archimoto). It opens with a percentage preloader between the words "CREATIVE" and "DEVELOPER". It does have a skip link and reduced motion rules. Experiments sit in their own section, apart from client projects.

- Borrow: separate "Experiments" from "Selected projects" so playful work does not dilute the case studies.
- Avoid: the preloader, which hides all content until assets load and will hurt LCP; smooth scroll libraries that take over native scrolling; several WebGL contexts on one page. Use one canvas.

### 6. Brittany Chiang, frontend engineer (https://brittanychiang.com/)

The most copied engineer portfolio layout. A sticky left column holds name, title, a one-line pitch and section links with an active-section line indicator. The right column scrolls through About, Experience, Projects and Writing. The background is slate (#0F172A) with body text at #94A3B8 (about 7:1) and Inter. Each job has a date column, a linked title, two lines of impact and tech tag pills. It has a skip link.

- Borrow: the scan pattern of date, role, impact and stack. Sticky section nav on wide screens.
- Avoid: copying the look. Recruiters have seen it many times, so take the structure and change the visual.

### 7. Rauno Freiberg, interaction designer at Vercel (https://rauno.me/)

A light grey (#EDEDED) page whose H1 is a stacked statement of who he is and where he works. The rest of the site is small interactive craft pieces, each about one interaction detail.

- Borrow: small focused demos that each explain one idea. Your agent run replay should work the same way, one clear interaction with a caption.
- Avoid: I found no prefers-reduced-motion rules in its CSS. Your site must have them.

### 8. Linear (https://linear.app/)

The reference for dark product typography. The background is #08090A, text #F7F8F8 and muted text #8A8F98 (about 6:1). It uses one font file, Inter Variable, with the 64px headline at weight 510, a value only a variable font allows. The headline is "The product development system for teams and agents". There is no canvas at all. The product UI (an issue view, backlog, Slack thread, PR list, code diff) is built in HTML and CSS, not as screenshots, and each value block carries a numbered caption such as "Fig 0.1". First load was about 284 KB.

- Borrow: build the agent run timeline as real HTML, so it is readable, selectable and indexable. Number your architecture diagrams like figures. Use in-between variable weights (510, 550) for a refined headline.
- Avoid: nothing serious. Note that Linear gets its polish from layout and type alone, without 3D.

### 9. Vercel (https://vercel.com/)

The headline is "Agentic Infrastructure" on a light #FAFAFA page, set in Geist with Geist Mono for supporting text. It loads seven font files, including five Geist Pixel variants for decoration. First load was about 1.4 MB.

- Borrow: Geist and Geist Mono are open source (SIL OFL) and self-hostable, and they match the AI infrastructure tone recruiters already know from this site.
- Avoid: decorative font variants. Each one is another request for a few glyphs.

### 10. Resend (https://resend.com/)

A pure black page with a 96px serif display headline (Domaine) over Inter body text, Commit Mono for code, and a Three.js (r149) cube lit like a product shot. A "Setup prompt" button next to "Get started" copies a prompt for coding agents.

- Borrow: a serif or high-contrast headline against a plain sans body gives warmth on a dark theme. The copy-a-prompt idea fits an AI engineer: a "copy as Markdown" or "ask an agent about me" button on each case study.
- Avoid: weight. It loaded eight font files and five videos, about 4.4 MB on first load.

### 11. Raycast (https://www.raycast.com/)

A #07080A background with a centered Inter 600 headline at 64px over a Three.js (r186) scene of red and blue diagonal light streaks. The 3D sits behind the copy and never covers it. First load was about 2.9 MB, including a third-party analytics script.

- Borrow: 3D as a backdrop with a clear zone for text, and a single accent color carried from the scene into buttons and highlights.
- Avoid: third-party scripts in the critical path, and a scene so heavy it dominates the transfer budget.

### 12. Anthropic (https://www.anthropic.com/)

A warm off-white (#FAF9F5) page with near-black text (#141413), a custom serif for headlines and a matching sans and mono. No canvas, calm motion, and a skip link. It is the clearest example of an editorial voice for an AI company.

- Borrow: the editorial tone. Long-form case study pages should read like essays, with a serif or a large comfortable sans at 18px or more and a 65 to 75 character line length.
- Avoid: nothing for your purposes, except that a light theme is the opposite of what you asked for.

Also checked: Garcy Studio (https://www.garcy.studio/), the Dec 4 2026 SOTD. It drew 42 canvas elements and four videos on load. Fine for a branding agency, but a pattern to stay away from for a Lighthouse-focused site.

## Patterns across the set

- The fastest sites keep text as the LCP element and paint the 3D behind it (Artem Gavrysh, Linear). The heaviest sites put 3D, video and many fonts on the first screen (Resend, Raycast).
- The sites that read best to a hiring audience use one repeated project template with outcome numbers (Artem Gavrysh, Joel Kahn, Brittany Chiang).
- Every site I checked except Rauno Freiberg ships prefers-reduced-motion CSS. Only Anthropic, Brittany Chiang and Andrés Salazar had a skip link.
- AI-native touches are now common on product sites: llms.txt and Markdown views (Kaiyu Hsu), copy-a-prompt buttons (Resend), notes addressed to agents (Linear).

## Proposed visual direction: "Trace"

The idea: the whole site looks like a well-designed observability tool showing one agent run, and that run is your career. The hero scene is the graph of the run, the timeline demo is its trace, and the case studies are the spans you can open. It is dark, calm and precise, with one cool accent for "active" and one warm accent for "tool call".

### Palette

Dark theme. Contrast ratios are WCAG 2 values I computed against the background, surface and raised surface.

| Role | Hex | On #0B0F14 | On #121821 | On #18202B | Use |
|---|---|---|---|---|---|
| Background | #0B0F14 | | | | Page |
| Surface | #121821 | | | | Cards, code blocks, timeline rows |
| Raised surface | #18202B | | | | Hover, open panels |
| Hairline | #253041 | 1.4 | | | Decorative dividers only, never the only cue |
| Control border | #5B6B80 | 3.5 | 3.3 | 3.0 | Inputs, focus outlines on surfaces, graph edges |
| Text | #E6EDF3 | 16.3 | 15.1 | 13.9 | Body and headings |
| Muted text | #9BA8B5 | 7.9 | 7.4 | 6.8 | Secondary text, captions |
| Subtle text | #808C9A | 5.6 | 5.2 | 4.8 | Timestamps, metadata, the lowest tier allowed for text |
| Accent, active | #7DD3C0 | 10.9 | 10.1 | 9.3 | Links, focus ring, active node, current step |
| Accent, tool call | #F2B66D | 10.7 | 9.9 | 9.1 | Tool call nodes and spans, sparingly |
| Error or retry | #F28B82 | 8.1 | 7.5 | 6.9 | Failed step and retry in the replay |
| Model or reasoning | #A5B4FC | 9.6 | 8.9 | 8.2 | LLM call spans, a third category in diagrams |

Rules:
- Text on an accent fill uses #0B0F14 (10.9:1 on #7DD3C0).
- Never let color carry meaning alone. Every span type in the timeline and every node type in the graph also gets a label or an icon shape (circle for model, square for tool, diamond for decision).
- The focus ring is a 2px #7DD3C0 outline with a 2px offset, visible on every interactive element.
- Keep the accents for state. Body copy and headings stay neutral, as on Linear.

### Type

One self-hosted variable font plus the system monospace stack.

- Sans: Geist Sans Variable (SIL OFL, from the Vercel Geist repository), one woff2 file subset to Latin, preloaded, with `font-display: swap` and a size-adjusted fallback so the swap causes no layout shift. Kaiyu Hsu (https://www.kyh.io) and Vercel (https://vercel.com/) use it, and it reads as AI infrastructure without copying Linear's Inter. If you would rather pay nothing in font bytes, use `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. The layout below works with either.
- Mono: `ui-monospace, "SF Mono", "Cascadia Code", "JetBrains Mono", Menlo, Consolas, monospace`. No extra file. Use it for timeline timestamps, span names, code and figure labels.
- Scale: body 18px with line height 1.6 and a 68 character measure; case study body the same. Headings at weights 550 to 600 with tight tracking (-0.02em) at 48 to 64px for the hero and 28 to 32px for sections. Labels in mono at 13px minimum, uppercase only for two or three word labels, tracking +0.04em. Never go below 13px for any text.
- Use variable weights between the named steps (510, 550) for headings, the trick Linear uses (https://linear.app/).

### Motion rules

1. Motion explains state. It shows something entering, a step running, or a connection being made. Nothing moves only to decorate.
2. Durations: 150 to 200 ms for hover and focus, 250 to 400 ms for panels and section reveals, one easing curve for the whole site (`cubic-bezier(0.2, 0.8, 0.2, 1)`).
3. Animate only `transform` and `opacity` in the DOM. No layout properties, no scroll-linked JavaScript on the main thread for DOM content. Use CSS scroll-driven animations (`animation-timeline: view()`) where supported and show the final state elsewhere.
4. Native scroll only. No smooth scroll library, no scroll hijacking, no pinned sections taller than one viewport over the text, and no preloader (the opposite of https://elsalaz.xyz/).
5. Content is visible before any script runs. Reveal effects start from a visible state and add a small offset, so a failed script or a slow device never hides text.
6. `prefers-reduced-motion: reduce` turns the hero into a static rendered frame of the graph, turns off reveal offsets, and makes the timeline demo start paused with step buttons. Every animated element also gets a visible pause control (WCAG 2.2.2).
7. The pointer adds a slight parallax and highlights the nearest node, never more than a few pixels of movement. Touch devices get no pointer effects.

### How the 3D scene ties to the story

The hero is the graph of one agent run, drawn as nodes and edges in a single Three.js canvas. Scroll plays the run forward, and each section of the page is one stage of it. This copies the chapter structure of https://temrysh.com/ with agent concepts in place of abstract spheres.

| Scroll stage | Page section | What the scene shows |
|---|---|---|
| 0 | Hero: name, role, one-line pitch, CV and contact links | A single input node pulses. A faint graph waits behind it. |
| 1 | What I do (forward deployed work: scoping, building, shipping with customers) | The input fans out to planner, tool and model nodes. Edges draw in the cool accent. |
| 2 | Agent run replay | The scene hands off to the HTML timeline. The active node in 3D matches the highlighted row in the timeline, and a tool call flashes amber when its row runs. |
| 3 | Case studies | Each case study card corresponds to a subgraph. Hovering or focusing a card lights its cluster, so the hero becomes the index. |
| 4 | Contact | The graph settles into one output node. The scene stops rendering. |

Build rules for the scene:
- One canvas, `aria-hidden="true"`, with all meaning duplicated in HTML. The H1 is the LCP element and paints before the canvas.
- Load Three.js with a dynamic import after first paint or when the browser is idle, as an Astro island with `client:idle` or `client:visible`. Show a static SVG or AVIF poster of the same graph until it is ready, and on low-power devices, `saveData`, or no WebGL.
- Keep it to instanced meshes and lines with a few hundred nodes, no post-processing passes, `devicePixelRatio` capped at 1.5, and rendering paused when the hero is off screen (IntersectionObserver) or the tab is hidden.
- Budget: Three.js tree-shaken plus scene code under about 150 KB gzipped, loaded after LCP. Whole home page under about 350 KB on first load. Target Lighthouse 95 or higher on mobile for Performance, Accessibility, Best Practices and SEO.
- Use the same node shapes and colors in the 3D scene, the timeline, and the case study architecture diagrams. A recruiter who saw the hero then recognizes the diagrams as the same system.

### Case studies and the timeline demo

- Each case study is its own Astro page with the same template: context and customer, the problem in one paragraph, architecture diagram as an inline SVG figure ("Fig 1"), what I built, results with numbers, what I'd do differently, stack. The template draws on https://temrysh.com/, https://joelkahn.dev/ and https://linear.app/.
- Diagrams are inline SVG with `<title>` and `<desc>`, text labels in the mono stack, and the palette above. No raster screenshots of diagrams.
- The replayed agent run is HTML and CSS rows (step, span type, duration bar, tokens, short output), styled like the status bar on https://www.arcmarumo.com/. It has play, pause and step controls, works with the keyboard, and has a text transcript that remains readable with no JavaScript.
- Ship `/llms.txt` and a Markdown version of each case study from the same content collection, as https://www.kyh.io does, plus a "Copy as Markdown" button in the style of the Resend setup prompt (https://resend.com/).

### Things to leave out

Preloaders, custom cursors, smooth scroll libraries, carousels as the main project list, autoplaying video in the hero, more than one WebGL context, more than one font file, third-party analytics in the critical path, and text below 13px.

## What the build actually used

The site follows the "Trace" direction with three changes, each made for performance or contrast:

- Type. The site uses the system sans and system monospace stacks and ships no web font. That removes a font request from the critical path and keeps Lighthouse mobile Performance safe. Geist Sans Variable can be added later as one self-hosted file if the system stack looks too plain.
- Palette. Background `#08090c`, text `#eceef3`, muted `#a3a9b8`, faint `#8a91a1`, accent `#5eead4` for agent steps, `#b4a5ff` for model steps, `#7cc4ff` for tool calls, `#fbbf5a` for guards, `#f59eb8` for people. The colour of a node kind is the same in the hero graph, the architecture figures and the demo timeline, so a reader learns it once. Every text colour clears 4.5:1 on the background.
- 3D. One canvas, loaded after the `load` event when the browser is idle. Without WebGL, or with `prefers-reduced-motion: reduce`, the same graph shows as an inline SVG. The canvas is `aria-hidden`.

How the scene ties to the story: the graph shows work entering from a business (inbox, orders, patient calls), going to an agent, out to its tools (catalog, rule engine, MCP server), through evals and guards, and ending with a person or in production. Scrolling lights the stages in that order and sends pulses along lit edges. The same path is the argument of the "what does an engineer add" section and the order of the four case studies.
