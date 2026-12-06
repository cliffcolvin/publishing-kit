---
name: publish
description: Publish a blog post from the author's content repo to Substack through the Substack editor in the publishing browser, record it in the repo, and hand off to distribute. Use when the author says "publish", "ship it", "put it on Substack", approves a draft prepared by check-ready, or asks to backdate or edit a published Substack post. Reads author.yaml for the publication, topics and voice rules.
---

# Publish a blog post to Substack

Substack has **no publishing API and no MCP**. Claude publishes through the Substack editor in the publishing browser (`browser:` in author.yaml; rules, including how to upload images without a file picker, in `<this skill's base directory>/../../docs/BROWSER.md`) while the author is signed in. **The author asking to publish is the approval.** When the author runs this skill or says "publish" (naming a blog post, or meaning every draft marked `status: ready`), publish the locked version to Substack and then share it on X and LinkedIn in one run, without stopping to ask, unless `distribution.confirm_before_publishing` in author.yaml is `true`. Report what went out, with links, at the end. The hourly `check-ready` run counts too: the author scheduled it, so it publishes ready drafts the same way.

Stop and ask only for real blockers: required frontmatter missing, a body image file that doesn't exist, body images that must be inserted by hand (step 3), a sign-in page, a failed version check (step 4.8), or Substack behaving differently from these steps. Wording and argument suggestions from pre-flight don't block: list them in the final report.

## 0. Load the author's settings

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there. Then read its `author.yaml`. Also read `<brand_kit>/BRAND.md` (Voice section) for the full voice guide. Everything below uses them: `content_dir`, `publication.url`, `pillars`, `voice.rules`, `voice.banned_punctuation`, `distribution.email_new_essays`, `after_publish_notes`. If it still says CHANGE ME, run the `setup` skill first. The plugin's scripts are in `<this skill's base directory>/../../scripts`; run `npm install` there once if `node_modules` is missing.

## 1. Pre-flight the draft (report every problem before changing anything)

In `<content_dir>/articles/drafts/`, take the file the author named, or every file with `status: ready`.

**Lock the version first.** The frontmatter is the switch: run `node <scripts>/draft-lock.mjs check <file>`; a file the author named that isn't `status: ready` gets asked about, never silently changed. Make any pre-flight fixes the author agrees to, then run `draft-lock.mjs lock <file> <content_dir>/.publish/<slug>/lock.json`. Everything below works from that locked version; never write to the draft after locking until step 5. If check-ready already prepared this blog post and its lock still verifies, use it.

- Frontmatter: `title`, `subtitle`, `slug` (kebab-case), and `pillar` exactly one of the `pillars[].name` values.
- Voice: apply `voice.rules`; remove anything in `voice.banned_punctuation` (replace by function: comma, colon, parenthesis or a new sentence). Use the `write-plain-english` skill if it is installed.
- Claims: never invent numbers; label illustrative values as illustrative; replace colleagues' names with roles unless the author says otherwise.
- Links are absolute. Images in the body are PNGs or JPEGs in `<content_dir>/assets/` with alt text. Obsidian's `![[file.png]]` embeds are fine; the renderer converts them.

Fix mechanical problems (frontmatter format, banned punctuation) and list them. Never change wording or argument without asking: put those suggestions in the final report and publish the author's text as written.

## 2. Make the image

If `<content_dir>/assets/<slug>-share.png` and `<slug>-cover.png` don't exist, run the `social-image` skill. When the author ran publish, use the images without asking (unless `confirm_before_publishing` is true) and show them in the final report.

## 3. Render the body

`node <scripts>/render-html.mjs <draft.md> <content_dir>/.publish/<slug>/post.html` writes the HTML and prints element counts (`p`, `h2`, `li`, `pre`, `blockquote`, `a`, `em`, `strong`, `img`) and `local_images`. Keep the counts for step 4.

**Body images.** Substack can't load a file from the author's computer, so a pasted `<img>` with a local path shows as a broken image. If `local_images` has any entry marked `missing`, stop and tell the author which. Otherwise replace each local `<img>` in the HTML with a paragraph `<p>[IMAGE: <file name>: <alt>]</p>` before pasting. After the paste, for each placeholder: click into the placeholder paragraph, select its text, open the editor's image control only far enough to expose its file input, and upload the file as `docs/BROWSER.md` describes (with `chrome`, `file_upload` to the editor's file input; never click a button that opens the picker). Check an `<img>` now sits where the placeholder was, set the caption to the alt text, and delete the placeholder text. If an image won't go in that way, leave the placeholder, publish nothing yet, and ask the author to insert it; that is a blocker. Images that are already `https://` URLs paste as they are.

