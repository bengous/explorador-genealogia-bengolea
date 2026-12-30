# Écrire le fichier vous-même

*[← Ouvrir votre arbre](ouvrir-un-arbre.md)*

Un fichier `.genea.json` est un simple texte. On peut l'écrire sur un ordinateur, avec un éditeur de texte.

- [Le plus rapide : partir de l'exemple](#partir-de-lexemple)
- [Comprendre la forme du fichier](#la-forme-du-fichier)
- [Les dates approximatives](#les-dates-approximatives)
- [Tous les champs](#tous-les-champs)
- [Si l'application refuse le fichier](#si-lapplication-refuse-le-fichier)
- [Pourquoi ce format, en plus du GEDCOM](#pourquoi-ce-format-en-plus-du-gedcom)

## Partir de l'exemple

1. Ouvrez [l'exemple, une famille inventée de sept personnes](../examples/example-family.genea.json), puis téléchargez-le avec la flèche vers le bas (« Download raw file »).
2. Ouvrez-le dans un éditeur de texte : Bloc-notes sur Windows, TextEdit sur Mac. Pas dans Word.
3. Remplacez les noms et les dates, puis enregistrez. Le nom du fichier doit toujours finir par `.genea.json`.
4. [Ouvrez-le dans l'application](ouvrir-un-arbre.md#ouvrir-le-fichier).

## La forme du fichier

Le fichier contient deux listes : les **personnes**, puis les **familles** qui les relient. Chaque personne porte un numéro, et les familles citent ces numéros.

![Lucía Campos (p001) et Andrés Rivera (p002) forment la famille f001, dont les enfants sont Elena (p003) et Pablo (p004). Elena et Thomas Martin (p005) forment la famille f002, dont les enfants sont Clara (p006) et Hugo (p007).](../images/family.svg)

Elena figure dans deux familles : enfant dans `f001`, parent dans `f002`. C'est ainsi que les générations s'enchaînent.

Voici un fichier complet, avec deux parents et un enfant :

```json
{
  "v": 2,
  "meta": { "title": "Ma famille" },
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

- `"v": 2` est la version du format. Recopiez-la telle quelle.
- `title` est le titre affiché en haut de l'application.
- Chaque numéro (`id`) ne sert qu'une fois, personnes et familles confondues.
- Seuls `id` et `name` sont obligatoires pour une personne. Donnez aussi l'année de naissance : sans elle, l'application doit l'estimer.
- Quand vous ne savez pas, n'écrivez pas le champ.
- Pour une famille sans enfant, écrivez `"children": []`. Si un seul parent est connu, ne citez que lui.
- Une date s'écrit `1932`, `1932-03` ou `1932-03-14` : année, mois, jour.

**Pour indiquer un décès, remplissez `deathRaw`**, même si vous remplissez déjà `deathDate`. C'est ce texte qui fait savoir à l'application que la personne est décédée :

```json
{ "deathDate": "2011", "deathRaw": "2011" }
```

Sans date connue, `"deathRaw": "oui"` suffit.

## Les dates approximatives

Ajoutez un qualificatif à côté de la date. Pour le décès, les champs s'appellent `deathQualifier` et `deathBounds`.

| Vous savez | Vous écrivez |
|---|---|
| vers 1929 | `"birthDate": "1929", "birthQualifier": "about"` |
| avant 1930 | `"birthDate": "1930", "birthQualifier": "before", "birthBounds": { "min": null, "max": 1930 }` |
| après 1925 | `"birthDate": "1925", "birthQualifier": "after", "birthBounds": { "min": 1925, "max": null }` |
| entre 1960 et 1962 | `"birthDate": "1961", "birthQualifier": "range", "birthBounds": { "min": 1960, "max": 1962 }` |

## Tous les champs

### L'arbre (`meta`)

| Champ | Contenu |
|---|---|
| `title` | Le titre. Obligatoire. |
| `featured` | Un nom de famille à mettre en avant : ses noms s'affichent en priorité. |
| `pivot` | Le numéro de la personne autour de laquelle dessiner tout l'arbre. Sans lui, l'application la choisit. |
| `provenance` | D'où viennent les informations. Texte libre. |

### Une personne (`persons`)

| Champ | Contenu |
|---|---|
| `id` | Son numéro. Obligatoire. |
| `name` | Son nom complet, tel qu'il s'affiche. Obligatoire. |
| `given`, `surname` | Prénom, nom de famille |
| `title` | Titre, comme « Dr. » |
| `sex` | `"F"` ou `"M"` |
| `birthDate`, `deathDate` | Date de naissance, de décès |
| `birthPlace`, `deathPlace` | Lieu de naissance, de décès |
| `birthRaw`, `deathRaw` | Le texte exact de votre source, comme « vers 1929 » |
| `birthQualifier`, `deathQualifier` | `"about"`, `"before"`, `"after"`, `"range"` (entre deux années) ou `"period"` (de telle année à telle année) |
| `birthBounds`, `deathBounds` | Les années limites, `{ "min": …, "max": … }` |
| `uncertain` | Les informations douteuses, par exemple `["birth.date"]` |
| `page` | La page de votre source, en nombre entier |

### Une famille (`families`)

| Champ | Contenu |
|---|---|
| `id` | Son numéro. Obligatoire. |
| `partners` | Les numéros des parents, un ou deux. Obligatoire. |
| `children` | Les numéros des enfants. Obligatoire, même vide. |
| `marriageDate` | Date du mariage |
| `marriageRaw` | Le texte exact de votre source sur le mariage |

L'application refuse un champ qui n'est pas dans ces listes : une faute de frappe se voit donc tout de suite.

## Si l'application refuse le fichier

| Message | Que faire |
|---|---|
| « JSON invalide » | La ponctuation est fausse quelque part. Le plus souvent, il manque une virgule entre deux lignes, il y en a une de trop avant `]` ou `}`, ou les guillemets sont courbes (`“ ”`) au lieu de droits (`"`). |
| « champ inconnu » | Le nom du champ est mal écrit. Respectez les majuscules : `birthDate`, pas `birthdate`. |
| « le champ … est absent » | Ajoutez le champ cité. |
| « l'identifiant … est déjà pris » | Deux personnes ou familles portent le même numéro. |
| « date attendue » | Écrivez l'année d'abord, avec des tirets : `1932-03-14`. |
| « les champs … ne s'accordent pas » | La date et ses limites se contredisent. Reprenez [le tableau des dates](#les-dates-approximatives). |

`dataset.persons[0]` désigne la première personne de la liste, `dataset.persons[1]` la deuxième.

**Une personne apparaît seule, sans lien ?** Son numéro n'est pas écrit pareil dans la famille : l'application ne signale pas un numéro qui n'existe pas.

## Pourquoi ce format, en plus du GEDCOM

Le GEDCOM sert à passer un arbre d'un outil à l'autre. Il est fait pour des logiciels, et se lit mal :

```
0 @I1@ INDI
1 NAME Lucía /Campos/
1 SEX F
1 BIRT
2 DATE 14 MAR 1932
2 PLAC Rosario
```

Le `.genea.json` dit la même chose avec des noms de champs complets. Il garde aussi ce que l'application ne lit pas dans un GEDCOM : ce qui est douteux, la page d'origine et la famille à mettre en avant.

Si un outil sait exporter votre arbre, prenez le GEDCOM.
