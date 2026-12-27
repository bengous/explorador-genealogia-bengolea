# Create your tree

*[← Open your tree](open-a-tree.md)*

The application displays a tree; it is not where you enter one. Three ways to create it:

- [Enter it on Geneanet](#on-geneanet)
- [Give your family notes to an AI](#with-an-ai)
- [Write the file by hand](#by-hand)

## On Geneanet

Geneanet works online, in your browser. It is free, with no limit on the number of people.

1. [Create a tree on Geneanet](https://en.geneanet.org/create-your-family-tree/).
2. [Export it from Geneanet](export-your-tree.md#geneanet).

**Enter everyone's year of birth, even an approximate one.** It is what places people in the drawing.

## With an AI

You need an AI agent that can open a link, create files and run a small program. A plain chat is not always enough. We tried these steps with Claude Code.

1. Gather your notes in a text file, however messy, in one language or several.
2. Give that file to your agent, with this message:

   ```text
   Use the genealogy skill found here:
   https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy
   Build my family tree from my notes.
   ```

3. The agent gives you a `.genea.json` file, a second file saying where each fact comes from, and some questions. [Open the `.genea.json` in the application](open-a-tree.md#open-the-file).
4. Answer its questions, then ask it to complete the tree.

The [genealogy skill](https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy) is a set of instructions for the AI: it tells it to invent nothing and to check the tree. An AI can still get things wrong: read over the family links and the dates.

Your notes are read by the AI service you use.

## By hand

For a small family, you can also [write the file yourself](write-the-file.md).
