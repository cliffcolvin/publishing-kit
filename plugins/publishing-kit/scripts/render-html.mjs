#!/usr/bin/env node
// Render a blog post's Markdown body (frontmatter stripped) to HTML for pasting into Substack, and
// print element counts so the paste can be checked. Usage:
//   node render-html.mjs <post.md> <out.html>
//
// Images: Obsidian embeds (![[file.png]] or ![[file.png|alt]]) become ordinary images. Every
// image that points at a local file is listed in the printed "local_images", resolved to an
// absolute path, with "missing": true when the file isn't there. Substack can't load a local
// path, so a pasted local image shows as broken: the publish skill swaps each one for a
// placeholder before pasting.
import fs from 'node:fs'
import path from 'node:path'
import { marked } from 'marked'

const [src, out] = process.argv.slice(2)
if (!src || !out) { console.error('usage: render-html.mjs <post.md> <out.html>'); process.exit(2) }
const srcDir = path.dirname(path.resolve(src))
const vaultDir = findVault(srcDir)

let body = fs.readFileSync(src, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')
// Obsidian wikilink embeds: ![[name.png]] or ![[name.png|alt text]] (a number after | is a width).
body = body.replace(/!\[\[([^\]|]+?)(?:\|([^\]]*))?\]\]/g, (_, target, alt) => {
  const text = alt && !/^\d+(x\d+)?$/.test(alt) ? alt : ''
  return `![${text}](<${target.trim()}>)`
})

const html = marked.parse(body)
fs.writeFileSync(out, html)

const counts = {}
for (const m of html.matchAll(/<([a-z0-9]+)[\s>]/g)) counts[m[1]] = (counts[m[1]] || 0) + 1

const localImages = []
for (const m of html.matchAll(/<img\s[^>]*?src="([^"]*)"[^>]*>/g)) {
  const url = m[1]
  if (/^(https?:|data:)/i.test(url)) continue
  const alt = m[0].match(/alt="([^"]*)"/)?.[1] ?? ''
  const file = resolveImage(decodeURI(url))
  localImages.push({ src: url, alt, file: file ?? null, missing: !file })
}

console.log(JSON.stringify({ out, bytes: html.length, counts, local_images: localImages }))

// Obsidian resolves a bare name anywhere in the vault; a path is relative to the note.
function resolveImage(ref) {
  const candidates = [path.resolve(srcDir, ref)]
  if (vaultDir) candidates.push(path.resolve(vaultDir, ref), path.resolve(vaultDir, 'assets', path.basename(ref)))
  return candidates.find((p) => fs.existsSync(p) && fs.statSync(p).isFile()) ?? null
}

function findVault(dir) {
  for (let d = dir; d !== path.dirname(d); d = path.dirname(d)) if (fs.existsSync(path.join(d, '.obsidian'))) return d
  return null
}
