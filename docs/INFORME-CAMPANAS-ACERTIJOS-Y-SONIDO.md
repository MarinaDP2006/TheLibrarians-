# Ampliación de campañas, reglas de vida y diseño sonoro

## Campañas y acertijos
- Se mantienen las siete campañas originales y su continuidad.
- Se añadieron dos escenas de prueba a cada campaña: 14 escenas nuevas.
- Las campañas pasan de 105 a 119 escenas.
- Los acertijos y pruebas pasan de 21 a 35.
- Las pruebas nuevas incluyen secuencias de observación y deducción, cámaras temáticas, inscripciones y acertijos vinculados al artefacto de cada campaña.
- Cada nueva cadena conserva las opciones y bifurcaciones originales después de superar las dos pruebas añadidas.
- La dificultad general de las siete campañas se eleva al máximo de tres estrellas, afectando a la ocultación de letras en los puzles de palabra.

## Reglas de vida
- Los corazones no disminuyen por explorar, desplazarse, elegir una ruta arriesgada o consumir tiempo.
- Los costes narrativos de algunas decisiones afectan al Caos y a la confianza, no a la vida.
- Cada respuesta incorrecta en un puzle resta un corazón.
- Ya no existe un primer intento fallido gratuito.
- Si los corazones llegan a cero, Jenkins evacúa al equipo al Anexo y se puede reintentar la misión.

## Audio creado para el juego
Recursos generados localmente en WAV, sin incorporar material musical externo:

### Ambientes en bucle
- `annex.wav`: sala amplia y silenciosa del Anexo.
- `jungle.wav`: insectos, aire húmedo y vegetación distante.
- `temple.wav`: resonancia grave de cámara pétrea.
- `mine.wav`: resonancia subterránea y desprendimientos lejanos.
- `crypt.wav`: ambiente cerrado y grave de cripta.
- `castle.wav`: viento entre arcos y resonancias de piedra.
- `storm.wav`: viento y lluvia distante.
- `egypt.wav`: viento seco y resonancia desértica.
- `loom.wav`: zumbido arcano grave y pulsación ambiental.

### Efectos breves
- `libro-abrir.wav`: apertura de cubierta antigua.
- `pagina-pasar.wav`: paso de página/pergamino.
- `pasos-correr.wav`: carrera sobre superficie firme.
- `templo-piedra.wav`: puerta o bloque de piedra en movimiento.
- `mecanismo-antiguo.wav`: engranajes y mecanismo de artefacto.
- `radio-estatica.wav`: entrada de radio con estática breve.

El audio ambiental cambia por campaña. Los efectos de carrera, piedra y mecanismo se activan según el contenido de la escena. Los controles de sonido detienen y reanudan los ambientes.

## Verificación
- `node --check js/juego.js`: correcto.
- `node --check js/datos.js`: correcto.
- `node --check tests/validate-project.mjs`: correcto.
- `node tests/validate-project.mjs`: 614/614 pruebas superadas.
- Se validaron enlaces de escenas y existencia de recursos sonoros.
- No se ha realizado una prueba visual ni una partida manual completa en navegador.
- No se ha publicado el cambio en GitHub ni desplegado en Render.

## Integridad de imágenes
Los 56 archivos de imagen incluidos en el manifiesto SHA-256 siguen coincidiendo exactamente con sus hashes originales.
