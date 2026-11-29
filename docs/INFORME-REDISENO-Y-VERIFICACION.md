# Informe de revisión y cambios

## Base de trabajo
- Proyecto: The Librarians · Crónicas del Anexo.
- Fuente: ZIP aportado por la usuaria, extraído sin alterar los recursos originales.
- Estado inicial de la suite: 549/549 pruebas superadas.
- Recursos gráficos originales: 56 imágenes.

## Cambios realizados
1. Interfaz posterior a la intro:
   - Paleta azul tinta, verde petróleo, pergamino, cuero y latón envejecido.
   - Paneles con tratamiento de libro/encuadernación, bordes y sombras más sobrios.
   - Eliminados el símbolo situado sobre «Crónicas del Anexo», el lema y encabezado redundantes de la intro, y los párrafos explicativos repetidos del Anexo.
2. Selección de protagonistas:
   - Flynn, Eve, Jenkins, Cassandra, Jacob Stone y Ezekiel se pueden seleccionar desde sus tarjetas.
   - Seleccionar un protagonista abre la preparación de su siguiente misión disponible.
   - Flynn conserva los tres Relatos iniciales. Los demás protagonistas comienzan en la misión 4 y no pueden entrar en los relatos exclusivos de Flynn.
   - La progresión posterior sigue requiriendo completar el tomo anterior.
3. Radio:
   - Se conserva la radio manual y la ayuda contextual existente.
   - La llamada automática sigue activándose tras 120 segundos en la misma escena.
   - La llamada automática elige a un miembro activo del equipo cuando hay uno disponible.
4. Audio:
   - Retirados los efectos de pitidos y tonos electrónicos sintetizados.
   - Reemplazados por texturas breves filtradas para página, puerta, radio, acierto, error y victoria.
   - La pista musical única incluida (`Intro-web.mp3`) mantiene niveles distintos según el Anexo, relatos y misiones.
   - No se han inventado pistas musicales por localización: el ZIP no contiene bandas sonoras separadas por misión o escenario.
5. Documentación y pruebas:
   - README actualizado para describir con precisión la música incluida y los límites de verificación.
   - Pruebas ampliadas para comprobar los cambios de intro, interfaz, rutas de protagonistas, bloqueo de relatos, temporizador de radio y ausencia de tonos sintéticos.

## Conservación de recursos
- Los 56 archivos de imagen se compararon mediante SHA-256 antes y después.
- Ninguna imagen original fue modificada.

## Verificación
- `node --check js/juego.js`: correcto.
- `node --check js/datos.js`: correcto.
- `node tests/validate-project.mjs`: 566/566 pruebas superadas en la última ejecución.
- No se ha realizado una prueba visual en navegador.
- No se ha publicado ningún cambio en GitHub ni desplegado en Render.

## Límites pendientes
- El ZIP contiene una sola pista musical. Para tener música realmente distinta por misión, localización y acción hacen falta archivos musicales separados y adecuados.
- La validación automatizada no demuestra por sí sola que cada final haya sido recorrido manualmente. Se recomienda una prueba de juego de las seis rutas finales en navegador.
