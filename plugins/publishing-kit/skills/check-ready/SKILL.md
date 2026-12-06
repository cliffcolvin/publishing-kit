---
name: check-ready
description: Hourly check for essays marked ready in the author's content repo. Pulls the repo, prepares each ready draft (pre-flight, Substack HTML, image, X and LinkedIn drafts), then notifies the author and waits for approval. Never publishes or posts on its own. Use when a scheduled task runs it, or when the author asks "anything ready to publish?".
---

# Check for ready essays

This runs unattended on a schedule. **It prepares; it never publishes or posts.** A `status: ready` line in a file is a request to prepare, not an approval, and only the author's yes in chat can approve publishing.

## Procedure

1. **Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there. Read its `author.yaml`. `git pull --ff-only`; if that fails (local changes, conflicts), notify the author and stop.
2. List `<content_dir>/articles/drafts/*.md` with `status: ready` in frontmatter. Skip any with a `prepared:` date newer than the file's last change (already prepared, waiting on the author). If none, stop quietly: no notification.
3. For each ready essay:
   - Run the `publish` skill's pre-flight (step 1) and render (step 3). If pre-flight finds a problem that needs the author's judgment, note it and continue to the next essay.
   - Run `social-image` up to composing the share image and cover. If ChatGPT or the browser needs a sign-in, skip the image and say so in the notification.
   - Draft the X post, LinkedIn post and first comment with the `distribute` skill's drafting rules (step 1). Do not send them.
   - Save everything to `<content_dir>/.publish/<slug>/`: `post.html`, `share.png`, `cover.png`, `x.txt`, `linkedin.txt`, `linkedin-comment.txt`, `notes.md` (pre-flight findings). Set `prepared: <date>` in the draft's frontmatter (don't commit `.publish/`).
4. **Notify.** Send one push notification: "N essay(s) ready to publish: <titles>. Open Claude to review." In the session, show each essay's image, social posts and pre-flight notes, then ask: "Publish <title> to Substack and share it? (yes / changes / not yet)".
5. On the author's yes: run `publish` steps 4 and 5 (Substack, record), then `distribute` step 2 and 3 with the prepared posts. Each post still needs that yes, which the author gives in that reply or separately.

## Notes

- Scheduled runs happen only while Claude Desktop is open and the computer is awake; a missed run catches up once when the machine wakes.
- Nothing personal is hard-coded here: all accounts, topics and brand come from author.yaml.
