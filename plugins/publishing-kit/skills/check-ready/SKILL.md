---
name: check-ready
description: Hourly check for essays marked ready in the author's content repo. Pulls the repo, prepares each ready draft (pre-flight, Substack HTML, image, X and LinkedIn drafts), then notifies the author and waits for approval. Never publishes or posts on its own. Use when a scheduled task runs it, or when the author asks "anything ready to publish?".
---

# Check for ready essays

This runs unattended on a schedule. **It prepares; it never publishes or posts.** A `status: ready` line in a file is a request to prepare, not an approval, and only the author's yes in chat can approve publishing.

A draft counts as ready only when `status: ready` is **committed** and the file has **no uncommitted edits**. Obsidian saves every keystroke, so a file on disk can be halfway through an edit; a commit is the author saying "this version". The author's yes approves one exact committed version (its git blob id), recorded in a lock file and checked again right before publishing. The scripts are in `<this skill's base directory>/../../scripts`.

## Procedure

1. **Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there. Read its `author.yaml`. `git pull --ff-only`; if that fails (local changes, conflicts), notify the author and stop.
2. For each `<content_dir>/articles/drafts/*.md`, run `node <scripts>/draft-lock.mjs check <file>`. Keep only files where it reports `ok: true`. If a file says `status: ready` on disk but `check` reports uncommitted edits or a committed status other than ready, don't prepare it; mention it in the notification as "marked ready but not committed (may be mid-edit)". Skip any whose `.publish/<slug>/lock.json` has the same `blob` as `check` reports (already prepared, waiting on the author). If nothing is left and nothing needs mentioning, stop quietly: no notification.
3. For each ready essay:
   - Lock it: `node <scripts>/draft-lock.mjs lock <file> <content_dir>/.publish/<slug>/lock.json`. Prepare from that version only, and never write to the draft file while preparing (any write changes the version and voids the lock).
   - Run the `publish` skill's pre-flight (step 1) and render (step 3). If pre-flight finds a problem that needs the author's judgment, note it and continue to the next essay.
   - Run `social-image` up to composing the share image and cover. If ChatGPT or the browser needs a sign-in, skip the image and say so in the notification.
   - Draft the X post, LinkedIn post and first comment with the `distribute` skill's drafting rules (step 1). Do not send them.
   - Save everything to `<content_dir>/.publish/<slug>/` beside `lock.json`: `post.html`, `share.png`, `cover.png`, `x.txt`, `linkedin.txt`, `linkedin-comment.txt`, `notes.md` (pre-flight findings, including any `local_images` from the render). Don't commit `.publish/`. Pre-flight fixes that need the draft changed are listed for the author, not written into the file.
4. **Notify.** Send one push notification: "N essay(s) ready to publish: <titles>. Open Claude to review." In the session, show each essay's image, social posts and pre-flight notes, then ask: "Publish <title> (version <first 8 characters of blob>, committed <committed_at>) to Substack and share it? (yes / changes / not yet)". If the author asks for changes, they edit and commit, and the next run prepares the new version.
5. On the author's yes: run `draft-lock.mjs verify <file> <lock.json>` first. If it fails, the file changed after it was prepared: say so, prepare the new version and ask again; the yes does not carry over. Otherwise run `publish` steps 4 and 5 (Substack, record), then `distribute` step 2 and 3 with the prepared posts. Each post still needs that yes, which the author gives in that reply or separately.

## Notes

- Scheduled runs happen only while Claude Desktop is open and the computer is awake; a missed run catches up once when the machine wakes.
- Nothing personal is hard-coded here: all accounts, topics and brand come from author.yaml.
