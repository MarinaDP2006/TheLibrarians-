# Informe de correcciones técnicas

Proyecto: The Librarians: Crónicas del Anexo  
Base de trabajo: contenido de `TheLibrarians--main.zip` entregado en esta conversación.

## Archivos modificados
- `js/juego.js`
- `js/datos.js`
- `tests/validate-project.mjs`

## Correcciones aplicadas

1. **Ejecución duplicada de decisiones**
   - Se eliminó el segundo bloque repetido de consecuencias en `ejecutarOpcion()`.
   - Los efectos de una decisión se aplican una sola vez.
   - Se conserva la sustitución de decisiones morales y el registro de confianza de la primera implementación.

2. **Escenas duplicadas**
   - Se consolidaron las definiciones repetidas de `decision_lanza`, `decision_salomon` y `decision_caliz`.
   - Se conservaron las versiones completas, que incluyen `capitulo: "Relato de Flynn"`.

3. **Temporizadores de puzles**
   - Se añadió un registro de callbacks vinculados a la escena activa.
   - Al abandonar o cambiar de escena, los callbacks pendientes se cancelan y se invalida cualquier callback antiguo que ya estuviera encolado.
   - Se aplicó a las comprobaciones y reintentos temporizados del puzle de palabra y a los resultados de puzles.

4. **Ayuda automática**
   - El intervalo global de vigilancia se almacena y se evita crear intervalos duplicados si se vuelve a inicializar el motor.

5. **Pruebas de regresión**
   - Se añadieron comprobaciones para detectar las tres claves duplicadas, la aplicación duplicada de efectos y la cancelación de temporizadores obsoletos.

## Restricciones respetadas
- No se han editado, sustituido, renombrado ni recomprimido los archivos de imagen.
- No se ha añadido autoguardado ni sincronización en la nube.
- Se mantiene la exportación e importación manual de partidas JSON.
- No se ha modificado la dirección artística, el HTML, la música ni los recursos visuales. La integración de `Intro-web.mp3` y los cambios de audio/diseño quedan separados para evitar solaparse con el trabajo que está realizando Gemini.

## Validación ejecutada
- `node --check js/juego.js`: correcto.
- `node --check js/datos.js`: correcto.
- `node tests/validate-project.mjs`: **545/545 pruebas superadas**.

Estas pruebas son automatizadas. No equivalen a una prueba visual completa en navegador ni a una publicación comprobada en Render.

## Mejoras adicionales integradas en la versión fusionada

6. **Bloqueo defensivo en `ejecutarOpcion()` (`js/juego.js`)**
   - Se añadió doble validación al inicio de `ejecutarOpcion()` para impedir la ejecución de opciones sin la habilidad requerida (`opc.nec`) o sin los requisitos narrativos cumplidos (`opc.req`), incluso si se invoca directamente desde código.

7. **Dirección artística realista en vitrina de artefactos (`css/estilo.css`)**
   - Se sustituyó la rotación continua `rotateY(360deg)` sobre fotografías 2D de artefactos obtenidos por un realce luminoso sobrio y una elevación suave al pasar el cursor.

8. **Integración de música principal (`Intro-web.mp3` en `index.html` y `js/juego.js`)**
   - Se conectó `Intro-web.mp3` como música principal en bucle de toda la web (intro, Anexo y misiones), controlada por el botón de sonido (`#btn-sonido`), con pausa automática al cambiar de pestaña y respaldo al sintetizador WebAudio solo si el MP3 falla al cargar. Los efectos de sonido (clics, paso de página, puerta, radio, victoria) siguen activos.
