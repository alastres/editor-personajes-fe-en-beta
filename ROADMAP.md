# Roadmap del editor de personajes y escenas

Qué falta para que la herramienta cubra un short de Fe en Beta de principio a fin sin pasar por código ni por otros programas.

> **Estado (13 nov 2026):** P1, P2, P3 y los errores conocidos están hechos. Lo siguiente es la **Fase 2 · Máximo potencial** (al final): primero producir un short real con el editor y, mientras, el «director» automático.

**Prioridad**
- **P1:** hace falta para producir los shorts del canal con la herramienta.
- **P2:** mejora mucho la calidad o la rapidez.
- **P3:** más adelante.

Cuando una línea se haga, se marca `[x]` con la fecha y se explica en `editor-personajes/LEEME.md`.

---

## Ya hecho (13 nov 2026)
- [x] Diseño de personajes: cuerpo, pelo, ropa (túnica, vestido, actual), colores con sombras automáticas y hoja de giro.
- [x] Piezas propias atadas a cabeza, pecho, cintura, brazos, antebrazos, manos y pies; con dibujo por giro (frente, perfil, espaldas), variantes, colores del personaje y «oculta».
- [x] Taller de dibujo con vectores editables: pincel, lazo, pluma, formas, puntos y tiradores; también convierte los SVG importados.
- [x] Física por pieza (péndulo amortiguado, estable en el render).
- [x] Animación: posar, acciones por claves con curvas, papel cebolla, controles tipo smart bones, asas del rig con IK de manos, cabeza y pecho.
- [x] Biblioteca común de acciones y capas (cuerpo y brazos).
- [x] Escenas: varios personajes, fondos, recorridos que andan solos, cámara con planos, rótulos, audio, boca con la voz (envolvente) y render a MP4 desde un botón.
- [x] PNG del escenario, de la hoja de giro y de un fotograma de escena; repo privado en GitHub con `sincronizar.ps1`.

---

## P1 · Imprescindible para producir shorts

> Todo el P1 está hecho (13 nov 2026), incluidos los detalles del Montaje: corregir subtítulos a mano (texto y cortes con «|», «Unir con la siguiente»), mover escenas arrastrando el bloque entero y los ajustes de la música en la interfaz.

### Del guion al short
- [x] *(13 nov 2026, página Montaje)* **Short de varias escenas.** Encadenar escenas en un short completo, con cortes y transiciones (corte, barrido, fundido) y una sola voz y música de principio a fin.
- [x] *(13 nov 2026)* **Importar el guion.** A partir del texto y de la voz grabada, crear el esqueleto de escenas con sus tiempos (frases ancladas a palabras, como `at()` en los shorts hechos a código).
- [x] *(13 nov 2026)* **Subtítulos automáticos con el estilo de la marca.** Sacados de la voz (transcripción con tiempos por palabra) y con la palabra clave resaltada, como en los shorts actuales.
- [x] *(13 nov 2026)* **Música y efectos de sonido.** Biblioteca de efectos (whoosh, golpe, campana…) que se colocan en la línea de tiempo, y la música montada con `montar-musica.py` (reglas del canal: una sola campana al final).

### Boca y voz
- [x] *(13 nov 2026)* **Labios por fonemas (visemas).** Usar los tiempos de palabras de la transcripción para formar vocales y consonantes (A, E, O, M/B/P…), no solo abrir y cerrar.
- [x] *(13 nov 2026)* **Boca legible dentro de barbas oscuras:** interior de la boca más claro y labio inferior visible.

### Escenario
- [x] *(13 nov 2026, 12 objetos en `comun/atrezo.js`)* **Atrezo y decorados en escena.** Objetos no atados a un personaje (árboles, tumba, barca, mesa, casas), colocados en profundidad y con parallax. Reutilizar los decorados que ya existen en el short «¿Y si…?» (olivo, tumba, mar, Roma, ciudad).
- [x] *(13 nov 2026: luna, atardecer, tormenta, mar, desierto; colores, lejos, nubes, lluvia, imagen y capas del taller)* **Más fondos y un editor de fondos.** Dibujarlos en el taller, por capas de parallax, o importar una imagen. Nocturno con luna, interior con lámpara, mar.
- [x] *(13 nov 2026)* **Ambiente:** tono frío o cálido, viñeta, partículas, destello y sacudida de cámara (los efectos del short v2).

### Rig
- [x] *(13 nov 2026)* **Piernas en el rig:** asas en los pies con IK de pierna; sentarse, arrodillarse, agacharse con apoyo; tumbarse.
- [x] *(13 nov 2026)* **Mirar a un punto o a otro personaje:** ojos y cabeza siguen a quien habla o a un objeto, sin claves a mano.
- [x] *(13 nov 2026)* **Agarrar en escena:** la mano sigue un objeto o la mano de otro personaje (objetivo de IK en la escena).

---

## P2 · Mejora mucho la calidad o la rapidez

### Animación
- [x] *(13 nov 2026)* **Transición entre acciones:** mezcla de unas décimas al pasar de un bloque al siguiente, en vez del cambio seco.
- [x] *(13 nov 2026)* **Editor gráfico de curvas:** curva Bézier propia por clave, además de las predefinidas.
- [x] *(13 nov 2026)* **Ciclos de andar y correr ajustables:** cadencia, zancada, estilo (cansado, alegre, con prisa).
- [x] *(13 nov 2026)* **Emociones propias:** crear expresiones moviendo cejas, ojos y boca, y guardarlas como las ocho que trae.
- [x] *(13 nov 2026)* **Biblioteca de poses** (instantáneas reutilizables) y copiar y pegar claves entre acciones.

