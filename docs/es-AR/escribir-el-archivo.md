# Escribir el archivo vos

*[← Abrir tu árbol](abrir-un-arbol.md)*

Un archivo `.genea.json` es texto simple. Se puede escribir en una computadora, con un editor de texto.

- [Lo más rápido: partir del ejemplo](#partir-del-ejemplo)
- [Entender la forma del archivo](#la-forma-del-archivo)
- [Las fechas aproximadas](#las-fechas-aproximadas)
- [Todos los campos](#todos-los-campos)
- [Si la aplicación rechaza el archivo](#si-la-aplicación-rechaza-el-archivo)
- [Por qué este formato, además de GEDCOM](#por-qué-este-formato-además-de-gedcom)

## Partir del ejemplo

1. Abrí [el ejemplo, una familia inventada de siete personas](../examples/example-family.genea.json), y descargalo con la flecha hacia abajo («Download raw file»).
2. Abrilo en un editor de texto: Bloc de notas en Windows, TextEdit en Mac. No en Word.
3. Cambiá los nombres y las fechas, y guardá. El nombre del archivo siempre tiene que terminar en `.genea.json`.
4. [Abrilo en la aplicación](abrir-un-arbol.md#abrir-el-archivo).

## La forma del archivo

El archivo tiene dos listas: las **personas** y las **familias** que las unen. Cada persona lleva un número, y las familias citan esos números.

![Lucía Campos (p001) y Andrés Rivera (p002) forman la familia f001, cuyos hijos son Elena (p003) y Pablo (p004). Elena y Thomas Martin (p005) forman la familia f002, cuyos hijos son Clara (p006) y Hugo (p007).](../images/family.svg)

Elena está en dos familias: como hija en `f001` y como madre en `f002`. Así se encadenan las generaciones.

Este es un archivo completo, con dos padres y una hija:

```json
{
  "v": 2,
  "meta": { "title": "Mi familia" },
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

- `"v": 2` es la versión del formato. Copialo tal cual.
- `title` es el título que aparece arriba en la aplicación.
- Cada número (`id`) se usa una sola vez, entre personas y familias.
- Para una persona solo son obligatorios `id` y `name`. Poné también el año de nacimiento: sin él, la aplicación tiene que estimarlo.
- Si no sabés algo, no escribas el campo.
- Para una familia sin hijos, escribí `"children": []`. Si se conoce a uno solo de los padres, citá solo a ese.
- Una fecha se escribe `1932`, `1932-03` o `1932-03-14`: año, mes, día.

**Para indicar una muerte, completá `deathRaw`**, aunque ya completes `deathDate`. Es el texto que le dice a la aplicación que la persona murió:

```json
{ "deathDate": "2011", "deathRaw": "2011" }
```

Si no sabés la fecha, alcanza con `"deathRaw": "sí"`.

## Las fechas aproximadas

Agregá un calificador al lado de la fecha. Para la muerte, los campos se llaman `deathQualifier` y `deathBounds`.

| Sabés | Escribís |
|---|---|
| hacia 1929 | `"birthDate": "1929", "birthQualifier": "about"` |
| antes de 1930 | `"birthDate": "1930", "birthQualifier": "before", "birthBounds": { "min": null, "max": 1930 }` |
| después de 1925 | `"birthDate": "1925", "birthQualifier": "after", "birthBounds": { "min": 1925, "max": null }` |
| entre 1960 y 1962 | `"birthDate": "1961", "birthQualifier": "range", "birthBounds": { "min": 1960, "max": 1962 }` |

## Todos los campos

### El árbol (`meta`)

| Campo | Contenido |
|---|---|
| `title` | El título. Obligatorio. |
| `featured` | Un apellido para destacar: sus nombres se muestran con prioridad. |
| `pivot` | El número de la persona alrededor de la cual se dibuja todo el árbol. Sin él, la aplicación la elige. |
| `provenance` | De dónde viene la información. Texto libre. |

### Una persona (`persons`)

| Campo | Contenido |
|---|---|
| `id` | Su número. Obligatorio. |
| `name` | Su nombre completo, como se muestra. Obligatorio. |
| `given`, `surname` | Nombre, apellido |
| `title` | Título, como «Dr.» |
| `sex` | `"F"` o `"M"` |
| `birthDate`, `deathDate` | Fecha de nacimiento, de muerte |
| `birthPlace`, `deathPlace` | Lugar de nacimiento, de muerte |
| `birthRaw`, `deathRaw` | El texto exacto de tu fuente, como «hacia 1929» |
| `birthQualifier`, `deathQualifier` | `"about"`, `"before"`, `"after"`, `"range"` (entre dos años) o `"period"` (de un año a otro) |
| `birthBounds`, `deathBounds` | Los años límite, `{ "min": …, "max": … }` |
| `uncertain` | Los datos dudosos, por ejemplo `["birth.date"]` |
| `page` | La página de tu fuente, en número entero |

### Una familia (`families`)

| Campo | Contenido |
|---|---|
| `id` | Su número. Obligatorio. |
| `partners` | Los números de los padres, uno o dos. Obligatorio. |
| `children` | Los números de los hijos. Obligatorio, aunque esté vacío. |
| `marriageDate` | Fecha del casamiento |
| `marriageRaw` | El texto exacto de tu fuente sobre el casamiento |

La aplicación rechaza un campo que no esté en estas listas: así un error de tipeo se nota enseguida.

## Si la aplicación rechaza el archivo

| Mensaje | Qué hacer |
|---|---|
| «JSON inválido» | Hay un error de puntuación. Lo más común: falta una coma entre dos líneas, sobra una antes de `]` o `}`, o las comillas son curvas (`“ ”`) en vez de rectas (`"`). |
| «campo desconocido» | El nombre del campo está mal escrito. Respetá las mayúsculas: `birthDate`, no `birthdate`. |
| «falta el campo…» | Agregá el campo citado. |
| «el identificador … ya está en uso» | Dos personas o familias llevan el mismo número. |
| «se esperaba una fecha» | Escribí primero el año, con guiones: `1932-03-14`. |
| «los campos … no concuerdan» | La fecha y sus límites se contradicen. Mirá [la tabla de fechas](#las-fechas-aproximadas). |

`dataset.persons[0]` es la primera persona de la lista, `dataset.persons[1]` la segunda.

**¿Una persona aparece sola, sin vínculo?** Su número no está escrito igual en la familia: la aplicación no avisa cuando un número no existe.

## Por qué este formato, además de GEDCOM

GEDCOM sirve para pasar un árbol de una herramienta a otra. Está hecho para programas, y cuesta leerlo:

```
0 @I1@ INDI
1 NAME Lucía /Campos/
1 SEX F
1 BIRT
2 DATE 14 MAR 1932
2 PLAC Rosario
```

El `.genea.json` dice lo mismo con nombres de campos completos. También guarda lo que la aplicación no lee en un GEDCOM: lo dudoso, la página de origen y la familia para destacar.

Si una herramienta puede exportar tu árbol, usá GEDCOM.
