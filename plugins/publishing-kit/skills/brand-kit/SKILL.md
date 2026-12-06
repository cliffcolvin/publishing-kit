---
name: brand-kit
description: Create, import or update the author's brand kit, the brand/ folder that every publishing-kit skill reads (BRAND.md guide, brand.yaml colors and fonts, ChatGPT image instructions, logos and example images). Imports an existing kit (Drive folder, PDF, website, style guide) or builds one from an interview. Use when setup finds no kit, when the author asks to make, define, refresh or change their brand, or when another skill needs brand rules that don't exist yet.
---

# Brand kit

The brand kit is the single place that defines how the author's publication looks and sounds. Every publishing-kit skill reads it: `publish` checks drafts against its voice rules, `social-image` uses its palette and image rules, `distribute` writes posts in its voice, and the ChatGPT image project gets its instructions from it.

## Where it lives

`<content repo>/<brand_kit>/`, where `brand_kit` in `author.yaml` names the folder (default `brand`):

| File | What it is |
|---|---|
| `BRAND.md` | The guide, in plain English: positioning, audience, topics, voice, palette, typography, imagery rules, do and don't lists, platform notes. Skills read this. |
| `brand.yaml` | Machine-readable tokens: colors (background, ink, accent, interactive, secondary, rule, surface), heading/body/ui fonts, publication kicker and share-card byline. The image composer reads this. |
| `chatgpt-instructions.md` | The text pasted into the author's ChatGPT image project instructions, generated from BRAND.md. |
| `logos/` | Optional: wordmark and monogram SVG/PNG, light and dark. |
| `examples/` | Optional: images that capture the look, used as reference when prompting. |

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

Conversational, a few questions at a time. Quote their own words back when you write the kit.

1. **Positioning:** what they want readers to come away knowing about them, and in one sentence what they write about. Who reads them (role, level, what those readers care about), and what those readers should do after reading.
2. **Topics:** two to five recurring topics, each as a short phrase plus one line. These become the `pillars` in author.yaml and the Substack tags.
3. **Voice:** ask for two or three pieces of their own writing (or links). From them, describe how they open, how they argue, sentence length, humor, how certain they sound, words they use and avoid. Ask what they never want to sound like. Use the `write-plain-english` skill's voice calibration if installed.
4. **Visual taste:** ask for two or three publications, sites or images they like the look of, and anything they dislike (for example "no neon tech look"). Ask light or dark, warm or cool, minimal or rich.
5. **Propose, don't ask for hex codes.** Offer two or three complete directions, each with a name, a palette of six or seven colors with hex values and the role of each, a heading and body type pairing (prefer free Google Fonts), and a one-line description of the image style. Show them as a small HTML preview page (swatches, a sample headline and paragraph, a mock share card) if an artifact or browser preview is available. Let them pick or mix.
6. **Check contrast:** ink on background and button text on the interactive color must meet WCAG AA (4.5:1 for body text). Adjust and say so if a pick fails.

## Write the kit

- `BRAND.md` sections: Positioning; Audience; Topics; Voice (with do and don't examples drawn from their samples); Palette (table of role, hex, usage); Typography; Imagery (what images should feel like, metaphors that fit their topics, banned clichés, no generated text or invented data, charts made in code); Platforms (Substack, LinkedIn, X notes); Sizes (1536 x 1024 article/cover, 1200 x 627 share, 1080 x 1350 portrait).
- `brand.yaml` with the tokens (see the starter's `brand/brand.yaml` for the shape).
- `chatgpt-instructions.md`: a compact version of Positioning, Topics, Palette and Imagery written as instructions ("When asked for an image: ..."), under about 1,500 characters so it fits ChatGPT's project instructions.
- A monogram if they have no logo: a simple SVG with their initials in the heading font on the ink color, with an accent rule, saved to `logos/monogram.svg`.
- Update `author.yaml`: `brand_kit: brand`, the `pillars`, and `voice.rules` (the five to eight most important voice rules from BRAND.md). Put the pillar names into `templates/new-article.md`'s `PILLARS` array.
- Render a test share card with the composer (`node <scripts>/compose-share.mjs` using an example image or a plain swatch) and show it.
- Commit (`Brand kit`).

## Connect it to ChatGPT

In ChatGPT (built-in browser, author signed in), open their image project, paste `chatgpt-instructions.md` into Project settings → Instructions and save. If the kit is also in a Google Drive folder, add that folder as a project source. Record the project name and URL in `author.yaml` under `images`.
