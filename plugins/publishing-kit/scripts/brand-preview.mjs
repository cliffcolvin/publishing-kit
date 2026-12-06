#!/usr/bin/env node
// Render brand directions side by side as one self-contained HTML page, so an author can compare,
// pick, mix and refine them. Used by the brand-kit skill's review loop.
//
//   node brand-preview.mjs <directions.json> <out.html>
//
// directions.json:
// {
//   "author": "Jane Doe", "publication": "Field Notes", "round": 1,
//   "sample": { "headline": "...", "dek": "...", "paragraph": "..." },   // optional, from their writing
//   "directions": [
//     { "id": "A", "name": "Quiet Ledger", "why": "Why this fits them, in one or two sentences.",
//       "signals": "What these colors say to a reader.",
//       "colors": { "background": "#FAFAF9", "ink": "#1F2328", "accent": "#2F5D8A", "interactive": "#2F5D8A",
//                   "secondary": "#57606A", "rule": "#D8DEE4", "surface": "#F3F4F6" },
//       "fonts": { "heading": "Source Serif 4", "body": "Source Serif 4", "ui": "Inter" },
//       "imagery": "One line on the image style." }
//   ]
// }
// Prints a JSON summary with each direction's contrast results (WCAG 2.1).
import fs from 'node:fs'

const [src, out] = process.argv.slice(2)
if (!src || !out) { console.error('usage: brand-preview.mjs <directions.json> <out.html>'); process.exit(2) }
const spec = JSON.parse(fs.readFileSync(src, 'utf8'))
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function lum(hex) {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05) }
const grade = (r, large) => (r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : large && r >= 3 ? 'AA large' : 'Fail')

const ROLES = [
  ['background', 'Page and image background'], ['ink', 'Headlines and body text'], ['accent', 'Emphasis, rules, kickers'],
  ['interactive', 'Links and buttons'], ['secondary', 'Subtitles, captions'], ['rule', 'Thin dividers'], ['surface', 'Secondary panels'],
]
const fontsUsed = new Set()
const sample = spec.sample || {}
const headline = sample.headline || 'What would your team build if nobody needed to be right?'
const dek = sample.dek || 'A short subtitle that sets up the question the blog post works through.'
const para = sample.paragraph || 'Every blog post opens with something real: a decision, a conversation, a number that did not add up. This paragraph shows how body text, links and emphasis read in this direction, at the size people will actually read it.'

const summary = []
const sections = spec.directions.map(d => {
  const c = d.colors, f = d.fonts || {}
  ;[f.heading, f.body, f.ui].filter(Boolean).forEach(x => fontsUsed.add(x))
  const checks = [
    ['Body text on background', c.ink, c.background, false],
    ['Secondary text on background', c.secondary, c.background, false],
    ['Link on background', c.interactive, c.background, false],
    ['Button text on button', c.background, c.interactive, false],
    ['Accent kicker on background', c.accent, c.background, true],
    ['Light text on dark (ink) background', c.background, c.ink, false],
  ].map(([label, fg, bg, large]) => { const r = ratio(fg, bg); return { label, fg, bg, ratio: Math.round(r * 100) / 100, grade: grade(r, large) } })
  summary.push({ id: d.id, name: d.name, contrast: checks.map(k => ({ check: k.label, ratio: k.ratio, grade: k.grade })) })
  const H = `'${f.heading || 'Georgia'}', Georgia, serif`, B = `'${f.body || f.heading || 'Georgia'}', Georgia, serif`, U = `'${f.ui || 'Inter'}', system-ui, sans-serif`
  const swatches = ROLES.filter(([k]) => c[k]).map(([k, role]) => `
      <div class="sw"><div class="chip" style="background:${c[k]}"></div><div><b>${esc(k)}</b> <code>${esc(c[k])}</code><br><span>${esc(role)}</span></div></div>`).join('')
  const rows = checks.map(k => `<tr class="${k.grade === 'Fail' ? 'fail' : ''}"><td>${esc(k.label)}</td><td><span class="mini" style="background:${k.bg};color:${k.fg}">Aa</span></td><td>${k.ratio}:1</td><td>${k.grade}</td></tr>`).join('')
  return `
  <section class="dir" id="dir-${esc(d.id)}">
    <header class="dh"><h2>${esc(d.id)}. ${esc(d.name)}</h2><p>${esc(d.why)}</p>${d.signals ? `<p class="sig"><b>What it signals:</b> ${esc(d.signals)}</p>` : ''}</header>
    <div class="grid">
      <div class="col">
        <h3>Palette</h3><div class="sws">${swatches}</div>
        <h3>Type</h3>
        <p class="type" style="font-family:${H};font-weight:700;font-size:28px;color:${c.ink}">${esc(f.heading || 'Georgia')} for headlines</p>
        <p class="type" style="font-family:${B};font-size:18px;color:${c.ink}">${esc(f.body || f.heading || 'Georgia')} for long-form reading</p>
        <p class="type" style="font-family:${U};font-size:15px;color:${c.secondary}">${esc(f.ui || 'Inter')} for navigation, buttons and data</p>
        <h3>Contrast (WCAG)</h3><table class="ct">${rows}</table>
        ${d.imagery ? `<h3>Image style</h3><p class="img">${esc(d.imagery)}</p>` : ''}
      </div>
      <div class="col">
        <h3>Article</h3>
        <div class="article" style="background:${c.background};color:${c.ink};border-color:${c.rule}">
          <div style="font-family:${U};font-size:12px;font-weight:700;letter-spacing:.14em;color:${c.accent}">${esc((spec.publication || '').toUpperCase())}</div>
          <h4 style="font-family:${H};color:${c.ink}">${esc(headline)}</h4>
          <p style="font-family:${B};color:${c.secondary};font-size:17px">${esc(dek)}</p>
          <p style="font-family:${B};font-size:17px;line-height:1.7">${esc(para)} <a style="color:${c.interactive}" href="#">A link reads like this.</a></p>
          <div style="background:${c.surface};border:1px solid ${c.rule};padding:12px 14px;border-radius:4px;font-family:${B};font-size:15px">A callout panel on the secondary surface.</div>
          <p style="margin-top:14px"><span class="btn" style="background:${c.interactive};color:${c.background};font-family:${U}">Subscribe</span></p>
        </div>
        <h3>Site header (dark)</h3>
        <div class="hero" style="background:${c.ink};color:${c.background}">
          <div style="font-family:${U};font-size:12px;font-weight:700;letter-spacing:.14em;color:${c.accent}">${esc(spec.author || '')}</div>
          <div style="font-family:${H};font-weight:700;font-size:26px;line-height:1.15;margin-top:6px">${esc(headline)}</div>
          <div style="font-family:${B};font-size:15px;opacity:.85;margin-top:8px">${esc(dek)}</div>
        </div>
        <h3>Share card (1200 x 627)</h3>
        <div class="card" style="background:${c.background}">
          <div class="cardtext">
            <div style="font-family:${U};font-size:11px;font-weight:700;letter-spacing:.14em;color:${c.accent};border-bottom:1px solid ${c.rule};padding-bottom:8px">${esc((spec.publication || '').toUpperCase())}</div>
            <div style="font-family:${H};font-weight:700;font-size:clamp(14px,1.7vw,20px);line-height:1.15;color:${c.ink};margin-top:12px;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden">${esc(headline)}</div>
            <div style="width:34px;height:3px;background:${c.accent};margin:14px 0 8px"></div>
            <div style="font-family:${U};font-size:10px;font-weight:700;letter-spacing:.14em;color:${c.ink}">${esc((spec.author || '').toUpperCase())}</div>
          </div>
          <svg class="cardart" viewBox="0 0 300 313" aria-hidden="true">
            <rect width="300" height="313" fill="${c.surface}"/>
            <circle cx="160" cy="150" r="70" fill="none" stroke="${c.ink}" stroke-width="2"/>
            <circle cx="160" cy="150" r="10" fill="${c.accent}"/>
            <path d="M40 260 C110 230 140 190 160 150 M280 60 C220 90 190 120 160 150" fill="none" stroke="${c.accent}" stroke-width="2"/>
            <path d="M40 60 L120 110 M280 260 L205 200" stroke="${c.secondary}" stroke-width="1.5"/>
          </svg>
        </div>
      </div>
    </div>
  </section>`
}).join('')

