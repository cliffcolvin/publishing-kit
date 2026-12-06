# Publishing kit

A private Claude plugin for writers who publish on Substack and share on X and LinkedIn. You write in Obsidian; Claude checks the draft, makes an on-brand image with your ChatGPT account, publishes to Substack, and posts to X and LinkedIn. Nothing goes public until you say yes.

The shared skills live in this repo and update for everyone. Your essays, brand kit and settings live in **your own private content repo**, which the plugin's setup creates for you.

## How it works

1. **Write** a draft in Obsidian. New notes get their frontmatter (title, subtitle, topic, slug, date) automatically from the Templater plugin.
2. **Mark it ready** by changing `status: draft` to `status: ready` and committing. Claude only picks up the committed version, so a draft you're still editing is never prepared or published.
3. **Claude prepares it**, either on its hourly check or when you say "publish". It pre-flights the draft against your voice rules, converts it for Substack, makes the image in your ChatGPT project, adds your title to it, and drafts the X post, the LinkedIn post and the LinkedIn first comment.
4. **You approve.** Claude shows you everything and asks. A `status: ready` line is never treated as approval; only your yes in chat is.
5. **Claude publishes:** to Substack (through the Substack editor in Claude's built-in browser), then to X, then to LinkedIn, with the image in the post and the essay link in the first comment. It records the URLs back in your repo.

## Before you start

- **Access to this repo.** Ask Cliff to add your GitHub account.
- **Claude Desktop** (the Code tab, or Claude Code in a terminal).
- **Git**, **Node 20 or newer**, and the **GitHub CLI** (`gh`).
- **Obsidian** from https://obsidian.md.
- Accounts you'll sign in to: **Substack**, **LinkedIn**, **X**, and **ChatGPT** (a paid plan with image generation).

## 1. Install the plugin

Sign the GitHub CLI in and let Git use it. These open a browser to sign in; you only do this once per computer.

```bash
gh auth login
```

```bash
gh auth setup-git
```

Add this repo as a plugin marketplace and install the plugin:

```bash
claude plugin marketplace add cliffcolvin/publishing-kit
```

```bash
claude plugin install publishing-kit@publishing-kit
```

Turn on automatic updates so fixes reach you without doing anything: run `claude` in a terminal, type `/plugin`, open the **Marketplaces** tab, select **publishing-kit**, and choose **Enable auto-update**. Then restart Claude Desktop.

**Using Cowork instead?** Cowork reads plugins from your claude.ai account: under Customize → Plugins, connect GitHub, install Claude's GitHub App on this repo, then add it as a marketplace there.

## 2. Run setup

Start a new Claude session and say:

> **set up the publishing kit**

Claude walks you through the rest of this page and does most of it for you. It goes one step at a time and skips anything already done, so you can also run it later to check or repair your setup.

What it does:

1. **Creates your content repo**, by default `~/writing` on your computer and `<your GitHub login>/writing` as a private GitHub repo, from the plugin's starter. If you already have a repo (a blog or site), it adds the files there instead.
2. **Fills in `author.yaml`** with you: byline, Substack publication name and URL, X handle, LinkedIn profile, whether new essays email your subscribers.
3. **Builds your brand kit** in `brand/` (see below).
4. **Sets up Obsidian** with you (see below).
5. **Gets your accounts signed in** inside Claude's built-in browser: Substack, LinkedIn, X and ChatGPT. You type your own passwords; Claude never does.
6. **Creates your ChatGPT image project** with your brand rules as its instructions.
7. **Schedules the hourly check** in Claude Desktop.

Setup also records where your content repo lives in `~/.config/publishing-kit/config.yaml` (`content_repo: /path/to/repo`), so "publish" works from a Claude session started in any folder.

## 3. Your brand kit

Every skill reads your brand kit, the `brand/` folder in your content repo:

| File | What it is |
|---|---|
| `BRAND.md` | Your guide: positioning, audience, topics, voice (with dos and don'ts), palette, typography, image rules, platform notes |
| `brand.yaml` | Colors and fonts the image composer uses, plus the kicker and byline on share images |
| `chatgpt-instructions.md` | The instructions pasted into your ChatGPT image project |
| `logos/`, `examples/` | Your logos, and example images used as style references |
| `preview.html` | The direction you accepted, kept as a record |

You don't write these by hand. Say **"make my brand kit"** (setup does this for you):

- **If you already have a brand kit** (a Google Drive folder, a PDF, a website, a style guide), Claude imports it and only asks about what's missing.
- **If you don't**, Claude interviews you, then recommends a look and refines it with you:
  1. **Understand you:** what you want to be known for, who reads you and where they'll see your work, your topics, your voice (from two or three pieces of your own writing), three words you want readers to feel and three you never want, publications whose look you like or dislike, and colors you already own or must avoid. Claude plays it back so you can correct it.
  2. **Recommend:** three deliberately different directions, each with the reasoning behind it, what its colors signal, seven colors with their roles, a font pairing and an image style, plus which one Claude would pick for you.
  3. **Show:** a preview page with every direction side by side, using your own headline and paragraph: swatches, fonts, a contrast check (accessibility), a sample article, a dark site header and a share card.
  4. **Loop:** you react in plain words ("B", "A's colors with C's fonts", "warmer", "less teal", "too corporate"). Claude explains what it changed, fixes anything that fails contrast, and shows the next round, until you say **accept**.
  5. **Image style:** once the look is accepted, Claude makes one sample image in that style and loops on it the same way.

  Nothing is written until you accept. The accepted preview is kept as `brand/preview.html`.

To change your brand later, say "update my brand kit".

## 4. Obsidian and Templater

Setup does this for you:

1. It downloads the **Templater** plugin (from its official GitHub release, found through Obsidian's plugin registry) into your vault and turns it on. Its settings are already in your repo: new files in `articles/drafts` automatically get `templates/new-article.md`.
2. It opens your vault in Obsidian.
3. **Your one click:** Obsidian asks whether to trust the vault's plugins. Click **Trust author and enable plugins**.
4. **Your one toggle:** open **Settings → Templater** and turn on **Trigger Templater on new file creation** (accept the warning); leave the mode on **Folder templates**. Since Templater 2.27 this is a per-computer security setting that no file can turn on, so everyone does it once on each computer.
5. Test it: create a new note (Ctrl/Cmd+N). Templater asks for the **title**, a one-line **subtitle** and the **topic**, renames the file to the title's slug (for example `my-first-essay.md`), and writes the frontmatter. Delete the test note afterward.

To do it by hand instead: in Obsidian, **Open folder as vault** and pick your content folder (the folder `content_dir` points to, `~/writing` by default), then **Settings → Community plugins** → turn on community plugins → **Browse** → **Templater** → **Install** → **Enable**. Or run `bash <plugin>/scripts/install-templater.sh <vault folder>`.

If the prompts don't appear, the step 4 toggle is almost always the cause. Also check that the folder templates list maps `articles/drafts` to `templates/new-article.md`.

To add the frontmatter to an existing note by hand, use Obsidian's **Insert template** command with `templates/article.md`.

## 5. Accounts

- **Substack, LinkedIn, ChatGPT:** sign in once in Claude's built-in browser (setup opens each page for you). Claude publishes through those sessions, so stay signed in.
- **X:** two ways, chosen with `social.x_method` in `author.yaml`:
  - `browser`: Claude posts through x.com in the built-in browser where you're signed in. Free, and works right away. Recommended to start.
  - `connector`: Claude posts through the X connector in Claude (Settings → Connectors). This needs your own X developer app. X's API is pay-per-use: create an app at the X developer console with **OAuth 2.0**, type **Native App**, read and write permission, the callback URLs `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback`, and move it to the **Pay-per-use** package in **Production** with credits added. Then put the app's OAuth 2.0 Client ID (the long string from Keys and tokens) in the connector's settings. If the connector returns `client-not-enrolled`, the app isn't in a paid production package yet; use `browser` meanwhile.

## 6. Writing and publishing

1. In Obsidian, create a new note and answer the prompts.
2. Write. Open with a story or observation; your brand kit's voice rules apply.
3. When it's done, change `status: draft` to `status: ready` and **commit**. The commit is what marks this version as finished: Claude ignores a ready file with uncommitted edits, because Obsidian saves as you type and the file may be mid-edit. If you say "publish" with uncommitted edits, Claude shows you what changed and asks before committing them.
4. Within the hour, Claude prepares it and sends a notification. Or say **"publish"** to do it now.
5. Review the Substack version, the image and the social posts. Reply **yes**, ask for changes, or say **not yet**.

Your yes approves the exact version you reviewed. Claude records it and checks again right before clicking Publish in Substack; if the file changed in between, even by one character, it stops, prepares the new version and asks you again.

**Images in the essay:** paste or drag them into the note in Obsidian as usual; they're saved in `assets/`. Substack can't read files from your computer, so for now Claude puts a marked placeholder where each image goes and asks you to insert the image in the Substack editor before you approve. Images that are already web links (`https://…`) go through as they are.

After publishing, the essay moves to `articles/published/` with its Substack URL, publish date and social post URLs in its frontmatter.

Other things you can ask for:

- "share <essay>" posts an already-published essay to X and LinkedIn.
- "backdate <essay> to <date>" changes a Substack post's displayed date.
- "make a social image for <essay>" makes just the image.
- "anything ready to publish?" runs the hourly check now.

## The hourly check

Setup creates a scheduled task in Claude Desktop that runs every hour. It looks for drafts marked ready, prepares them, and asks you. It **never publishes or posts by itself**.

- It runs only while Claude Desktop is open and your computer is awake. A missed run catches up once when the computer wakes.
- If a sign-in has expired, it skips that part and tells you.
- Check its permission mode under **Scheduled** in Claude Desktop's sidebar. If it was saved in Bypass permissions mode, change it to a mode that asks before using tools.

## author.yaml reference

| Key | Meaning |
|---|---|
| `content_dir` | Folder holding `articles/`, `assets/`, `templates/` (the Obsidian vault), relative to `author.yaml` |
| `author.name`, `author.share_card_byline` | Your byline, and the uppercase version on share images |
| `publication.name`, `publication.url` | Your Substack publication and its URL (custom domain if you have one) |
| `pillars` | Your topics. Each draft's `pillar` must be one of these names; it's also the Substack tag |
| `social.x_handle`, `social.x_method`, `social.linkedin_profile` | Your accounts, and how Claude posts to X (`browser` or `connector`) |
| `images.chatgpt_project`, `images.chatgpt_project_url`, `images.brand_folder` | Your ChatGPT image project, and an optional Google Drive brand folder |
| `brand_kit` | Your brand kit folder (default `brand`) |
| `voice.rules`, `voice.banned_punctuation` | The voice rules applied to drafts and social posts |
| `distribution.email_new_essays`, `distribution.linkedin_link_in_first_comment` | Whether new essays email subscribers; where the LinkedIn link goes |
| `after_publish_notes` | Your own extra steps after each publish, in plain English (for example a site redeploy) |

## Troubleshooting

- **Share image text looks like a typewriter font:** your brand fonts aren't installed. Install them (Lora and Inter are free from Google Fonts) or change the fonts in `brand/brand.yaml`.
- **"client-not-enrolled" from the X connector:** see Accounts above; set `x_method: browser` for now.
- **A new essay doesn't show on a site that lists your Substack posts:** Substack's archive and RSS feed lag behind its post pages. Wait, rather than rebuilding anything.
- **Substack's home page shows a subscribe screen:** that's Substack's welcome page for new visitors and can't be turned off. Share `<your publication>/archive` or a post link instead.
- **`git push` to GitHub suddenly fails after a GitHub CLI update:** run `gh auth setup-git` again.
- **Something's off in general:** say "set up the publishing kit" to re-check every step.

## For maintainers

```
.claude-plugin/marketplace.json     the marketplace (this repo)
plugins/publishing-kit/
  .claude-plugin/plugin.json        plugin manifest and version
  skills/                           setup, brand-kit, check-ready, publish, social-image, distribute
  scripts/                          render-html.mjs, compose-share.mjs, brand-preview.mjs (npm install once)
  starter/                          copied into each new content repo (vault, templates, author.yaml, brand/)
```

To ship a change: edit a skill, script or starter file, bump `version` in `plugins/publishing-kit/.claude-plugin/plugin.json`, then commit and push. Check it first with `claude plugin validate .`. People with auto-update get it in their next session; others run `claude plugin update publishing-kit@publishing-kit`. Never put anyone's personal details in the plugin; they belong in that person's `author.yaml` and `brand/`.
