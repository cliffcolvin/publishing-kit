---
name: publish
description: Publish an essay from the author's content repo to Substack through the Substack editor in the built-in browser, record it in the repo, and hand off to distribute. Use when the author says "publish", "ship it", "put it on Substack", approves a draft prepared by check-ready, or asks to backdate or edit a published Substack post. Reads author.yaml for the publication, topics and voice rules.
---

# Publish an essay to Substack

Substack has **no publishing API and no MCP**. Claude publishes through the Substack editor in the built-in browser while the author is signed in. Nothing goes public without the author's explicit yes **in chat**; `status: ready` in a file means "prepare it", never "approved".

## 0. Load the author's settings

**Find the content repo:** use the current folder if it (or a parent) has `author.yaml`; otherwise read `content_repo` from `~/.config/publishing-kit/config.yaml`; otherwise ask the author and offer to save the answer there. Then read its `author.yaml`. Also read `<brand_kit>/BRAND.md` (Voice section) for the full voice guide. Everything below uses them: `content_dir`, `publication.url`, `pillars`, `voice.rules`, `voice.banned_punctuation`, `distribution.email_new_essays`, `after_publish_notes`. If it still says CHANGE ME, run the `setup` skill first. The plugin's scripts are in `<this skill's base directory>/../../scripts`; run `npm install` there once if `node_modules` is missing.

## 1. Pre-flight the draft (report every problem before changing anything)

In `<content_dir>/articles/drafts/`, take the file the author named, or every file with `status: ready`.

**Lock the version first.** Run `node <scripts>/draft-lock.mjs check <file>`. If it reports uncommitted edits, the author may be mid-edit: show them `git diff --stat` for the file and ask whether to publish the text as it is now. Only on their yes, commit it (`Ready: <title>`, setting `status: ready` if needed). Then run `draft-lock.mjs lock <file> <content_dir>/.publish/<slug>/lock.json`. Everything below works from that locked version, and pre-flight fixes to the draft are committed before locking, never after. If check-ready already prepared this essay, use its lock.

- Frontmatter: `title`, `subtitle`, `slug` (kebab-case), and `pillar` exactly one of the `pillars[].name` values.
- Voice: apply `voice.rules`; remove anything in `voice.banned_punctuation` (replace by function: comma, colon, parenthesis or a new sentence). Use the `write-plain-english` skill if it is installed.
- Claims: never invent numbers; label illustrative values as illustrative; replace colleagues' names with roles unless the author says otherwise.
- Links are absolute. Images in the body are PNGs or JPEGs in `<content_dir>/assets/` with alt text. Obsidian's `![[file.png]]` embeds are fine; the renderer converts them.

Fix mechanical problems and list them. Ask before changing wording or argument.

## 2. Make the image

If `<content_dir>/assets/<slug>-share.png` and `<slug>-cover.png` don't exist, run the `social-image` skill and get the author's OK on them.

## 3. Render the body

`node <scripts>/render-html.mjs <draft.md> <content_dir>/.publish/<slug>/post.html` writes the HTML and prints element counts (`p`, `h2`, `li`, `pre`, `blockquote`, `a`, `em`, `strong`, `img`) and `local_images`. Keep the counts for step 4.

**Body images.** Substack can't load a file from the author's computer, so a pasted `<img>` with a local path shows as a broken image. If `local_images` has any entry marked `missing`, stop and tell the author which. Otherwise, until automatic upload is verified, replace each local `<img>` in the HTML with a paragraph `<p>[IMAGE: <file name>: <alt>]</p>` before pasting, and after the paste ask the author to swap each placeholder for the image in the Substack editor (click the placeholder, Insert image, pick the file from `assets/`, set the caption to the alt text, delete the placeholder). Their yes in step 4.7 includes confirming the images are in. Images that are already `https://` URLs paste as they are.

## 4. Create the post in Substack (built-in browser)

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
4. Cover image: add `<slug>-cover.png` through the editor's post settings (Settings gear → social preview / thumbnail) when the author has approved it.
5. `find` "Continue", click by ref. In the publish dialog, the tag combobox "Select or create tags": `scroll_to`, click by coordinate, type the pillar name, click the dropdown row. Add a `Featured` tag only if the author asks.
6. Email: new essays follow `distribution.email_new_essays`, confirmed with the author; imports and backfills never email. To skip email, untick "Send via email and the Substack app" (button becomes "Publish now"), then choose "Publish on web only" in the second dialog.
7. **Click the final publish button only after the author's yes in chat for this essay.** Immediately before clicking, run `draft-lock.mjs verify <file> <lock.json>`. If it fails, the essay changed after the author reviewed it: don't publish. Tell them, re-render from the new version, re-paste, and ask again.
8. Get the URL: in the page, `fetch('/api/v1/archive?sort=new&limit=25')` returns `{posts:[...]}` with `canonical_url`. Substack may shorten long slugs.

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