const families = [...fontsUsed].map(f => `family=${encodeURIComponent(f).replace(/%20/g, '+')}:wght@400;700`).join('&')
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Brand directions${spec.round ? `, round ${esc(spec.round)}` : ''}</title>
${families ? `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families}&display=swap">` : ''}
<style>
body{margin:0;background:#f4f4f2;color:#1b1f24;font:15px/1.5 system-ui,sans-serif}
main{max-width:1180px;margin:0 auto;padding:24px 16px 64px}
h1{font-size:24px;margin:0 0 4px}.lead{color:#555;margin:0 0 20px}
.dir{background:#fff;border:1px solid #ddd;border-radius:8px;padding:20px;margin:0 0 24px}
.dh h2{margin:0 0 6px;font-size:20px}.dh p{margin:0 0 6px;color:#333}.sig{color:#555}
.grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:24px;margin-top:12px}
h3{font-size:12px;text-transform:uppercase;letter-spacing:.1em;color:#666;margin:18px 0 8px}
.sws{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sw{display:flex;gap:8px;align-items:center;font-size:13px}
.sw span{color:#666}.chip{width:40px;height:40px;border-radius:6px;border:1px solid rgba(0,0,0,.12);flex:none}
code{font-size:12px}.type{margin:4px 0}
.ct{border-collapse:collapse;font-size:13px;width:100%}.ct td{padding:4px 6px;border-bottom:1px solid #eee}
.ct tr.fail td{color:#b00020;font-weight:600}.mini{display:inline-block;padding:2px 8px;border-radius:3px;font-weight:700;border:1px solid rgba(0,0,0,.1)}
.article{border:1px solid;border-radius:6px;padding:18px}.article h4{font-size:24px;line-height:1.2;margin:8px 0}
.btn{display:inline-block;padding:9px 16px;border-radius:4px;font-weight:600;font-size:14px}
.hero{border-radius:6px;padding:18px}
.card{display:grid;grid-template-columns:1fr 1fr;aspect-ratio:1200/627;border:1px solid #ddd;border-radius:6px;overflow:hidden}
.cardtext{padding:18px}.cardart{width:100%;height:100%;display:block}
@media(max-width:820px){.grid{grid-template-columns:1fr}.sws{grid-template-columns:1fr}}
</style></head><body><main>
<h1>Brand directions for ${esc(spec.publication || spec.author || 'your publication')}${spec.round ? ` (round ${esc(spec.round)})` : ''}</h1>
<p class="lead">Pick one, mix parts of several ("A's palette with C's fonts"), or ask for changes ("warmer", "more contrast", "less teal"). Contrast rows in red fail accessibility and will be fixed before anything is final.</p>
${sections}
</main></body></html>`
fs.writeFileSync(out, html)
console.log(JSON.stringify({ out, directions: summary }, null, 1))
