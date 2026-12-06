<%*
// Templater folder template: runs automatically for every new note in articles/drafts.
// Asks for the title, subtitle and topic, then names the file after the slug and writes the
// frontmatter the publish skill expects. Leave status: draft until the blog post is ready to ship.
const title = (await tp.system.prompt("Blog post title")) || tp.file.title
const subtitle = (await tp.system.prompt("Subtitle (one line, optional)")) || ""
// PILLARS is filled in by the publishing-kit setup skill from author.yaml. Keep it in sync.
const PILLARS = ["CHANGE ME"]
const pillar = await tp.system.suggester(PILLARS, PILLARS, false, "Which topic is this blog post?") || PILLARS[0]
const created = tp.date.now("YYYY-MM-DD")
const slug = title.toLowerCase().replace(/['’]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
await tp.file.rename(slug)
-%>
---
title: <% JSON.stringify(title) %>
subtitle: <% JSON.stringify(subtitle) %>
pillar: <% JSON.stringify(pillar) %>
status: draft
slug: <% JSON.stringify(slug) %>
created: <% created %>
published:
substack_url:
hero_image:
share_card:
distribution:
  x:
  linkedin:
---

<% tp.file.cursor() %>
