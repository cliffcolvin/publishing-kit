---
name: distribute
description: Write and send the X and LinkedIn posts that share a published blog post, with its image. Runs straight through when the author asked to publish or share. Use after publish, when check-ready prepares a draft, or when the author asks to share, promote or post about a blog post. Reads author.yaml for accounts and voice.
---

# Share a blog post on X and LinkedIn

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

Input: a blog post in `<content_dir>/articles/published/` with a `substack_url`, and its `<slug>-share.png` (make it with `social-image` if missing). **The author's request is the approval.** When this runs as part of a publish the author asked for, or the author asks to share a blog post, write and send both posts without stopping, unless `distribution.confirm_before_publishing` is `true`. Show what was sent, with links, at the end. The scheduled `check-ready` run is approved the same way.

## 1. Draft

Write both from the blog post itself, never by pasting its opening paragraph, following `voice.rules`, `voice.banned_punctuation` and the Voice and Platforms sections of `<brand_kit>/BRAND.md`, checked with `write-plain-english` if installed.

- **X:** one post, at most 280 characters including the link (any URL counts as 23), with the share image. Lead with the sharpest idea or number. At most one hashtag. Offer a 3 to 5 post thread only when the blog post has a clear sequence.
- **LinkedIn:** the share image goes **in the post**. If `distribution.linkedin_link_in_first_comment` is true (the default), the link goes **in the first comment**, because LinkedIn shows posts with outside links to fewer people, and the post ends with "Link to the full blog post in the first comment." Post text: 120 to 250 words, a two-line hook that works before "see more", one concrete story or example, the one idea, an open question. Three hashtags at most. The comment is the link plus one short line.

If `confirm_before_publishing` is `true`, show the image, both posts and the comment, and wait. Otherwise go straight to step 2.

## 2. Send

- **X:** if `social.x_method` in author.yaml is `browser`, skip the connector and go straight to x.com in the browser. Otherwise try the X connector in Claude first (`media_upload` the image, then `create_posts` with text, link and media). Many X connectors are connected but blocked by X's API access rules: an error like `client-not-enrolled` or "Client Forbidden" means the connector can't post. Then use x.com in the publishing browser (author signed in; see `<this skill's base directory>/../../docs/BROWSER.md`): open the composer (`https://x.com/compose/post`), upload the image to the composer's file input (`input[data-testid="fileInput"]`) the picker-free way BROWSER.md describes, wait for the thumbnail, paste the text with the link, Post. If they aren't signed in there either, give them the text and image path. Capture the post URL.
- **LinkedIn:** no connector. In the publishing browser at linkedin.com (author signed in): "Start a post", then upload the image to the post dialog's file input the picker-free way (BROWSER.md) and wait for the image editor; click its Next/Done, paste the text, Post. Then open the new post, add the first comment, post it. If they aren't signed in, hand them the image path, text and comment.

## 3. Record

Write the post URLs into the blog post's frontmatter under `distribution:` (`x:`, `linkedin:`), commit (`Distribute: <title>`) and push.
