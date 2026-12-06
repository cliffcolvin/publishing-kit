# Publishing kit

A private Claude plugin for writing in Obsidian, publishing to Substack, and sharing on X and LinkedIn. The shared skills live here and update for everyone; each author keeps their own essays and settings in their own private content repo.

## What it does

- **Write** in Obsidian. New drafts get their frontmatter (title, subtitle, topic, slug, date) from Templater automatically.
- **Check hourly.** A scheduled task in Claude Desktop finds drafts marked `status: ready`, prepares the Substack version, an on-brand image (made with your ChatGPT account) and X and LinkedIn posts, then notifies you.
- **Publish when you say so.** Reply "yes" and Claude publishes to Substack through your signed-in browser, posts to X, and posts to LinkedIn with the image in the post and the link in the first comment. Nothing goes public without your yes.

## Skills

| Skill | What it does |
|---|---|
| `setup` | Walks a new author through everything below and creates their content repo |
| `brand-kit` | Imports an existing brand kit or builds one from an interview: `brand/BRAND.md`, `brand.yaml`, ChatGPT image instructions, logos |
| `check-ready` | The hourly job: prepare ready drafts and ask for approval |
| `publish` | Pre-flight, Substack publishing, recording the URL; also backdating and editing published posts |
| `social-image` | Image in ChatGPT, then title composed in code (share 1200 x 627, cover 1536 x 1024, optional portrait) |
| `distribute` | X and LinkedIn posts after approval |

## Install

You need access to this private repo, GitHub signed in on your machine (`gh auth login`, then `gh auth setup-git`), Node 20+, Obsidian and Claude Desktop.

**Claude Code or the Code tab of Claude Desktop:**

```bash
claude plugin marketplace add cliffcolvin/publishing-kit
```

```bash
claude plugin install publishing-kit@publishing-kit
```

Then turn on auto-update for this marketplace in `/plugin` → Marketplaces so fixes reach you automatically. Start a new session and say **"set up the publishing kit"**.

**Cowork:** connect GitHub under Customize → Plugins, install Claude's GitHub App on this repo, then add it as a marketplace there.

The full walkthrough is in [docs/SETUP.md](plugins/publishing-kit/docs/SETUP.md).

## How it's organized

```
.claude-plugin/marketplace.json     marketplace (this repo)
plugins/publishing-kit/
  .claude-plugin/plugin.json
  skills/                           setup, brand-kit, check-ready, publish, social-image, distribute
  scripts/                          render-html.mjs, compose-share.mjs (npm install once)
  starter/                          copied into each author's new content repo
  docs/SETUP.md                     human setup guide
```

## Changing the kit

Edit a skill or script, bump `version` in `plugins/publishing-kit/.claude-plugin/plugin.json`, commit and push. Everyone with auto-update gets it on their next session; others run `claude plugin update publishing-kit`.
