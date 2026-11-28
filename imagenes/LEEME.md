# Manifiesto General de Imágenes y Recursos Visuales
## The Librarians: Crónicas del Anexo

Este directorio almacena todos los recursos gráficos del juego organizados por categoría.

### Proporciones Oficiales Requeridas:
- **Personajes**: Proporción vertical **3:4** (Resolución recomendada: 600x800 px o 768x1024 px). Formato: `.jpg`.
- **Villanos**: Proporción vertical **3:4** (Resolución recomendada: 600x800 px o 768x1024 px). Formato: `.jpg`.
- **Artefactos**: Proporción cuadrada **1:1** (Resolución recomendada: 600x600 px u 800x800 px). Formato: `.jpg`.
- **Escenarios**: Proporción panorámica **16:9** (Resolución recomendada: 1280x720 px o 1920x1080 px). Formato: `.jpg`.

### Carga Segura y Respaldo:
El motor `js/juego.js` cuenta con controladores automáticos de contingencia (`onerror`). Si algún archivo `.jpg` aún no ha sido colocado en su carpeta correspondiente, la interfaz mostrará un emblema dorado de la Biblioteca sin interrumpir el funcionamiento ni generar fallos en el navegador.
