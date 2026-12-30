# Write the file yourself

*[← Open your tree](open-a-tree.md)*

A `.genea.json` file is plain text. You can write it on a computer, in a text editor.

- [The quickest way: start from the example](#start-from-the-example)
- [Understand the shape of the file](#the-shape-of-the-file)
- [Approximate dates](#approximate-dates)
- [All the fields](#all-the-fields)
- [If the application refuses the file](#if-the-application-refuses-the-file)
- [Why this format, as well as GEDCOM](#why-this-format-as-well-as-gedcom)

## Start from the example

1. Open [the example, an invented family of seven](../examples/example-family.genea.json), then download it with the down arrow (“Download raw file”).
2. Open it in a text editor: Notepad on Windows, TextEdit on Mac. Not in Word.
3. Replace the names and dates, then save. The file name must still end in `.genea.json`.
4. [Open it in the application](open-a-tree.md#open-the-file).

## The shape of the file

The file contains two lists: the **people**, then the **families** that link them. Each person has a number, and families refer to those numbers.

![Lucía Campos (p001) and Andrés Rivera (p002) form family f001, whose children are Elena (p003) and Pablo (p004). Elena and Thomas Martin (p005) form family f002, whose children are Clara (p006) and Hugo (p007).](../images/family.svg)

Elena is in two families: a child in `f001`, a parent in `f002`. That is how generations link up.

Here is a complete file, with two parents and one child:

```json
{
  "v": 2,
  "meta": { "title": "My family" },
  "dataset": {
    "persons": [
      { "id": "p001", "name": "Lucía Campos", "sex": "F", "birthDate": "1932-03-14" },
      { "id": "p002", "name": "Andrés Rivera", "sex": "M", "birthDate": "1929" },
      { "id": "p003", "name": "Elena Rivera", "sex": "F", "birthDate": "1957" }
    ],
    "families": [
      { "id": "f001", "partners": ["p001", "p002"], "children": ["p003"] }
    ]
  }
}
```

- `"v": 2` is the version of the format. Copy it as it is.
- `title` is the title shown at the top of the application.
- Each number (`id`) is used only once, across people and families.
- Only `id` and `name` are required for a person. Give the year of birth too: without it, the application has to estimate it.
- When you do not know something, leave the field out.
- For a family with no children, write `"children": []`. If only one parent is known, list only that one.
- A date is written `1932`, `1932-03` or `1932-03-14`: year, month, day.

**To record a death, fill in `deathRaw`**, even if you also fill in `deathDate`. It is the text that tells the application the person has died:

```json
{ "deathDate": "2011", "deathRaw": "2011" }
```

If you do not know the date, `"deathRaw": "yes"` is enough.

## Approximate dates

Add a qualifier next to the date. For a death, the fields are `deathQualifier` and `deathBounds`.

| You know | You write |
|---|---|
| about 1929 | `"birthDate": "1929", "birthQualifier": "about"` |
| before 1930 | `"birthDate": "1930", "birthQualifier": "before", "birthBounds": { "min": null, "max": 1930 }` |
| after 1925 | `"birthDate": "1925", "birthQualifier": "after", "birthBounds": { "min": 1925, "max": null }` |
| between 1960 and 1962 | `"birthDate": "1961", "birthQualifier": "range", "birthBounds": { "min": 1960, "max": 1962 }` |

## All the fields

### The tree (`meta`)

| Field | Content |
|---|---|
| `title` | The title. Required. |
| `featured` | A surname to put forward: its names are shown first. |
| `pivot` | The id of the person the whole tree is drawn around. Without it, the application picks one. |
| `provenance` | Where the information comes from. Free text. |

### A person (`persons`)

| Field | Content |
|---|---|
| `id` | Their number. Required. |
| `name` | Their full name, as displayed. Required. |
| `given`, `surname` | Given name, surname |
| `title` | A title, such as “Dr.” |
| `sex` | `"F"` or `"M"` |
| `birthDate`, `deathDate` | Date of birth, of death |
| `birthPlace`, `deathPlace` | Place of birth, of death |
| `birthRaw`, `deathRaw` | The exact text of your source, such as “about 1929” |
| `birthQualifier`, `deathQualifier` | `"about"`, `"before"`, `"after"`, `"range"` (between two years) or `"period"` (from one year to another) |
| `birthBounds`, `deathBounds` | The years it lies between, `{ "min": …, "max": … }` |
| `uncertain` | What is doubtful, for example `["birth.date"]` |
| `page` | The page of your source, a whole number |

### A family (`families`)

| Field | Content |
|---|---|
| `id` | Its number. Required. |
| `partners` | The parents' numbers, one or two. Required. |
| `children` | The children's numbers. Required, even if empty. |
| `marriageDate` | Date of the marriage |
| `marriageRaw` | The exact text of your source about the marriage |

The application refuses a field that is not in these lists, so a typing mistake shows at once.

## If the application refuses the file

| Message | What to do |
|---|---|
| “invalid JSON” | There is a punctuation mistake. Most often a comma is missing between two lines, there is one too many before `]` or `}`, or the quotation marks are curly (`“ ”`) instead of straight (`"`). |
| “unknown field” | The field name is misspelt. Mind the capitals: `birthDate`, not `birthdate`. |
| “the field … is missing” | Add the field it names. |
| “the identifier … is already taken” | Two people or families have the same number. |
| “a date was expected” | Write the year first, with hyphens: `1932-03-14`. |
| “the fields … do not agree” | The date and its bounds contradict each other. Check [the table of dates](#approximate-dates). |

`dataset.persons[0]` is the first person in the list, `dataset.persons[1]` the second.

**Someone appears alone, with no link?** Their number is not written the same way in the family: the application does not report a number that does not exist.

## Why this format, as well as GEDCOM

GEDCOM is for moving a tree from one tool to another. It is made for programs, and is hard to read:

```
0 @I1@ INDI
1 NAME Lucía /Campos/
1 SEX F
1 BIRT
2 DATE 14 MAR 1932
2 PLAC Rosario
```

`.genea.json` says the same thing with field names written in full. It also keeps what the application does not read in a GEDCOM: what is doubtful, the page it came from, and the family to put forward.

If a tool can export your tree, use GEDCOM.
