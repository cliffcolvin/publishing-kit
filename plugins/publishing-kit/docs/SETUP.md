# Setting up the publishing kit

About 30 minutes, once. The easiest way is to install the plugin and say **"set up the publishing kit"** to Claude, which walks you through all of this and does most of it. This page is the same list for reference.

## 1. Before you start

- A GitHub account with access to `cliffcolvin/publishing-kit` (ask Cliff to add you).
- On your computer: Git, Node 20 or newer, the GitHub CLI, Obsidian, and Claude Desktop.
- Sign GitHub in for command-line use:

  ```bash
  gh auth login
  ```

  ```bash
  gh auth setup-git
  ```

## 2. Install the plugin

```bash
claude plugin marketplace add cliffcolvin/publishing-kit
```

```bash
claude plugin install publishing-kit@publishing-kit
```

In Claude, open `/plugin` → Marketplaces → publishing-kit and turn on auto-update.

## 3. Let Claude do the rest

Start a new Claude session and say "set up the publishing kit". It will:

1. Create your private writing repo (default `~/writing`, on GitHub as `<you>/writing`) from the starter.
2. Fill in `author.yaml` with you: byline, Substack URL, X handle, LinkedIn profile.
3. Build your **brand kit** in `brand/`: it imports one you already have (a Drive folder, PDF or website) or interviews you about your audience, topics, voice and visual taste, then proposes a few palettes and type pairings to pick from.
4. Have you open the repo in Obsidian and install the **Templater** plugin (Settings → Community plugins → Browse → Templater), then test that new drafts get their frontmatter.
5. Connect the **X** connector in Claude (Settings → Connectors) and have you sign in to **Substack**, **LinkedIn** and **ChatGPT** in Claude's built-in browser. You type your own passwords; Claude never does.
6. Build your **ChatGPT image project**: your brand kit's instructions pasted in, and your brand folder as a source if it's in Drive.
7. Schedule the **hourly check** in Claude Desktop.

## 4. Writing and publishing

1. In Obsidian, create a new note. Answer the title, subtitle and topic prompts.
2. Write. When it's ready, change `status: draft` to `status: ready`.
3. Within the hour Claude prepares it and notifies you. Review the Substack version, image and posts, and reply "yes" (or ask for changes). Or say "publish" any time to do it right away.

## Good to know

- **Nothing goes public without your yes in chat.** Marking a file ready only asks Claude to prepare it.
- The hourly check runs only while Claude Desktop is open and your computer is awake. A missed run catches up once when the computer wakes.
- Substack has no publishing API, so Claude publishes through Substack's editor in its browser. Stay signed in there.
- LinkedIn posts carry the image, with the essay link in the first comment, because LinkedIn shows posts with outside links to fewer people. You can turn that off in `author.yaml`.
- Substack's home page shows new visitors a subscribe wall. Share `<your publication>/archive` or a post link instead.
