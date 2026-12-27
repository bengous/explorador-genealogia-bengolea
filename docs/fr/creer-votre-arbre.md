# Créer votre arbre

*[← Ouvrir votre arbre](ouvrir-un-arbre.md)*

L'application affiche un arbre, elle ne sert pas à le saisir. Trois façons de le créer :

- [Le saisir sur Geneanet](#sur-geneanet)
- [Confier vos notes de famille à une IA](#avec-une-ia)
- [Écrire le fichier à la main](#à-la-main)

## Sur Geneanet

Geneanet s'utilise en ligne, dans le navigateur. C'est gratuit, sans limite de personnes.

1. [Créez un arbre sur Geneanet](https://www.geneanet.org/creer-votre-arbre/).
2. [Exportez-le depuis Geneanet](exporter-votre-arbre.md#geneanet).

**Notez l'année de naissance de chacun, même approximative.** C'est elle qui place les personnes dans le dessin.

## Avec une IA

Il vous faut un agent IA capable d'ouvrir un lien, de créer des fichiers et de lancer un petit programme. Une simple conversation ne suffit pas toujours. Nous avons essayé ces étapes avec Claude Code.

1. Rassemblez vos notes dans un fichier texte, même en désordre, même en plusieurs langues.
2. Donnez ce fichier à votre agent, avec ce message :

   ```text
   Utilise le skill de généalogie qui se trouve ici :
   https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy
   Fais l'arbre de ma famille à partir de mes notes.
   ```

3. L'agent vous rend un fichier `.genea.json`, un second fichier qui dit d'où vient chaque information, et des questions. [Ouvrez le `.genea.json` dans l'application](ouvrir-un-arbre.md#ouvrir-le-fichier).
4. Répondez à ses questions, puis demandez-lui de compléter l'arbre.

Le [skill de généalogie](https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy) est un mode d'emploi pour l'IA : il lui demande de ne rien inventer et de vérifier l'arbre. Une IA peut quand même se tromper : relisez les liens de parenté et les dates.

Vos notes sont lues par le service d'IA que vous utilisez.

## À la main

Pour une petite famille, vous pouvez aussi [écrire le fichier vous-même](ecrire-le-fichier.md).
