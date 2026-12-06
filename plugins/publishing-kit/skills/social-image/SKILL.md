---
name: social-image
description: Make the image for a blog post (LinkedIn post image, X image, Substack cover) with the author's ChatGPT account (a brand project on paid plans, a plain chat on ChatGPT Free) or, without ChatGPT, abstract art in the brand colors, then set the title in code with the plugin's composer. Use when publishing or sharing a blog post, when check-ready prepares a draft, or when the author asks for a social image, cover or share card. Reads author.yaml and the brand kit (brand/BRAND.md, brand.yaml).
---

# Social image for a blog post

One strong image goes with every blog post: in the LinkedIn post, on X, and as the Substack cover. It has two jobs: carry the blog post's central tension so a reader feels it mid-scroll, and look like the author's work (calm, precise, editorial), not marketing or AI hype.

## Where it happens

- **Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

- **Brand rules come from the brand kit**: `<brand_kit>/BRAND.md` (Imagery and Palette sections) and `<brand_kit>/brand.yaml`. Read both first. If BRAND.md still says "Not written yet", run the `brand-kit` skill before making any image. Use images in `<brand_kit>/examples/` as style references when prompting.

- **Where the art comes from** is `images.source` in author.yaml. If the key is missing, use `chatgpt-project` when `images.chatgpt_project` is set, otherwise `chatgpt-chat`.
  - `chatgpt-project`: ChatGPT in the publishing browser (`docs/BROWSER.md`), in the project named `images.chatgpt_project` (or at `images.chatgpt_project_url`). The project holds the brand instructions (`<brand_kit>/chatgpt-instructions.md`) and, optionally, the brand folder (`images.brand_folder`) as a Google Drive source. Start a **new chat inside the project** so they apply.
  - `chatgpt-chat`: for ChatGPT Free or any plan without Projects. Open a **new chat** at `https://chatgpt.com/` and paste the contents of `<brand_kit>/chatgpt-instructions.md` at the top of the first message, then the prompt from step 2. Ask for **one** image, not variations, and refine at most once: free accounts get only a few images a day.
  - `generated`: skip ChatGPT. Go straight to step 5 without `--art`; the composer draws abstract art in the brand colors, varied by the slug.
- The author is signed in to ChatGPT in the publishing browser; a sign-in page means stop and ask them. Use the best image model offered (image generation from the composer's `+` menu or the model picker); check what's there rather than assuming.
- **Fallback:** if ChatGPT says the image limit is reached, asks to upgrade, or isn't reachable, don't wait or retry. Compose without `--art` and tell the author the image uses the plugin's own art, and when ChatGPT says the limit resets if it does. They can ask for a ChatGPT image later and re-compose.

## Procedure

0. **The author's own image wins.** If the blog post's frontmatter `hero_image:` points to an image file that exists (a path relative to `content_dir`, usually `assets/...`), use it as the art: skip ChatGPT and steps 1 to 4, and compose with `--art <that file>`. Never overwrite or replace the author's file. If the path doesn't exist, tell the author instead of making a different image.
1. **Find the idea first.** From the blog post, write one sentence for the tension or question it turns on, and one concrete visual metaphor for it, ideally one the blog post already uses. Avoid robots, glowing brains, circuit faces, neon, generic AI swirls, handshakes, lightbulbs, stock-photo people and real logos.
2. **Prompt.** "Editorial illustration for the blog post "<title>". The idea: <tension>. Show it as <metaphor>, one clear focal point, generous <brand.background> negative space on the left third for a title added later. Palette only: <colors from brand.yaml>. <one line from BRAND.md's Imagery section>. Flat shapes, thin precise lines, no gradients, no text, no numbers, no logos. 1536 x 1024." With `chatgpt-project`, ask for 2 to 3 variations and refine the best with specific edits; with `chatgpt-chat`, ask for one.
3. **Check it** and redo if it has off-palette colors or glows, any generated text or fake chart, more than one focal idea, an avoided cliché, a real person or logo, or no link to the blog post's tension, or if it doesn't read at 400 px wide. **Charts with real numbers are never AI-generated**; draw them in code from the blog post's actual figures.
4. **Download.** Ask the author first (it's a file download from chatgpt.com). Save into a new empty scratch folder, check with `file`, copy to `<content_dir>/assets/<slug>-art.png` (convert WebP to PNG).
5. **Compose** with `node <scripts>/compose-share.mjs --author author.yaml [--art <content_dir>/assets/<slug>-art.png] --title "<title>" --subtitle "<subtitle>" --out-dir <content_dir>/assets --slug <slug> [--portrait]`. It writes `<slug>-share.png` (1200 x 627: LinkedIn, X, social preview), `<slug>-cover.png` (1536 x 1024, art only: Substack cover) and, with `--portrait`, `<slug>-portrait.png` (1080 x 1350). Leave out `--art` for `generated` art or the fallback. Titles are always set here, never by the image model. `<scripts>` is `<this skill's base directory>/../../scripts`.
6. **Show the author** the share image and the cover before anything is posted or uploaded. Set `share_card:` (and `hero_image:` if it was empty) in the blog post's frontmatter and commit the assets.

## Gotchas

- A new Drive source shows "Syncing" for a while; image chats still work.
- Keep the focal point in the middle 60 percent; some surfaces crop the cover to about 1.9:1.
- If the composer's text renders in a monospace face, the configured fonts aren't installed and none of the fallbacks were found; install the brand fonts (free from Google Fonts) or change `brand.heading_font` / `brand.ui_font`.
