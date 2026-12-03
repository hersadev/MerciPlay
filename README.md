# MerciPlay

Aprende francés jugando, en español y desde cero hasta el **B2**. Lecciones cortas, conversaciones
reales, la gramática justa en cada línea, historias, rachas diarias y un cuaderno de sellos. Se
instala como app desde el navegador y funciona sin conexión.

La ruta es un plano de metro de París: cada nivel del MCER es una **zona** (A1, A2, B1, B2), cada
unidad una **línea** numerada con el color de una línea real (1, 2, 3…) y cada lección una
**estación** (1·01, 1·02…). Al terminar, un billete *Validé* (o *Sans faute* si no hubo fallos).

**Ahora mismo:** temario de A1 y A2 recorrido y el del B1 empezado · 24 líneas · 175 estaciones ·
386 frases · 490 palabras de vocabulario · 83 tablas de conjugación · 8 historias · 15 curiosidades · 11 redacciones · 31 fiestas y temas del calendario
francés · 40 expresiones del día.

Recorrer una zona es ver todo su temario, no tener ya ese nivel: un A2 de verdad pide entre 1.500 y
2.000 palabras, y la ruta enseña unas 880 entre frases y palabras sueltas. El vocabulario de cada
línea irá creciendo.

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

| Línea | | Situación | Gramática de la guía | Vocabulario |
|---|---|---|---|---|
| 1 | *Bonjour !* | Saludar, preguntar qué tal, gracias y perdón, despedirse | tu / vous, *bonjour* / *bonsoir*, letras mudas, puntuación | personas y momentos del día · palabras de cortesía |
| 2 | *Je m’appelle…* | Nombre, origen, idiomas, a qué te dedicas, deletrear | *être*, verbos en -er, elisión, masculino y femenino, preguntas, el alfabeto | países · profesiones |
| 3 | *Au café* | Pedir, preguntar el precio, pagar | artículos, partitivo, *ne… pas*, pedir con educación, *avoir faim* | bebidas y mesa · desayuno y merienda |
| 4 | *Ma famille* | Familia, edades, descripciones | *avoir*, posesivos, números, concordancia del adjetivo, *moi / toi / lui / eux* | la familia · cómo es |
| 5 | *Ma journée* | La hora, la rutina de la mañana a la noche, la fecha y el teléfono | la hora con *il est*, verbos pronominales, *à* + hora, *le lundi*, *d’abord / ensuite*, la fecha, el teléfono de dos en dos | los días de la semana · la rutina · los meses |
| 6 | *En ville* | Preguntar dónde está algo, indicaciones, el metro | *aller*, *au / à la / aux*, *il y a*, imperativo, *il faut* | lugares de la ciudad · moverse por la ciudad |
| 7 | *Faire les courses* | El mercado, ropa y colores, tallas y precios | *ce / cet / cette / ces*, cantidades con *de*, concordancia de los colores, *trop / très / assez* | la ropa · los colores |
| 8 | *Le week-end* | Gustos, deportes y aficiones, el tiempo, planes | *aimer* + infinitivo, *jouer à / de*, *faire de*, *il fait*, futuro próximo | tiempo libre · el tiempo y las estaciones |
| 9 | *En voyage* | Billetes de tren, el hotel, problemas en el viaje | *passé composé* con *avoir*, participios, negación en pasado | estación y aeropuerto · en el hotel |
| 10 | *Le week-end dernier* | Contar adónde fuiste y qué hiciste | *passé composé* con *être*, concordancia, pronominales en pasado, *hier / dernier / il y a*, *ne… rien / ne… personne* | los verbos con être · salir y celebrar |
| 11 | *Chez le médecin* | Pedir cita, qué te duele, síntomas, consejos | *avoir mal à*, *depuis* + presente, *il faut*, imperativo de los pronominales | el cuerpo · la salud |
| 12 | *Chercher un appart* | Describir un piso, el alquiler, comparar | *plus / moins / aussi… que*, *meilleur / mieux*, *depuis / il y a / pendant* | la casa · muebles y alquiler |
| 13 | *Quand j’étais petit* | La infancia, costumbres, antes y ahora | *imparfait*, *il y avait*, *c’était*, *ne… plus* | el colegio · juegos y recuerdos |
| 14 | *Au restaurant* | Reservar, pedir, un error en la cuenta | *le / la / les*, *lui / leur*, *en* | en la mesa · la comida |
| 3bis | *Les projets* | Planes, condiciones, sueños, invitar | futuro simple y sus irregulares, *si* + presente, *dans* + tiempo, invitar, aceptar y rechazar con *vouloir / pouvoir / devoir* | estudios y trabajo · viajes y sueños |
| 7bis | *Raconter une histoire* | Contar una anécdota y reaccionar | *imparfait* frente a *passé composé*, *y*, *ne… jamais*, *venir de*, *être en train de* | sucesos · palabras para contar |
| A | *Chercher du travail* | Currículum, entrevista, tu experiencia | condicional de cortesía, *depuis / il y a / pendant* | el trabajo · formación |
| B | *Au bureau* | Correos, reuniones, pedir algo a un compañero | relativos *qui, que, dont, où*, el correo formal, *tu / vous* en el trabajo | la oficina · tareas |
| C | *À mon avis* | Dar tu opinión, estar de acuerdo o no | subjuntivo tras *il faut que*, *je pense que* + indicativo frente a *je ne pense pas que* + subjuntivo | opinar · temas de debate |
| D | *Ça ne va pas !* | Reclamar en la tienda, al banco o a la compañía de teléfono | *plus-que-parfait*, estilo indirecto en presente, *ça fait… que* | compras y averías · banco y teléfono |
| E | *Les infos* | Contar una noticia y lo que dijo alguien | estilo indirecto en pasado, *donc, pourtant, alors que, en plus* | la actualidad · verbos para contar |
| T1 | *Et si… ?* | Hipótesis, consejos y deseos | *si* + *imparfait* → condicional, *j’aimerais que* + subjuntivo, *espérer que*, *pourvu que* | sueños · viajes soñados |
| T2 | *La planète* | Ecología y costumbres | causa y consecuencia (*parce que, comme, grâce à, à cause de, si bien que*) | medio ambiente · verbos verdes |
| T3a | *Ciné et lecture* | Recomendar una película o un libro | *ce qui / ce que*, *lequel / laquelle / auquel*, preposición + relativo | cine · libros |