### Diseño
- [x] *(13 nov 2026: una pieza en la cabeza puede ocultar pelo, barba, ojos, cejas, boca, nariz u orejas y ocupar su lugar)* **Sustituir partes base del muñeco:** cabeza, ojos, bocas, peinados o manos dibujados en el taller, con sus variantes. Ahora solo se puede añadir encima o quitar el pelo.
- [x] *(13 nov 2026: mangas y perneras, brazo→antebrazo y muslo→pierna, con pesos suaves; las capas y faldas del torso siguen rígidas, con física)* **Piezas que se doblan con los huesos** (mallas): mangas, faldas, capas y cinturones que se deforman con el cuerpo en vez de ser rígidos.
- [x] *(13 nov 2026)* **Física en cadena:** pelo largo, cuerdas o colas de varios segmentos que se mueven en ola; choque simple con el cuerpo.
- [x] *(13 nov 2026)* **Piezas en muslos y piernas.**
- [x] *(13 nov 2026)* **Biblioteca común de piezas** (como la de acciones): un sombrero hecho una vez, disponible para todos.
- [x] *(13 nov 2026)* **Comprobar el contraste piel/fondo** (regla de la marca: al menos 2:1) desde el editor, con aviso.

### Taller de dibujo
- [x] *(13 nov 2026)* **Simetría en vivo:** dibujar media cara o medio sombrero y que se refleje solo.
- [x] *(13 nov 2026)* **Cuentagotas, alinear y distribuir, ajuste a la cuadrícula y a la simetría.**
- [x] *(13 nov 2026: restar con «Agujero», que hace de máscara; unir = agrupar formas del mismo color)* **Unir y restar formas** (operaciones booleanas) y agrupar formas.
- [x] *(13 nov 2026)* **Calco:** importar un PNG o un boceto de Flow como plantilla semitransparente para dibujar encima.
- [x] *(13 nov 2026: herramienta Texto con tamaño y color; va como texto, no convertido en curvas)* **Texto** convertido en formas (carteles, inscripciones).
- [x] *(pedido y hecho el 15 nov 2026: herramienta «Lazo de puntos», tecla A)* **Selección de puntos con lazo:**
  - rodear a mano alzada un grupo de puntos y tiradores, de una o varias formas, para moverlos, girarlos o escalarlos juntos;
  - sumar con Mayús y restar con Alt.
  - El lazo de ahora dibuja una forma nueva; este selecciona puntos de lo ya dibujado.
- [x] *(pedido y hecho el 15 nov 2026: herramienta «Imán y licuar», tecla M)* **Imán (selección suave, como licuar):**
  - se arrastra un punto y los vecinos le siguen menos cuanto más lejos están;
  - el grosor o radio del imán marca hasta dónde llega la influencia, con una caída suave;
  - se cambia con la rueda o con [ ] y, con tableta, con la presión;
  - un círculo en el lienzo enseña el alcance.
  - Que sirva en el taller, en las formas clave, en las correcciones por ángulo y en el editor de Smart Bones.
  - [x] Hecho en el taller, que también es donde se editan las formas clave y las correcciones por ángulo.
  - [ ] Pendiente: el imán en el lienzo del editor de Smart Bones (allí los puntos se arrastran uno a uno).
- [x] *(pedido y hecho el 15 nov 2026: siete modos en el panel de la goma)* **Goma con varias formas de borrar.** La de ahora (X, y el otro extremo del lápiz) solo recorta con un trazo la forma elegida, como una máscara. Modos que añadir:
  - **Recortar el contorno de verdad:** que la forma quede con sus puntos nuevos y no con una máscara, para seguir editándola.
  - **Borrar en todas las formas** que toque el trazo, no solo en la elegida.
  - **Borrar el trazo entero:** un toque quita la forma o el trazo de debajo, como la goma vectorial.
  - **Borrar hasta los cruces:** quita solo el tramo de línea entre dos cruces con otras líneas, para limpiar bocetos.
  - **Borrar con lazo o rectángulo:** rodear una zona y quitar todo lo de dentro, con la opción de cortar las formas por el borde.
  - **Borrar puntos:** quitar los puntos que toca y que la curva se rehaga suave entre los que quedan.
  - **Goma suave:** hace transparente o adelgaza un trazo de pincel, con la presión de la tableta.
  - **Común a todos los modos:** tamaño y forma de la punta (redonda, cuadrada, pincel), presión de la tableta y un círculo de alcance en el lienzo.
  - [x] Hecho: todos los modos, grosor con [ y ], círculo de alcance y presión en la goma suave.
  - [ ] Pendiente: punta cuadrada o de pincel; la goma suave no adelgaza el trazo, solo lo aclara.

### Render
- [x] *(13 nov 2026)* **Vista previa rápida** a baja resolución y render solo de un fragmento.
- [x] *(13 nov 2026)* **Progreso real del render,** cola de varios y aviso al terminar.
- [x] *(13 nov 2026)* **Formato horizontal (16:9)** para los vídeos largos, además del vertical.
- [x] *(13 nov 2026)* **Rendimiento en escenas largas:** cachear el recorrido y la simulación. *(Hecho el recorrido, con una tabla acumulada; la física ya estaba acotada a 1 s de pre-simulación.)*

---

