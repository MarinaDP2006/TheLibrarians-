# Auditoría de retratos de personajes

Revisión de procedencia visual realizada el 2 de diciembre de 2026.

## Verificados en la página oficial de Ovation

Los seis retratos principales aparecen individualmente en la sección de reparto de [Ovation TV · The Librarians](https://ovationtv.com/librarians/). Se comprobó visualmente la identidad mostrada en cada imagen y se guardó en los datos el enlace directo al archivo original, no solo el enlace genérico de la página.

| Personaje | Archivo de imagen oficial |
|---|---|
| Flynn Carsen | [Noah Wyle](https://ovationtv.com/app/uploads/2019/05/Noah_Wyle_as_Flynn_Carsen_Librarians_thumb-255x260-c-default.jpg) |
| Eve Baird | [Rebecca Romijn](https://ovationtv.com/app/uploads/2019/05/Rebecca_Romijn_as_Eve_Baird_Librarians_thumb-255x260-c-default.jpg) |
| Cassandra Cillian | [Lindy Booth](https://ovationtv.com/app/uploads/2019/05/Lindy_Booth_as_Cassandra_Cillian_Librarians_thumb-255x260-c-default.jpg) |
| Jacob Stone | [Christian Kane](https://ovationtv.com/app/uploads/2019/05/Christian_Kane_as_Jacob_Stone_Librarians_thumb-255x260-c-default.jpg) |
| Ezekiel Jones | [John Harlan Kim](https://ovationtv.com/app/uploads/2019/05/John_Kim_as_Ezekiel_Jone_Librarians_thumb-255x260-c-default.jpg) |
| Jenkins | [John Larroquette](https://ovationtv.com/app/uploads/2019/05/John_Larroquette_as_Jenkins_Librarians_thumb-255x260-c-default.jpg) |

En los datos, `imagen` y `fuenteImagen` apuntan a la misma fotografía directa y `estadoImagen` vale `verificada`.

## Pendientes de verificación visual

Estos cinco registros conservan sus referencias actuales, pero no se presentan como verificados. Una página genérica de reparto o una página principal de IMDb no demuestra por sí sola que la fotografía asignada corresponda al personaje.

- **Nicole Noone:** referencia actual a TVmaze. Falta confirmar una fotografía específica del personaje de las películas.
- **Judson:** referencia actual a TVmaze. Falta confirmar que el retrato asignado corresponde al personaje y no a otra aparición del actor.
- **Charlene:** referencia actual a TVmaze. Falta localizar y comprobar un retrato específico.
- **Emily Davenport:** imagen alojada en Amazon/IMDb; falta validar su correspondencia con Emily en *The Librarian: Return to King Solomon's Mines*.
- **Simone Renoir:** imagen alojada en Amazon/IMDb; falta validar su correspondencia con Simone en *The Librarian: Curse of the Judas Chalice*.

En estos cinco registros, `estadoImagen` vale `pendiente`.

## Alcance y limitación

Esta revisión corrige la procedencia de los seis retratos principales y hace visible el estado de los once registros. No descarga ni incorpora copias JPG locales: el entorno de trabajo no ha permitido recuperar los bytes de las imágenes externas, aunque sí abrir y comprobar visualmente las fotografías oficiales. Por tanto, las seis imágenes siguen sirviéndose desde Ovation y todavía no existen copias nuevas en `imagenes/personajes/`.

No se han generado retratos artificiales ni se han sustituido fotografías reales por aproximaciones.

## Comprobación automática

`node tests/audit-character-portraits.mjs` comprueba:
- Los seis enlaces oficiales exactos y su asignación al personaje correcto.
- Que `imagen` y `fuenteImagen` coinciden en los seis registros verificados.
- Que los otros cinco registros siguen marcados como pendientes.
- Que no se reutiliza por error una misma URL entre los seis retratos principales.
