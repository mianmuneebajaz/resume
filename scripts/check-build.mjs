// Post-build checks on docs/. Fails the build when a requirement regresses.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const out = 'docs';
const html = readFileSync(join(out, 'index.html'), 'utf8');
const errors = [];
const must = (cond, msg) => cond || errors.push(msg);

must(html.includes('G-HMN2HP1N79'), 'Google Analytics tag missing');
must(html.includes('rel="canonical" href="https://mianmuneebajaz.com/"'), 'canonical missing');
must(/<form[^>]*name="contact"[^>]*data-netlify="true"/.test(html), 'Netlify form missing');
must(html.includes('netlify-honeypot="bot-field"') && html.includes('name="bot-field"'), 'honeypot missing');
must(html.includes('name="form-name" value="contact"'), 'form-name input missing');
must(html.includes('"@type":"Person"'), 'Person JSON-LD missing');
// The WhatsApp number is published on purpose. Any other number, or a tel: link, fails.
const whatsapp = /\+92 310 6480200|wa\.me\/923106480200/g;
must(!/\+92|3081694965|tel:/.test(html.replace(whatsapp, '')), 'phone number found');
must(!/relocat|visa|work authori[sz]ation|sponsorship/i.test(html), 'relocation or work authorization text found');
// Internal tools are described by features only. Naming the assistants that
// connect to Anyway (Claude Code, Codex) is allowed; model ids are not.
const internals = /tailscale|fastify|drizzle|dockerode|chakra|socket proxy|AES-256|127\.0\.0\.1|agent sdk|agentbox|kb_note|6,100|claude-(haiku|opus|sonnet)|mcp servers for|token-like|credential-like|agent prompts|stand-in agent|worktree per task|evidence rules|sample cards|eval set/i;
for (const f of walk(out).filter((f) => /\.(html|json)$/.test(f))) {
  const m = readFileSync(f, 'utf8').match(internals);
  if (m) errors.push(`internal detail "${m[0]}" in ${f}`);
}
// The rule engine and Voice Ops case studies name no employer.
for (const id of ['case-rule-engine', 'case-voice']) {
  const art = html.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?</article>`))?.[0] ?? '';
  must(art.length > 0, `${id} missing`);
  must(!/shuttle/i.test(art), `${id} names Shuttle Health`);
}
must(!/id="case-harness-fig"/.test(html), 'Anyway portal case study has an architecture figure');

for (const f of ['robots.txt', 'sitemap.xml', 'assets/img/og-image.png', 'data/agent-run.json', 'thanks/index.html']) {
  must(existsSync(join(out, f)), `${f} missing`);
}

// No em or en dashes in any built text file.
function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(out);
for (const f of files.filter((f) => /\.(html|json|txt|xml)$/.test(f))) {
  if (/[–—]/.test(readFileSync(f, 'utf8'))) errors.push(`em or en dash in ${f}`);
}

// Initial JS: every script the page loads directly, excluding the lazy Three.js chunk.
const scriptSrcs = [...html.matchAll(/<script[^>]*type="module"[^>]*src="([^"]+)"/g)].map((m) => m[1]);
const inline = [...html.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join('');
let initial = gzipSync(inline).length;
const seen = new Set();
const queue = [...scriptSrcs];
while (queue.length) {
  const src = queue.shift();
  if (seen.has(src)) continue;
  seen.add(src);
  const code = readFileSync(join(out, src), 'utf8');
  initial += gzipSync(code).length;
  // Follow static imports only. Dynamic import() chunks load later.
  for (const m of code.matchAll(/import\s*(?:[^'"()]*?from\s*)?["']([^"']+\.js)["']/g)) {
    queue.push(new URL(m[1], `http://x${src}`).pathname);
  }
}
const kb = (initial / 1024).toFixed(1);
console.log(`initial JS (gzip, excluding lazy chunks): ${kb} KB`);
must(initial < 250 * 1024, `initial JS ${kb} KB is over 250 KB`);

if (errors.length) {
  console.error('check-build failed:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log('check-build: all checks passed');
