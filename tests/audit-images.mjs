/**
 * Auditoría automática del catálogo de imágenes.
 * Comprueba referencias locales rotas y señala archivos binariamente duplicados.
 * Los duplicados se notifican, no bloquean la compilación: algunas escenas pueden
 * reutilizar legítimamente una misma imagen hasta que se incorpore una referencia
 * distinta y verificada.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import DATOS_IMPORTADOS from '../js/datos.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const datos = DATOS_IMPORTADOS.default || DATOS_IMPORTADOS;
const extensiones = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif']);
const referencias = new Set();

function recorrer(valor, clave = '') {
  if (Array.isArray(valor)) {
    valor.forEach(item => recorrer(item, clave));
    return;
  }
  if (!valor || typeof valor !== 'object') {
    if (typeof valor === 'string' && /^(imagen|imagenfondo|foto|retrato|portada|fondo|banner)$/i.test(clave)) {
      const limpio = valor.split(/[?#]/, 1)[0];
      if (!/^https?:\/\//i.test(limpio) && extensiones.has(path.extname(limpio).toLowerCase())) {
        referencias.add(limpio.replace(/^\.\//, ''));
      }
    }
    return;
  }
  for (const [k, v] of Object.entries(valor)) recorrer(v, k);
}

recorrer(datos);
const ausentes = [...referencias].filter(rel => !fs.existsSync(path.join(root, rel)));
console.log('AUDITORÍA DEL CATÁLOGO DE IMÁGENES');
console.log(`Referencias locales únicas: ${referencias.size}`);
console.log(`Referencias rotas: ${ausentes.length}`);
ausentes.forEach(rel => console.error(`  ✗ No existe: ${rel}`));

const carpetaImagenes = path.join(root, 'imagenes');
const hashes = new Map();
function explorar(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entrada of fs.readdirSync(dir, { withFileTypes: true })) {
    const absoluta = path.join(dir, entrada.name);
    if (entrada.isDirectory()) explorar(absoluta);
    else if (extensiones.has(path.extname(entrada.name).toLowerCase())) {
      const hash = crypto.createHash('sha256').update(fs.readFileSync(absoluta)).digest('hex');
      if (!hashes.has(hash)) hashes.set(hash, []);
      hashes.get(hash).push(path.relative(root, absoluta).split(path.sep).join('/'));
    }
  }
}
explorar(carpetaImagenes);
const duplicados = [...hashes.values()].filter(grupo => grupo.length > 1);
console.log(`Grupos de archivos idénticos dentro de imagenes/: ${duplicados.length}`);
duplicados.forEach((grupo, i) => {
  console.warn(`  ! Grupo ${i + 1}: ${grupo.join(' = ')}`);
});

if (ausentes.length) process.exitCode = 1;
else console.log('✓ Todas las referencias locales encontradas existen.');
