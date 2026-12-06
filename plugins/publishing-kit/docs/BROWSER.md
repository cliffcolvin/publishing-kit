# The publishing browser

Every skill that works in Substack, X, LinkedIn or ChatGPT uses one browser, chosen by `browser:` in author.yaml. This file is the shared rulebook; skills link here instead of repeating it.

## Which browser

- **`chrome`** (recommended): Claude in Chrome, the author's own Chrome with the Claude extension. Its `file_upload` tool puts an image straight into a page's file input from a file path, so uploads never open the computer's file picker. The author signs in to each site in that Chrome.
- **`built-in`**: Claude's built-in browser in Claude Desktop. Everything works except uploads: the built-in browser can't fill a file input, so each upload opens the computer's file picker for the author. Use it only if the author doesn't have Claude in Chrome.

If the key is missing, use `chrome` when the Claude in Chrome tools are available in the session (`mcp__claude-in-chrome__*`, loaded with ToolSearch), otherwise `built-in`. If `chrome` is set but no Chrome is connected (`list_connected_browsers` is empty), say so: on a manual run ask the author to open Chrome; on a scheduled run stop and put it in the notification.

In Chrome, work in a tab you create (`tabs_create_mcp`) and close your tabs when the run is done. Sign-in pages, CAPTCHAs and two-factor prompts are always the author's.

## Uploading a file (images)

**Never click an "add image", "add media" or upload button.** That opens the computer's file picker, which Claude can't use and which interrupts the author.

With `chrome`:

1. Copy the file into this session's scratchpad folder (or any folder the session can read). `file_upload` only accepts files the session may read, and the content repo often isn't one of them unless the session was started in it.
2. Find the page's file input: `find` "file input" (or `read_page` and look for `type="file"`). Many sites keep it hidden next to the media button; it is still there.
3. `file_upload` with that input's `ref` and the copied file's absolute path. Check the page shows the image (a thumbnail, or the image in the editor) before going on.
4. The input often only exists once the composer or settings dialog is open (open the dialog, not the media button), so look again after opening it. If there is still no file input, don't click the button: skip that upload, finish the rest, and report which page needed it.

With `built-in`:

1. Put the file's absolute path on the clipboard (`wl-copy` on Wayland, `xclip -selection clipboard` on X11, `pbcopy` on macOS, `clip` on Windows), so the author can paste it.
2. Tell the author: "A file picker is about to open. Press Ctrl+L (Cmd+Shift+G on a Mac), paste, then Enter." Then click the site's media button.
3. On a scheduled run nobody is there to answer the picker: don't click. Skip that upload and say so in the notification.
