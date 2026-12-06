#!/usr/bin/env bash
# Install the Templater community plugin into an Obsidian vault and turn it on, so new drafts get
# their frontmatter without any clicking in Obsidian's plugin browser.
#
#   install-templater.sh <vault folder>          # e.g. ~/writing, or ~/Projects/site/blog
#
# It looks Templater up in Obsidian's official community-plugin registry to find its source repo,
# downloads main.js, manifest.json and styles.css from that repo's latest GitHub release, checks the
# manifest id, and adds the plugin to the vault's enabled list. Templater's settings (data.json) are
# left as they are. The first time Obsidian opens the vault it still asks the user to trust the
# vault's plugins; that one click can't be skipped.
set -euo pipefail

vault="${1:?usage: install-templater.sh <vault folder>}"
vault="$(cd "$vault" && pwd)"
id="templater-obsidian"
registry="https://raw.githubusercontent.com/obsidianmd/obsidian-releases/master/community-plugins.json"

repo="$(curl -fsSL "$registry" | node -e '
  let s = ""; process.stdin.on("data", d => s += d).on("end", () => {
    const p = JSON.parse(s).find(x => x.id === process.argv[1]);
    if (!p) process.exit(3); console.log(p.repo);
  });' "$id")"
echo "Templater source (from Obsidian's registry): $repo"

dest="$vault/.obsidian/plugins/$id"
mkdir -p "$dest"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
for f in main.js manifest.json styles.css; do
  curl -fsSL "https://github.com/$repo/releases/latest/download/$f" -o "$tmp/$f"
done

node -e '
  const m = require(process.argv[1]);
  if (m.id !== process.argv[2]) { console.error("manifest id is " + m.id + ", expected " + process.argv[2]); process.exit(4); }
  console.log("Downloaded " + m.name + " " + m.version);' "$tmp/manifest.json" "$id"
cp "$tmp/main.js" "$tmp/manifest.json" "$tmp/styles.css" "$dest/"

list="$vault/.obsidian/community-plugins.json"
node -e '
  const fs = require("fs"); const f = process.argv[1], id = process.argv[2];
  let a = []; try { a = JSON.parse(fs.readFileSync(f, "utf8")); } catch {}
  if (!a.includes(id)) a.push(id);
  fs.writeFileSync(f, JSON.stringify(a, null, 2) + "\n");
  console.log("Enabled plugins: " + a.join(", "));' "$list" "$id"

if [ ! -f "$dest/data.json" ]; then
  echo "Note: no Templater settings found at $dest/data.json; folder templates won't run until they're set."
fi
echo "Done. Open $vault in Obsidian and click Trust when it asks about the vault's plugins."
