# PR #18 · Auditoría y vínculo de campañas episódicas

## Alcance de esta primera entrega

La Biblioteca ya contiene 42 fichas de episodios (10 + 10 + 10 + 12), pero estas fichas se encuentran marcadas como catálogo. No deben presentarse como 42 aventuras jugables mientras no tengan escenas, decisiones, acertijos, consecuencias y progreso propios.

El juego dispone actualmente de siete campañas principales: las tres películas y cuatro arcos de temporada. La estructura de campañas documentada suma 153 escenas y 35 pruebas. Este PR empieza a conectar ambos niveles sin fingir que el contenido episódico individual ya está implementado.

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
| La Corona del Rey Arturo | 32 | 8 |
| La Tempestad de Próspero | 22 | 6 |
| El Dios del Caos | 21 | 6 |
| El Vínculo | 37 | 6 |
| **Total** | **153** | **35** |

La auditoría de grafo ha comprobado que todas las referencias de opciones apuntan a escenas existentes dentro de su campaña. También se han tenido en cuenta las transiciones especiales por cuenta atrás y por nivel de Caos: con esas aristas incluidas, las **153 escenas son alcanzables desde el inicio**. Por tanto, no se debe confundir una escena con cero opciones entrantes ordinarias con una escena inalcanzable.

La distribución revela además un desequilibrio: las tres campañas cinematográficas tienen ahora entre 12 y 16 escenas y tres pruebas cada una, mientras que los arcos de temporada tienen entre 21 y 37 escenas y entre 6 y 8 pruebas. La ampliación debe reforzar especialmente las campañas cortas, sin inflar escenas con texto repetido.

## Ampliación narrativa aplicada a las tres películas

Se han añadido cuatro escenas a cada campaña cinematográfica, sin crear acertijos nuevos ni alterar los 35 desafíos existentes:

- **La Lanza del Destino:** el Observatorio bajo la Nieve abre dos aproximaciones al santuario (cornisa astronómica o puesto de vigilancia). Ambas convergen en el Umbral de Hielo antes del enfrentamiento con Wilde.
- **Las Minas del Rey Salomón:** el Archivo de los Capataces permite elegir entre el conducto de ventilación y la galería sumergida. Las rutas convergen en el Corazón de la Mina, antes de detener a Samir.
- **La Maldición del Cáliz de Judas:** la última sesión de Simone permite seguir el registro de las monedas o descubrir el pasadizo en la galería de espejos. Ambas rutas convergen en la Antecámara del Alba antes del combate contra Lazlo.

Las nuevas escenas tienen enlaces explícitos y forman parte del recorrido principal; no son entradas huérfanas añadidas para aumentar el contador. Las pruebas automáticas verifican cada bifurcación y convergencia.

## Expansión de los arcos de temporada dos y tres

La segunda entrega amplía dos arcos que antes comprimían demasiados episodios en una única transición:

- **Temporada 2 · La Tempestad de Próspero:** seis escenas nuevas para el bucle temporal del centro de investigación, el núcleo que lo mantiene, la salida del ciclo, las vidas ideales del pueblo, la intervención de Ariel y el viaje de Flynn y Eve a Londres en 1611 para coordinarse con Shakespeare.
- **Temporada 3 · El Dios del Caos:** cinco escenas nuevas para la convención demoníaca y el artefacto adherido a Cassandra, la visión de Eve y la profecía, el retiro de vampiros que han encontrado una forma de caminar bajo el sol, la defensa de Shangri-La y el asedio simultáneo de D.O.S.A. y Apep a la Biblioteca.

Las rutas se integran en los puntos de la campaña donde tienen sentido y vuelven a converger con el arco principal. No se han creado once misiones independientes ni se han añadido acertijos para inflar el contador: se amplían las escenas, decisiones y consecuencias narrativas de los episodios.

## Expansión de los arcos de temporada uno y cuatro\n\nLa tercera entrega incorpora once escenas nuevas que dan espacio a episodios que antes solo aparecían como referencias generales:\n\n- **Temporada 1 · La Corona del Rey Arturo:** cinco escenas para la carrera del trineo de Santa y la puerta mágica, la Manzana de la Discordia y el conflicto entre dragones, la escalada de hechizos de la Regla de Tres, las fábulas que cobran vida y la investigación de la Ciudad de Luz.\n- **Temporada 4 · El Vínculo:** seis escenas para el robo navideño y el Santo de los Ladrones, el regreso de Darrington Dare y la Corona Sangrienta, la misión de Eve y Nicole en las Tumbas del Tiempo, el refugio de Havenport, los fantasmas de Feud y el intercambio de cuerpos de Jenkins con Jeff.\n\nCada tramo se integra en una ruta que ya existe y converge antes de continuar el arco principal. La expansión no transforma los episodios en doce o cuarenta y dos campañas independientes: añade escenas jugables a los arcos que los agrupan.\n\n## Qué no se ha hecho todavía

- No se han inventado 42 aventuras independientes.
- No se ha dividido artificialmente cada arco de temporada en misiones sin diseño narrativo.
- No se han convertido los 42 episodios en aventuras independientes; siguen siendo fichas de catálogo conectadas a los cuatro arcos de temporada.
- El PR #17 aporta la reescritura integral de los 35 acertijos, con cuatro niveles, disciplinas, evidencias y explicaciones; este PR hereda esa base.
- No se ha hecho una partida manual completa ni una revisión visual de todos los recorridos.

## Integración con el rediseño de acertijos

Este PR está ahora apilado sobre el PR #17, por lo que incorpora su reescritura de los 35 acertijos y la actualización del motor para mostrar enunciados específicos en las secuencias. La integración conserva tanto los nuevos retos como las 12 escenas cinematográficas y el vínculo de los 42 episodios.

## Siguiente trabajo dentro del PR #18

1. Auditar el grafo de escenas de cada campaña: inicio, rutas alternativas, convergencias, escenas opcionales, cierres y referencias rotas.
2. Revisar la continuidad entre escenas y la coherencia de los artefactos, antagonistas y lugares.
3. Revisar la continuidad de los cuatro arcos y decidir qué episodios necesitan escenas adicionales, sin convertir el catálogo en una lista de misiones independientes.
4. Implementar por entregas las escenas y decisiones adicionales, con validación de enlaces y guardado de progreso.
5. Verificar que todas las elecciones de protagonista siguen permitidas y que Flynn conserva su papel en los relatos que le corresponden.

## Verificaciones

La suite CI del commit histórico `1740128fd380b26f9773696bce23705b7e0c9477` terminó correctamente con **675/675 pruebas superadas**, antes de integrar la reescritura de acertijos y los cambios recientes. No debe interpretarse como validación del estado actual de esta rama. El workflow se ha ampliado en PR #16 para aceptar pull requests dirigidos a ramas `mejora/**`; falta confirmar una ejecución sobre el commit actual.

- Se añaden pruebas para exigir que los 42 episodios tengan un `misionId` válido según su temporada.
- Se comprueba que las fichas muestran el arco vinculado y siguen distinguiendo catálogo de aventura jugable.
- La validación estática combinada confirma 153 escenas alcanzables, 35 acertijos con metadatos completos y rutas alternativas verificadas en las tres campañas cinematográficas y en los cuatro arcos de temporada.
- Falta CI del commit actual y una partida manual con revisión visual.