Cada línea tiene 7 estaciones: 4 lecciones de frases, 2 de **vocabulario** (10 palabras sueltas
del tema cada una, con su artículo para fijar el género) y una **conversación** final. Algunas
llevan una estación de frases más (y la 5, otra de vocabulario) con temas típicos del A1, el A2 y
el DELF que no cabían: deletrear, la fecha y el teléfono, los pronombres tónicos, invitar,
*ne… rien / personne*, *venir de* y *être en train de*. Tiene
además una **guía** con lo que trabaja («Lo que trabaja esta línea») y la gramática con ejemplos
que se pueden escuchar.

Las frases van casi siempre en *je*, así que la conjugación se practica aparte. Cuando una lección
usa un verbo nuevo, presenta su **tabla** (presente, *passé composé*, *imparfait*, futuro, condicional, subjuntivo o
*plus-que-parfait*; el subjuntivo, con *que* delante), con una
nota sobre lo que hay que fijarse. Después pide **conjugarlo** con otras personas:
«*Nous ___ le petit-déjeuner.* (prendre)», una vez eligiendo la forma y otra escribiéndola. Las
lecciones sin verbos nuevos repasan dos de los ya vistos (los que pida la lección con `drill`, si
los hay: la de invitar repasa *vouloir*, *pouvoir* y *devoir*). Los verbos también entran en el repaso
espaciado, y la guía de cada línea muestra sus tablas.

