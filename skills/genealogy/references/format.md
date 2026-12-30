# The `.genea.json` format

A JSON file, UTF-8, closed: a field that is not listed here is refused. Leave out a field you
have no value for; never write `null` or `""`.

```json
{
  "v": 2,
  "meta": { "title": "Campos Rivera" },
  "dataset": {
    "persons": [
      { "id": "p001", "name": "Lucía Campos", "sex": "F", "birthDate": "1932-03-14", "birthRaw": "nació el 14 de marzo de 1932" },
      { "id": "p002", "name": "Andrés Rivera", "sex": "M", "deathRaw": "ya falleció" },
      { "id": "p003", "name": "Elena" }
    ],
    "families": [{ "id": "f001", "partners": ["p001", "p002"], "children": ["p003"] }]
  }
}
```

A family is what links persons: a couple, their children, or both. Someone is a child in one
family and a partner in another; two marriages are two families.

## `meta`

| Field | Value | Meaning |
|---|---|---|
| `title` | **required**, text | Name of the tree, shown at the top of the application. |
| `featured` | text | A surname to put forward: its bearers are labelled first. |
| `pivot` | text | Id of the person the whole tree is drawn around. Leave out unless asked: the application picks one. |
| `provenance` | text | Where the tree comes from: whose notes, which documents. |

## `dataset.persons[]`

| Field | Value | Meaning |
|---|---|---|
| `id` | **required**, text | `p001`, `p002`… Unique across persons and families, never renumbered. |
| `name` | **required**, text | Full name as the notes write it. |
| `given` | text | Given names. |
| `surname` | text | Surname. |
| `title` | text | Title, such as "Dr.". |
| `sex` | `"M"` or `"F"` | Omit when the notes do not settle it. |
| `birthDate` | `YYYY`, `YYYY-MM` or `YYYY-MM-DD` | What the notes give, at the precision they give it. |
| `birthQualifier` | `"about"`, `"before"`, `"after"`, `"range"`, `"period"` | Omit for an exact date. |
| `birthBounds` | `{ min, max }`, years or `null` | The years the qualifier needs; see Loose dates. |
| `birthPlace` | text | Place, as the notes name it. |
| `birthRaw` | text | The words of the notes, copied exactly. |
| `deathDate` | `YYYY`, `YYYY-MM` or `YYYY-MM-DD` | As `birthDate`. |
| `deathQualifier` | `"about"`, `"before"`, `"after"`, `"range"`, `"period"` | As `birthQualifier`. |
| `deathBounds` | `{ min, max }`, years or `null` | As `birthBounds`. |
| `deathPlace` | text | As `birthPlace`. |
| `deathRaw` | text | The words of the notes. **It is what says the person is dead**: fill it for anyone the notes say died, dated or not. |
| `uncertain` | list of texts | Paths of the fields in doubt, among `name.raw`, `name.given`, `name.surname`, `sex`, `birth`, `birth.raw`, `birth.date`, `birth.place`, `death`, `death.raw`, `death.date`, `death.place`. |
| `page` | whole number | Page of the document the person was read on. |
| `sources` | list | Leave out: what each fact rests on goes in the companion file. |
| `errata` | list | Leave out, as `sources`. |

## `dataset.families[]`

| Field | Value | Meaning |
|---|---|---|
| `id` | **required**, text | `f001`, `f002`… |
| `partners` | **required**, list of texts | One or two person ids. One when the other parent is unknown. |
| `marriageDate` | `YYYY`, `YYYY-MM` or `YYYY-MM-DD` | A date the notes give plainly, a year alone included: a marriage takes no qualifier. |
| `marriageRaw` | text | The words of the notes, place included: a marriage has no place field. |
| `children` | **required**, list of texts | Person ids, `[]` when there are none. |

## Loose dates

The death fields follow the same pattern as the birth fields.

| The notes say | Write |
|---|---|
| around 1929 | `"birthDate": "1929", "birthQualifier": "about"` |
| before 1930 | `"birthDate": "1930", "birthQualifier": "before", "birthBounds": { "min": null, "max": 1930 }` |
| after 1925 | `"birthDate": "1925", "birthQualifier": "after", "birthBounds": { "min": 1925, "max": null }` |
| between 1960 and 1962 | `"birthDate": "1961", "birthQualifier": "range", "birthBounds": { "min": 1960, "max": 1962 }` |

With `range`, the date is a year near the middle: it only places the person in the drawing. With `before`
and `after`, it repeats the bound.

## What the format cannot hold

No field exists for a free note, an occupation, a residence, a marriage place
or a loose or doubtful marriage. Keep those in the companion file, never in a field meant for something else.
