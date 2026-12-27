# Open your tree

*[Français](../fr/ouvrir-un-arbre.md) · [Español](../es-AR/abrir-un-arbol.md)*

You need a file that contains your tree. The application reads two kinds:

| The file name ends in | What it is |
|---|---|
| `.ged` | A **GEDCOM** file, the format genealogy sites and programs share. This is almost always the one you need. |
| `.genea.json` | This application's own format, made to be written by hand. |

## Where is your tree?

- **On Geneanet** → [get it from Geneanet](export-your-tree.md#geneanet)
- **On another website or in a program** → [export a GEDCOM file](export-your-tree.md#from-another-tool)
- **In family notes** → [give them to an AI](create-your-tree.md#with-an-ai)
- **Nowhere yet** → [create it for free](create-your-tree.md)
- **You want to write the file yourself** → [write a `.genea.json` file](write-the-file.md)

## Open the file

1. Go to [the application](https://bengous.github.io/explorador-genealogia-bengolea/?lang=en).
2. Tap the folder, next to the name of the tree.
3. Choose your file. On a computer, you can also drag it onto the page.

![A tree of seven people open in the application. At the top, next to its name, the “Open another tree” button.](../images/app-en.png)

Each person stands at the height of their year of birth, the oldest at the top.

## The file does not open

| What happens | What to do |
|---|---|
| The file name ends in `.zip` | Your tree is inside. Unzip it: tap it in Files on iPhone, double-click it on Mac, right-click it and choose “Extract All” on Windows. Then open the `.ged` file that comes out. |
| “not a family tree” | The file is of another kind: a PDF, a picture, a spreadsheet, or a program's own backup. Export again and choose **GEDCOM**. |
| “numbered lines, but no “0 HEAD” header” | The start of the file is missing. Export it again. |
| A message about a file you wrote | [The error messages, one by one](write-the-file.md#if-the-application-refuses-the-file) |
