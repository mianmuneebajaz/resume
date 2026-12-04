# mianmuneebajaz.com

Personal site for Muneeb Ajaz, forward deployed AI engineer, live at [mianmuneebajaz.com](https://mianmuneebajaz.com).

It is a static single page built with [Astro](https://astro.build). Every section is prerendered to HTML, so crawlers and readers without JavaScript get the full text. Two small scripts add the interactive parts:

- A Three.js scene in the hero: the agent graph (business inputs, agent, tools, guards, people) lights up as you scroll and tilts with the pointer. It loads after the page finishes loading, only when WebGL works and `prefers-reduced-motion` is not set. Otherwise an inline SVG of the same graph stays in place. The render loop stops when the hero is off screen or the tab is hidden, and the pixel ratio is capped at 2.
- A scripted agent run: a replay of the email responder handling one message, played in the browser from `public/data/agent-run.json`. No model API is called.

## Layout

```
src/
  content/            Everything the page says. Edit these, not the components.
    types.ts          Shapes for all content files (checked by `astro check`)
    profile.ts        Name, role, headline, pitch, links, JSON-LD fields, and the
                      "what does an engineer add" points
    capabilities.ts   Capability map, grouped by outcome
    caseStudies.ts    The four case studies, with architecture figures for all but the Anyway portal
    experience.ts     Timeline, earlier client projects, education, open source
    heroGraph.ts      Nodes and edges for the hero scene and its SVG fallback
  components/         One Astro component per section, plus Figure.astro, which
                      draws an architecture figure from case study data
  layouts/Base.astro  <head>: title, meta, Open Graph, Twitter, Person JSON-LD,
                      Google Analytics (G-HMN2HP1N79), canonical
  pages/              index.astro, thanks.astro (form success page), 404.astro
  scripts/heroScene.ts  The Three.js scene, loaded as a separate lazy chunk
  styles/global.css   Colour tokens, type, buttons
public/               Copied to docs/ as is
  data/agent-run.json The scripted agent run (also prerendered into the page)
  assets/img/og-image.png  1200x630 social image
  robots.txt, sitemap.xml, favicon.ico, apple-touch-icon.png
scripts/
  check-build.mjs     Post-build checks (see below)
  og-image.html       Source for the social image
research/             Positioning, job posting and design research, the content
                      source map, claims to confirm, proposed case studies.
                      Not served.
docs/                 Build output, published by Netlify. Committed.
```

## Editing content

Change the files in `src/content/`. A case study's architecture figure is data too, and optional: internal tools such as the Anyway portal leave it out and list features only. List its boxes in `nodes`, arrange them in `rows` (top to bottom, each row left to right) and connect them in `edges`. Before adding a factual claim, add its source to `research/content-sources.md`, and add anything Muneeb has not confirmed to `research/claims-to-confirm.md`.

To change the demo, edit `public/data/agent-run.json`. Each step has a time `t` in milliseconds, a `kind` (`input`, `decision`, `tool_call`, `guard`, `output`), a title, a detail line and optional `tool`, `args`, `result` and `status` (`hold` marks the step that stops the send).

## Build

Requirements: Node.js 22.23.4 or newer.

```bash
npm ci
```

```bash
npm run build
```

`npm run build` runs `astro check` (type checks), `astro build` (writes the site to `docs/`), then `scripts/check-build.mjs`, which fails the build if any of these regress: the Netlify form and its honeypot, Google Analytics, canonical URL, Person JSON-LD, robots.txt, sitemap.xml, the og-image, a phone number or relocation text appearing, an em or en dash in the output, internal details of private tools (network, security, framework, database, MCP tool or model names), the employer named in the rule engine or Voice Ops case studies, an architecture figure on the Anyway portal case study, or first-load JavaScript (excluding the lazy Three.js chunk) reaching 250 KB gzipped.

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

GPL-3.0, see [LICENSE](LICENSE). Astro and Three.js are MIT licensed.
