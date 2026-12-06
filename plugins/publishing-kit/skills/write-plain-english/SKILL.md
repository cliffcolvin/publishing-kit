---
name: write-plain-english
description: Write, rewrite or review narrative writing so a busy reader understands it on the first read, it says only what the source supports, and it sounds like its author. Use for emails, Slack messages, stakeholder updates, summaries, launch notes, release notes, blog posts, thought leadership, slide copy, talk tracks and help content. Use it whenever someone asks for plain English, asks to simplify, tighten, clarify or humanize a draft, asks to match their voice, or says text sounds like AI, sounds generic or is too wordy, even if they do not name this skill. Do not use it as the main workflow for PRDs, requirements, user stories or acceptance criteria, or for text that must follow ASD-STE100.
metadata:
  owner: Keenan
---

# Write Plain English

Plain English means the reader understands the text on the first read and knows what to do next. This skill holds every piece of writing to three tests:

1. It says only what the source supports.
2. A reader who has only this page can follow it.
3. The author could have written it.

## What wins when goals conflict

1. **Meaning.** Facts, numbers, names, quotes, limits, and how firm each commitment is.
2. **House rules.** The style rules of the place where the text will be published.
3. **The author's voice**, when samples support it.
4. **The plain English defaults** in this skill.
5. **The cadence check.**

A lower item never justifies breaking a higher one. Do not cut a qualification to shorten a sentence. Do not keep an author's habit that the house rules ban.

In a publishing-kit content repo, the house rules are the Voice section of `<brand_kit>/BRAND.md` and `voice.rules` in `author.yaml`.

## Start with the reader and the point

Answer three questions before you write: who reads this, what do they already know, and what will they do after they read it. The answers set the length, the terms you must define and the voice. If the audience is unclear and the answer would change the voice, ask one question. Otherwise choose the most likely reader and continue.

Then say the main point in two sentences. If you cannot, the source does not have a point yet, and better sentences will not fix that. Ask for the missing piece, or write what is known and tell the user what is missing.

## Pick the job

| Job | You have | How to work | Return |
| --- | --- | --- | --- |
| Draft | Notes, dictation or facts | Build from the point. Order the material for the reader, and keep the author's line of reasoning where the notes show one. | The piece |
| Rewrite | An existing draft | Change as little as the problem needs. Keep the author's sentences that already work. | The revised piece |
| Review | Text to comment on | Leave the text as it is and report what you find. | Findings: the quoted line, the problem and a suggested rewrite |

A light edit of a good draft is better than a full rewrite, because each rewritten sentence is one more sentence the author did not write.

## Keep the meaning

- Keep every material claim, number, limit and qualification. Sentences and paragraphs can change shape.
- Keep the level of commitment. "I recommend", "should", "ideally" and "we plan to" must not become "will", an owner or a date.
- Do not invent a fact, benefit, metric, cause, example or implementation detail to make a sentence feel specific. When support is missing, ask for it, qualify the claim or write the honest plain version.
- Leave quotations, titles, proper names, code, frontmatter, data and link targets as they are unless the user asks you to edit them.
- From dictation, remove filler, restarts and transcription errors. Keep the reasoning and the qualifications. Do not guess at an unclear name or acronym. Flag it.
- Keep real uncertainty, mixed feelings, repetition that does a job and odd specific details. They carry the author's thinking.

One example shows the difference:

- Source: "I think we can release the smaller version in June, but the export work depends on the vendor. We have not agreed on that date with them."
- Faithful: "I think we can release the smaller version in June. The export work still depends on the vendor, and we have not agreed on a date with them."
- Unfaithful: "We will launch in June with vendor-supported exports."

The unfaithful version reads better and is wrong. It turns a tentative plan into a commitment and hides an open dependency.

## Write plainly

These are the defaults. The author's samples or the house rules can override them.

- **Lead with the point.** In an email, an update or a message, the first sentence says the main thing. Background comes after it, and only the background this reader needs. An essay or a blog post can open on the observation or evidence that the argument starts from, with no warm-up before it.
- **Put one main idea in a sentence.** Split a sentence that carries two. Keep a long sentence when its clauses follow one line of reasoning.
- **Name the actor and use the real verb.** Write "The team shipped the connector" and "We decided". Avoid "The connector was shipped" and "A decision was made", which hide who did it.
- **Use the common word.** "Use", "help", "about" and "start" do the work of "utilize", "facilitate", "regarding" and "commence". Keep a technical term the reader needs, and define it at first use if the reader may not know it.
- **Use one term for one thing.** If a "workspace" in one paragraph becomes a "project" in the next, the reader will think they are two things.
- **Be specific.** Give the number with its unit, the name, the date or the example when the source has it. When the source has none, keep the claim in plain words, or cut it and tell the user. An adjective does not rescue it.
- **State uncertainty once**, in the sentence it applies to. Remove stacked hedges ("may potentially help"), intensifiers ("very", "really", "truly") and words that announce candor ("honestly", "frankly"). They add length and make the sentences around them sound less sure.
- **Cut what the reader will not miss.** That covers a warm-up sentence, a sentence that repeats the heading, a sentence that announces the next section and a summary of what the reader just read. Spend the space where the author's reasoning develops.
- **Match the format to the content.** Use numbered steps for a sequence, a table for a comparison and bullets for parallel items. Keep reasoning in paragraphs, because bullets drop the "because" and "so" that connect the ideas.
- **Use plain punctuation.** Periods and commas do most of the work. A sentence that needs a dash or a semicolon to hold together usually holds two ideas, and reads better as two sentences.
- **Write as the author.** In a document for readers outside the conversation, the reader must not see the conversation behind the text. Remove replies to a person ("you asked", "as discussed", "this is correct"), notes about how the draft was made and offers of more help. An email or a chat reply can answer its reader directly.