## P3 · Más adelante
- [x] *(13 nov 2026: 🕘 Historial en las tres páginas)* Historial de versiones por personaje y escena (volver a cómo estaba ayer) y recuperar la papelera desde la interfaz.
- [x] *(13 nov 2026: ⇅ GitHub)* Botón «Sincronizar con GitHub» en la propia interfaz.
- [x] *(13 nov 2026: en Escenas al crear y en Montaje al generar)* Plantillas de escena con la receta de los shorts (gancho, desarrollo, cierre, despedida).
- [x] *(13 nov 2026: borrador en Textos/seo-borrador-<short>.md + fotograma sin subtítulos; Claude lo completa al aprobar)* Generar el SEO y el prompt de miniatura al terminar un short, como pide el flujo del canal.
- [x] *(13 nov 2026)* Uso con lápiz en tableta y pantallas pequeñas.
- [x] *(13 nov 2026: pruebas.html, 144 dibujos)* Pruebas automáticas: render de referencia de los personajes para detectar si un cambio en el motor los rompe.
- [x] *(13 nov 2026: ? y F1)* Ayuda integrada: recorrido guiado la primera vez y lista de atajos.
- [x] *(13 nov 2026: Exportar / Importar en el reparto)* Exportar un personaje como paquete (JSON con sus piezas) para compartirlo entre proyectos.

---

## Errores y detalles conocidos
- [x] *(13 nov 2026: varias frecuencias que no se repiten)* Los montes del fondo «Día» se ven algo repetitivos.
- [x] *(13 nov 2026: desde abajo, al correr, el codo se dobla menos y bracea algo menos)* En contrapicado y corriendo, la mano que sube parece tapar la boca.
- [x] *(13 nov 2026)* Las etiquetas de la hoja de giro se ven pequeñas.
- [x] *(13 nov 2026: arcos → curvas Bézier exactas)* El taller convierte los arcos de los SVG (comando `A`) como rectas.
- [x] *(13 nov 2026)* Las asas de IK solo movían brazos, cabeza y pecho: ya hay asas en los pies y en la cadera.

---

## Fase 2 · Máximo potencial (apuntado el 13 nov 2026)

Lo que falta para que el editor no solo sirva, sino que dé todo lo que puede. Orden por impacto.

### 1 · Validar con un short real (primero)
- [ ] Producir un short del canal («¿Y si…?» o «Preguntas sobre Dios») de principio a fin **solo con el editor**, sin código ni otros programas.
- [ ] Apuntar aquí cada fricción que salga y reordenar el resto de la fase según lo que haga falta de verdad.

**Prueba 1 (13 nov 2026): «¿Y si tuvieras toda la evidencia de que Dios es real?»** (`shorts/ysi2-evidencia`, guion en `ysi2-evidencia/`, sin voz todavía). Fricciones encontradas:
- [ ] **Empezar sin voz:** Montaje exige un audio; hubo que fabricar un WAV en silencio para estimar los tiempos. Falta «Estimar desde el guion» sin archivo.
- [ ] **Escenas por frase mal cortadas:** la pregunta del gancho se partió en dos («…real…» | «le creerías?»), y otras se juntaron (tres frases en una escena de 7 s). Cortar por líneas del guion y no partir nunca una pregunta.
- [ ] **El generador pone al narrador en todas las escenas,** hablando a cámara: en «¿Y si…?» el narrador va en off. Falta elegir «voz en off» y que la boca solo se mueva si el personaje habla de verdad.
- [ ] **Montaje solo ofrece 4 fondos** (Noche, Amanecer, Día, Interior), no los nuevos (luna, mar, desierto, atardecer, tormenta).
- [ ] **Emociones en escena:** para que alguien se asombre o se enfade hubo que crear acciones (`acciones/asombro.json`, `enfado`, `triste`, `pensativo`, `mirar-cielo`, `alegre`, `tender-mano`, `manos-arriba`, `mano-pecho`). Falta una pista «Emoción» por actor, con claves, como «Mirar a».
- [x] *(13 nov 2026)* **Los rótulos quedaban tapados por los subtítulos** (misma altura): ahora un rótulo puede ir arriba (`arriba: true`, botón ↓/↑ en Escenas).
- [ ] **Faltan efectos y atrezo bíblicos:** el mar no se abre, no hay becerro de oro (se usó una hoguera), ni maná propiamente dicho (partículas de nieve).
- [ ] **Falta reparto:** sacerdotes con su ropa, Moisés, Jesús. Se usaron Pablo y los discípulos.
- [ ] **Veredicto del usuario sobre el borrador 1:** «se torna aburrido porque le faltan cambios de cámara», y el narrador en pantalla «distrae y consume tiempo vital del espectador». Borrador 2: voz en off y varios planos con corte dentro de cada escena (general → medio → primer plano → detalle, cada 1,5–2,5 s, en las palabras clave). El editor no tiene **cortes de cámara dentro de una escena**: se simulan con dos claves separadas 1 ms. Falta una pista «Planos» con encuadres con nombre (general, medio, primer plano de X, detalle de Y) que siga al personaje.
- [ ] **El director lo hizo Claude a mano** con un script (`ysi2-evidencia/dirigir.js`): reparto, miradas, emociones, atrezo y cámara por escena, anclados a palabras. Es justo lo que debería proponer el «director automático» del punto 2.

### 2 · Director automático (lo que más tiempo quita por vídeo)
- [ ] **Actuación propuesta desde el guion:** cada frase elige acción por el verbo («se arrodilló» → arrodillarse), emoción y a quién mira; luego se retoca.
- [ ] **Planos automáticos** cada 2–3,5 s, con variedad de cámara: cenital, por detrás, sobre el hombro, contrapicado (cambio por corte, nunca morfando).
- [ ] **Revisor de puesta en escena** que avise de:
  - brazos que se cruzan con otro personaje;
  - algo importante bajo la zona del subtítulo (y ≈ 1300);
  - un personaje que tapa a otro;
  - un plano estático: falta el movimiento principal o los dos secundarios.

