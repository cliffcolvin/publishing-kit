#!/usr/bin/env node
// Compose on-brand images for a blog post from its art and author.yaml. Titles are always set here,
// never by an image model. Usage:
//   node compose-share.mjs --author author.yaml [--art art.png] --title "..." [--subtitle "..."]
//        --out-dir assets --slug my-post [--portrait]
// Writes <slug>-share.png (1200x627) and <slug>-cover.png (1536x1024, art only), plus
// <slug>-portrait.png (1080x1350) with --portrait.
// Without --art (no ChatGPT, or its image limit was reached) it draws simple abstract art in the
// brand colors instead, varied by the slug, so every blog post still gets an on-brand image.
import fs from 'node:fs'
import path from 'node:path'
import { Resvg } from '@resvg/resvg-js'
import YAML from 'yaml'

const args = process.argv.slice(2)
const opt = k => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined }
const flag = k => args.includes(`--${k}`)
const authorPath = opt('author'), artPath = opt('art'), title = opt('title'), outDir = opt('out-dir'), slug = opt('slug')
if (!authorPath || !title || !outDir || !slug) {
  console.error('usage: compose-share.mjs --author author.yaml [--art art.png] --title "..." [--subtitle "..."] --out-dir assets --slug s [--portrait]')
  process.exit(2)
}
const subtitle = opt('subtitle') || ''
const cfg = YAML.parse(fs.readFileSync(authorPath, 'utf8'))
// Brand tokens come from the brand kit (author.yaml brand_kit -> <dir>/brand.yaml); author.yaml's own
// `brand:` block overrides individual values.
let kit = {}
const kitPath = path.join(path.dirname(authorPath), cfg.brand_kit || 'brand', 'brand.yaml')
if (fs.existsSync(kitPath)) kit = YAML.parse(fs.readFileSync(kitPath, 'utf8')) || {}
const kc = kit.colors || {}, kf = kit.fonts || {}, ks = kit.share_card || {}
const b = {
  background: kc.background, ink: kc.ink, accent: kc.accent, secondary: kc.secondary, rule: kc.rule, surface: kc.surface,
  heading_font: kf.heading, ui_font: kf.ui,
  ...Object.fromEntries(Object.entries(cfg.brand || {}).filter(([, v]) => v)),
}
// The renderer (resvg) stops at the first generic family and does not accept quoted names, so a
// missing font silently becomes monospace. Build an unquoted list of real families, add fallbacks
// found on macOS, Windows and Linux, and put the generic family last.
function fontList(preferred, fallbacks, generic) {
  const generics = new Set(['serif', 'sans-serif', 'monospace', 'cursive', 'fantasy', 'system-ui'])
  const names = [...String(preferred).split(','), ...fallbacks]
    .map(n => n.trim().replace(/^['"]|['"]$/g, ''))
    .filter(n => n && !generics.has(n.toLowerCase()))
  return [...new Set(names), generic].join(', ')
}
const C = {
  bg: b.background || '#FAFAF9', ink: b.ink || '#1F2328', accent: b.accent || '#2F5D8A',
  secondary: b.secondary || '#57606A', rule: b.rule || '#D8DEE4', surface: b.surface || '#F3F4F6',
  heading: fontList(b.heading_font || 'Source Serif 4, Georgia', ['Georgia', 'Noto Serif', 'Liberation Serif', 'Times New Roman'], 'serif'),
  ui: fontList(b.ui_font || 'Inter', ['Helvetica Neue', 'Helvetica', 'Arial', 'Noto Sans', 'Liberation Sans'], 'sans-serif'),
}
const kicker = ks.kicker || (cfg.publication?.name || '').toUpperCase()
const byline = ks.byline || cfg.author?.share_card_byline || (cfg.author?.name || '').toUpperCase()
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Art: the author's image if given, otherwise abstract shapes in the brand colors, seeded by the slug
// so each blog post gets its own variation and re-running gives the same picture.
let seed = [...slug].reduce((h, ch) => (Math.imul(h, 31) + ch.charCodeAt(0)) >>> 0, 2166136261)
const rnd = () => { seed = (Math.imul(seed ^ (seed >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return seed / 4294967296 }
function generatedArt(w, h) {
  // Keep everything inside the centred square: the share image crops the art to about that.
  const sx = (w - h) / 2, S = h
  const cx = sx + S * (0.42 + rnd() * 0.16), cy = S * (0.42 + rnd() * 0.16), r = S * (0.2 + rnd() * 0.06)
  const motif = Math.floor(rnd() * 3), parts = []
  if (motif === 0) { // orbits around one point
    for (let i = 0; i < 4; i++) parts.push(`<circle cx="${cx}" cy="${cy}" r="${r * (0.45 + i * 0.38)}" fill="none" stroke="${i === 1 ? C.accent : C.ink}" stroke-width="${i === 1 ? 4 : 2}" opacity="${1 - i * 0.18}"/>`)
    const a = rnd() * Math.PI * 2
    parts.push(`<circle cx="${cx + Math.cos(a) * r * 0.83}" cy="${cy + Math.sin(a) * r * 0.83}" r="${r * 0.09}" fill="${C.accent}"/>`)
  } else if (motif === 1) { // a field of dots with one that differs
    const n = 7, g = S / (n + 1), pick = [2 + Math.floor(rnd() * (n - 2)), 2 + Math.floor(rnd() * (n - 2))]
    for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
      const hit = i === pick[0] && j === pick[1]
      parts.push(`<circle cx="${sx + i * g}" cy="${j * g}" r="${hit ? g * 0.24 : g * 0.07}" fill="${hit ? C.accent : C.secondary}"/>`)
    }
  } else { // lines converging on one point
    for (let i = 0; i < 9; i++) {
      const x = sx + (i / 8) * S, y = i % 2 ? 0 : h
      parts.push(`<path d="M${x} ${y} L${cx} ${cy}" stroke="${i === 4 ? C.accent : C.secondary}" stroke-width="${i === 4 ? 4 : 1.5}"/>`)
    }
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${r * 0.18}" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>`)
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="${C.surface}"/>${parts.join('')}</svg>`
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`
}
let art
if (artPath) {
  const ext = path.extname(artPath).toLowerCase()
  const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : ext === '.webp' ? 'image/webp' : 'image/png'
  art = `data:${mime};base64,${fs.readFileSync(artPath).toString('base64')}`
} else art = generatedArt(1536, 1024)

// Greedy wrap by an average character width; good enough for serif titles at a fixed size.
function wrap(text, size, maxWidth, maxLines) {
  const words = text.split(/\s+/), lines = []
  let line = ''
  for (const w of words) {
    const next = line ? `${line} ${w}` : w
    if (next.length * size * 0.52 > maxWidth && line) { lines.push(line); line = w } else line = next
  }
  if (line) lines.push(line)
  if (lines.length > maxLines) { lines.length = maxLines; lines[maxLines - 1] = lines[maxLines - 1].replace(/\s*\S*$/, '') + '…' }
  return lines
}
function fit(text, maxWidth, sizes, maxLines) {
  for (const s of sizes) { const l = wrap(text, s, maxWidth, maxLines); if (l.length <= maxLines && !l.at(-1).endsWith('…')) return { size: s, lines: l } }
  const s = sizes.at(-1); return { size: s, lines: wrap(text, s, maxWidth, maxLines) }
}
const tspans = (lines, x, y, lh) => lines.map((l, i) => `<tspan x="${x}" y="${y + i * lh}">${esc(l)}</tspan>`).join('')

function textPanel({ x, y, width, titleSizes, maxTitleLines, subSize }) {
  const t = fit(title, width, titleSizes, maxTitleLines)
  const tLH = Math.round(t.size * 1.12)
  const titleY = y + 70 + t.size
  const subLines = subtitle ? wrap(subtitle, subSize, width, 3) : []
  const subY = titleY + (t.lines.length - 1) * tLH + Math.round(subSize * 1.9)
  const ruleY = (subLines.length ? subY + (subLines.length - 1) * Math.round(subSize * 1.35) : titleY + (t.lines.length - 1) * tLH) + 44
  return `
  <text x="${x}" y="${y + 20}" font-family="${C.ui}" font-weight="700" font-size="20" letter-spacing="2" fill="${C.accent}">${esc(kicker)}</text>
  <path d="M${x} ${y + 40}H${x + width}" stroke="${C.rule}" stroke-width="2"/>
  <text font-family="${C.heading}" font-weight="700" font-size="${t.size}" fill="${C.ink}">${tspans(t.lines, x, titleY, tLH)}</text>
  ${subLines.length ? `<text font-family="${C.heading}" font-size="${subSize}" fill="${C.secondary}">${tspans(subLines, x, subY, Math.round(subSize * 1.35))}</text>` : ''}
  <path d="M${x} ${ruleY}H${x + 64}" stroke="${C.accent}" stroke-width="5"/>
  <text x="${x}" y="${ruleY + 46}" font-family="${C.ui}" font-weight="700" font-size="20" letter-spacing="2" fill="${C.ink}">${esc(byline)}</text>`
}

function render(svg, file, width) {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: width }, font: { loadSystemFonts: true } }).render().asPng()
  fs.writeFileSync(path.join(outDir, file), png)
  return file
}

fs.mkdirSync(outDir, { recursive: true })
const written = []

// 1200x627 share image: text on the left, art on the right.
written.push(render(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="627" viewBox="0 0 1200 627">
  <rect width="1200" height="627" fill="${C.bg}"/>
  <image href="${art}" x="600" y="0" width="600" height="627" preserveAspectRatio="xMidYMid slice"/>
  ${textPanel({ x: 60, y: 60, width: 500, titleSizes: [60, 54, 48, 42, 38], maxTitleLines: 4, subSize: 24 })}
</svg>`, `${slug}-share.png`, 1200))

// 1536x1024 cover: art only, for the Substack cover image (and any site that shows it).
written.push(render(`<svg xmlns="http://www.w3.org/2000/svg" width="1536" height="1024" viewBox="0 0 1536 1024">
  <rect width="1536" height="1024" fill="${C.bg}"/>
  <image href="${art}" x="0" y="0" width="1536" height="1024" preserveAspectRatio="xMidYMid slice"/>
</svg>`, `${slug}-cover.png`, 1536))

if (flag('portrait')) {
  written.push(render(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1350" viewBox="0 0 1080 1350">
  <rect width="1080" height="1350" fill="${C.bg}"/>
  <image href="${art}" x="0" y="640" width="1080" height="710" preserveAspectRatio="xMidYMid slice"/>
  ${textPanel({ x: 72, y: 72, width: 936, titleSizes: [76, 68, 60, 54], maxTitleLines: 4, subSize: 30 })}
</svg>`, `${slug}-portrait.png`, 1080))
}
console.log(JSON.stringify({ art: artPath || 'generated', written: written.map(f => path.join(outDir, f)) }))
