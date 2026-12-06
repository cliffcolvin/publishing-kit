---
name: brand-kit
description: Create, import or update the author's brand kit, the brand/ folder that every publishing-kit skill reads (BRAND.md guide, brand.yaml colors and fonts, ChatGPT image instructions, logos and example images). Imports an existing kit (Drive folder, PDF, website, style guide) or builds one from an interview. Use when setup finds no kit, when the author asks to make, define, refresh or change their brand, or when another skill needs brand rules that don't exist yet.
---

# Brand kit

The brand kit is the single place that defines how the author's publication looks and sounds. Every publishing-kit skill reads it: `publish` checks drafts against its voice rules, `social-image` uses its palette and image rules, `distribute` writes posts in its voice, and the ChatGPT image project gets its instructions from it.

## Where it lives

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

`<content repo>/<brand_kit>/`, where `brand_kit` in `author.yaml` names the folder (default `brand`):

| File | What it is |
|---|---|
| `BRAND.md` | The guide, in plain English: positioning, audience, topics, voice, palette, typography, imagery rules, do and don't lists, platform notes. Skills read this. |
| `brand.yaml` | Machine-readable tokens: colors (background, ink, accent, interactive, secondary, rule, surface), heading/body/ui fonts, publication kicker and share-card byline. The image composer reads this. |
| `chatgpt-instructions.md` | The text pasted into the author's ChatGPT image project instructions, generated from BRAND.md. |
| `logos/` | Optional: wordmark and monogram SVG/PNG, light and dark. |
| `examples/` | Optional: images that capture the look, used as reference when prompting. |
| `preview.html` | The accepted direction's preview page, kept as a record of the decision. |

`author.yaml`'s own `brand:` block, if present, overrides `brand.yaml` values (handy for quick tests); otherwise skills use the kit.

## Choose the mode

Ask whether they already have brand guidance anywhere. Then:

