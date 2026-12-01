# Revisión de acertijos y progresión de dificultad

## Escala de dificultad

- **1 · Fácil:** una deducción principal y pistas directas.
- **2 · Media:** relacionar dos indicios o interpretar una inscripción.
- **3 · Difícil:** combinar información contextual, descartar señuelos y aplicar conocimiento histórico, científico o simbólico.
- **4 · Experta:** resolver una cadena de deducciones, interpretar códigos o reconstruir un mecanismo con varios elementos plausibles.

La progresión general de las campañas queda definida como **1 → 2 → 2 → 3 → 3 → 4 → 4**. Cada acertijo tiene además su nivel propio, que controla la presentación y la cantidad de letras ocultas en los retos de palabra.

## Estado técnico aplicado

El catálogo conserva 35 pruebas. Su distribución actual es:

| Nivel | Pruebas |
|---|---:|
| 1 · Fácil | 1 |
| 2 · Media | 8 |
| 3 · Difícil | 13 |
| 4 · Experta | 13 |
| **Total** | **35** |

Tipos de interacción:

| Tipo | Cantidad |
|---|---:|
| Reconstrucción de palabra | 11 |
| Secuencia | 11 |
| Deducción de opción múltiple | 7 |
| Cifrado César | 6 |
| **Total** | **35** |

Se han reescrito los 35 acertijos, no solo sus niveles. Cada prueba ahora tiene una disciplina, dos evidencias, una explicación de la solución y una pista gradual para la radio. Los seis cifrados César se verifican automáticamente y las once secuencias tienen enunciados específicos que obligan a interpretar el contexto.

Los retos de palabra escalan la cantidad de letras ocultas por nivel: aproximadamente un tercio en el nivel 1, la mitad en el nivel 2, tres cuartas partes en el nivel 3 y cuatro quintas partes en el nivel 4. También se incrementan los señuelos.

## Radio y ayudas

La radio es el canal de ayuda contextual. La primera intervención utiliza la orientación específica del acertijo; las siguientes ofrecen estrategias generales según el tipo de prueba. Las 11 ayudas de secuencia se han normalizado al campo `pista`, que es el que consume la radio. No se muestran botones de pista duplicados en la pantalla, no se colocan letras automáticamente y la radio no revela la solución.

La ayuda no sustituye la investigación ni completa el mecanismo por la persona que juega.

## Reglas de juego

La vida solo disminuye al fallar una respuesta de un reto. Explorar, desplazarse, investigar, consultar la radio o elegir una ruta narrativa no resta corazones. La dificultad debe venir del razonamiento exigido, no de castigos arbitrarios.

## Pendiente antes de cerrar el bloque

- Revisar los 32 retos que no se han convertido en cifrado para eliminar respuestas demasiado evidentes, pistas que revelen el orden completo y distractores débiles.
- Comprobar que cada nivel representa dificultad real y no solo un número distinto.
- Hacer una partida manual completa de las siete campañas y comprobar el comportamiento de cada interacción.
- Ejecutar CI sobre el commit final y resolver cualquier regresión detectada.

## Verificaciones estructurales realizadas

- Los 35 acertijos han sido reescritos con contenido contextualizado en el canon, disciplinas y evidencias verificables.
- Los cuatro niveles están presentes y el tramo experto contiene 13 pruebas.
- Los seis cifrados incluyen texto, solución y desplazamiento entero, y se descifran correctamente.
- Los 11 retos de secuencia conservan al menos tres pasos y elementos señuelo; sus ayudas se han normalizado para la radio y se han reescrito para no revelar el orden completo.
- La progresión de dificultad de las siete campañas es 1, 2, 2, 3, 3, 4 y 4.
- El análisis estático confirma que las 119 escenas de la rama del PR #17 siguen siendo alcanzables.
- La validación estática confirma 35 pruebas, 11 secuencias contextualizadas, 7 pruebas de deducción, 11 respuestas de palabra y 6 cifrados válidos. CI del commit `b2f9ed1`: **677/677 pruebas superadas**. La validación automatizada está verde; queda la partida manual para cerrar la experiencia jugable.
