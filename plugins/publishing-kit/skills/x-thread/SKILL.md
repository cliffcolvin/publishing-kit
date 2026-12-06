---
name: x-thread
description: Write and send a thread on X (3 to 8 connected posts), optionally with an image and a link. Use when the author asks for an X thread, or when a point needs steps, a sequence or several examples, or when distribute or another skill hands one off. Reads author.yaml for the account, posting method and voice.
---

# Post a thread on X

**Find the content repo, input and approval:** exactly as in the `x-post` skill (`<this skill's base directory>/../x-post/SKILL.md`): content or a source in, optional `image`, `link` and `instructions`, followed as written. This skill decides how a thread is built, never what the author's X is for.

## 1. Draft

- **3 to 8 posts** (use the count the author or caller asks for, if any), each **at most 280 characters** (any URL counts as 23).
- **Post 1 stands on its own:** the hook and the one claim the thread proves, with the image if there is one. Someone who reads only post 1 should still get the point. No "a thread 🧵" or "1/" filler unless the author's voice rules use it.
- **Each later post carries one step, example or point**, in order, and reads on its own when quoted.
- **The last post** lands the takeaway and carries the link, if any (links in post 1 get shown to fewer people).
- At most one hashtag in the whole thread. Never invent numbers, tools, quotes or stories.
- Follow `voice.rules`, `voice.banned_punctuation` and the Voice and Platforms sections of `<brand_kit>/BRAND.md`; check with the `write-plain-english` skill. If the caller asks for technical or Simplified Technical English (ASD-STE100) wording, apply `write-asd-ste100` to the text instead.
- If the material only has one point, say so and offer `x-post` instead.

If `distribution.confirm_before_publishing` is `true`, show the numbered posts and the image and wait.

## 2. Send

Same method choice as `x-post` (`social.x_method`, connector first unless `browser`, fall back on `client-not-enrolled` or "Client Forbidden").

- **Connector:** `media_upload` the image, `create_posts` for post 1 with the media, then each next post with `create_posts` as a reply to the previous post's id.
- **Browser:** open `https://x.com/compose/post`, upload the image to post 1 the picker-free way (BROWSER.md), paste post 1, then use the composer's "+" (Add post) for each next post and paste it; check every post is under the limit, then "Post all". If the author isn't signed in, hand them the numbered posts and image path.

If posting stops partway (an error after some posts went out), don't start over: report which posts are live and continue as replies to the last live post.

## 3. Return

Return the URL of post 1 (and the count of posts sent). Recording it anywhere is the caller's job.