- **Import** if they point to something (a Google Drive folder, PDF, Figma or Canva export, website, an existing style guide or a writer's guide).
- **Interview** if they have nothing, or what they have is thin.
- **Update** if a kit exists and they want to change part of it: edit just that part, then regenerate `chatgpt-instructions.md`.

## Import

1. Read everything they point to. Drive folders: use the Google Drive connector if available; otherwise have them download or share the files. Websites: read the pages and their CSS for colors and fonts.
2. Extract what's there: colors with exact hex values, fonts, voice and tone guidance, topics, audience, image style, logos.
3. Fill the standard files. Mark anything missing as a gap, and run the matching interview questions only for the gaps.
4. Copy logo and example files into `logos/` and `examples/` when they're available locally.

## Interview

Conversational, a few questions at a time. Quote their own words back when you write the kit. The goal is to understand them well enough to **recommend** a look with reasons, not to make them design one.

### Round 1: understand them

1. **Positioning:** what they want readers to come away knowing about them, and in one sentence what they write about. Where they are in their career and where they want to be known in two years.
2. **Audience:** who reads them (role, seniority, what those readers worry about), where those readers will meet the work (LinkedIn feed, inbox, X, a conference slide), and what they should do after reading.
3. **Topics:** two to five recurring topics, each as a short phrase plus one line. These become the `pillars` in author.yaml and the Substack tags.
4. **Voice:** two or three pieces of their own writing (or links). From them, describe how they open, argue, and sound (sentence length, humor, certainty, words they use and avoid). Ask what they never want to sound like. Use the `write-plain-english` skill's voice calibration (`references/voice-calibration.md`).
5. **Feel:** three adjectives they want a reader to feel, and three they never want (for example "calm, precise, warm" and never "hype, corporate, cute").
6. **References:** two or three publications, sites, books or brands whose look they like, and one or two they dislike. Ask what specifically they like (the color, the type, the whitespace).
7. **Constraints:** colors they already own (a logo, a company, a team), colors to avoid (an employer's brand they shouldn't echo, a competitor's), accessibility needs, light or dark preference.

Then play it back in four or five lines ("Here's what I heard...") and let them correct it before proposing anything.

### Round 2: recommend directions, shown visually

Propose **three complete directions**, deliberately different from each other (for example one close to what they described, one warmer or more personal, one cooler or more technical). Each direction has:
- a short name, a one or two sentence **why** that ties it to their positioning and audience, and what the colors **signal** to a reader;
- seven colors with roles: `background`, `ink`, `accent`, `interactive`, `secondary`, `rule`, `surface` (hex);
- a heading, body and UI font (free Google Fonts, so the preview and the image composer can use them);
- a one-line image style.

Color guidance to reason from (explain the reasoning to them in plain words):
- Long-form reading wants a light, slightly warm or neutral background and a near-black ink, never pure black on pure white for long text.
- One accent, used for emphasis only. Two accents compete. The interactive color is usually a darker shade of the accent so links and buttons pass contrast.
- Warm backgrounds (ivory, paper) read editorial and human; cool white reads technical and modern; dark themes read dramatic but tire readers on long text.
- Avoid echoing a well-known brand's signature color, and anything that clashes with colors they already own.
- Heading and body fonts should have enough contrast between them (a serif with a sans, or one serif family used with care).

Write the directions to `<scratch>/brand-round-<n>.json` and render them:

```
node <scripts>/brand-preview.mjs <scratch>/brand-round-<n>.json <scratch>/brand-round-<n>.html
```

Use a headline, dek and paragraph from their own writing as the `sample`, so they judge the look on their words. The page shows, for every direction, swatches with roles, the fonts, a WCAG contrast table, a sample article, a dark site header and a mock share card. **Show it:** publish it as a private Artifact if the Artifact tool is available (it renders anywhere and they can open it on their phone), otherwise serve the folder locally (`python3 -m http.server` bound to 127.0.0.1) and open it in the built-in browser. Also say in chat, briefly, which one you'd pick for them and why.

### The review loop

Ask them to pick, mix, or steer, in their own words: "B", "A's palette with C's fonts", "warmer", "less teal", "more contrast", "too corporate", "try a green". Then:

1. Turn the feedback into concrete changes and say what you changed and why.
2. Fix any contrast row the preview marks as **Fail**: darken the interactive color or the ink, never the background into gray. Tell them when you did.
3. Render the next round (`brand-round-<n+1>`), showing the revised direction, plus at most one new alternative if their feedback suggests they want to explore.
4. Repeat until they say **accept** (or "this one"). If three rounds pass without convergence, stop and ask which single thing still feels wrong.

Once the palette and type are accepted, check the image style: if `images.source` uses ChatGPT, make **one** sample image in their accepted direction (see the `social-image` skill) and compose it into a share card with `compose-share.mjs`. Show it, and loop on the image style the same way until they accept. With `generated` images, compose a sample without `--art` instead so they see the plugin's own art in their colors.

Nothing is written to `brand/` until they accept. Keep each round's JSON and HTML in the scratch folder so you can go back ("show me round 1's B again").

## Write the kit

- `BRAND.md` sections: Positioning; Audience; Topics; Voice (with do and don't examples drawn from their samples); Palette (table of role, hex, usage); Typography; Imagery (what images should feel like, metaphors that fit their topics, banned clichés, no generated text or invented data, charts made in code); Platforms (Substack, LinkedIn, X notes); Sizes (1536 x 1024 article/cover, 1200 x 627 share, 1080 x 1350 portrait).
- `brand.yaml` with the tokens (see the starter's `brand/brand.yaml` for the shape).
- `chatgpt-instructions.md`: a compact version of Positioning, Topics, Palette and Imagery written as instructions ("When asked for an image: ..."), under about 1,500 characters so it fits ChatGPT's project instructions.
- A monogram if they have no logo: a simple SVG with their initials in the heading font on the ink color, with an accent rule, saved to `logos/monogram.svg`.
- Update `author.yaml`: `brand_kit: brand`, the `pillars`, and `voice.rules` (the five to eight most important voice rules from BRAND.md). Put the pillar names into `templates/new-article.md`'s `PILLARS` array.
- Copy the accepted round's preview HTML to `<brand_kit>/preview.html` as a record of the decision, and record the accepted direction's name and why in BRAND.md.
- Render a test share card with the composer (`node <scripts>/compose-share.mjs` using the sample image or an example) and show it.
- Commit (`Brand kit`).

## Connect it to ChatGPT

Only with `images.source: chatgpt-project`. (`chatgpt-chat` pastes `chatgpt-instructions.md` into each new chat, and `generated` doesn't use ChatGPT.) In ChatGPT (publishing browser, author signed in), open their image project, paste `chatgpt-instructions.md` into Project settings → Instructions and save. If the kit is also in a Google Drive folder, add that folder as a project source. Record the project name and URL in `author.yaml` under `images`.
