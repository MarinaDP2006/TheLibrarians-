# Auditoría inicial del catálogo de imágenes

**Alcance:** primera revisión de los archivos de imagen del repositorio y de las referencias locales presentes en `js/datos.js`.

## Duplicados binarios confirmados

Se compararon los identificadores de objeto Git de los archivos del árbol del repositorio. Estos grupos contienen archivos con contenido idéntico, aunque tengan nombres distintos:

- `imagenes/escenarios/m1-biblioteca.jpg` y `imagenes/escenarios/m1-biblioteca-secreta.jpg`.
- `imagenes/escenarios/m4-anexo.jpg`, `imagenes/escenarios/m5-libros.jpg` y `imagenes/escenarios/m7-anexo.jpg`.

Un duplicado binario no demuestra por sí solo que la reutilización narrativa sea incorrecta. Antes de sustituirlo hay que identificar el escenario exacto, localizar una referencia visual de la serie y verificar que la imagen nueva corresponde a ese lugar y episodio.

## Criterio para las siguientes sustituciones

1. Identificar la ficha, personaje, lugar, episodio o misión a la que corresponde cada imagen.
2. Buscar primero fotogramas o material oficial y contrastar el contexto.
3. No reutilizar una imagen para entidades distintas solo porque tenga una estética parecida.
4. Si no se encuentra una imagen exacta, marcarla como aproximada y no presentarla como fotograma canónico.
5. Conservar una procedencia verificable para las imágenes incorporadas.
6. Revisar recortes, resolución, orientación, derechos de uso y visualización en móvil y escritorio.

## Automatización incorporada

`tests/audit-images.mjs` comprueba que las rutas locales de imagen declaradas en los datos existen y señala grupos de archivos binariamente idénticos. Los duplicados se notifican como advertencias, no como errores automáticos, porque algunas escenas pueden compartir legítimamente una imagen hasta que se consiga una sustitución verificada.

La auditoría no declara que las imágenes sean canónicas ni que su contenido visual sea correcto. Esa verificación requiere revisar cada imagen y su fuente.