## 4. Create the post in Substack (publishing browser)

1. Open `<publication.url>/publish/post?type=newsletter`. A sign-in page means stop and ask the author to sign in in the browser pane.
2. `find` "Title" gives the title textbox (placeholder "Title") and "Add a subtitle…". Click each by ref and type.
3. Paste the body with a synthetic clipboard event. Put the HTML in a **JSON string literal** (code samples can contain `${` and backticks, which break template literals):
   ```js
   const html = "<p>...</p>";
   const ed = document.querySelector('.ProseMirror[contenteditable=true]');
   ed.focus(); const s = getSelection(); s.selectAllChildren(ed); s.collapseToStart();
   const dt = new DataTransfer(); dt.setData('text/html', html); dt.setData('text/plain', 'x');
   ed.dispatchEvent(new ClipboardEvent('paste', {clipboardData: dt, bubbles: true, cancelable: true}));
   ```
   Substack's content security policy blocks fetching the HTML from a local server, so it must be inline. Then count elements in `ed`: expect `p` = source `p` + `li` (each list item gets a `<p>`), `code` = inline `code` + `pre`. A mismatch means stop and look.
4. **Subscribe buttons**, unless `distribution.subscribe_buttons` in author.yaml is `false`: every new blog post gets two Substack subscribe buttons, one after the opening section (before the first `##` heading, or after the third paragraph if there is none) and one at the very end. Insert them with the editor's own control, not pasted HTML: put the cursor on an empty line at that spot, open the toolbar's **Button** menu (or the `+`/insert menu) and choose **Subscribe** (or "Subscribe with caption" if `distribution.subscribe_button_style` is `caption`). Then check both are in the editor: `find` "Subscribe" inside the post body should return two buttons, and a screenshot should show them in the right places. If Substack's menu has changed and you can't find the control, don't guess: finish the rest and list "add subscribe buttons" in the final report. Imports and backfills of old posts get them too unless the author says otherwise.
5. Cover image: open the post settings (Settings gear), find the social preview / thumbnail file input, and upload `<slug>-cover.png` as `docs/BROWSER.md` describes. Check the preview shows it. If the upload can't be done without the picker, publish anyway and list "add the cover image" in the final report.
6. `find` "Continue", click by ref. In the publish dialog, the tag combobox "Select or create tags": `scroll_to`, click by coordinate, type the pillar name, click the dropdown row. Add a `Featured` tag only if the author asks.
7. Email: new blog posts follow `distribution.email_new_essays` (no separate confirmation); imports and backfills never email. To skip email, untick "Send via email and the Substack app" (button becomes "Publish now"), then choose "Publish on web only" in the second dialog.
8. **Click the final publish button** when the author ran publish for this blog post (or the scheduled check found it ready, or the author said yes in confirm mode). Immediately before clicking, run `draft-lock.mjs verify <file> <lock.json>`. If it fails, the blog post changed after the author reviewed it: don't publish. Tell them, re-render from the new version, re-paste, and ask again.
9. Get the URL: in the page, `fetch('/api/v1/archive?sort=new&limit=25')` returns `{posts:[...]}` with `canonical_url`. Substack may shorten long slugs.

## 5. Record it

- `git mv` the file to `<content_dir>/articles/published/<slug>.md`; set `status: published`, `published:` (date), `substack_url:`.
- Follow `after_publish_notes` from author.yaml, if any (site redeploys, redirects).
- Commit (`Publish: <title>`) and push.
- Hand off to the `distribute` skill.

## Editing a published post (dates, text, settings)

Edits in a published post's editor save to its **draft copy only**. They go public after **Continue → "Update now"** (check the email box is unticked so an edit never re-sends). To backdate: open `<publication.url>/publish/post/<id>`, click the Settings gear (bottom right), set the `datetime-local` "Displayed publication date" using the native value setter plus `input` and `change` events, Done, then Continue → Update now. Verify on the public page: `curl -s <post url>?nc=$(date +%s) | grep -o '"datePublished":"[^"]*"'`.

## Gotchas

- Substack's root shows new visitors a subscribe wall that can't be turned off. Link people to `<publication.url>/archive` or to a post.
- Its archive API and RSS feed lag its post pages after a publish or edit, sometimes by a long while.
- The post-settings tag picker does not show a published post's existing tags, so adding one there can replace them. Set tags at first publish.
- The archive API rejects `limit` above 25 and any `offset`; page with `nextCursor`.
- Browser-pane screenshots can lag one frame. Prefer `find` refs; take a fresh screenshot before any coordinate click.
