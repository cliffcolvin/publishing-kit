#!/usr/bin/env node
// Pin a blog post to one exact version, so an approval can never publish text that changed after the
// author reviewed it (for example, an edit saved after the blog post was prepared).
//
//   node draft-lock.mjs check  <draft.md>              is this file marked ready?
//   node draft-lock.mjs lock   <draft.md> <lock.json>  check, then record this version in lock.json
//   node draft-lock.mjs verify <draft.md> <lock.json>  is the file still exactly the locked version?
//
// The frontmatter is the switch: a draft is publishable when it says status: ready, committed or
// not. The version is the SHA-256 of the whole file as saved on disk, so any edit, even one
// character, changes it. Prints JSON; exits 0 when ok, 1 when not, 2 on usage errors.
import fs from 'node:fs'
import crypto from 'node:crypto'
import path from 'node:path'

const [cmd, draft, lockFile] = process.argv.slice(2)
if (!['check', 'lock', 'verify'].includes(cmd) || !draft || (cmd !== 'check' && !lockFile)) {
  console.error('usage: draft-lock.mjs check <draft.md> | lock <draft.md> <lock.json> | verify <draft.md> <lock.json>')
  process.exit(2)
}

const problems = []
let text = null
try { text = fs.readFileSync(draft, 'utf8') } catch { problems.push(`can't read ${draft}`) }
const hash = text === null ? null : crypto.createHash('sha256').update(text).digest('hex')
const fm = text?.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/)
const status = fm?.[1].match(/^status:\s*["']?([a-z]+)/m)?.[1] ?? null
if (text !== null && status !== 'ready') problems.push(`status is ${status ?? '(none)'}, not ready`)
const modified = text === null ? null : fs.statSync(draft).mtime.toISOString()

const result = { ok: problems.length === 0, path: draft, hash, status, modified, problems }

if (cmd === 'lock' && result.ok) {
  fs.mkdirSync(path.dirname(path.resolve(lockFile)), { recursive: true })
  fs.writeFileSync(lockFile, JSON.stringify({ path: draft, hash, modified, locked_at: new Date().toISOString() }, null, 2) + '\n')
  result.lock = lockFile
}

if (cmd === 'verify') {
  let lock = null
  try { lock = JSON.parse(fs.readFileSync(lockFile, 'utf8')) } catch { problems.push(`no readable lock at ${lockFile}`) }
  if (lock && lock.hash !== hash) problems.push(`the file changed after it was prepared (locked ${lock.hash?.slice(0, 8)}, now ${hash?.slice(0, 8) ?? 'none'})`)
  result.ok = problems.length === 0
  result.locked_hash = lock?.hash ?? null
}

console.log(JSON.stringify(result))
process.exit(result.ok ? 0 : 1)
