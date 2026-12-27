---
name: genealogy
description: Turns family notes, letters, transcribed interviews or records into a checked family tree file (.genea.json) that opens in the Explorador Genealogía Bengolea web application, and checks or extends an existing .genea.json or GEDCOM tree. Use when someone wants to build, complete, correct or verify a family tree or genealogy from their own material, in any language.
---

# Genealogy

The output is a tree a family will believe. An invented date is worse than a missing one: nobody
will notice it. So every fact comes from the material, in its words, and what is in doubt is said.

## Which part to open

| The request | Read |
|---|---|
| Notes, letters, an interview, records → a tree | [references/writing.md](references/writing.md), then [references/format.md](references/format.md) |
| New facts for an existing `.genea.json` | The same two; keep every existing id |
| "Is this file right?", for a `.genea.json` or `.ged` | [Check](#check) below is enough |
| What a field means, how to write a loose date | [references/format.md](references/format.md) |

## Never guess

- A fact the material does not state does not enter the tree: no surname passed on by custom, no
  country added to a town, no first name guessed from an initial.
- Illegible characters are written `▓`, one per character as far as can be told.
- Two readings that contradict each other are both reported. The person who asked decides, not you.
- Two people with the same name stay two people until the material shows they are one.

## Check

`scripts/check-tree.mjs` opens the file with the application's own reader, then looks for the
impossible and the unlikely. Run it, do not read it. It needs Node or Bun, no installation and no network:

```bash
node scripts/check-tree.mjs family.genea.json --notes notes.txt --sources family.sources.md --tell
```

The script sits in this skill's folder: give its full path from anywhere else. `--notes`, repeatable, takes the material as text and
finds each quotation, name and place in it. `--sources` is the companion file `writing.md`
describes. `--tell` prints the tree one line per person.

1. Run it, correct, run it again until there is no error and every warning left is explained.
2. Read each `--tell` line against the material: parents, spouse, children, dates. The script
   cannot see a child given to the wrong mother.

Without Node or Bun, say that the file was not checked.

## Hand over

Give the person, in their language:

- the `.genea.json` file, to open at https://bengous.github.io/explorador-genealogia-bengolea/ with
  the folder button beside the title;
- the companion file `writing.md` describes: sources, contradictions, what was left out;
- in the message itself, the few questions whose answers would settle the most, shortest first.
  Say what you worked out rather than read, and what you left without a date or a surname.