### 3 · Calidad visual al nivel aprobado
- [ ] Comparar el títere con `lab-barca` (estilo Kurzgesagt aprobado) y cerrar la diferencia: textura de cápsulas, filo de luz en el contorno, sombra violeta / luz cálida, sombra de contacto.
- [ ] **Transformar sin cortar:** un parámetro de estado 0..1 por escena (tormenta → calma, noche → día) que mueve a la vez cielo, mar, color y cara de los personajes.

### 4 · Interacción entre personajes
- [ ] Contacto entre dos personajes: abrazar, cargar a alguien, mano en el hombro (IK hacia el cuerpo del otro, no solo a su mano).
- [ ] Orden delante/detrás automático cuando dos personajes se cruzan.
- [ ] Figurantes y multitudes rápidas, con variaciones automáticas de ropa, pelo y complexión.

### 5 · Material de partida
- [ ] Reparto bíblico listo: Pedro, Jesús, María, fariseos, soldados romanos (sin mantos; mujeres con vestido hasta los tobillos).
- [ ] Más fondos: templo, interiores con lámpara, ciudad y Roma (pasar los de «¿Y si…?» al editor).
- [ ] Atrezo: de 12 a unos 40 objetos.

### 6 · Sonido que sigue a la acción
- [ ] Pasos con cada pie que toca el suelo, roce de ropa y golpes al agarrar, colocados solos.
- [ ] Masterizado del audio dentro del botón de render.

### 7 · Lo que quedó a medias
- [ ] Capas y faldas del torso que se doblan con el cuerpo (hoy rígidas, con física).
- [ ] Unión booleana real de formas en el taller (hoy se agrupan).
- [ ] Texto convertido en curvas.
- [x] *(14 nov 2026)* Fondos de láminas dibujadas con formas básicas (`comun/formas.py`) para todas las escenas de la prueba ysi2-evidencia; capas con claves de opacidad (fundidos, relámpagos).
- [x] *(14 nov 2026)* Perspectiva de láminas: horizonte pintado = horizonte de la cámara, capas que se mueven con los picados y contrapicados, rejilla de profundidad en el editor; regla de duración mínima de plano y pausas en la voz.
- [x] *(14 nov 2026)* Láminas con vida (`data-anim`: deriva, vaivén, latido, sube) y reparto en profundidad por puntos del dibujo (`PT`/`PD`); tumbas a escala de persona.
- [x] *(14 nov 2026)* Medidor de la regla 60-30-10 (`comun/regla-603010.py`), armonía de color por escena y colores de ropa por escena.
- [x] *(14 nov 2026)* Paleta maestra 60-30-10 por short (`paleta.json` + `comun/aplicar-paleta.py`) aplicada a todas las láminas y a la ropa.
- [ ] Acento en cada plano: en los primeros planos y en la sala el acento (luz cálida) ocupa menos del 4 %.

## Auditoría de uso sin IA (14 nov 2026)
- [x] Giros y caminatas editables:
  - direcciones con botones y «mira hacia donde anda»;
  - panel Tramo (cuándo y cómo gira, cabeza y pies, pasitos, andar por tramo, velocidad, tiempo exacto);
  - editor de formas de andar con vista previa.
- [x] Arreglado:
  - el panel derecho se ensanchaba con las rutas largas;
  - el lazo creaba formas invisibles;
  - la confirmación de la papelera duraba poco;
  - el rótulo vacío no avisaba;
  - la curva desactivada no decía por qué.
- [x] Personajes → Animación: arrastrar cerca de la mano movía el accesorio (lámpara); ahora en esa pestaña solo se posa al personaje.
- [ ] Pruebas: 16 casos de Demo piezas marcan «CAMBIÓ» (revisar si la referencia está vieja).
- [x] «Posición X», profundidad y ángulo se actualizan al reproducir.
- [x] Tras mandar una escena a la papelera ya no se abre otra real: queda el escenario vacío.
- [x] Taller de dibujo:
  - deshacer y rehacer con botones, y atajos de teclado a la vista (⌨ Atajos);
  - nombre de la pieza al guardar;
  - goma;
  - degradados lineal y redondo;
  - campo de color hexadecimal;
  - giro libre;
  - nombrar y bloquear formas;
  - suavizado del pincel;
  - unir, restar e intersección de verdad;
  - duplicar con Ctrl + D y mover con las flechas.
- [x] Rótulos: estilo (rótulo, título, cita), empieza y dura con números, tamaño, arriba/centro/abajo o altura exacta, color, caja y referencia de la cita.
- [x] Copiar y pegar claves del recorrido (botones y Ctrl + C / Ctrl + V); tiempo exacto de los bloques de acción.
- [x] Láminas desde la interfaz:
  - fondo «Lámina dibujada»;
  - elegir lámina o crear una nueva;
  - tamaño, posición y altura del horizonte;
  - usar o no cada capa, cuánto se mueve con la cámara y si va delante;
  - ✎ Editar cada capa en el taller (con las demás de calco) y añadir capas.
- [x] Ayuda sin jerga ni archivos: controles explicados con palabras de animador, la música sin `montar-musica.py`, la ayuda remite a la visita guiada (? / F1) y el código «para programadores» va plegado.
- [x] Piezas repetidas (copias en el mismo hueso): se numeran («Rodillera 2») y avisan al pasar el ratón.
- [x] Cada parte de la marioneta redibujable: «Redibujar una parte del muñeco» (cabeza entera, pelo, melena, barba, ojos, cejas, nariz, boca, orejas, torso y túnica, cinturón, brazos y piernas enteros que se doblan, manos). Crea la pieza en su hueso, oculta la original y abre el taller.
- [x] Segunda auditoría (pulido):
  - la cita y el título bajan de verdad con «Abajo»;
  - la fuente de las citas (`/comun/vendor/`) daba 404;
  - ya no se pierde el primer clic tras escribir la referencia;
  - el «¿Seguro?» de la papelera de Personajes dura 6 s y lo dice;
  - las pruebas del muñeco vuelven a coincidir (ocultar partes no cambia el dibujo si no se oculta nada);
  - el panel Tramo y los botones de dirección no saltan;
  - en la última clave el Tramo lo avisa;
  - se marca la velocidad del tramo;
  - las barras de capa de la lámina dicen qué hacen;
  - la planta empieza plegada y los avisos van arriba;
  - el panel ya no se desplaza de lado;
  - formas de andar: botones siempre a la vista, velocidad en px/s, las de serie no se borran;
  - taller: renombrar con el nombre actual, sin dirección en el degradado redondo y sin «Ver el personaje» en láminas;
  - quitada la jerga que quedaba (parallax, HyperFrames, VoiceStudio, nombres de archivo).
