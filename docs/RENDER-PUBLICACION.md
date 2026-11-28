# Guía de publicación en Render · The Librarians: Crónicas del Anexo

1. Extrae `TheLibrarians-FINAL-FUSIONADO.zip` directamente en la raíz de tu repositorio local de `https://github.com/MarinaDP2006/TheLibrarians-` (ya viene sin carpetas intermedias).
2. Ejecuta `node tests/validate-project.mjs` para verificar que todas las pruebas siguen en verde.
3. Sube los cambios a GitHub (rama de trabajo + Pull Request hacia `main`, o merge en `main`).
4. En Render (`https://the-librarians.onrender.com`), mantén el servicio como **Static Site**:
   - **Build Command:** vacío
   - **Publish Directory:** `.`
