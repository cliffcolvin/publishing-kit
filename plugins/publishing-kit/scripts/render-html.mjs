#!/usr/bin/env node
// Render an essay's Markdown body (frontmatter stripped) to HTML for pasting into Substack, and
// print element counts so the paste can be checked. Usage:
//   node render-html.mjs <essay.md> <out.html>
import fs from 'node:fs'
import { marked } from 'marked'

const [src, out] = process.argv.slice(2)
if (!src || !out) { console.error('usage: render-html.mjs <essay.md> <out.html>'); process.exit(2) }
const body = fs.readFileSync(src, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')
const html = marked.parse(body)
fs.writeFileSync(out, html)
const counts = {}
for (const m of html.matchAll(/<([a-z0-9]+)[\s>]/g)) counts[m[1]] = (counts[m[1]] || 0) + 1
console.log(JSON.stringify({ out, bytes: html.length, counts }))