- [ ] Pendiente de la segunda auditoría:
  - «Unir» falló una vez a la primera (no reproducido);
  - lo que sale de unir toma el estilo de la forma de abajo;
  - los bloques de acción comparten pista con los rombos del recorrido;
  - (hechos después: asas de pose más grandes, lámina nueva centrada, audios por nombre y proyecto)
- [ ] Demo piezas: 16 casos de «Pruebas» cambian por los cambios hechos a ese personaje (chibi, calvo, ropa moderna). Si son a propósito, «Guardar como referencia».

## Marioneta vectorial (como los Smart Bones de Moho), por fases (14 nov 2026)
- [x] **Fase 1: el cuerpo en vectores.** En Personajes, «Convertir el cuerpo en vectores» copia del muñeco:
  - el torso, en ocho vistas (cada 45°);
  - los brazos y las piernas.
  
  Quedan como dibujos editables (✎ en el taller) atados a las juntas del esqueleto: brazos y piernas se doblan con pesos por cercanía y se estiran con el escorzo; el torso gira ±45° sobre un cilindro y cambia de vista. La cabeza y las piezas propias siguen como siempre. Prueba: «Pedro (vectorial)».
- [x] Fase 1, retoques: el torso se copia en ocho vistas (cada 45°; cada una gira como mucho ±22,5°) y ya no asoma el cinturón en 3/4. Las correcciones de manga van en la fase 3.
- [x] **Fase 2: la cabeza en capas vectoriales.** «Convertir la cabeza en vectores» copia la cabeza de frente en seis capas: pelo de detrás, cara y piel, orejas, pelo, barba y nariz. Cada forma recuerda de qué forma del muñeco viene (`data-ref`) y gira con su profundidad sobre un solo dibujo. Las formas nuevas toman la profundidad de su capa. Ojos, cejas y boca siguen automáticos (son los de las expresiones). Probado con la hoja de giros de «Pedro (vectorial)»: sin retocar, coincide con el automático (0,1 px).
- [x] **Fase 3: correcciones por ángulo (Smart Bones).** En «Correcciones por ángulo» se elige una parte vectorial, qué la mueve (doblar un codo o una rodilla, girar el cuerpo o la cabeza) y el ángulo. El taller la abre en esa pose y se corrige moviendo puntos. Al doblar, la corrección entra poco a poco desde el reposo hasta ese ángulo. En los giros se mezclan las correcciones vecinas (±45°). Se guarda por punto en el marco del hueso que más pesa (en el torso, de la columna; en la cabeza, tras girarla). Probado con «Pedro (vectorial)»: exacta en su ángulo y nula en reposo.
  - [ ] Pendiente: ver la corrección en vivo con un deslizador del ángulo dentro del taller; correcciones que dependan de dos controles a la vez.
- [x] **Fase 4: expresiones dibujadas.** En Animar → Cara → «Crear o editar una emoción propia», **«✎ Dibujar la cara a mano»** abre la cara con esa emoción en el taller. Se mueven puntos de ojos, cejas, boca, nariz… sobre el mismo dibujo. La forma retocada entra con la intensidad de la emoción (su deslizador y las claves de `cara` en las acciones) y se mezcla con las demás. Sirve con la cabeza automática y con la vectorial. Al girar, lo de los lados se estrecha con la cabeza. Probado con «Pedro (vectorial)»: a intensidad 0 no cambia nada.
  - Arreglado de paso en el taller: una forma cerrada de dos puntos (la boca en forma de lente) perdía su segunda curva al guardarse. Además, al medir una corrección, las rectas que el taller convierte en curvas vuelven a los comandos originales.

## Visión: lo mejor de Moho y de Cartoon Animator (14 nov 2026)
El usuario quiere una herramienta en la que la creatividad no tenga límites: los huesos inteligentes, el dibujo vectorial y el control fino de **Moho**, con la rapidez de **Cartoon Animator** (interpretar en vivo, bibliotecas de movimientos, marionetas listas). Se trabaja en bucle, de lo de más impacto a lo de menos.

Ya lo tenemos:
- huesos con IK y asas;
- correcciones por ángulo tipo Smart Bones;
- capas de cambio (variantes);
- física por pieza y en cadena;
- labios por fonemas;
- giro de cabeza 360 sobre un solo dibujo;
- taller vectorial;
- curvas propias;
- recorridos con formas de andar;
- acciones compartidas por capas;
- cámara 2,5D;
- partículas y ambiente.

