---
name: check-ready
description: Hourly check for blog posts marked ready in the author's content repo. Pulls the repo and publishes each ready draft to Substack, X and LinkedIn (the author scheduling the check is their approval), then notifies them with the links. If the author set confirm_before_publishing, it prepares everything and asks instead. Use when a scheduled task runs it, or when the author asks "anything ready to publish?".
---

# Check for ready blog posts

The author scheduled this check, so **scheduling it is their approval**: every draft they mark `status: ready` gets published to Substack and shared on X and LinkedIn, the same as if they had said "publish". If `distribution.confirm_before_publishing` in author.yaml is `true`, it only prepares and asks (see "Confirm mode" below).

The frontmatter is the switch: a file in `articles/drafts/` is ready when it says `status: ready`, whether or not it is committed. Each run publishes one exact version of the file (its content hash), recorded in a lock file and checked again right before the Substack publish click, so an edit saved mid-run is never published half-finished. The scripts are in `<this skill's base directory>/../../scripts`.

## Procedure

1. **Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`. Read its `author.yaml`. `git pull --ff-only` to pick up edits from other computers; if that fails (local changes, conflicts), carry on with the files as they are on disk and mention the failed pull in the notification.
2. For each `<content_dir>/articles/drafts/*.md`, run `node <scripts>/draft-lock.mjs check <file>`. Keep only files where it reports `ok: true`.
   - **Skip a file saved in the last 10 minutes**: the author may still be editing it. The next run picks it up.
   - In confirm mode, also skip any whose `.publish/<slug>/lock.json` has the same `hash` (already prepared, waiting on the author).
   - If nothing is left, stop quietly: no notification.
3. **Publish each ready blog post** by following the `publish` skill from step 1 through the end, including its hand-off to `distribute`. The approval is already given, so don't stop to ask. The `publish` skill's blockers still apply: on a sign-in page, a missing image file, a failed version check, or Substack behaving unexpectedly, stop that blog post, leave it at `status: ready`, and say what's needed in the notification. Then move on to the next one.
4. **Notify.** Send one push notification listing what happened, for example: "Published <title>: Substack, X, LinkedIn." or "<title> not published: Substack needs you to sign in." In the session, give the links, the image used, the social posts as sent, and any pre-flight wording suggestions.

## Confirm mode (`confirm_before_publishing: true`)

Prepare instead of publishing:

- Lock each ready file: `node <scripts>/draft-lock.mjs lock <file> <content_dir>/.publish/<slug>/lock.json`. Prepare from that version only, and never write to the draft file while preparing.
- Run the `publish` skill's pre-flight (step 1) and render (step 3), `social-image` up to the composed share image and cover, and `distribute` steps 1 and 2 up to drafting, without sending.
- Save everything to `<content_dir>/.publish/<slug>/` beside `lock.json`: `post.html`, `share.png`, `cover.png`, one text file per chosen platform (`x-post.txt`, `x-thread.txt` with posts separated by a line holding `---`, `linkedin-post.txt` and `linkedin-comment.txt`), `notes.md`. Don't commit `.publish/`.
- Notify: "N blog post(s) ready to publish: <titles>. Open Claude to review." In the session, show each one and ask: "Publish <title> (version <first 8 characters of hash>) to Substack and share it? (yes / changes / not yet)".
- On the yes: `draft-lock.mjs verify` first; if the file changed, prepare the new version and ask again. Otherwise run `publish` steps 4 and 5, then send the prepared posts through their platform skills and run `distribute` step 3.

## Notes

- Scheduled runs happen only while Claude Desktop is open and the computer is awake; a missed run catches up once when the machine wakes.
- Nothing personal is hard-coded here: all accounts, topics and brand come from author.yaml.