Las lecciones enseñan el francés escrito, que es el que se pide en los exámenes. Pero al hablar los
franceses se comen sílabas y el *ne* de la negación, así que algunas frases traen además una nota
**«Así se dice de verdad»** con la forma que se oye en la calle: *Y a une pharmacie près d’ici ?*,
*Chais pas*, *T’as quel âge ?*, *J’aime pas le sport*, *Ouais*. Sale al presentar la frase, en la
guía de su línea y en la guía de pronunciación; no se pide al escribir ni al hablar.

La **guía de pronunciación** explica, con audio, lo que más le cuesta a un hispanohablante: las
letras mudas, las vocales que no tenemos, la *e* muda que desaparece al hablar (*j’sais*, *p’tit*),
las nasales, la *liaison*, el *enchaînement* y los **pares mínimos**. Esos se entrenan con
**«¿Cuál has oído?»** (desde la guía o desde Práctica): suena una de dos o tres opciones casi
iguales y hay que elegirla. Son 8 grupos, cada uno con lo que hay que escuchar: *tu / tout*,
*le / les*, *je / j’ai*, *j’ai parlé / je parlais* (sin oír la *é* cerrada y la *è* abierta no se
distingue de oído el *passé composé* del *imparfait*), *vin / vent / vont*, *bon / bonne*,
*petit / petite* e *il aime / ils aiment*. Además, las cuatro lecciones de frases de la línea 13
(la del *imparfait*) traen dos rondas de *j’ai parlé / je parlais* cada una, en lugar de dos
repasos sueltos de frases anteriores y solo si hay audio (campo `ear` de la lección).

Quien ya sabe algo puede **saltar una línea con un examen**: 12 preguntas, con 2 fallos como mucho.
Sus frases y palabras entran en el repaso repartidas en los días siguientes.

Las **conversaciones** tienen un **modo difícil** (se cambia en la propia conversación o en el
perfil): en tu turno no hay opciones, sino lo que quieres decir en español, y lo dices en voz alta o
lo escribes. Se corrige como los ejercicios de hablar y de escribir; tras dos fallos se enseña la
frase, y las opciones siguen a mano («Ver las opciones»). Sin micrófono ni teclado, se elige como
siempre.

En **Historias → Escribir** están las **redacciones** del DELF: una postal, un correo, una
invitación, una opinión, una reclamación… con el largo del examen (A1, 40–50 palabras; A2, 60–80;
B1, 160–180). Como la app no puede corregir un texto libre, cada una trae la **consigna** (en
francés, con su traducción), una **lista para revisar el propio texto** («¿Has usado el *passé
composé* con *être*?») y un **modelo** de respuesta con su traducción. El texto se guarda como
borrador mientras se escribe, y la redacción se da por terminada al llegar al mínimo de palabras y
marcar toda la lista. Están en [src/data/writing.ts](src/data/writing.ts) y se desbloquean con la
conversación de la línea que da lo necesario.

### Hoja de ruta

Las líneas siguen el plano de París. El A1 y el A2 recorren las 16 líneas del metro (de la 1 a la
14, más la 3bis y la 7bis). El B1 sigue por el RER (A–E) y el tranvía (T1, T2, T3a); lo que queda
del B1 y el B2 irá en tranvía (T3b, T4…): cada línea lleva su nombre en `line` (ver `src/types.ts`).
Cada tema es una línea con 4 estaciones de frases, 2 de vocabulario y una conversación.

**B2**

| Línea | Situación | Gramática prevista |
|---|---|---|
| *Débattre* | Debatir y conceder | *bien que* + subjuntivo, *même si*, *avoir beau* |
| *Faits divers* | Sucesos y prensa | voz pasiva, nominalización |
| *Si j’avais su…* | Arrepentimientos | condicional pasado, *si* + *plus-que-parfait* |
| *Lettre formelle* | Cartas de reclamación y solicitudes | fórmulas fijas, concordancia de tiempos |
| *Argumenter* | Ventajas e inconvenientes | gerundio, conectores (*en revanche, d’ailleurs, or*) |
| *Objectif DELF* | Simulacro por pruebas | comprensión de textos largos, *essai argumenté*, entrevista |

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
- La forma hablada de una frase («Así se dice de verdad») va aparte, en `oral`, al final del texto
  de la línea: `'u6-pharmacie': { fr: 'Y a une pharmacie près d’ici ?', note: 'Il y a se reduce a «y a».' }`.

