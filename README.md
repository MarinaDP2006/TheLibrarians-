# THE LIBRARIANS: CRÓNICAS DEL ANEXO

Fan game web inmersivo inspirado en *The Librarians*.

- **Web/Juego:** https://the-librarians.onrender.com/
- **Render:** https://dashboard.render.com/static/srv-dc4v1eei0phs73bon7jg/deploys

## Una sola web, un solo despliegue

El juego y la enciclopedia forman parte del mismo sitio estático y del mismo repositorio. `index.html` contiene la experiencia principal y `enciclopedia.html` es una página interna a la que se accede desde la navegación del Anexo y desde la que se puede volver al juego. Ambas páginas comparten las hojas de estilo, los datos, las imágenes y el resto de recursos del proyecto. Se publican juntas en el mismo servicio de Render; no requieren una segunda aplicación ni otro despliegue.

## Experiencia

- Portal de Biblioteca con vídeo ambiental `intro.mp4`, imagen de respaldo de la sala principal y música en bucle `Intro-web.mp3` (la reproducción sonora comienza tras la primera interacción, según las políticas del navegador). La introducción audiovisual secundaria conserva controles propios.
- Enciclopedia integrada en el mismo sitio, disponible en `enciclopedia.html`, con consulta por categorías, búsqueda y fichas relacionadas. Los accesos desde las salas abren directamente la colección seleccionada.
- Creación de personaje original y selección de bibliotecarios del equipo.
- Biblioteca organizada en tres películas y cuatro temporadas.
- Biblioteca 3D WebGL con Three.js: sala de lectura monumental, galerías, estanterías, mobiliario, iluminación, escalera, corredor de puertas y dependencias explorables con objetos interactivos. En PC admite teclado, ratón y rueda; en móvil incorpora controles táctiles de movimiento, giro por arrastre y zoom en pantalla.
- Archivo cinematográfico con fichas de las tres películas, personajes, antagonistas, artefactos y lugares relacionados.
- Catálogo de los **42 episodios** de las cuatro temporadas (10 + 10 + 10 + 12), con título original, fecha de emisión y sinopsis en español. Las fichas episódicas son registros de catálogo; no son todavía 42 aventuras jugables independientes.
- Archivo de personajes, artefactos, antagonistas, lugares, bibliotecas y anexos, salas y dependencias, líneas ley y fenómenos mágicos integrado en la web. Incluye búsqueda contextual sin distinción de acentos, filtros por tipo de registro y por departamento del personal, progreso por perfil, extractos, fichas conectadas y referencias a películas o episodios de origen. Los expedientes canónicos incorporan enlaces a sus fuentes de consulta e ilustraciones propias para las salas y categorías mágicas.
- Siete campañas narrativas con escenas, decisiones, acertijos, consecuencias y finales.
- Radio del Anexo para conversar con el equipo, pedir orientación contextual, solicitar ánimo y consultar la confianza. La ayuda orienta sin revelar automáticamente las soluciones. Las llamadas entrantes son opcionales y no interrumpen la escena.
- Música, ambientes y efectos sonoros, además de animaciones de interfaz y transiciones.

## Fuentes del archivo

La enciclopedia toma como referencia de consulta la [The Librarians Wiki](https://thelibrarians.fandom.com/wiki/The_Librarians_Wiki). Las fichas incluyen enlaces a las páginas concretas utilizadas. El contenido de la wiki comunitaria está sujeto a sus condiciones de atribución y licencia; las descripciones del proyecto se redactan y resumen de forma propia.

## Acertijos y dificultad

El catálogo contiene **35 pruebas** distribuidas entre las siete campañas. El rediseño incorpora cuatro niveles de dificultad, retos de palabra, secuencias, deducción y seis cifrados César. Cada prueba incluye disciplina, evidencias y explicación de la solución. La radio es el canal de ayuda contextual: orienta por etapas, pero no completa letras, secuencias ni revela la respuesta.

La progresión general de las campañas es 1 → 2 → 2 → 3 → 3 → 4 → 4. La dificultad real y el equilibrio de los distractores siguen sujetos a pruebas manuales de juego.

## Partidas y perfiles
- El juego guarda automáticamente el progreso en el almacenamiento local del navegador, separado por perfil de bibliotecario o personaje original.
- El progreso también puede exportarse e importarse mediante archivos JSON para trasladarlo manualmente a otro dispositivo.
- El guardado local no sincroniza automáticamente entre dispositivos ni utiliza una cuenta remota.

## Desarrollo local
1. Descarga o clona el repositorio.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta:

```bash
python3 -m http.server 8000
```

4. Abre http://localhost:8000 en el navegador.
También puedes abrir `index.html` directamente, aunque un servidor local evita algunas restricciones del navegador al cargar recursos.

## Estructura principal
```text
TheLibrarians/
├── index.html
├── css/
├── js/
│   ├── datos.js
│   ├── dialogos.js
│   ├── inmersion.js
│   └── juego.js
├── audio/
├── imagenes/
├── docs/
└── tests/
    └── validate-project.mjs
```

## Pruebas automatizadas
Con Node.js instalado:
```bash
node --check js/datos.js
node --check js/dialogos.js
node --check js/inmersion.js
node --check js/juego.js
node tests/validate-project.mjs
```
Las pruebas automatizadas comprueban estructura, integridad de datos, relaciones narrativas, guardado, radio y reglas de juego. No sustituyen una prueba manual completa en navegador ni una revisión visual de todas las escenas.


## Experiencia de entrada

- El portal integra un vídeo ambiental en segundo plano, música MP3 con control visible y accesos directos a las categorías correctas de la enciclopedia.
