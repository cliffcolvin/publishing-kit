---
name: linkedin-post
description: Write and send a LinkedIn post, optionally with an image and a link (in the first comment by default). Use when the author asks for a LinkedIn post about anything (an idea, a lesson, a blog post), or when distribute or another skill hands one off. Reads author.yaml for the profile, link placement and voice.
---

# Post on LinkedIn

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

**Input:** what to say (an idea, notes, a draft, or a source such as a blog post file or URL), plus optional `image`, `link` and `instructions` (any angle, audience or emphasis the author or the calling skill gives; follow them as written). This skill decides how a LinkedIn post is built, never what the author's LinkedIn is for.

**Approval:** the author's request is the approval, and so is a hand-off from a skill that already has it (`distribute`, `check-ready`). Send without stopping unless `distribution.confirm_before_publishing` in author.yaml is `true`; then show the post, image and comment and wait.

## 1. Draft

- **120 to 250 words.** A two-line hook that works before "see more", one concrete story or example from the source, the one idea, and an open question to close. Short paragraphs, one to three lines each.
- Three hashtags at most, at the end.
- **Link:** if there is one and `distribution.linkedin_link_in_first_comment` is true (the default), it goes in the **first comment**, because LinkedIn shows posts with outside links to fewer people. The post then ends with a line pointing to it (for a blog post: "Link to the full blog post in the first comment."). The comment is the link plus one short line. If the setting is false, put the link at the end of the post.
- Write from the source, never by pasting its opening paragraph. Never invent numbers, tools, quotes or stories.
- Follow `voice.rules`, `voice.banned_punctuation` and the Voice and Platforms sections of `<brand_kit>/BRAND.md`; check with the `write-plain-english` skill. If the caller asks for technical or Simplified Technical English (ASD-STE100) wording, apply `write-asd-ste100` to the text instead.

## 2. Send

No connector. In the publishing browser at linkedin.com (author signed in; see `<this skill's base directory>/../../docs/BROWSER.md`): "Start a post". If there's an image, upload it to the post dialog's file input the picker-free way (BROWSER.md), wait for the image editor and click its Next/Done. Paste the text, Post. If there's a first comment, open the new post, add the comment, post it. If the author isn't signed in, hand them the image path, text and comment.

## 3. Return

Capture the post URL and return it. Recording it anywhere is the caller's job.
