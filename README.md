# THE LIBRARIANS: CRÓNICAS DEL ANEXO

Fan game web inmersivo inspirado en las películas (2004-2008) y la serie *The Librarians* (2014-2018). Es gratis, no tiene ánimo de lucro y funciona en PC, Mac, tablet y móvil sin instalar nada.

> **Versión preliminar 2.0.** Seguirá cambiando hasta que la versión final esté pulida.

---

## 🏛️ Cómo es el juego

- **Intro cinemática:** las puertas de la Biblioteca se abren entre estanterías en 3D y libros que vuelan, con música.
- **Crea tu personaje** con foto, nombre, edad, chico o chica, y uno de estos orígenes:
  - chica o chico normal,
  - hija o hijo adoptivo de Flynn y Eve (Flynn te crió entre libros; pelo moreno, ojos grises, miedosa y sin saber luchar),
  - hermana o hermano de Cassandra,
  - novia o novio de Ezekiel,
  - amiga o amigo de Jacob Stone,
  - aspirante a Bibliotecaria o Bibliotecario.

  O **juega como alguien del equipo**: Flynn, Eve, Jenkins, Cassandra, Stone o Ezekiel.
- **Cada personaje te conoce según tu historia.** Los tuyos te tratan como familia desde el principio; si eres aspirante, nadie te conoce y tendrás que ganarte su confianza.
- **Fiel al canon, sin viajes en el tiempo.** Las tres películas son *Los Relatos de Flynn*: él te los cuenta en el Anexo y los juegas como él. Desde la serie juegas tú.
- **Misiones largas** basadas en los casos de cada temporada:
  - T1: la Corona del rey Arturo, Excalibur, el Anexo, el Minotauro, la Casa y el Telar del Destino.
  - T2: Próspero y Moriarty.
  - T3: Apep, la D.O.S.A. y la Caja de Pandora.
  - T4: las piedras de Alejandría, el juicio del uno y Nicole Noone.
- **Confianza:** cada personaje tiene un medidor de confianza en ti que sube o baja según lo que hagas en cada misión. Al terminar ves cuánto ha cambiado.
- **Consecuencias y 6 finales.** El Vínculo y el Caos acumulan tus decisiones. En uno de los finales muere Flynn y eliges sucesor; en otro eres tú quien no lo logra; en otro la Biblioteca pide una despedida; en otro todo acaba bien. Además están el de Nicole y el del Caos.
- **Radio del Anexo:** pide ayuda a cualquier Bibliotecario cuando quieras. Si pasas 2 minutos en la misma escena, alguien de tu equipo te llama y te va guiando hasta que salgas. No hay límite de tiempo, salvo una única cuenta atrás que el juego te avisa en pantalla.
- **Botón Atrás** en cada misión: vuelves a la escena anterior y se deshace lo que pasó después.
- **Música y sonidos** compuestos en tiempo real (WebAudio, sin archivos): uno para la intro, otro para el Anexo, para las misiones, para los relatos y para los finales.
- **Animaciones 2D y 3D:** libros 3D en la estantería, artefactos girando, paso de página, transición de la Puerta Trasera y fondos desenfocados para que las imágenes se vean enteras.

## 💾 Guardar y cargar partida (.json)

El juego **no guarda nada solo**, ni en el navegador ni en ningún dispositivo.

1. Para guardar, pulsa el icono de descarga de la barra superior o ve a *Archivo y Guardado → Descargar*. Se descarga un archivo `TheLibrarians_TuNombre_fecha.json` que incluye tu foto.
2. Para seguir otro día, en la pantalla de inicio pulsa **Cargar partida (.json)** y elige ese archivo. Funciona en cualquier móvil u ordenador.
3. Un punto rojo en el icono de descarga avisa de que tienes cambios sin exportar. Si cierras la pestaña con cambios, el navegador te avisa.

## 🚀 Instalación y publicación

**Para jugar en local:**
1. Descarga el repositorio: *Code → Download ZIP* y descomprímelo.
2. Abre `index.html` con Chrome, Edge, Firefox o Safari.
   - Si las imágenes no cargan al abrirlo directamente, abre una terminal en la carpeta y ejecuta `python3 -m http.server 8000`.
   - Después entra en `http://localhost:8000`.

**En Render (gratis):**
1. En Render, crea un *New → Static Site* y conecta el repositorio `TheLibrarians-`.
2. Rellena:
   - Build Command: vacío.
   - Publish Directory: `.`
3. Cada vez que hagas merge en `main`, Render vuelve a publicar solo.

Tienes más detalles en `GUIA-SUBIDA-Y-RENDER.md`.

## 📁 Estructura

```
index.html              Intro, Anexo, misiones, radio
css/tokens.css          Paleta y escalas (Hallmark)
css/base.css            Base tipográfica
css/estilo.css          Diseño del juego, intro 3D, confianza, radio
js/datos.js             Personajes, orígenes, misiones, finales, radio
js/juego.js             Motor: escenas, puzles, confianza, atrás, música, guardado .json
imagenes/               personajes, villanos, artefactos y escenarios
tests/validate-project.mjs  Validador automático (también en GitHub Actions)
```

## 🧪 Pruebas

```bash
node tests/validate-project.mjs
```

Comprueba que todas las escenas enlazan bien, que cada habilidad la tiene alguien de esa parte de la historia, la estructura del guardado y los elementos de la página. Las 7 misiones y los 6 finales se han jugado de principio a fin con un bot, también jugando como Eve.

## 📝 Créditos

The Librarians pertenece a Electric Entertainment y TNT. Esto es un fan game sin ánimo de lucro. Las imágenes son de uso de fan y no se usan con fines comerciales.
