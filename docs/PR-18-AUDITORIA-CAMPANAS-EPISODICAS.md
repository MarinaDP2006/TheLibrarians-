# PR #18 · Auditoría y vínculo de campañas episódicas

## Alcance de esta primera entrega

La Biblioteca ya contiene 42 fichas de episodios (10 + 10 + 10 + 12), pero estas fichas se encuentran marcadas como catálogo. No deben presentarse como 42 aventuras jugables mientras no tengan escenas, decisiones, acertijos, consecuencias y progreso propios.

El juego dispone actualmente de siete campañas principales: las tres películas y cuatro arcos de temporada. La estructura de campañas documentada suma 131 escenas y 35 pruebas. Este PR empieza a conectar ambos niveles sin fingir que el contenido episódico individual ya está implementado.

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
| La Lanza del Destino | 16 | 3 |
| Las Minas del Rey Salomón | 13 | 3 |
| La Maldición del Cáliz de Judas | 12 | 3 |
| La Corona del Rey Arturo | 27 | 8 |
| La Tempestad de Próspero | 16 | 6 |
| El Dios del Caos | 16 | 6 |
| El Vínculo | 31 | 6 |
| **Total** | **131** | **35** |

La auditoría de grafo ha comprobado que todas las referencias de opciones apuntan a escenas existentes dentro de su campaña. También se han tenido en cuenta las transiciones especiales por cuenta atrás y por nivel de Caos: con esas aristas incluidas, las **131 escenas son alcanzables desde el inicio**. Por tanto, no se debe confundir una escena con cero opciones entrantes ordinarias con una escena inalcanzable.

La distribución revela además un desequilibrio: las tres campañas cinematográficas tienen ahora entre 12 y 16 escenas y tres pruebas cada una, mientras que los arcos de temporada tienen entre 16 y 31 escenas y entre 6 y 8 pruebas. La ampliación debe reforzar especialmente las campañas cortas, sin inflar escenas con texto repetido.

## Ampliación narrativa aplicada a las tres películas

Se han añadido cuatro escenas a cada campaña cinematográfica, sin crear acertijos nuevos ni alterar los 35 desafíos existentes:

- **La Lanza del Destino:** el Observatorio bajo la Nieve abre dos aproximaciones al santuario (cornisa astronómica o puesto de vigilancia). Ambas convergen en el Umbral de Hielo antes del enfrentamiento con Wilde.
- **Las Minas del Rey Salomón:** el Archivo de los Capataces permite elegir entre el conducto de ventilación y la galería sumergida. Las rutas convergen en el Corazón de la Mina, antes de detener a Samir.
- **La Maldición del Cáliz de Judas:** la última sesión de Simone permite seguir el registro de las monedas o descubrir el pasadizo en la galería de espejos. Ambas rutas convergen en la Antecámara del Alba antes del combate contra Lazlo.

Las nuevas escenas tienen enlaces explícitos y forman parte del recorrido principal; no son entradas huérfanas añadidas para aumentar el contador. Las pruebas automáticas verifican cada bifurcación y convergencia.

## Qué no se ha hecho todavía

- No se han inventado 42 aventuras independientes.
- No se ha dividido artificialmente cada arco de temporada en misiones sin diseño narrativo.
- No se han ampliado todavía los cuatro arcos de temporada ni se han convertido los 42 episodios en aventuras independientes.
- No se ha revisado todavía la dificultad real de los acertijos. El código actual asigna dificultad 1 a las tres campañas cinematográficas y 2 a las cuatro campañas de temporada; las pruebas también limitan sus valores a 1 y 2. La progresión de cuatro niveles debe resolverse en el PR específico de acertijos, no falsearse aquí.
- No se ha hecho una partida manual completa ni una revisión visual de todos los recorridos.

## Siguiente trabajo dentro del PR #18

1. Auditar el grafo de escenas de cada campaña: inicio, rutas alternativas, convergencias, escenas opcionales, cierres y referencias rotas.
2. Revisar la continuidad entre escenas y la coherencia de los artefactos, antagonistas y lugares.
3. Diseñar la expansión de los arcos de temporada para que cada episodio tenga una función narrativa reconocible, evitando repetir el mismo patrón de misión.
4. Implementar por entregas las escenas y decisiones adicionales, con validación de enlaces y guardado de progreso.
5. Verificar que todas las elecciones de protagonista siguen permitidas y que Flynn conserva su papel en los relatos que le corresponden.

## Verificaciones

La suite CI se ejecutó sobre el commit de implementación `1740128fd380b26f9773696bce23705b7e0c9477` y terminó correctamente: **675/675 pruebas superadas**. Después se hizo un cambio únicamente documental; ese último commit no ha vuelto a ejecutar CI. El resultado valida la implementación funcional probada, pero no sustituye la partida manual ni la revisión visual.

- Se añaden pruebas para exigir que los 42 episodios tengan un `misionId` válido según su temporada.
- Se comprueba que las fichas muestran el arco vinculado y siguen distinguiendo catálogo de aventura jugable.
- CI del commit de implementación `1740128`: **675/675 pruebas superadas**; el último cambio es documental y no ha vuelto a ejecutar CI.\n- La aprobación final depende también de pruebas manuales de navegación. La validación estructural exige 131 escenas alcanzables, 35 pruebas y rutas alternativas verificadas en las tres campañas cinematográficas.
