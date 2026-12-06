# My writing

This repo holds my essays, drafts included, as an Obsidian vault. It was created by the publishing-kit `setup` skill, and the publishing-kit Claude plugin publishes from it.

- `author.yaml`: my publication, topics, social accounts and brand. The skills read it.
- `articles/drafts/`: work in progress. New notes land here and get their frontmatter from Templater.
- `articles/published/`: essays that are live on Substack, with their URLs.
- `assets/`: images. Share images are 1200 x 627, covers 1536 x 1024.
- `templates/`: `new-article.md` (Templater, automatic) and `article.md` (the same frontmatter, for inserting by hand).

## Obsidian

Open this folder in Obsidian with **Open folder as vault**, then Settings → Community plugins → turn off Restricted mode → Browse → **Templater** → Install → Enable. Its settings are already here, so new notes in `articles/drafts` get their frontmatter automatically. The full guide is the publishing-kit README.

## Writing and publishing

1. In Obsidian (open this folder as a vault, with the Templater plugin enabled), create a new note. Answer the title, subtitle and topic prompts.
2. Write. When it's ready, change `status: draft` to `status: ready` and commit. Only committed versions are prepared or published.
3. Claude's hourly check prepares it (Substack version, image, X and LinkedIn posts) and asks you to approve. Or say "publish" in Claude to do it right away. Nothing goes public without your yes.
