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

## Verificación

Las pruebas comprueban:
- que los eventos principales apuntan a efectos WAV específicos;
- que la conexión y las alertas de radio usan recursos distintos;
- que hay reglas de selección de ambiente por imagen y escenario;
- que existen los 14 efectos y los 16 ambientes referenciados;
- que la hoja de estilos respeta `prefers-reduced-motion`.

## Pendiente antes de cerrar

- Ejecutar CI sobre el commit final.
- Probar en navegador los cambios de ambiente durante una partida completa.
- Escuchar los efectos con auriculares y altavoces de móvil para comprobar niveles, repetición y transiciones.
- Revisar visualmente las animaciones con movimiento normal y con movimiento reducido.
