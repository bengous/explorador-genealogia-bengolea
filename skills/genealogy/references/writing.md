# From notes to a tree

1. [Keep the material as text](#1-keep-the-material-as-text)
2. [List who is there](#2-list-who-is-there)
3. [Write the persons](#3-write-the-persons)
4. [Write the families](#4-write-the-families)
5. [Write the companion file](#5-write-the-companion-file)
6. [Check](#6-check)

## 1. Keep the material as text

The checker compares the tree with a text file. If the notes are a photo, a PDF or a message,
transcribe them first, word for word, mistakes included, `▓` for each illegible character. Never
correct the notes file afterwards to please the checker.

## 2. List who is there

Before any JSON, list every person mentioned, with the lines that mention them. This is where trees go wrong:

- **One name, two people.** A grandson often carries his grandfather's name. Dates, spouse and
  parents tell them apart; when they do not, keep two persons and report it.
- **Whose words.** "Grandfather" is the narrator's, "your cousin" the addressee's. Settle who speaks to
  whom in each document before turning a kinship word into a link; when two do not fit, report it.
- **Two names, one person.** A nickname, a married name, a spelling. Merge only when the notes
  link them ("Pepe, that is, José") or give both the same parents, spouse or children. The nickname
  stays in the name, in quotes, where the search finds it: `María Luisa "Pocha"`.
- **Someone without a name.** "His first wife", "a brother who died young": when a
  link is certain, create the person, named in the words of the notes (`"name": "su primera mujer"`),
  with `name.raw` in `uncertain`, as for a name that is only `▓`. "They had several children" creates nobody.

## 3. Write the persons

For each fact, copy the words first (`birthRaw`, `deathRaw`), then derive the fields from the words.

| The notes | The tree |
|---|---|
| Exact date | `birthDate`, at the precision given: a year stays a year |
| "around", "vers", "hacia", "c." | `about` |
| "I think 1923", "1923?" | `about`, and `birth.date` in `uncertain` |
| "in the twenties" | `range`, 1920 to 1929 |
| "died at 72 in 1950" | Born 1877 or 1878: `range` 1877 to 1878, the words in `birthRaw`; report it as worked out |
| "1935 or 36?" | `range`, 1935 to 1936, and `birth.date` in `uncertain` |
| "31/09/1909", a day that does not exist | The part that can be right, here the year; `birth.date` in `uncertain`; report it |
| "19▓3" | No date. The words in `birthRaw`, `birth.date` in `uncertain` |
| 1921 in one place, 1923 in another, or an order of birth that denies the date | No date. `"birthRaw": "born in 1921 … b. 1923"`, `birth.date` in `uncertain`; report both |
| "03/04/1921" | Day first in French or Spanish notes; report it as read that way. When nothing tells the order, the year only |
| "del 87", "antes del 900" | The full year when the rest of the notes leaves one century possible; report it |
| "before the war", "the year of the flood" | No date. The words in `birthRaw`, `birth.date` in `uncertain`; ask which year |
| Dead, no date | `deathRaw` alone |
| Baptised, buried | Not a birth, not a death: companion file. A birth may be `before` the baptism, if you report it |

- `name` is the fullest form the notes give. Fill `given` and `surname` only when the notes make
  the split plain. A Spanish name often carries two surnames: both go in `surname`.
- A surname the notes do not give to a child is not given to the child, however obvious. Many
  persons may end up with a first name alone: make it the first question ("do the children all
  carry Ferreyra?"), since one answer completes them all.
- `sex` comes from a word (son, *hija*, *née*, widow) or a first name that leaves no doubt. Otherwise omit it.
- `…` joins two passages in one Raw field. Nothing else may be added to a quotation.
- A doubt about a value that is kept, or the reason one is missing, is a path in `uncertain`.

## 4. Write the families

One family per couple, or per known parent. For each child, ask which words name each parent. "The
children" after two marriages may belong to either, and a child born before the marriage may have
another father: put them in a family with the certain parent alone, and ask. That one child is named
beside the first wife does not give the others to the second. A likely parent goes in the question,
not in the tree.
A relation the notes leave open ("a cousin of my mother") is not turned into parents and
children: the person stays without a link, and the companion file quotes the words. Someone who may
not be of the family at all, a namesake on a passenger list, goes in the companion file only.

A marriage takes a date the notes give plainly, a year alone included, and no qualifier. For "around 1950", write the words in `marriageRaw` and no `marriageDate`.

## 5. Write the companion file

`<tree name>.sources.md`, beside the tree and in the language of the person. The format holds one
quotation per event and nothing about where it came from: this file keeps the rest.

- **Sources**: each document or witness, whose hand, when, if known.
- **Contradictions**: both readings, quoted, and what the tree shows meanwhile.
- **Worked out**: each value that was calculated, and from which words.
- **Illegible or doubtful**: the passage, and which person it concerns.
- **Not in the tree**: occupations, moves, stories, people who may not be of the family, quoted.
- **Questions**: what to ask, and whom, most useful first.

## 6. Check

Run the checker with `--notes`, `--sources` and `--tell` as `SKILL.md` says. A message never licenses a
correction the notes do not support. If they really say that a son was born before his father,
one of the facts is wrong and you cannot know which: keep the one another passage confirms, leave out the other, or both when none is confirmed. Keep the words
of what you left out in the Raw field, mark its path `uncertain`, and report it.
