# MerciPlay

Aprende francés jugando, en español y desde cero hasta el **B2**. Lecciones cortas, conversaciones
reales, la gramática justa en cada línea, historias, rachas diarias y un cuaderno de sellos. Se
instala como app desde el navegador y funciona sin conexión.

La ruta es un plano de metro de París: cada nivel del MCER es una **zona** (A1, A2, B1, B2), cada
unidad una **línea** numerada con el color de una línea real (1, 2, 3…) y cada lección una
**estación** (1·01, 1·02…). Al terminar, un billete *Validé* (o *Sans faute* si no hubo fallos).

**Ahora mismo:** zona A1 con 4 líneas · 20 estaciones · 57 frases · 2 historias · 6 curiosidades ·
31 fiestas y temas del calendario francés · 40 expresiones del día.

```bash
npm install
npm run dev      # http://localhost:5174 (también desde el móvil en la misma red)
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve el build para probarlo |
| `npm run typecheck` | Comprueba los tipos |
| `npm run verify` | **Valida el contenido y simula un recorrido completo** |
| `npm run icons` | Regenera los iconos PNG |

Cada `push` a `main` comprueba tipos, ejecuta `verify`, compila y publica en GitHub Pages
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)).

## La ruta

| Línea | | Situación | Gramática de la guía |
|---|---|---|---|
| 1 | *Bonjour !* | Saludar, preguntar qué tal, gracias y perdón, despedirse | tu / vous, *bonjour* / *bonsoir*, letras mudas, puntuación |
| 2 | *Je m’appelle…* | Nombre, origen, idiomas, a qué te dedicas | *être*, verbos en -er, elisión, masculino y femenino, preguntas |
| 3 | *Au café* | Pedir, preguntar el precio, pagar | artículos, partitivo, *ne… pas*, pedir con educación, *avoir faim* |
| 4 | *Ma famille* | Familia, edades, descripciones | *avoir*, posesivos, números, concordancia del adjetivo |

Cada línea tiene 4 lecciones y una **conversación** final, y una **guía** con lo que trabaja
(«Lo que trabaja esta línea») y la gramática con ejemplos que se pueden escuchar.

Quien ya sabe algo puede **saltar una línea con un examen**: 12 preguntas, con 2 fallos como mucho.
Sus frases entran en el repaso repartidas en los días siguientes.

### Hoja de ruta

| Zona | Qué falta | Gramática prevista |
|---|---|---|
| **A1** | Rutina y horas, la ciudad, compras, el tiempo libre | presente de los verbos frecuentes, *aller* / *faire*, futuro próximo, preguntas |
| **A2** | Viajes, salud, vivienda, recuerdos, planes | *passé composé* (con *avoir* y *être*), *imparfait*, futuro simple, COD / COI, *y* / *en*, comparativos |
| **B1** | Trabajo, opiniones, noticias, problemas y quejas | subjuntivo presente, condicional, *plus-que-parfait*, relativos (*qui, que, dont, où*), estilo indirecto, conectores |
| **B2** | Debate, argumentación, textos formales, preparación del DELF | voz pasiva, gerundio, concordancia de tiempos, cartas formales, matices y registro, comprensión de textos largos |

## Cómo se escriben las frases

El texto de cada línea está en `src/data/units/uN.text.ts` (se descarga aparte) y el esqueleto
(lecciones, color, nivel) en `src/data/units/uN.ts`. Cada frase es una ficha por palabra:

```ts
P('u3-jevoudrais', 'Je {voudrais|voudrait|voudrons} un café , s’il_vous_plaît .', 'Quisiera un café, por favor', 'Nota que se ve al presentarla', ['otra forma que también vale'])
```

- Las palabras y los signos van separados por espacios; `_` es un espacio dentro de una ficha.
- `{correcta|incorrecta1|incorrecta2}` marca un **hueco** con opciones incorrectas escritas a mano,
  para que nunca haya dos respuestas válidas.
- El último argumento (`accept`) son otras formas que valen al escribir.
- En las historias, `palabra=significado` da el significado al tocar la palabra.
- La tipografía francesa (espacio fino antes de `? ! : ;`) la pone la app; no se escribe a mano.

Al escribir se aceptan las mayúsculas, los apóstrofos rectos o tipográficos y la puntuación de
cualquier forma. Si solo fallan las tildes, se da por buena pero se avisa: «Ojo con las tildes».

## Voz

Se usa la voz francesa del propio dispositivo (Web Speech API, `fr-FR`), con una voz femenina y una
masculina si las hay. Si no suena en francés, **Perfil → Voz** explica cómo instalarla en Android y
en iPhone. El reconocimiento de voz (ejercicios de hablar) también es `fr-FR` y no tiene en cuenta
las tildes.

## Lo que comprueba `npm run verify`

- Ids y traducciones únicas, huecos bien formados y frases que solo usan lo ya enseñado.
- Genera cada lección, repaso, desafío y examen con 40 semillas y comprueba que cada ejercicio
  tiene una única solución (ningún hueco ni ficha forma otra frase del curso).
- Toda palabra de las lecciones tiene significado en [src/data/glossary.ts](src/data/glossary.ts) y
  toda palabra de las historias se puede tocar.
- Lo del día: algo cada día del año y ninguna expresión repetida en un mes.
- Rachas, tréboles, repaso espaciado, copias de seguridad y un recorrido completo con sus hitos y
  logros.
- El contraste del color de cada línea en los temas claro y oscuro.

## Estructura

```
src/data/         contenido: líneas, guías, historias, curiosidades, lo del día, glosario
src/engine/       lógica sin interfaz: generación de ejercicios, corrección, racha, repaso, puntos
src/screens/      pantallas
src/components/   piezas de interfaz y ejercicios
src/services/     voz, reconocimiento, almacenamiento, compartir
scripts/verify.ts validación del contenido
```

El progreso vive en `localStorage` (`merciplay:v1`) y se puede exportar e importar desde el perfil.
