---
name: x-post
description: Write and send one post on X (at most 280 characters), optionally with an image and a link. Use when the author asks for an X post or tweet about anything (an idea, a note, a blog post), or when distribute or another skill hands one off. Reads author.yaml for the account, posting method and voice.
---

# Post on X

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

**Input:** what to say (an idea, notes, a draft, or a source such as a blog post file or URL), plus optional `image` (a file path), `link` (a URL) and `instructions` (any angle, audience or emphasis the author or the calling skill gives; follow them as written). This skill decides how an X post is built, never what the author's X is for: that comes from the request or the caller.

**Approval:** the author's request is the approval, and so is a hand-off from a skill that already has it (`distribute`, `check-ready`). Send without stopping unless `distribution.confirm_before_publishing` in author.yaml is `true`; then show the draft and image and wait.

## 1. Draft

- One post, **at most 280 characters** including the link (any URL counts as 23).
- Lead with the sharpest idea or number. One point only. At most one hashtag.
- Write from the source, never by pasting its opening lines. Never invent numbers, tools, quotes or stories.
- Follow `voice.rules`, `voice.banned_punctuation` and the Voice and Platforms sections of `<brand_kit>/BRAND.md`; check with the `write-plain-english` skill. If the caller asks for technical or Simplified Technical English (ASD-STE100) wording, apply `write-asd-ste100` to the text instead.
- If it won't fit in 280 characters without losing the point, say so and offer `x-thread` instead.

## 2. Send

If `social.x_method` in author.yaml is `browser`, skip the connector. Otherwise try the X connector in Claude first: `media_upload` the image (if any), then `create_posts` with the text, link and media. Many X connectors are connected but blocked by X's API access rules: an error like `client-not-enrolled` or "Client Forbidden" means the connector can't post; fall back to the browser.

**Browser:** in the publishing browser (author signed in; see `<this skill's base directory>/../../docs/BROWSER.md`) open `https://x.com/compose/post`. If there's an image, upload it to the composer's file input (`input[data-testid="fileInput"]`) the picker-free way BROWSER.md describes and wait for the thumbnail. Paste the text with the link, Post. If the author isn't signed in, hand them the text and image path.

## 3. Return

Capture the post URL and return it (to the author, or to the calling skill). Recording it anywhere is the caller's job.
