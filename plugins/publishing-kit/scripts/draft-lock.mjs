#!/usr/bin/env node
// Pin an essay to one exact committed version, so an approval can never publish text that changed
// after the author reviewed it (for example, a draft saved halfway through an edit).
//
//   node draft-lock.mjs check  <draft.md>              is this file publishable as it stands?
//   node draft-lock.mjs lock   <draft.md> <lock.json>  check, then record the version in lock.json
//   node draft-lock.mjs verify <draft.md> <lock.json>  is the file still exactly the locked version?
//
// A version is publishable only when the file is committed with no uncommitted edits (Obsidian
// saves every keystroke to disk, so an uncommitted file may be mid-edit) and its committed
// frontmatter says status: ready. The version is identified by its git blob id, which changes
// with any edit to the file. Prints JSON; exits 0 when ok, 1 when not, 2 on usage errors.
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'

const [cmd, draft, lockFile] = process.argv.slice(2)
if (!['check', 'lock', 'verify'].includes(cmd) || !draft || (cmd !== 'check' && !lockFile)) {
  console.error('usage: draft-lock.mjs check <draft.md> | lock <draft.md> <lock.json> | verify <draft.md> <lock.json>')
  process.exit(2)
}

const abs = path.resolve(draft)
let cwd = path.dirname(abs)
const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
const tryGit = (...args) => { try { return git(...args) } catch { return null } }

const root = tryGit('rev-parse', '--show-toplevel')
cwd = root ?? cwd // paths below are relative to the repository root
if (!root) { console.log(JSON.stringify({ ok: false, problems: ['not inside a git repository'] })); process.exit(1) }
const rel = path.relative(root, abs).split(path.sep).join('/')

const problems = []
const blob = tryGit('rev-parse', `HEAD:${rel}`)
const commit = tryGit('log', '-1', '--format=%H', '--', rel)
const committedAt = tryGit('log', '-1', '--format=%cI', '--', rel)
if (!blob) problems.push('the file has never been committed')
if (tryGit('status', '--porcelain', '--', rel)) problems.push('the file has uncommitted edits, so it may be mid-edit')

let status = null
if (blob) {
  const committed = git('show', `HEAD:${rel}`)
  const fm = committed.match(/^---\n([\s\S]*?)\n---\n/)
  status = fm?.[1].match(/^status:\s*["']?([a-z]+)/m)?.[1] ?? null
  if (status !== 'ready') problems.push(`the committed version says status: ${status ?? '(none)'}, not ready`)
}

const result = { ok: problems.length === 0, path: rel, blob, commit, committed_at: committedAt, status, problems }

if (cmd === 'lock' && result.ok) {
  fs.mkdirSync(path.dirname(path.resolve(lockFile)), { recursive: true })
  fs.writeFileSync(lockFile, JSON.stringify({ path: rel, blob, commit, committed_at: committedAt, locked_at: new Date().toISOString() }, null, 2) + '\n')
  result.lock = lockFile
}

if (cmd === 'verify') {
  let lock = null
  try { lock = JSON.parse(fs.readFileSync(lockFile, 'utf8')) } catch { problems.push(`no readable lock at ${lockFile}`) }
  if (lock && lock.blob !== blob) problems.push(`the file changed since it was approved for review (locked ${lock.blob?.slice(0, 8)}, now ${blob?.slice(0, 8) ?? 'none'})`)
  result.ok = problems.length === 0
  result.locked_blob = lock?.blob ?? null
}

console.log(JSON.stringify(result))
process.exit(result.ok ? 0 : 1)