Por hacer:
- [x] **Interpretar en vivo** (como el Face Puppet de Cartoon Animator). En Animación, «● En vivo» (o la tecla R) hace una cuenta atrás y reproduce la acción desde el principio. Mientras suena:
  - el ratón gira la cabeza y mira arriba o abajo; con Mayúsculas, ladea;
  - las teclas 1–8 ponen emociones y el 0 la quita.

  Al acabar se convierte en claves: se quedan las de la acción y se añaden solo las necesarias. Sin acción, crea «Toma en vivo» de 4 s.
  - [x] Junto a «● En vivo» se elige qué se interpreta: cabeza y mirada, brazo derecho o izquierdo (la mano sigue al ratón con IK) o cuerpo (gira, se inclina, se agacha). Cada toma graba solo esos canales y respeta lo demás, así que las tomas se suman por capas.
  - Arreglado de paso: un error al dibujar un fotograma paraba todo el bucle del editor; ahora se avisa en la consola y sigue (Personajes, Escenas y Montaje).
- [x] **Elástico (squash & stretch):** deslizador «Elástico» en Posar → Cuerpo (`estira`, de −0,5 a +0,6), desde los pies y conservando el volumen. Se anima con claves como cualquier otro.
- [x] **Seguimiento (follow-through):** deslizador «Seguimiento» en la acción (`retraso`, de 0 a 1). La cabeza llega hasta 0,15 s tarde y los brazos y las manos hasta 0,25 s, también en Escenas.
  - [ ] Pendiente: el mismo retraso para las piezas con física y el pelo.
- [x] **Marioneta libre** (como los huesos de Moho): «+ Nuevo» → «Marioneta libre». Sirve para cualquier dibujo o PNG con su propio esqueleto: animales, objetos, criaturas.
  - Los huesos se dibujan arrastrando en el lienzo; si empiezas en la punta de otro, queda como su hijo. Se colocan arrastrando sus puntas.
  - Las capas se dibujan en el taller o se traen en PNG; cada una se dobla con todos los huesos o va pegada a uno.
  - Se anima con un deslizador por hueso o arrastrando la punta, con claves, elástico y reflejo al girarse.
  - Funciona en Escenas, Montaje y el render (`comun/libre.js` + `comun/rig2d.js`). Ejemplo: «Gusano (ejemplo de marioneta libre)».
  - [x] Arrastrar la punta de un hueso con padre dobla los dos (IK de dos huesos; casilla «Arrastrar con IK»).
  - [x] Con **📌 Clavar** un hueso deja su punta quieta en el suelo (pies pegajosos); «Mover el cuerpo ↔ ↕» desplaza todo lo demás.
  - [ ] Pendiente: pesos pintados a mano y correcciones por ángulo como en el muñeco.
- [x] **Animación a mano, cuadro a cuadro** (como las capas fotograma a fotograma de Moho): en Escenas → Atrezo, «Animación a mano (cuadro a cuadro)».
  - Una tira de cuadros que se dibujan en el taller con papel cebolla: el anterior en rojizo y el siguiente en verdoso.
  - «＋ Cuadro» copia el elegido para retocarlo; se ordenan con ← →.
  - Se ajustan los cuadros por segundo, cuándo empieza y cuántas veces se repite.
  - Se coloca, se escala y se anima con claves como cualquier objeto.
  - Arreglado de paso: los botones con `disabled: null` salían siempre desactivados.
- [x] **Editor de gráficas** (como el de Moho): en Animación, «📈 Gráficas» enseña la curva real de un canal a lo largo de la acción.
  - Los canales son cualquier número de la pose, también `cara.alegre` o `huesos.cola`; primero salen los que cambian.
  - Cada clave es un punto que se arrastra arriba o abajo para cambiar su valor; un clic en la gráfica mueve el cabezal.
  - [x] Tangentes: en la clave del cabezal, dos asas moradas dan forma al tramo hasta la siguiente. Se guardan como su curva propia; las de serie (suave, lineal, acelerar, frenar, rebote) se convierten al tocarlas.
  - [ ] Pendiente: ver dos canales a la vez.
- [x] **Deformador** (como el de malla de Moho y Cartoon Animator): todo objeto del atrezo, incluida la animación a mano, tiene «Doblar», «Ondear» y «Respirar».
  - Doblar curva el objeto desde la base, como un árbol con viento o una caña con peso; Ondear le pasa una onda que sube; Respirar lo hace latir suave.
  - Se animan con claves (casilla «Animar con claves»). Cuesta 0,3 ms por objeto y fotograma.
  - [x] También en las capas de las láminas: «Deformar» en cada capa usada, con doblar desde el borde de abajo del dibujo, ondear y respirar. Cuesta unos 4–5 ms por capa y fotograma; mientras se deforma, sus movimientos propios se pausan.
  - [ ] Pendiente: piezas del personaje y una rejilla de puntos arrastrables (deformación libre a mano).
- [x] **Efectos de capa** (como los de Moho): sombra, desenfoque, resplandor (con el color de la luz de la escena) y opacidad.
  - En los objetos son parámetros más y se animan con claves; en los personajes, «Efectos de capa» en su panel.
  - [x] Máscaras: un objeto o un personaje se ve solo dentro de la forma de otro objeto (asomar por una puerta o una ventana; una animación a mano dentro de un marco). «ocultarla» esconde el objeto que hace de máscara.
  - [ ] Pendiente: efectos en las capas de las láminas.
- [x] **Modo VTuber** (como el seguimiento facial de Cartoon Animator): `vtuber.html` mueve al personaje con tu cara (MediaPipe en el navegador) y tu voz, con emociones (1–8) y gestos (Q–Y). `vtuber.html?salida` lo saca con el fondo transparente para la fuente de navegador de OBS → cámara virtual (Zoom, Meet, Discord, directos).
  - [ ] Pendiente: probarlo con una webcam de verdad y afinar las escalas (en el navegador de pruebas no hay cámara: los signos se comprobaron pasando al detector el propio personaje dibujado).
  - [ ] Pendiente: gestos propios del personaje en las teclas y manos con la cámara (seguimiento de manos de MediaPipe).
  - [ ] Pendiente: avisar en el editor cuando la cabeza vectorial queda desfasada (`m.cabezaDesfasada`) y ofrecer rehacerla.
