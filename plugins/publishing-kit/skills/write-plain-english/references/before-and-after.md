# Before and after

These rewrites show the moves in the skill. They are illustrations. Copy the move and write your own words, because a draft that reuses these sentences will sound like this file.

Every fact in an "after" comes from the text or the notes shown above it. Where an example needs facts that a weak draft left out, the notes are shown first. A rewrite never adds a fact to fill a gap.

## 1. Lead with the point

```text
Before
Hi Dana, hope you're well. As you know, we've been working through the billing
migration for some time now, and there have been a number of developments over the
past few weeks that I wanted to bring you up to speed on. The platform team found
that invoice exports fail for accounts with more than one currency, and the fix needs
two more weeks of testing. Given that, we're thinking it might make sense to push the
cutover from September 30. Would you be OK with October 14?

After
Hi Dana, would you be OK with moving the billing cutover from September 30 to
October 14? The platform team found that invoice exports fail for accounts with more
than one currency, and the fix needs two more weeks of testing.
```

The ask and both dates moved to the first sentence. The reason follows in one sentence. The ask stays a question, as the author wrote it, and the warm-up is gone.

## 2. Keep the level of commitment

```text
Source
I think we can release the smaller version in June, but the export work depends on
the vendor. We have not agreed on that date with them.

Faithful
I think we can release the smaller version in June. The export work still depends on
the vendor, and we have not agreed on a date with them.

Unfaithful
We will launch in June with vendor-supported exports.
```

The unfaithful version turns a tentative plan into a commitment and folds an open dependency into the launch.

## 3. Staged contrast, drama beat and slogan closer

```text
Author's notes
Engineers pick the instance size, the data retention and the job schedule. Those
choices set most of the cloud cost. The cost report goes to finance a month later.
The engineers never see it.

Before, drafted from the notes
Most teams think cost reporting is a finance problem. It's not. It's an engineering
problem.

And that changes everything.

With the right visibility, teams don't just cut costs. They build better.

After
Engineers make the choices that set most of the cloud cost: the instance size, the
data retention and the job schedule. The cost report goes to finance a month later,
and the engineers never see it.
```

The draft threw away the author's facts and kept a frame. The rewrite goes back to the notes and states them. The knocked-down belief, the one-line reveal and the closing slogan are gone. With no notes, the right move is to ask the author what the claim rests on.

## 4. An inflated claim

```text
Source notes
The integration imports billing data from the three providers each night. There is
no upload step.

Before
Our robust, seamless integration empowers teams to unlock powerful insights.

Wrong fix
Our integration cuts reporting time by 40% for most teams.

Right fix
The integration imports billing data from the three providers each night. There is
no upload step.
```

The wrong fix invents a number. The right fix uses only what the notes say. If there are no notes and the draft says nothing specific, write the plain version of the claim or cut it, and tell the user what is missing.

## 5. Dictation to prose

```text
Before
So, um, the thing with the pilot is, I mean, it went fine, mostly fine. Three of the
five teams used it every week, the other two dropped off after, I want to say,
week two? I don't think that's a product problem necessarily, I think it's that we
never gave them a reason to come back, but I'm not sure.

After
The pilot went mostly fine. Three of the five teams used it every week. The other two
dropped off after about week two. I don't think that is necessarily a product
problem. I think we never gave them a reason to come back, but I'm not sure.
```

The filler and restarts are gone. "Mostly fine", "about week two", "necessarily" and "I'm not sure" stay, because they are the author's real position.

## 6. The conversation showing through

```text
Before
You asked whether the vendor's 20% discount holds. It does, with one correction: it
applies only to annual plans. As discussed, we haven't tested this ourselves.

After
The vendor's 20% discount holds, but it applies only to annual plans. We have not
tested it ourselves.
```

The document now states a finding. A reader who was not in the conversation can use it. "We have not tested it ourselves" stays, because it limits how far the reader can trust the finding. The rewrite adds no action, because the source gives none.

## 7. Compression after long work

```text
Facts from the work
The report showed old numbers. The cache kept report results for 24 hours. I shortened
that to 5 minutes. All tests pass. One test failed once from a network timeout and
passed when I ran it again.

Before
Root cause = stale cache. Applied the TTL fix, re-ran suite, green. The earlier flake
is unrelated.

After
The report showed old numbers because the cache kept results for 24 hours. I shortened
that to 5 minutes, and all tests now pass. One test failed once during the work for a
different reason, a network timeout, and passed when I ran it again.
```

"The TTL fix" and "the earlier flake" were labels from the work. The writer did the work, so the writer can say what each label stands for. When you edit someone else's compressed note and cannot tell what a label means, ask.

## 8. A fix that creates the next pattern

```text
Source notes
The tool recommends one action for each overspend and shows what the action saves.

Before
This isn't a reporting tool. It's a decision tool.

First fix, same pattern
Rather than a reporting tool, this is a decision tool.

Second fix
The tool recommends one action for each overspend and shows what the action saves.
```

The first fix keeps the staged contrast and changes its wording. The second fix drops the frame and says what the tool does, from the notes.

## 9. Leave a good sentence alone

```text
Author's sentence
We chose the slower migration because the fast one needed a four-hour outage, and a
four-hour outage in the last week of the quarter would have cost us more goodwill
than the six weeks we saved.

Over-edited
We chose the slower migration. The fast one needed a four-hour outage. That would
have cost us goodwill.
```

The author's sentence is long and correct. Its clauses follow one line of reasoning, and the comparison at the end is the point. The over-edited version loses the comparison and the timing. Do not edit this sentence.
