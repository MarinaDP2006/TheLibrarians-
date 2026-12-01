# PR #20 · Enciclopedia de lugares y escenarios de temporada

## Objetivo

Completar el índice geográfico de la Biblioteca. Antes de este bloque, los lugares de la Enciclopedia procedían únicamente de las fichas de las tres películas; los episodios de la serie solo aportaban relaciones de personajes.

## Cambio aplicado

Se incorporan **25 lugares y escenarios** repartidos entre las cuatro temporadas. Cada registro contiene:

- identificador estable;
- temporada y campaña asociada;
- escena concreta que lo representa;
- descripción basada en el texto de esa escena;
- uno o varios episodios relacionados.

Los lugares se añaden al grafo de la Enciclopedia y se conectan con los personajes, artefactos y antagonistas asociados a la campaña y a los episodios vinculados. Las fichas de los episodios muestran también sus lugares indexados.

## Inventario

| Temporada | Escenarios |
|---|---|
| 1 · La Corona del Rey Arturo | Hospital de Cassandra, cámara acorazada de Ginebra, círculo celta de la Selva Negra, Torre de Londres, Anexo de la Biblioteca y Ciudad de Luz |
| 2 · La Tempestad de Próspero | Cueva bajo el cementerio, centro de investigación temporal, pueblo de las vidas ideales, Portland convertida en la isla de Próspero y Londres de 1611 |
| 3 · El Dios del Caos | Excavación de Egipto, retiro vampírico, hotel de la convención demoníaca, Triángulo de las Bermudas, Shangri-La y Biblioteca bajo asedio |
| 4 · El Vínculo | Faro de Alejandría, casino de la suerte robada, escenario de cine negro, Tumbas del Tiempo, bosque de las desapariciones, Havenport, Feud y entrada trasera de la Biblioteca |

## Descubrimiento y guardado

Los registros de lugares se desbloquean al visitar la escena asociada, no al completar toda la campaña. Se utiliza el historial de escenas visitadas de cada partida (`m{misionId}_{escenaId}`), por lo que el descubrimiento permanece separado por perfil y se conserva en el guardado existente.

Las fichas de episodio muestran los lugares relacionados con ese episodio. Los registros de la Enciclopedia conservan enlaces navegables a personajes, artefactos y antagonistas.

## Validaciones

- Los 25 lugares tienen escena válida dentro de su campaña.
- Todos los episodios relacionados existen y pertenecen a la misma temporada que el lugar.
- Los 25 registros aparecen en el grafo de la Enciclopedia.
- Todas las relaciones del grafo apuntan a registros existentes.
- La prueba de progreso comprueba que visitar una escena de temporada desbloquea su lugar sin exigir terminar la campaña.
- Las fichas episódicas incorporan la sección de lugares relacionados.

La CI del head `db4fe80` ha pasado: sintaxis JavaScript y validación de datos/rutas completadas correctamente. La revisión visual en navegador queda pendiente.