- [x] **Interfaz limpia y adaptable** (pedido el 14 nov 2026): `tema.css` + `interfaz.js` en las cuatro páginas.
  - Barra con las secciones y un menú ⋯; lista con buscador y ＋; panel en pestañas.
  - En el teléfono, el lienzo con la lista y los ajustes como hojas.
  - [ ] Pendiente: el taller de dibujo y las ventanas (curvas, correcciones) con el mismo aspecto, y la línea de tiempo de Escenas más cómoda en el teléfono.
- [x] **Smart Bones como en Moho** en la marioneta libre (15 nov 2026). Cada hueso lleva una acción en grados:
  - varias claves con curva y los dos sentidos;
  - edición sobre el lienzo: puntos de todas las capas, también formas líquidas, y giros de otros huesos;
  - varias acciones sumadas y diales.
- [x] Antes, versión simple: una forma clave conducida por un hueso entre dos ángulos (sigue disponible y se suma).
  - [ ] Pendiente: lo mismo en el muñeco con las piezas (conducidas por codo, rodilla, giro o cabeza) y unificarlo con las correcciones por ángulo de la marioneta vectorial.
  - [ ] Pendiente: correcciones por ángulo con alcance ajustable y elección de vista.
  - [ ] Pendiente: avisar cuando la cabeza vectorial está desfasada y poder corregir la parte automática (ojos, cejas, boca y barba).
- [x] **Pedro (vectorial) sin roturas en ninguna vista** (15 nov 2026). La hoja de revisión `hoja.html` dibuja un personaje en 16 giros, 9 poses y 8 caras. Arreglos de la cabeza para todos los personajes:
  - pelo del lado de atrás en perfil, sin escalón;
  - orejas y patillas que se desplazan enteras en vez de aplastarse;
  - la barba ya no sube como una astilla hasta el ojo en perfil;
  - más pelo en la nuca.
  - nariz, boca y bigote apoyados en el contorno real de la cara (de perfil ya no flotan fuera); la barba de perfil cubre la quijada y llega a la boca.
  - [ ] Pendiente, por el estilo 2,5D: a 67,5° el ojo lejano queda cortado por el borde de la cara.
- [x] **Cada forma, su hueso** en la marioneta libre (15 nov 2026): dentro de una capa, cada forma puede seguir a un hueso sin doblarse (mandíbula, ojo, ala), también en grupos líquidos y con formas clave.
- [x] **Formas clave** (animar los puntos de un dibujo, como en Moho; 15 nov 2026).
  - Otras versiones de una pieza o capa con los mismos puntos movidos, que se mezclan con deslizadores, claves y curvas. Las formas líquidas se recalculan con ellas: una boca que resta se abre.
  - [ ] Pendiente: en las piezas que se doblan (`doblar`); en las capas de las láminas y en el atrezo dibujado; y un modo «animar puntos» directamente en la línea de tiempo, sin pasar por el taller.
- [x] **Marionetas complejas** (15 nov 2026), generadas por `editor-personajes/generadores/marioneta-compleja.js`. Hoja de revisión: `/audio/editor-personajes/generadores/prueba-compleja.html?id=…`. Escena de prueba: `prueba-marioneta-compleja`.
  - **Eliab, pastor:** 63 huesos.
    - Columna en tres tramos, cuello y clavículas: los hombros suben.
    - Dedos de perfil con tres falanges y pulgar de dos, con diales `puno` y `senala`.
    - Tobillo y dedos del pie.
    - Cara con 18 formas clave: párpados, cejas en tres puntos, mejillas, boca, barbilla, miradas y guiño.
    - Ropa por capas: túnica con cenefa, faja con colas, correa y zurrón, cinta con colas. El cayado es una variante.
    - Cinco acciones: esperar, saludar, contar con los dedos, no sé y señalar.
  - **Oveja:** 22 huesos.
    - Patas de tres tramos.
    - Mandíbula que bala con la voz.
    - Orejas y cola con física.
    - Dial «pacer».
    - Tres acciones: andar, pacer y balar.
  - **Motor (`comun/libre.js`):**
    - `hueso.fisica` (péndulo, con `colgar`). También precalcula el segundo anterior en Escenas.
    - Cara automática: las formas clave `parpadeo`, `abre`, `ancha`, `estrecha`, `dientes` y las que se llaman como una emoción se mueven solas.
    - `hueso.habla` (mandíbula).
    - Pesos limitados con `capa.huesos` o `data-huesos`.
    - Variantes con `capa.grupo`, que también salen en la fila de Variantes del editor.
  - [x] **Vistas** (15 nov 2026, como Cartoon Animator 360).
    - `libre.vistas = [{ giro, huesos, capas }]`, con los mismos nombres de hueso en todas: una pose, una acción o una forma clave vale en cualquier vista.
    - La vista sale del giro del cuerpo y cambia por corte.
    - La cabeza elige su propia vista con `cabeza`: las capas con `parte: "cabeza"` se dibujan sobre el cuello de la vista del cuerpo.
    - Si solo hay giros positivos, los negativos se reflejan.
  - [x] **Eliab y la oveja en 8 vistas** (0, ±45, ±90, ±135, 180), sacadas de un modelo 3D sencillo en `pastor-vistas.js` y `oveja-vistas.js`.
  - [x] Respiración automática (`libre.respira`).
  - [x] Acciones nuevas de Eliab: andar, correr, girarse (cabeza primero), orar y pensar.
  - [ ] Pendiente: los giros de hueso son en el plano de la pantalla, así que andar o pacer de frente se ven raros (mejor de perfil o de 3/4). Haría falta una corrección por vista.
  - [ ] Pendiente: mirando a la izquierda, «mirar a la cámara» necesita la cabeza al revés; acciones que se reflejen solas según hacia dónde mira.