Las palabras de las estaciones de vocabulario van al final de `phrases`, cada una en una sola
ficha y con su artículo; el esqueleto (`uN.ts`) las lista en una lección `kind: 'vocab'`:

```ts
W('u11-w-epaule', 'l’épaule', 'el hombro', 'Femenino: «une épaule».')
```

- El id es `uN-w-` y la palabra sin artículo ni tildes.
- Con *l’* o *les* el artículo no dice el género: la nota tiene que decirlo (verify lo exige).
  También conviene avisar cuando el género no coincide con el del español (*le lait*, *la dent*).
- Los adjetivos van en masculino, con el femenino en la nota.
- Una palabra solo compite con palabras en las opciones: nunca sale entre frases.
- La tipografía francesa (espacio fino antes de `? ! : ;`) la pone la app; no se escribe a mano.

Las tablas de conjugación están en [src/data/verbs.ts](src/data/verbs.ts), con la lección en la
que se presenta cada una:

```ts
V('u5-l2', 'prendre', 'tomar, coger', 'present', 'prends|prends|prend|prenons|prenez|prennent', 'le petit-déjeuner .', 'Nota')
PC('u10-l1', 'aller', 'ir', 'être', 'allé', 'à Bordeaux .', 'Nota', 'Hier ,')
```

- Seis formas sin sujeto (je, tu, il, nous, vous, ils); en los pronominales, con su pronombre.
- Lo que sigue al verbo tiene que valer para las seis personas (sin posesivos ni adjetivos que
  concuerden). El último argumento, opcional, va delante del sujeto: un marcador de tiempo.
- En *passé composé* (`PC`) el hueco es el auxiliar y el participio se escribe ya concordado. Con
  *être* no se usa *on*, porque su participio puede ir en singular o en plural.
- Una lección presenta como mucho dos verbos.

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
- Cada línea tiene 4 o 5 lecciones de frases y 2 o 3 de vocabulario (de 8 a 10 palabras, una sola ficha
  cada una, con el género en la nota si el artículo no lo dice).
- Cada tabla de conjugación forma una frase correcta con cada sujeto (con *j’* cuando toca) y
  cada ejercicio de conjugar tiene una sola respuesta. Las lecciones presentan la tabla antes de
  pedir el verbo y nunca conjugan uno que aún no se ha visto.
- Toda palabra de las lecciones tiene significado en [src/data/glossary.ts](src/data/glossary.ts) y
  toda palabra de las historias se puede tocar.
- Lo del día: algo cada día del año y ninguna expresión repetida en un mes.
- Rachas, tréboles, repaso espaciado, copias de seguridad y un recorrido completo con sus hitos y
  logros.
- Las redacciones: el largo de su nivel, un modelo que cabe en él, la traducción párrafo a
  párrafo y que se desbloqueen en una línea de su nivel.
- El contraste del color de cada línea en los temas claro y oscuro.
- Que cada línea tenga un nombre único en el plano (1, 2… 3bis, A, T1) y un color distinto.

## Estructura

```
src/data/         contenido: líneas, guías, historias, curiosidades, redacciones, lo del día, glosario
src/engine/       lógica sin interfaz: generación de ejercicios, corrección, racha, repaso, puntos
src/screens/      pantallas
src/components/   piezas de interfaz y ejercicios
src/services/     voz, reconocimiento, almacenamiento, compartir
scripts/verify.ts validación del contenido
```

El progreso vive en `localStorage` (`merciplay:v1`) y se puede exportar e importar desde el perfil.