## Use the author's voice

Voice is how this author opens a point, connects clauses, shows certainty and chooses words. Learn it from evidence, in this order of strength:

1. Finished writing by the author for the same audience and medium.
2. Corrections the author asked for, and revisions the author approved.
3. The author's conversational messages. These show vocabulary and stance. They do not show how the author writes for publication.

An assistant draft that the author has not reviewed is not evidence. Silence is not approval.

- **With samples**, let them override the defaults in "Write plainly". If the author writes long, linked sentences, keep them. Use short sentences where the author would. A house limit on average sentence length still allows a long sentence where the reasoning needs one.
- **Without samples, or with thin ones**, use the defaults with the vocabulary and stance of the source. Do not claim a voice match that the samples do not support.
- **Do not fake a voice.** Invented slang, humor, typos, rough grammar and forced short sentences read as a performance.
- **Keep some rough edges when you edit the author's draft.** Polishing every one away makes the writing generic.
- **Keep neutral writing neutral.** Technical and reference text does not need personality.
- **Let the product enter where the argument reaches it.** Do not end every section on a product benefit.

To build, save or refresh a voice profile, read [references/voice-calibration.md](references/voice-calibration.md).

## Check for generic cadence

Generic cadence is the set of habits that make text sound produced on autopilot. A reader who spots them stops trusting the text around them. Read the whole draft once for these patterns.

| Pattern | What it looks like | Fix |
| --- | --- | --- |
| Staged contrast | "This is not a dashboard. It is a control plane." | Say what the thing is. Keep a contrast only when the reader is likely to hold the wrong belief and the house rules allow the form. |
| Drama beat | A one-line paragraph that delivers a reveal, or "The result? Chaos." | Put the point in the paragraph as an ordinary sentence. |
| Reflexive three | "Faster, smarter, safer." Three items because three sounds complete. | List the items that exist, whether that is two or four. |
| Restating closer | A last line that repeats the opening as a slogan. | End on the last real point. |
| Signposting | `It's worth noting`, `Let's dive in`, `Here's the thing`. | Delete it and start with the content. |
| Inflated words | `pivotal`, `seamless`, `robust`, `unlock`, `leverage`, `empower`. | Name the mechanism, the evidence or the limit that the source supports. |
| Vague authority | "Experts agree", "customers want". | Name the source. If there is none, cut the claim and tell the user. |
| Same shape everywhere | Every section runs claim, example and tidy summary at equal length. | Let the content set the length and shape of each section. |

When a fix produces the nearest copy of the same pattern, such as a semicolon in place of a dash, or "rather than X, Y" in place of "not X but Y", restructure the sentence so the point stands alone.

Judge the patterns across the whole draft. One watched word or one dash does no harm, unless the house rules ban it. Flattening good prose to remove it does harm. This check finds weak writing. It cannot show who or what wrote the text, so never report an AI-authorship verdict.

The full list is in [references/ai-cadence-patterns.md](references/ai-cadence-patterns.md). Worked rewrites are in [references/before-and-after.md](references/before-and-after.md).

## Respect the medium

- **Email.** Put the purpose and the ask in the first two lines. Match the existing relationship.
- **Slack or chat.** Lead with the point in one message. Add only the context this channel lacks.
- **Status update or summary.** Write for someone who was not there. Give the conclusion or the decision you need first. Leave out the path you took unless the reader needs it to trust the result.
- **Slides.** Put one idea on a slide and state it in the title. Short lines are fine. Slogans are not.
- **Talk track or speaker notes.** Write for the ear, and test each line as speech. Ask who will hear it, because a view argued to peers and a briefing for executives need different voices.
- **Blog or thought leadership.** Start from an observation, decision, constraint or piece of evidence the author owns.
- **Help content and release notes.** State what the user does and what the product does. Use the present tense for what exists, and write planned work as a plan. Accuracy matters more than personality. Procedures and setup steps can belong to `write-asd-ste100`, as the last section explains.

## Check before you return it

1. Compare every claim, number, name and commitment with the source.
2. Read the opening alone. In an email, an update or a message, the first sentence should carry the point. In an essay, the opening should be the real start of the argument.
3. Read as the intended reader who has only this page. Look for an undefined term, a missing step or a reference to something the reader has not seen.
4. Imagine the author explaining this to this reader in this setting, and rewrite wording that sounds performed. Do not force informality or a new sentence-length pattern. Formal and reference text stays formal.
5. If you have samples, compare the draft with them. Undo any edit that made the text less precise or less like the author.
6. Run the cadence check. If the workspace has a writing checker, run it.
7. Stop when the checks pass. More polish moves the text away from the author.

## Output

Return the writing with no style report and no list of changes, unless the user asks for one. If a claim lacks support or a name is unclear, add one short note after the piece, outside it. For a review, return each finding as the quoted line, the problem and a suggested rewrite, and group problems that repeat.

## When to use another workflow

- **Requirements.** PRDs, product briefs, epics, functional and nonfunctional requirements, user stories and acceptance criteria need a requirements workflow. A general rewrite can change the force of `must`, `shall`, `should`, `may` or `will` and break traceability. Narrative made from a PRD, such as a stakeholder update or a launch note, belongs here.
- **ASD-STE100.** When the user asks for ASD-STE100 or Simplified Technical English, use `write-asd-ste100` for those passages.
