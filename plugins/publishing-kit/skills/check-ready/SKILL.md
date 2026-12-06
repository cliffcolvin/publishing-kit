---
name: check-ready
description: Hourly check for blog posts marked ready in the author's content repo. Pulls the repo, prepares each ready draft (pre-flight, Substack HTML, image, X and LinkedIn drafts), then notifies the author and waits for approval. Never publishes or posts on its own. Use when a scheduled task runs it, or when the author asks "anything ready to publish?".
---

# Check for ready blog posts

This runs unattended on a schedule. **It prepares; it never publishes or posts.** A `status: ready` line in a file is a request to prepare, not an approval, and only the author's yes in chat can approve publishing.

The frontmatter is the switch: a file in `articles/drafts/` is ready when it says `status: ready`, whether or not it is committed. The author's yes approves one exact version of the file (its content hash), recorded in a lock file and checked again right before publishing, so an edit made after preparing is never published unreviewed. The scripts are in `<this skill's base directory>/../../scripts`.

## Procedure

1. **Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there. Read its `author.yaml`. `git pull --ff-only` to pick up edits from other computers; if that fails (local changes, conflicts), carry on with the files as they are on disk and mention the failed pull in the notification.
2. For each `<content_dir>/articles/drafts/*.md`, run `node <scripts>/draft-lock.mjs check <file>`. Keep only files where it reports `ok: true`. Skip any whose `.publish/<slug>/lock.json` has the same `hash` as `check` reports (already prepared, waiting on the author). A ready file whose hash differs from its lock was edited after preparing: prepare it again. If nothing is left, stop quietly: no notification.
3. For each ready blog post:
   - Lock it: `node <scripts>/draft-lock.mjs lock <file> <content_dir>/.publish/<slug>/lock.json`. Prepare from that version only, and never write to the draft file while preparing (any write changes the version and voids the lock).
   - Run the `publish` skill's pre-flight (step 1) and render (step 3). If pre-flight finds a problem that needs the author's judgment, note it and continue to the next blog post.
   - Run `social-image` up to composing the share image and cover. If ChatGPT needs a sign-in or its image limit is reached, compose with the plugin's own art (see `social-image`, Fallback) and say so in the notification.
   - Draft the X post, LinkedIn post and first comment with the `distribute` skill's drafting rules (step 1). Do not send them.
   - Save everything to `<content_dir>/.publish/<slug>/` beside `lock.json`: `post.html`, `share.png`, `cover.png`, `x.txt`, `linkedin.txt`, `linkedin-comment.txt`, `notes.md` (pre-flight findings, including any `local_images` from the render). Don't commit `.publish/`. Pre-flight fixes that need the draft changed are listed for the author, not written into the file.
4. **Notify.** Send one push notification: "N blog post(s) ready to publish: <titles>. Open Claude to review." In the session, show each blog post's image, social posts and pre-flight notes, then ask: "Publish <title> (version <first 8 characters of hash>, saved <modified>) to Substack and share it? (yes / changes / not yet)". If the author asks for changes, they edit the file, and the next run (or "publish") prepares the new version.
5. On the author's yes: run `draft-lock.mjs verify <file> <lock.json>` first. If it fails, the file changed after it was prepared: say so, prepare the new version and ask again; the yes does not carry over. Otherwise run `publish` steps 4 and 5 (Substack, record), then `distribute` step 2 and 3 with the prepared posts. Each post still needs that yes, which the author gives in that reply or separately.

## Notes

- Scheduled runs happen only while Claude Desktop is open and the computer is awake; a missed run catches up once when the machine wakes.
- Nothing personal is hard-coded here: all accounts, topics and brand come from author.yaml.
