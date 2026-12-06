# Publishing kit

A Claude plugin for writers who publish on Substack and share on X and LinkedIn. You write in Obsidian; Claude checks the draft, makes an on-brand image (with ChatGPT, free or paid, or without it), publishes to Substack, and posts to X and LinkedIn. Nothing goes public until you ask for it.

The shared skills live in this repo and update for everyone. Your blog posts, brand kit and settings live in **your own private content repo**, which the plugin's setup creates for you.

## How it works

1. **Write** a draft in Obsidian. New notes get their frontmatter (title, subtitle, topic, slug, date) automatically from the Templater plugin.
2. **Mark it ready** by changing `status: draft` to `status: ready`. That frontmatter line is the switch; a draft still saying `draft` is never prepared or published.
3. **Say "publish".** That's your approval. Claude pre-flights the draft against your voice rules, converts it for Substack, makes the image (in ChatGPT, or with the plugin's own art), adds two subscribe buttons, publishes to Substack, then posts to X and LinkedIn (image in the post, link in the first comment), all in one run. It reports the links at the end and records them in your repo.
4. **Or let the hourly check do it.** You scheduled it, so it publishes every draft marked `status: ready` the same way (skipping any file saved in the last 10 minutes, in case you're still editing) and notifies you with the links.

Prefer to review every post first? Set `distribution.confirm_before_publishing: true` in `author.yaml`.

## Before you start

- **Claude Desktop** on a paid Claude plan (the Code tab, or Claude Code in a terminal).
- **Google Chrome with the Claude in Chrome extension** (recommended). Claude publishes from your Chrome, which lets it upload images without opening your computer's file picker. Without it, Claude uses its built-in browser and you pick each image file yourself.
- **Git**, **Node 20 or newer**, and the **GitHub CLI** (`gh`), used to create your private content repo.
- **Obsidian** from https://obsidian.md.
- Accounts you'll sign in to: **Substack**, **LinkedIn**, **X**, and optionally **ChatGPT**. Any plan works, including Free; see [Images](#images).

## 1. Install the plugin

Sign the GitHub CLI in and let Git use it, so setup can create and push your content repo. These open a browser to sign in; you only do this once per computer.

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
2. **Fills in `author.yaml`** with you: byline, Substack publication name and URL, X handle, LinkedIn profile, whether new blog posts email your subscribers.
3. **Builds your brand kit** in `brand/` (see below).
4. **Sets up Obsidian** with you (see below).
5. **Sets up the browser and your sign-ins:** Chrome with the Claude extension (or Claude's built-in browser), signed in to Substack, LinkedIn, X and ChatGPT. You type your own passwords; Claude never does.
6. **Sets up your images:** a ChatGPT project with your brand rules if your plan has Projects, a plain ChatGPT chat on ChatGPT Free, or the plugin's own art if you don't use ChatGPT.
7. **Schedules the hourly check** in Claude Desktop.

Setup also records where your content repo lives in `~/.config/publishing-kit/config.yaml` (`content_repo: /path/to/repo`), so "publish" works from a Claude session started in any folder.

## 3. Your brand kit

Every skill reads your brand kit, the `brand/` folder in your content repo:

| File | What it is |
|---|---|
| `BRAND.md` | Your guide: positioning, audience, topics, voice (with dos and don'ts), palette, typography, image rules, platform notes |
| `brand.yaml` | Colors and fonts the image composer uses, plus the kicker and byline on share images |
| `chatgpt-instructions.md` | The brand instructions given to ChatGPT when it makes images |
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
5. Test it: create a new note (Ctrl/Cmd+N). Templater asks for the **title**, a one-line **subtitle** and the **topic**, renames the file to the title's slug (for example `my-first-post.md`), and writes the frontmatter. Delete the test note afterward.

To do it by hand instead: in Obsidian, **Open folder as vault** and pick your content folder (the folder `content_dir` points to, `~/writing` by default), then **Settings → Community plugins** → turn on community plugins → **Browse** → **Templater** → **Install** → **Enable**. Or run `bash <plugin>/scripts/install-templater.sh <vault folder>`.

If the prompts don't appear, the step 4 toggle is almost always the cause. Also check that the folder templates list maps `articles/drafts` to `templates/new-article.md`.

To add the frontmatter to an existing note by hand, use Obsidian's **Insert template** command with `templates/article.md`.

## 5. Accounts

- **Browser:** `browser: chrome` (default) publishes from your Chrome through the Claude in Chrome extension; image uploads go straight into each site with no file picker. `browser: built-in` uses Claude Desktop's own browser, where every image upload opens a file picker for you, so the hourly check skips uploads it can't do alone.
- **Substack, LinkedIn, and ChatGPT if you use it:** sign in once in that browser (setup opens each page for you). Claude publishes through those sessions, so stay signed in.
- **X:** two ways, chosen with `social.x_method` in `author.yaml`:
  - `browser`: Claude posts through x.com in your publishing browser where you're signed in. Free, and works right away. Recommended to start.
  - `connector`: Claude posts through the X connector in Claude (Settings → Connectors). This needs your own X developer app. X's API is pay-per-use: create an app at the X developer console with **OAuth 2.0**, type **Native App**, read and write permission, the callback URLs `https://claude.ai/api/mcp/auth_callback` and `https://claude.com/api/mcp/auth_callback`, and move it to the **Pay-per-use** package in **Production** with credits added. Then put the app's OAuth 2.0 Client ID (the long string from Keys and tokens) in the connector's settings. If the connector returns `client-not-enrolled`, the app isn't in a paid production package yet; use `browser` meanwhile.

## Images

Every blog post gets one image: in the LinkedIn post, on X, and as the Substack cover. Claude always sets the title and byline on it in code, in your brand fonts, so the text is never garbled. The art behind it comes from one of three places, set by `images.source` in `author.yaml` (setup asks you):

| Setting | You need | What happens |
|---|---|---|
| `chatgpt-project` | A ChatGPT plan with Projects | Claude makes the art in your ChatGPT project, which holds your brand rules, and offers a few variations. |
| `chatgpt-chat` | ChatGPT Free (or any plan) | Claude starts a new ChatGPT chat, pastes your brand rules in, and asks for one image. Free accounts get only a few images a day. |
| `generated` | Nothing | The plugin draws simple abstract art in your brand colors, different for each blog post. |

**Your own image:** put its path in the blog post's frontmatter, `hero_image: assets/my-image.png` (1536 x 1024 is best). Claude uses it as the art, adds your title, and skips ChatGPT for that blog post.

If ChatGPT hits its image limit or isn't signed in, Claude uses the plugin's own art for that blog post and tells you, rather than waiting. You can always ask for a ChatGPT image later.

## 6. Writing and publishing

1. In Obsidian, create a new note and answer the prompts.
2. Write. Open with a story or observation; your brand kit's voice rules apply.
3. When it's done, change `status: draft` to `status: ready`. Leave it at `draft` while you're still editing.
4. Say **"publish"** (or "publish <blog post>") and Claude publishes it to Substack, X and LinkedIn in one run. Wording suggestions from the pre-flight come in the final report; Claude publishes your text as written.
5. Or do nothing: within the hour the scheduled check publishes it and sends you a notification with the links. Only mark a draft `ready` when you mean it.

Claude locks the exact version it starts from and checks again right before clicking Publish in Substack; if the file changed in between, even by one character, it stops and asks.

**Subscribe buttons:** every blog post gets two Substack subscribe buttons, one after the opening and one at the end. Turn them off with `distribution.subscribe_buttons: false`, or use `subscribe_button_style: caption` for the version with a line of text.

**Images in the blog post:** paste or drag them into the note in Obsidian as usual; they're saved in `assets/`. Claude uploads each one into the Substack editor where it belongs (from Chrome, without a file picker). If an upload fails, it stops before publishing and asks you to insert that image. Images that are already web links (`https://…`) go through as they are.

After publishing, the blog post moves to `articles/published/` with its Substack URL, publish date and social post URLs in its frontmatter.

Other things you can ask for:

- "share <blog post>" posts an already-published blog post to X and LinkedIn. Say where ("as an X thread and on LinkedIn") or list it in the blog post's `share_to:` frontmatter.
- "post on X about ...", "write an X thread on ...", "LinkedIn post about ..." posts on its own, no blog post needed (`x-post`, `x-thread`, `linkedin-post`).
- "backdate <blog post> to <date>" changes a Substack post's displayed date.
- "make a social image for <blog post>" makes just the image.
- "anything ready to publish?" runs the hourly check now.

## The hourly check

Setup creates a scheduled task in Claude Desktop that runs every hour. It publishes drafts marked `status: ready` to Substack, X and LinkedIn and notifies you with the links. With `distribution.confirm_before_publishing: true` it prepares them and asks you instead.

- It runs only while Claude Desktop is open and your computer is awake. A missed run catches up once when the computer wakes.
- If a sign-in has expired, it skips that part and tells you.
- It runs while you're away, so its permission mode (under **Scheduled** in Claude Desktop's sidebar) decides whether it can finish. In a mode that asks before using tools, each run waits for your clicks. Pick the mode you're comfortable leaving unattended.

## author.yaml reference

| Key | Meaning |
|---|---|
| `browser` | `chrome` (recommended) or `built-in`: where Claude publishes |
| `content_dir` | Folder holding `articles/`, `assets/`, `templates/` (the Obsidian vault), relative to `author.yaml` |
| `author.name`, `author.share_card_byline` | Your byline, and the uppercase version on share images |
| `publication.name`, `publication.url` | Your Substack publication and its URL (custom domain if you have one) |
| `pillars` | Your topics. Each draft's `pillar` must be one of these names; it's also the Substack tag |
| `social.x_handle`, `social.x_method`, `social.linkedin_profile` | Your accounts, and how Claude posts to X (`browser` or `connector`) |
| `images.source` | Where image art comes from: `chatgpt-project`, `chatgpt-chat` (ChatGPT Free) or `generated` (no ChatGPT) |
| `images.chatgpt_project`, `images.chatgpt_project_url`, `images.brand_folder` | Your ChatGPT image project, and an optional Google Drive brand folder |
| `brand_kit` | Your brand kit folder (default `brand`) |
| `voice.rules`, `voice.banned_punctuation` | The voice rules applied to drafts and social posts |
| `distribution.confirm_before_publishing` | `false` (default): saying "publish" publishes everywhere in one run. `true`: review every post first |
| `distribution.subscribe_buttons`, `distribution.subscribe_button_style` | Two subscribe buttons in each post (default on); `button` or `caption` |
| `distribution.email_new_essays`, `distribution.linkedin_link_in_first_comment` | Whether new blog posts email subscribers; where the LinkedIn link goes |
| `after_publish_notes` | Your own extra steps after each publish, in plain English (for example a site redeploy) |

## Troubleshooting

- **Share image text looks like a typewriter font:** your brand fonts aren't installed. Install them (most brand fonts, including the starter's Source Serif 4 and Inter, are free from Google Fonts) or change the fonts in `brand/brand.yaml`.
- **"client-not-enrolled" from the X connector:** see Accounts above; set `x_method: browser` for now.
- **A new blog post doesn't show on a site that lists your Substack posts:** Substack's archive and RSS feed lag behind its post pages. Wait, rather than rebuilding anything.
- **Substack's home page shows a subscribe screen:** that's Substack's welcome page for new visitors and can't be turned off. Share `<your publication>/archive` or a post link instead.
- **`git push` to GitHub suddenly fails after a GitHub CLI update:** run `gh auth setup-git` again.
- **Something's off in general:** say "set up the publishing kit" to re-check every step.

## Platform terms and your accounts

This plugin works by having Claude use Substack, LinkedIn, X and ChatGPT in a browser where you're signed in, the way you would. Nothing goes out unless you asked for it, by saying "publish" or by marking a draft ready while the hourly check you scheduled is on, and Claude never types your passwords. Even so, you're responsible for how your accounts are used. Read each platform's terms before you start: some, LinkedIn and X among them, restrict automated posting. If a platform's terms don't allow it, write the posts with Claude and post them yourself.

The Substack, LinkedIn and X steps depend on how those sites look and work today. When a site changes, a step can break until the plugin is updated. Please open an issue when that happens.

## License

MIT. See [LICENSE](LICENSE).

## For maintainers

```
.claude-plugin/marketplace.json     the marketplace (this repo)
plugins/publishing-kit/
  .claude-plugin/plugin.json        plugin manifest and version
  skills/                           setup, brand-kit, check-ready, publish, social-image, distribute, x-post, x-thread, linkedin-post, write-plain-english, write-asd-ste100
  scripts/                          render-html.mjs, compose-share.mjs, brand-preview.mjs (npm install once)
  starter/                          copied into each new content repo (vault, templates, author.yaml, brand/)
```

To ship a change: edit a skill, script or starter file, bump `version` in `plugins/publishing-kit/.claude-plugin/plugin.json`, then commit and push. Check it first with `claude plugin validate .`. People with auto-update get it in their next session; others run `claude plugin update publishing-kit@publishing-kit`. Never put anyone's personal details in the plugin; they belong in that person's `author.yaml` and `brand/`.
