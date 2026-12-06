---
name: distribute
description: Share a published blog post on the platforms chosen for it (X post, X thread, LinkedIn post), with its image and link, by handing off to the x-post, x-thread and linkedin-post skills. Runs straight through when the author asked to publish or share. Use after publish, when check-ready prepares a draft, or when the author asks to share, promote or post about a blog post.
---

# Share a blog post

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there.

**Input:** a blog post in `<content_dir>/articles/published/` with a `substack_url`, and its `<slug>-share.png` (make it with `social-image` if missing). **The author's request is the approval.** When this runs as part of a publish the author asked for, or the author asks to share a blog post, send without stopping, unless `distribution.confirm_before_publishing` is `true`. The scheduled `check-ready` run is approved the same way.

## 1. Choose the platforms

The plugin never decides what goes where. The first of these that names platforms wins:

1. **The request**, e.g. "share it as an X thread and on LinkedIn", including any per-platform instructions ("X: the caching detail; LinkedIn: what it cost the team").
2. **The blog post's frontmatter** `share_to:` list, each item a platform skill with optional instructions:
   ```yaml
   share_to:
     - x-thread: "walk through the three failure modes"
     - linkedin-post: "what this means for the team lead"
   ```
   A bare name (`- x-post`) means no extra instructions.
3. **Neither:** an `x-post` and a `linkedin-post` with no extra instructions, as earlier versions did.

Supported: `x-post`, `x-thread`, `linkedin-post`. Skip any other name and say so in the report.

## 2. Hand off

For each chosen platform, follow that skill (`<this skill's base directory>/../<name>/SKILL.md`) with: the blog post as the source, the share image as `image`, the `substack_url` as `link`, and that platform's instructions (if any). When there are several, make each post stand on its own rather than repeating the same sentence across platforms.

If `confirm_before_publishing` is `true`, draft every one first, show them all together with the image, and wait for one yes before sending any.

## 3. Record

Write the returned URLs into the blog post's frontmatter under `distribution:`, keyed by skill name (`x-post:`, `x-thread:`, `linkedin-post:`), commit (`Distribute: <title>`) and push. Report what went out, with links. A platform that failed (not signed in, site changed) doesn't stop the others; list it with what's needed.
