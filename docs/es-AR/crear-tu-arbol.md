# Crear tu árbol

*[← Abrir tu árbol](abrir-un-arbol.md)*

La aplicación muestra un árbol, no sirve para cargarlo. Hay tres maneras de crearlo:

- [Cargarlo en Geneanet](#en-geneanet)
- [Darle tus notas de familia a una IA](#con-una-ia)
- [Escribir el archivo a mano](#a-mano)

## En Geneanet

Geneanet se usa en línea, en el navegador. Es gratis, sin límite de personas.

1. [Creá un árbol en Geneanet](https://es.geneanet.org/crear-su-arbol/).
2. [Exportalo desde Geneanet](exportar-tu-arbol.md#geneanet).

**Anotá el año de nacimiento de cada uno, aunque sea aproximado.** Es lo que ubica a las personas en el dibujo.

## Con una IA

Necesitás un agente de IA que pueda abrir un enlace, crear archivos y ejecutar un programa chico. Un simple chat no siempre alcanza. Probamos estos pasos con Claude Code.

1. Juntá tus notas en un archivo de texto, aunque estén desordenadas o en varios idiomas.
2. Dale ese archivo a tu agente, con este mensaje:

   ```text
   Usá el skill de genealogía que está acá:
   https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy
   Armá el árbol de mi familia a partir de mis notas.
   ```

3. El agente te da un archivo `.genea.json`, otro archivo que dice de dónde sale cada dato, y algunas preguntas. [Abrí el `.genea.json` en la aplicación](abrir-un-arbol.md#abrir-el-archivo).
4. Respondé sus preguntas y pedile que complete el árbol.

El [skill de genealogía](https://github.com/bengous/explorador-genealogia-bengolea/tree/main/skills/genealogy) es un instructivo para la IA: le pide que no invente nada y que verifique el árbol. Igual, una IA se puede equivocar: revisá los parentescos y las fechas.

El servicio de IA que uses lee tus notas.

## A mano

Para una familia chica, también podés [escribir el archivo vos](escribir-el-archivo.md).
