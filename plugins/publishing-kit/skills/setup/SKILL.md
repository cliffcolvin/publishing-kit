---
name: setup
description: Set up the publishing kit for a new author, or repair an existing setup. Creates their private content repo from the plugin's starter, fills in author.yaml with them, configures Obsidian and Templater, sets up the publishing browser (Claude in Chrome recommended, so image uploads never open a file picker) and gets them signed in to Substack, LinkedIn, X and ChatGPT there, sets up where images come from (a ChatGPT project, ChatGPT Free, or the plugin's own art), and schedules the hourly check. Use when someone says "set up publishing", "set up the publishing kit", or when another publishing-kit skill finds author.yaml missing or still saying CHANGE ME.
---

# Set up the publishing kit

Walk the author through this conversationally, one step at a time. Check each step before moving on, and skip steps that are already done. The plugin's starter files are in `<this skill's base directory>/../../starter`, and its scripts in `../../scripts`.

## 1. Check the basics

- `git --version`, `node --version` (20 or newer), `gh auth status` (signed in to their GitHub account). If `gh` isn't signed in, have them run `gh auth login` and `gh auth setup-git` themselves in a terminal (it opens a browser; never type their credentials).
- Obsidian installed (https://obsidian.md). If not, they install it.
- In `<scripts>`, run `npm install` once.

## 2. Create their content repo

Ask where they want it (default `~/writing`) and what to call the GitHub repo (default `writing`, private).

1. Copy the starter folder there, including hidden files (`cp -R <starter>/. <dest>/`).
2. `git init -b main`, set their name and the email their GitHub account verifies, commit "Start my writing repo".
3. `gh repo create <their-login>/<name> --private --source . --push`. Confirm with them before creating it.

If they already have a repo (like an existing blog or site), add `author.yaml` at its root and set `content_dir` to the folder that holds `articles/`, `assets/` and `templates/` instead of creating a new one.

Either way, record where it is so every skill can find it from any folder: write `~/.config/publishing-kit/config.yaml` with `content_repo: <absolute path to the folder holding author.yaml>`.

## 3. Fill in author.yaml together

Ask for each value and write it in: byline name and uppercase share-card byline; Substack publication name and URL (custom domain if they have one); their topics (2 to 5 pillar names, each a short phrase, plus a one-line summary each); X handle; LinkedIn profile URL; whether new blog posts should email subscribers. Leave no CHANGE ME behind.

Then the brand: if `<brand_kit>/BRAND.md` still says "Not written yet", run the `brand-kit` skill now (it imports an existing kit or interviews them, and fills in topics, voice rules and colors). Don't ask for topics, voice or colors separately when brand-kit will cover them.

Then put their pillar names into `templates/new-article.md`, replacing the `PILLARS` array, and commit.

## 4. Obsidian and Templater (automatic)

Do this for them; only the final trust click is theirs.

1. **Install Templater into the vault.** Tell them you're about to download Templater's `main.js`, `manifest.json` and `styles.css` (about 460 KB) from the latest GitHub release of its official repo (found through Obsidian's community-plugin registry), and get their OK. Then run `bash <scripts>/install-templater.sh <content repo>/<content_dir>`. It verifies the plugin id and turns the plugin on in the vault's `.obsidian/community-plugins.json`. Templater's settings are already in the starter (`.obsidian/plugins/templater-obsidian/data.json`). Don't commit the downloaded plugin code (the starter's `.gitignore` excludes it).
2. **Open the vault in Obsidian** with `xdg-open "obsidian://open?path=<absolute vault path>"` (macOS: `open "obsidian://..."`). If Obsidian doesn't recognise the folder as a vault yet, have them use **Open folder as vault** and pick it.
3. **Their one click:** Obsidian asks whether to trust the vault's author and enable its plugins. They click **Trust author and enable plugins**.
4. **Their one toggle:** since Templater 2.27, "Trigger Templater on new file creation" is a per-computer security setting stored by Obsidian, not in the vault, so no file can turn it on. Have them open **Settings → Templater**, turn on **Trigger Templater on new file creation** (accept the warning), and confirm the mode is **Folder templates** with `articles/drafts` → `templates/new-article.md`.
5. **Test:** they create a new note (Ctrl/Cmd+N). Templater asks for the title, subtitle and topic and renames the file to the slug. Delete the test note. If no prompts appear, the trigger toggle from step 4 is usually the cause.

## 5. Browser and accounts

**Pick the publishing browser** (`browser:` in author.yaml; rules in `<this skill's base directory>/../../docs/BROWSER.md`). Recommend `chrome`: install the Claude in Chrome extension from the Chrome Web Store, sign in to it with their Claude account, and check with `list_connected_browsers`. Explain why: uploading images from Chrome never opens their computer's file picker, so the hourly check can publish with images while they're away. If they don't want Chrome, set `built-in` and tell them each image upload will open a file picker for them, and the hourly check will skip uploads.

Also make sure the scheduled task (step 7) runs **in the content repo folder**: Chrome uploads only files the session may read.

- **X:** in Claude, add the X connector from the connector directory (Settings → Connectors) and sign in, then check it by reading their own profile. If that fails with `client-not-enrolled` or "Client Forbidden" (the connector lacks X API access), that's fine: posting falls back to x.com in the publishing browser, so make sure they're signed in there.
- **Substack, LinkedIn, X, ChatGPT** (ChatGPT only if they use it): open each in the publishing browser and have them sign in themselves (never type passwords or codes): `<publication.url>/publish/home`, `https://www.linkedin.com/feed/`, `https://x.com/home`, `https://chatgpt.com/`. Confirm each loads signed in.

## 6. Where their images come from

Ask whether they use ChatGPT, and on which plan. Then set `images.source` in author.yaml:

- **A paid plan with Projects** → `chatgpt-project`. In ChatGPT (publishing browser): create a project named for their publication (or use one they have). If their brand kit is in Google Drive, add the folder as a source (Sources → Add sources → Google Drive → paste the folder link). In Project settings → Instructions, paste `<brand_kit>/chatgpt-instructions.md` and save. Put the project name and URL in author.yaml.
- **ChatGPT Free, or no Projects in their plan** → `chatgpt-chat`. Nothing to create: each image starts a new chat with the brand instructions pasted in. Tell them free accounts get only a few images a day, and that when the limit is hit the plugin uses its own on-brand art instead.
- **No ChatGPT, or they'd rather not** → `generated`. The plugin draws simple abstract art in their brand colors. They can switch later by changing the line.

For either ChatGPT option, make sure they're signed in at `https://chatgpt.com/` in the publishing browser (step 5).

## 7. Schedule the hourly check

Create a local scheduled task in Claude Desktop that runs every hour in their content repo with the prompt: "Use the publishing-kit check-ready skill for my content repo at <absolute path>." (also set the task's working folder to that path when the app allows it) Use the scheduled-tasks tool if it's available in the session; otherwise walk them through Claude Desktop's schedule settings. Explain that it runs only while Claude Desktop is open and the computer is awake, and that it publishes every draft marked `status: ready` (skipping files saved in the last 10 minutes) and notifies them with the links, unless they set `distribution.confirm_before_publishing: true`, in which case it prepares and asks.

## 8. Optional extras

- The `write-plain-english` skill, if they have access to it, improves the pre-flight and social drafts.
- Turn on auto-update for the publishing-kit marketplace in `/plugin` → Marketplaces, so skill fixes arrive on their own.

## 9. Finish

Summarize what's set up and what's left, and suggest a first run: write a short test blog post, mark it `status: ready`, and say "publish".
