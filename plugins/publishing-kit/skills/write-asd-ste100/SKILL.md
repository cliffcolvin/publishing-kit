---
name: write-asd-ste100
description: Write or review documents with ASD-STE100 Simplified Technical English rules only when the user explicitly invokes this skill or requests ASD-STE100 or STE. Do not select it for ordinary clarity, concision, plain-English, or technical-writing requests.
metadata:
  owner: Keenan
---

# Write with ASD-STE100

Apply this skill only to the content the user selects. Explicit use does not change the default style for later work.

ASD-STE100 controls language. It does not prescribe a document template. Preserve the required medium, document structure, and audience.

## Establish the review basis

Use the [official ASD-STE100 standard](https://www.asd-ste100.org/assets/files/ASD-STE100_ISSUE9.pdf). This skill's rule references use Issue 9, dated January 15, 2025. If the user specifies another issue, use that issue. Confirm the current issue on the [official website](https://www.asd-ste100.org/) when currency matters.

The standard includes writing rules and a controlled dictionary. A sentence-length check alone cannot establish compliance. Check vocabulary by meaning, part of speech, and permitted form. Use the official text for uncertain rulings. Do not reconstruct its dictionary from memory or treat an unofficial word list as authoritative.

If a complete dictionary review is unavailable, apply the verified writing rules. Identify the remaining dictionary review in the delivery note. Do not call that result fully compliant or certified.

## Preserve meaning before you shorten

Read the complete source and identify facts, conditions, exclusions, uncertainty, decisions, owners, dates, numbers, and evidence links. Preserve their meaning and strength.

Keep proposals distinct from commitments and observations distinct from conclusions. Do not replace “could” with “will” to simplify a sentence. Never invent an actor to remove passive voice.

If a source phrase has several possible meanings, preserve or flag the ambiguity. Do not silently choose a cause, actor, or condition.

Remove repeated framing and instructions that add no information. Keep qualifications beside the claims they limit. Use a cross-reference for detail only when the document remains usable alone. A reusable prompt must contain the context it needs.

Preserve quotations, code, identifiers, URLs, formulas, and user-required wording. Record any preserved text that falls outside the language review. Do not rewrite evidence and present it as an exact quotation.

## Apply the writing rules

Use these references to guide review; consult the standard for exceptions:

- Vocabulary and technical terms: rules 1.1–1.14.
- Noun groups: rules 2.1–2.2.
- Verb forms and voice: rules 3.1–3.7.
- Sentence construction and lists: rules 4.1–4.5.
- Procedures: rules 5.1–5.5.
- Descriptions and paragraphs: rules 6.1–6.6.
- Safety text, when present: rules 7.1–7.3.
- Punctuation and word counts: rules 8.1–8.7.
- Review: rules 9.1–9.4.

For instructions, use commands and a maximum of 20 words per sentence. Separate actions unless they occur together. Put a necessary condition before its action.

For descriptions, use a maximum of 25 words per sentence. Give each paragraph one topic and no more than six sentences.

Use active voice. Passive voice is permitted in a description when the actor is unknown. Use the infinitive, imperative, simple present, simple past, simple future, and past participles as adjectives, subject to the dictionary. Restrict verb “-ing” forms to permitted technical nouns or their modifiers; approved dictionary words that end in “-ing” are a separate case. Keep articles and complete sentence structure. Do not use contractions to shorten text.

Use one term for each concept. Resolve long noun groups instead of adding arbitrary hyphens. Keep necessary links between sentences. A short sentence must still make its relationship to the next sentence clear. Keep ordinary noun groups to three words. For longer technical names, consult rule 2.2 before changing them. Do not use semicolons. Keep procedural notes informational; move instructions into steps. Preserve safety labels, commands, conditions, and risk explanations.

## Review workflow

1. Establish the source, requested issue, scope, and available terminology evidence.
2. Separate procedures, descriptions, safety instructions, and preserved exact text. A mixed document needs passage-specific review.
3. Revise structure and language without changing actors, conditions, sequence, uncertainty, or technical meaning.
4. Check each word in context against the official dictionary or supported technical terminology. Record unresolved cases rather than guessing.
5. Compare the final text with the source. Report the review basis and any incomplete checks outside the artifact.

For an audit, terminology decisions, or a difficult rewrite, read [references/review-workbook.md](references/review-workbook.md). It includes an evidence ledger and original examples; it does not replace the standard.

## Review terminology and output

For specialist content, record uncertain words separately from candidate technical nouns and technical verbs. Each candidate needs a definition, grammatical role, and basis in the subject field. A domain glossary does not automatically approve every term. Do not classify ordinary business language as technical terminology to evade the dictionary.

Compare the revision with the source for semantic loss. Check sentence and paragraph structure, terminology, references, and calculations. Use section 8 for official word counts; a whitespace count is only a screening aid. Do not use parentheses or quotations to hide long new prose from review.

Return the requested artifact in its established format. For a review, report material edits, preserved exceptions, and remaining checks. Report word reduction when useful. Do not add a style report inside every document.

For ordinary narrative writing, use the author's normal voice workflow. If `write-plain-english` is installed and the user invokes both skills, apply STE to the requested passages and preserve voice wherever the language rules permit. Do not change another skill or make STE the default for later work.
