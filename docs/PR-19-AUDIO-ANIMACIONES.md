# PR #19 · Audio contextual y movimiento accesible

## Alcance

Este bloque mejora el uso de los recursos de audio ya presentes en el proyecto y hace que las animaciones respeten de forma global la preferencia del sistema por reducir el movimiento. No añade archivos de sonido inventados ni sustituye los recursos originales.

## Audio

El repositorio ya contiene 16 ambientes WAV y 14 efectos WAV. El motor usa ahora efectos diferenciados para clic, tecla, pasar página, abrir libro, correr, puerta de madera, mecanismo, éxito, fallo, victoria, magia, conexión de radio y estática de avisos entrantes.

La radio distingue dos momentos:
- conexión al responder o sintonizar: `radio-conectar.wav`;
- aviso de llamada entrante: `radio-estatica.wav`.

Los ambientes se seleccionan por el escenario representado, usando el nombre de la imagen y el contexto narrativo, con el ambiente de campaña como alternativa. Se contemplan, entre otros, biblioteca, selva, Himalaya, minas, Nueva Orleans, cripta, hospital, bosque, túnel, teatro, Egipto, mar, casino y cine.

El cambio de ambiente mantiene el fundido progresivo existente para evitar cortes bruscos. El volumen objetivo de los ambientes se conserva en un nivel moderado.

## Accesibilidad de movimiento

La regla `prefers-reduced-motion: reduce` reduce de forma global la duración de animaciones y transiciones, limita las iteraciones y desactiva el desplazamiento suave. Se mantienen los ajustes específicos que evitan movimientos innecesarios en libros, radio y paneles.

## Integración con los bloques anteriores

Este PR está apilado sobre PR #18 y hereda el rediseño de los 35 acertijos, las 153 escenas narrativas y el catálogo de 42 episodios. La rama está sincronizada con la última versión de #18. La radio conserva las ayudas contextuales del bloque de acertijos y diferencia el aviso entrante del sonido de conexión.

## Verificación

Las pruebas comprueban:
- que los eventos principales apuntan a efectos WAV específicos;
- que la conexión y las alertas de radio usan recursos distintos;
- que hay reglas de selección de ambiente por imagen y escenario;
- que existen los 14 efectos y los 16 ambientes referenciados;
- que la hoja de estilos respeta `prefers-reduced-motion`.

## Pendiente antes de cerrar

- El commit integrado anterior `fa358ce` pasó **744/744 pruebas**. El head sincronizado `80e94b3` también ha pasado la CI, incluidas las comprobaciones heredadas de acertijos y campañas.
- Probar en navegador los cambios de ambiente durante una partida completa.
- Escuchar los efectos con auriculares y altavoces de móvil para comprobar niveles, repetición y transiciones.
- Revisar visualmente las animaciones con movimiento normal y con movimiento reducido.

## Dependencia

Este PR está apilado sobre `mejora/campanas-episodicas-v1` (PR #18), que depende de PR #17 y PR #16. La cadena es #16 → #17 → #18 → #19. No fusionar ni desplegar antes de completar las verificaciones.