- [x] **Formas líquidas** (como las *liquid shapes* de Moho, hecho el 15 nov 2026): unir, restar e intersecar formas sin perderlas.
  - Cada una sigue siendo una forma con sus puntos, que se anima y se dobla con los huesos.
  - Se combinan al dibujar, con máscaras y recortes SVG, y el contorno de la unión se saca con el truco de pintar los trazos debajo de los rellenos.
- [x] **Pinceles y tableta gráfica** en el taller (15 nov 2026): trazos con presión convertidos en formas vectoriales.
  - Seis pinceles (tinta, rotulador, lápiz con grano, pincel seco, pluma caligráfica, relleno) y pinceles propios.
  - Estabilizador en vivo, todos los puntos del lápiz, inclinación y goma en el otro extremo del lápiz.
  - Sin palma, y con dos dedos se mueve y se acerca la vista.
  - [ ] Pendiente: probarlo con una tableta real (Wacom, Huion, iPad con Sidecar) y afinar las curvas de presión. En el navegador de pruebas se simuló el lápiz.
  - [ ] Pendiente: más texturas (acuarela vectorial, carboncillo) y editar el grosor de un trazo ya hecho.
  - [x] *(pedido y hecho el 15 nov 2026)* **Brochas avanzadas sobre vectores, como las de Moho.**
    - **Qué es:** la brocha es un estilo que se aplica sobre el trazado vectorial. El trazo sigue siendo una curva con sus puntos, que se edita, se anima y se dobla con los huesos, y la brocha lo «pinta» al dibujarlo. Cambiar de brocha no rehace el dibujo.
    - **Brochas que simulen dibujo a mano**, empezando por las más útiles para el canal:
      - lápiz de grafito, con grano, borde irregular y presión que oscurece;
      - lápiz de color;
      - carboncillo y difumino;
      - tiza y pastel;
      - cera;
      - tinta con plumilla, con grosor por velocidad y presión;
      - pincel seco;
      - acuarela, con borde más oscuro y transparencia;
      - rotulador;
      - aerógrafo suave para sombras.
    - **Ajustes de cada brocha**, como en Moho:
      - textura o «sello» que se repite a lo largo del trazo;
      - espaciado;
      - ángulo, que siga la dirección del trazo o vaya fijo;
      - variación al azar de tamaño, ángulo, posición y opacidad;
      - mezcla del color con la textura del papel;
      - semilla fija, para que no «hierva» en cada fotograma, o hervor a propósito para el estilo dibujado a mano;
      - grosor variable a lo largo del trazo, editable después.
    - **Biblioteca:** guardar brochas propias e importar texturas (PNG en escala de grises).
    - **Que salga igual en el vídeo:** con filtros SVG o un patrón por trazo, y sin hacer lento el lienzo.
    - Que sirva también en los rellenos: relleno sombreado a lápiz y trama.
    - [x] Hecho (15 nov 2026):
      - 8 brochas nuevas: grafito, lápiz de color, carboncillo, tiza y pastel, cera, plumilla, acuarela y aerógrafo;
      - 13 texturas, con escala del grano, borde irregular y semilla fija;
      - texturas propias en PNG;
      - «Textura de la forma» para cambiar la brocha de cualquier forma ya dibujada, también en rellenos, con trama y trama cruzada.
      - Las texturas van dentro del SVG de la pieza y salen igual en el vídeo.
    - [ ] Pendiente: «hervor» a propósito (que la textura cambie de semilla en cada fotograma) y editar el grosor del trazo a lo largo después de dibujarlo.
- [x] **App de escritorio** (Electron, `app-escritorio/`, versión 0.1).
  - Instalador de Windows de 93 MB.
  - Arranca el servidor por dentro, guarda los datos en Documentos/Fe en Beta Editor y la primera vez copia los ejemplos.
  - Sin GitHub y solo visible desde ese ordenador.
  - [x] Versión 0.3: actualizaciones automáticas desde GitHub Releases. El repositorio se hizo público para eso, y el menú ⋯ tiene «Buscar actualizaciones».
  - [x] Versión 0.2: render a MP4 sin nada instalado. HyperFrames, su Chrome y ffmpeg van dentro; instalador de 237 MB.
  - [ ] Pendiente: montar la música sin el Python de VoiceStudio (pasarlo a Node), el detector de caras sin internet, el instalador para Mac y la firma de código.

## Proyectos (17 dic 2026)
- [x] **Proyectos en carpetas** donde quiera el usuario.
  - Nuevo, abrir y recientes; biblioteca común para acciones, andares y personajes de base.
  - Renders dentro del proyecto; ventana de Windows en la app y explorador propio en el navegador.
- [x] Repartido lo que había en `shorts-flow` (17 dic 2026, `editor-personajes/repartir-proyectos.py`).
  - 15 proyectos, cada uno en `<vídeo>/proyecto-editor/`; 379 archivos movidos.
  - En la biblioteca quedan 15 personajes (los de base y los que comparten varios vídeos) y 13 láminas.
  - [x] Los vídeos siguen cargando `shorts-flow/personajes/todos.js`: el editor lo rehace con la biblioteca y todos los proyectos registrados.
  - [ ] Copia de seguridad de los proyectos: ya no están en el repo de GitHub del editor, solo en la carpeta de cada vídeo.
- [ ] Láminas: marcar las de la biblioteca en el selector de Escenas y poder llevarlas al proyecto desde allí (el servidor ya lo permite: `/api/laminas/<n>/mover`).
- [ ] Archivar proyectos terminados (que no salgan en recientes).

