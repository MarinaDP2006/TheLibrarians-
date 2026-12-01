# Auditoría inicial de acertijos

## Alcance de esta auditoría

Revisión estática del catálogo de misiones en `js/datos.js`, rama `mejora/acertijos-dificultad-progresiva-v1`. No se han cambiado todavía las soluciones ni el progreso de las partidas. Esta auditoría sirve como línea base para el rediseño.

## Inventario actual

El catálogo contiene **35 acertijos** distribuidos así:

| Tipo de interacción | Cantidad | Porcentaje |
|---|---:|---:|
| Respuesta de palabra | 18 | 51,4 % |
| Secuencia | 11 | 31,4 % |
| Test de opción múltiple | 6 | 17,1 % |

La dificultad declarada está concentrada en los dos primeros niveles:

| Dificultad declarada | Cantidad |
|---|---:|
| 1 | 26 |
| 2 | 9 |
| 3 o superior | 0 |

No existe todavía una progresión real de dificultad avanzada en los metadatos: ninguna prueba está clasificada en nivel 3 o superior.

## Problemas detectados

1. **Poca variedad de interacción.** Aunque algunas escenas hablan de arqueología, cifrados, mecanismos o deducción, el motor solo recibe tres tipos de interacción: palabra, secuencia y test. Un cifrado puede acabar reducido a escribir una palabra, sin manipular ni descifrar el código.
2. **Respuestas demasiado evidentes.** Hay acertijos de palabra cuya solución se repite casi literalmente en el texto de la escena o se obtiene por asociación inmediata. Ejemplos detectados: HONOR y CALIZ.
3. **Dificultad infravalorada.** 26 de 35 acertijos están marcados como nivel 1. Los nueve restantes son nivel 2. La etiqueta no distingue entre reconocer un dato, combinar varias pruebas o resolver un mecanismo de varias etapas.
4. **Pistas con esquemas distintos.** 24 pruebas usan `pista` y 11 usan `ayuda`. El motor debe normalizar estos campos y la radio debe ofrecer orientación gradual, sin entregar la solución.
5. **Secuencias demasiado guiadas.** Varias pruebas incluyen en el texto o en la ayuda el orden casi completo. La jugadora termina copiando una secuencia en vez de deducirla.
6. **Pocas pruebas de razonamiento sostenido.** Faltan retos que exijan cruzar documentos, comparar fuentes, identificar anacronismos, traducir fragmentos, interpretar símbolos o deducir un mecanismo a partir de observaciones.
7. **La respuesta correcta no siempre demuestra comprensión.** En los test de opción múltiple, una opción puede destacar por su redacción o por descarte superficial. Hay que diseñar distractores plausibles y exigir que la evidencia del expediente permita justificar la respuesta.

## Criterios para el rediseño

- Conservar la narrativa, los personajes, los lugares y los artefactos ya establecidos; mejorar el reto sin romper la continuidad.
- Diseñar la dificultad por razonamiento requerido, no por longitud del texto.
- Introducir progresivamente observación, deducción, arqueología, historia, símbolos, idiomas, cifrados, lógica y mecanismos.
- Reservar los niveles altos para retos de varias etapas que combinen al menos dos fuentes de información.
- Evitar que el enunciado revele la respuesta o que una única palabra de la escena resuelva el reto.
- Las pistas de radio deben orientar por etapas: observación, relación entre pruebas y método; nunca revelar la respuesta ni completar acciones por la jugadora.
- Mantener la regla de daño: solo un fallo al resolver un acertijo puede reducir vida. Explorar, leer, conversar y tomar decisiones narrativas no deben hacerlo.
- Cada acertijo debe tener una solución verificable, criterios de aceptación y pruebas automatizadas.
- Las partidas antiguas deben seguir siendo compatibles; no reiniciar ni reescribir datos de guardado.

## Plan de trabajo propuesto

1. Normalizar el esquema de datos y los niveles de dificultad sin cambiar todavía las soluciones.
2. Definir interacciones nuevas reutilizables para cifrados, símbolos, mecanismos y deducción por evidencias.
3. Rediseñar primero una muestra de acertijos de cada campaña y validar dificultad, claridad y pruebas.
4. Sustituir gradualmente los acertijos triviales o repetitivos por retos originales de varias etapas.
5. Añadir pruebas que cubran solución correcta, errores, pistas de radio, progreso y compatibilidad de guardados.

## Estado

- [x] Inventario de tipos y niveles.
- [x] Identificación de inconsistencias y patrones demasiado guiados.
- [ ] Normalización del esquema.
- [ ] Diseño de interacciones nuevas.
- [ ] Rediseño y sustitución de acertijos.
- [ ] Pruebas completas.


## Actualización tras el primer rediseño

La tabla anterior conserva la fotografía inicial de la auditoría. Después de esa revisión, el PR #17 ha aplicado una primera progresión:

- Campañas 1–7: dificultad general 1, 2, 2, 3, 3, 4 y 4.
- Los 35 acertijos se distribuyen ahora en niveles 1 (1 prueba), 2 (8), 3 (13) y 4 (13).
- Se han añadido seis interacciones de cifrado César y se ha retirado la clave visible de la interfaz.
- Las ayudas de las 11 secuencias se han normalizado y reescrito. La radio conserva la orientación contextual; no rellena letras ni resuelve pruebas automáticamente.
- Los 35 acertijos se han reescrito en una segunda entrega con preguntas nuevas, disciplinas, evidencias y explicaciones. CI del commit `b2f9ed1`: **677/677 pruebas superadas**. Solo queda la partida manual y el ajuste fino de dificultad.

Para el estado actual debe consultarse `docs/REVISION-ACERTIJOS-POR-DIFICULTAD.md`. Esta auditoría se mantiene como registro de los problemas detectados al inicio.
