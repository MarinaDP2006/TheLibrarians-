# PR #17 · Auditoría y vínculo de campañas episódicas

## Alcance de esta primera entrega

La Biblioteca ya contiene 42 fichas de episodios (10 + 10 + 10 + 12), pero estas fichas se encuentran marcadas como catálogo. No deben presentarse como 42 aventuras jugables mientras no tengan escenas, decisiones, acertijos, consecuencias y progreso propios.

El juego dispone actualmente de siete campañas principales: las tres películas y cuatro arcos de temporada. La estructura de campañas documentada suma 119 escenas y 35 pruebas. Este PR empieza a conectar ambos niveles sin fingir que el contenido episódico individual ya está implementado.

## Cambio aplicado

Cada episodio incorpora `misionId`, que lo vincula al arco narrativo de su temporada:

| Temporada | Episodios | Campaña asociada |
|---|---:|---|
| 1 | 10 | Misión 4 · La Corona del Rey Arturo |
| 2 | 10 | Misión 5 · La Tempestad de Próspero |
| 3 | 10 | Misión 6 · El Dios del Caos |
| 4 | 12 | Misión 7 · El Vínculo |

Las fichas de episodio muestran ahora el volumen narrativo al que pertenecen. Se conserva el aviso de que la ficha es de catálogo y no una misión individual.

## Inventario estructural verificado

La inspección de los datos de las siete campañas arroja esta distribución:

| Campaña | Escenas | Pruebas |
|---|---:|---:|
| La Lanza del Destino | 12 | 3 |
| Las Minas del Rey Salomón | 9 | 3 |
| La Maldición del Cáliz de Judas | 8 | 3 |
| La Corona del Rey Arturo | 27 | 8 |
| La Tempestad de Próspero | 16 | 6 |
| El Dios del Caos | 16 | 6 |
| El Vínculo | 31 | 6 |
| **Total** | **119** | **35** |

La auditoría de grafo ha comprobado que todas las referencias de opciones apuntan a escenas existentes dentro de su campaña. También se han tenido en cuenta las transiciones especiales por cuenta atrás y por nivel de Caos: con esas aristas incluidas, las **119 escenas son alcanzables desde el inicio**. Por tanto, no se debe confundir una escena con cero opciones entrantes ordinarias con una escena inalcanzable.

La distribución revela además un desequilibrio: las tres campañas cinematográficas tienen entre 8 y 12 escenas y tres pruebas cada una, mientras que los arcos de temporada tienen entre 16 y 31 escenas y entre 6 y 8 pruebas. La ampliación debe reforzar especialmente las campañas cortas, sin inflar escenas con texto repetido.

## Qué no se ha hecho todavía

- No se han inventado 42 aventuras independientes.
- No se ha dividido artificialmente cada arco de temporada en misiones sin diseño narrativo.
- No se han alterado todavía las escenas y decisiones de las siete campañas.
- No se ha revisado todavía la dificultad real de los acertijos. El código actual asigna dificultad 1 a las tres campañas cinematográficas y 2 a las cuatro campañas de temporada; las pruebas también limitan sus valores a 1 y 2. La progresión de cuatro niveles debe resolverse en el PR específico de acertijos, no falsearse aquí.
- No se ha hecho una partida manual completa ni una revisión visual de todos los recorridos.

## Siguiente trabajo dentro del PR #17

1. Auditar el grafo de escenas de cada campaña: inicio, rutas alternativas, convergencias, escenas opcionales, cierres y referencias rotas.
2. Revisar la continuidad entre escenas y la coherencia de los artefactos, antagonistas y lugares.
3. Diseñar la expansión de los arcos de temporada para que cada episodio tenga una función narrativa reconocible, evitando repetir el mismo patrón de misión.
4. Implementar por entregas las escenas y decisiones adicionales, con validación de enlaces y guardado de progreso.
5. Verificar que todas las elecciones de protagonista siguen permitidas y que Flynn conserva su papel en los relatos que le corresponden.

## Verificaciones

La suite CI del repositorio debe ejecutarse sobre el commit final de esta rama antes de retirar el estado de borrador.

- Se añaden pruebas para exigir que los 42 episodios tengan un `misionId` válido según su temporada.
- Se comprueba que las fichas muestran el arco vinculado y siguen distinguiendo catálogo de aventura jugable.
- La aprobación final depende de CI en el último commit y de pruebas manuales de navegación.
