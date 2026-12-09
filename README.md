# mianmuneebajaz.com

Personal site for Muneeb Ajaz, applied AI engineering lead, live at [mianmuneebajaz.com](https://mianmuneebajaz.com).

It is a static single page built with [Astro](https://astro.build). Every section is prerendered to HTML, so crawlers and readers without JavaScript get the full text. Two small scripts add the interactive parts:

- The hero background: a canvas of characters that flicker under a light that drifts slowly while idle. When the pointer is over the hero, a beam from the middle of the hero turns to follow it, the characters near it brighten, take on the light colour and churn faster, and events burst out around it. Work events such as "email · answered" or "order · payment failed" that decode out of the noise, glow and dissolve.
- The hero showcase: a card on a moving WebGL colour field that shows as its border, with tabs for each use case and three plain-language steps that explain what the AI does.
- The page swarm (`Swarm.astro`): one fixed canvas of particles that gathers into the word of the anchor (`data-slot`) nearest the middle of the screen. Anchors sit in the hero card ("emails.", "orders.", "calls.", "code.", set by the tabs), beside each case study and above the contact form ("hello."). As the page scrolls the particles follow their anchor and stream to the next one, and they scatter away from the pointer. The tabs advance on their own until the reader uses them. The loops stop when off screen or when the tab is hidden. With `prefers-reduced-motion` the swarm does not run, the field and colour border are drawn once, and nothing advances. Without JavaScript, or with reduced motion, each anchor shows its word as plain text.
- Case study cells: a small animated mock interface beside each case study (an email draft, colour-coded orders, a call in progress, and the Anyway connect card). They are CSS animations that play only while on screen.
- A scripted agent run: a replay of the email responder handling one message, played in the browser from `public/data/agent-run.json`. No model API is called.

## Layout

```
src/
  content/            Everything the page says. Edit these, not the components.
    types.ts          Shapes for all content files (checked by `astro check`)
    profile.ts        Name, role, headline, pitch, links, JSON-LD fields, and the
                      "what does an engineer add" points
    capabilities.ts   Capability map, grouped by outcome
    caseStudies.ts    The four case studies: the plain-language word, lead, paragraph,
                      hero steps and result shown on the page, then technical notes
                      (problem, constraints, decisions, stack) kept for interviews and
                      not rendered
    experience.ts     Timeline, earlier client projects, education, open source
  components/         One Astro component per section, plus CaseCell.astro, the
                      animated picture beside each case study
  layouts/Base.astro  <head>: title, meta, Open Graph, Twitter, Person JSON-LD,
                      Google Analytics (G-HMN2HP1N79), canonical
  pages/              index.astro, thanks.astro (form success page), 404.astro
  styles/global.css   Colour tokens, type, buttons
public/               Copied to docs/ as is
  data/agent-run.json The scripted agent run (also prerendered into the page)
  assets/img/og-image.png  1200x630 social image
  robots.txt, sitemap.xml, favicon.ico, apple-touch-icon.png
scripts/
  check-build.mjs     Post-build checks (see below)
  og-image.html       Source for the social image
cv/                   Applied AI and software engineer CVs (Markdown and PDF)
                      and the script that builds the PDFs. Not served.
research/             Local only, in .gitignore: positioning, job posting and
                      design research, the content source map, claims to
                      confirm, proposed case studies.
docs/                 Build output, published by Netlify. Committed.
```

## Editing content

Change the files in `src/content/`. Write `word`, `lead`, `plain` and `steps` for readers who are not engineers; they drive the hero tabs and the top of each case study. The cell beside a case study is chosen by its `id` in `CaseCell.astro`. Before adding a factual claim, add its source to `research/content-sources.md`, and add anything Muneeb has not confirmed to `research/claims-to-confirm.md`.

To change the demo, edit `public/data/agent-run.json`. Each step has a time `t` in milliseconds, a `kind` (`input`, `decision`, `tool_call`, `guard`, `output`), a title, a detail line and optional `tool`, `args`, `result` and `status` (`hold` marks the step that stops the send).

## Build

Requirements: Node.js 22.23.4 or newer.

```bash
npm ci
```

```bash
npm run build
```

`npm run build` runs `astro check` (type checks), `astro build` (writes the site to `docs/`), then `scripts/check-build.mjs`, which fails the build if any of these regress: the Netlify form and its honeypot, Google Analytics, canonical URL, Person JSON-LD, robots.txt, sitemap.xml, the og-image, a phone number or relocation text appearing, an em or en dash in the output, internal details of private tools (network, security, framework, database, MCP tool names or model ids; naming Claude Code and Codex as assistants is allowed), the employer named in the rule engine or Voice Ops case studies, an architecture figure on the Anyway portal case study, or first-load JavaScript reaching 250 KB gzipped.

To work on the site with hot reload:

```bash
npm run dev
```

To serve the built site on http://localhost:5501:

```bash
npm run preview
```

## Deploy

Netlify deploys the `site` branch. `netlify.toml` sets the build command to `npm run build`, the publish folder to `docs`, and Node 22. Open pull requests against `site`; merging deploys.

The built `docs/` folder is also committed, so the site still deploys if the Netlify build command is ever turned off. Run `npm run build` and commit `docs/` with every change to keep the two in sync.

The contact form is a Netlify Form named `contact`. Netlify finds it in the built HTML at deploy time. It has a honeypot field (`bot-field`). With JavaScript the form posts in place and shows a thank you message; without JavaScript it posts and lands on `/thanks/`. Submissions appear under Forms in the Netlify dashboard, where email notifications can be turned on.

## Social image

`public/assets/img/og-image.png` is a screenshot of `scripts/og-image.html` at 1200x630. After editing the HTML, open it in a browser with a 1200x630 viewport (for example Chrome DevTools device mode) and save a screenshot over the PNG.

## Branches

- `site` holds the site code and is what Netlify deploys.
- `master` holds the old README and the license only.

## License

GPL-3.0, see [LICENSE](LICENSE). Astro is MIT licensed. Inter, Newsreader and Departure Mono are under the SIL Open Font License.
