/**
 * THE LIBRARIANS: CRÓNICAS DEL ANEXO
 * Suite de Pruebas Automatizadas y Validación de Integridad del Proyecto.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const baseDir = path.resolve(__dirname, '..');

console.log("=================================================");
console.log("INICIANDO PRUEBAS DE VALIDACIÓN: THE LIBRARIANS");
console.log("=================================================\\n");

let totalPruebas = 0;
let pruebasExitosas = 0;
let errores = [];

function assert(condicion, descripcion) {
  totalPruebas++;
  if (condicion) {
    pruebasExitosas++;
    console.log(`  ✓ [PASS] ${descripcion}`);
  } else {
    errores.push(descripcion);
    console.error(`  ✗ [FAIL] ${descripcion}`);
  }
}

// -----------------------------------------------------------------
// 1. VALIDACIÓN DE ARCHIVOS BÁSICOS
// -----------------------------------------------------------------
console.log("1. Verificación de archivos estructurales:");
const archivosRequeridos = [
  'index.html',
  'css/estilo.css',
  'js/datos.js',
  'js/juego.js',
  'README.md',
  'intro.mp4',
];

archivosRequeridos.forEach(relPath => {
  const fullPath = path.join(baseDir, relPath);
  assert(fs.existsSync(fullPath), `El archivo ${relPath} existe`);
});

// -----------------------------------------------------------------
// 2. VALIDACIÓN DE DATOS NARRATIVOS (datos.js)
// -----------------------------------------------------------------
console.log("\n2. Validación de datos narrativos y coherencia canónica:");
const rutaDatos = path.join(baseDir, 'js/datos.js');
const contenidoDatos = fs.readFileSync(rutaDatos, 'utf-8');
const datosMod = await import(`file://${rutaDatos}`);
const DATOS = datosMod.default || datosMod;

assert(DATOS.misiones && DATOS.misiones.length === 7, `Existen exactamente 7 misiones (Encontradas: ${DATOS.misiones?.length})`);
assert(Object.keys(DATOS.personajes).length === 11, `Existen exactamente 11 personajes (Encontrados: ${Object.keys(DATOS.personajes).length})`);
assert(Object.keys(DATOS.villanos).length === 9, `Existen exactamente 9 villanos (Encontrados: ${Object.keys(DATOS.villanos).length})`);
assert(Object.keys(DATOS.artefactos).length === 9, `Existen exactamente 9 artefactos (Encontrados: ${Object.keys(DATOS.artefactos).length})`);

["decision_lanza", "decision_salomon", "decision_caliz"].forEach(id => {
  const coincidencias = [...contenidoDatos.matchAll(new RegExp(`["']?${id}["']?\\s*:`, "g"))];
  assert(coincidencias.length === 1, `La escena '${id}' está definida una sola vez en el archivo fuente`);
});
assert(DATOS.misiones[0].escenas.decision_lanza.capitulo === "Relato de Flynn",
  "La escena decision_lanza conserva su etiqueta narrativa de Relato de Flynn");

// Obtener todas las habilidades que poseen los 11 personajes
const todasLasHabilidades = new Set();
Object.values(DATOS.personajes).forEach(p => {
  p.habilidades.forEach(h => todasLasHabilidades.add(h.toLowerCase()));
});
Object.values(DATOS.origenesOC || {}).forEach(o => o.habilidades.forEach(h => todasLasHabilidades.add(h.toLowerCase())));
assert(Object.keys(DATOS.origenesOC || {}).length === 6, "Existen 6 orígenes para tu personaje");
Object.keys(DATOS.origenesOC || {}).forEach(o => assert(Object.keys(DATOS.historiasOC[o] || {}).length === 7, `El origen '${o}' tiene historia en las 7 misiones`));

// Comprobar escenas, enlaces e id de opciones en cada misión
DATOS.misiones.forEach(m => {
  assert(m.escenas && Object.keys(m.escenas).length > 0, `Misión ${m.id} (${m.titulo}) tiene escenas`);
  assert(m.escenas["inicio"], `Misión ${m.id} tiene escena inicial 'inicio'`);
  
  let tieneEscenaFinal = false;

  Object.entries(m.escenas).forEach(([idEscena, escena]) => {
    if (escena.fin) tieneEscenaFinal = true;

    // Verificar opciones
    if (escena.opciones) {
      escena.opciones.forEach((opc, idx) => {
        // El destino 'ir' debe existir en las escenas de la misión
        assert(m.escenas[opc.ir] !== undefined, `Misión ${m.id}, escena '${idEscena}', opción ${idx}: el destino '${opc.ir}' existe`);
        
        // Si requiere habilidad, debe existir al menos un personaje que la posea
        if (opc.nec) {
          const habilidadExiste = todasLasHabilidades.has(opc.nec.toLowerCase());
          assert(habilidadExiste, `Misión ${m.id}, escena '${idEscena}': la habilidad requerida '${opc.nec}' la posee algún personaje del elenco`);
        }
      });
    }

    // Verificar puzles
    if (escena.puzle) {
      const tiposValidos = ['acertijo', 'cifrado', 'secuencia', 'test', 'palabra'];
      assert(tiposValidos.includes(escena.puzle.tipo), `Misión ${m.id}, escena '${idEscena}': tipo de puzle '${escena.puzle.tipo}' es válido`);
    }
  });

  assert(tieneEscenaFinal, `Misión ${m.id} cuenta con al menos una escena final con fin: true`);

  // Continuidad: cada habilidad requerida la tiene alguien de esa época o algún origen de tu personaje
  if (m.disponibles) {
    m.disponibles.forEach(id => assert(DATOS.personajes[id], `Misión ${m.id}: el personaje disponible '${id}' existe`));
    const habEpoca = new Set();
    m.disponibles.forEach(id => (DATOS.personajes[id]?.habilidades || []).forEach(h => habEpoca.add(h)));
    if (m.protagonistaFijo) (DATOS.personajes[m.protagonistaFijo]?.habilidades || []).forEach(h => habEpoca.add(h));
    else Object.values(DATOS.origenesOC || {}).forEach(o => o.habilidades.forEach(h => habEpoca.add(h)));
    Object.entries(m.escenas).forEach(([idEscena, escena]) => (escena.opciones || []).forEach(opc => {
      if (opc.nec) assert(habEpoca.has(opc.nec), `Continuidad M${m.id}/${idEscena}: alguien de esa época puede usar '${opc.nec}'`);
    }));
    (m.equipoPorDefecto || []).forEach(id => assert(m.disponibles.includes(id), `Misión ${m.id}: '${id}' del equipo por defecto existe en esa época`));
  }
  // Ninguna escena se queda sin una opción que cualquiera pueda elegir
  Object.entries(m.escenas).forEach(([idEscena, escena]) => {
    if (escena.opciones && escena.opciones.length && !escena.puzle) {
      assert(escena.opciones.some(o => !o.nec), `Misión ${m.id}/${idEscena}: tiene al menos una opción sin habilidad`);
    }
  });
});

// -----------------------------------------------------------------
// 3. VALIDACIÓN DE ELEMENTOS DOM EN index.html
// -----------------------------------------------------------------
console.log("\n3. Validación de IDs de interfaz en index.html:");
const html = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');

const idsRequeridos = [
  'stat-nombre',
  'stat-corazones',
  'stat-conocimiento',
  'stat-equipo',
  'btn-editar-nombre',
  'pantalla-anexo',
  'pantalla-mision',
  'estanteria-misiones',
  'selector-equipo',
  'vitrina-artefactos',
  'archivo-villanos',
  'lista-bitacora',
  'btn-exportar-json',
  'input-importar-json',
  'btn-reiniciar-partida',
  'btn-volver-anexo',
  'mision-titulo',
  'mision-subtitulo',
  'escena-titulo',
  'escena-texto',
  'escena-imagen',
  'escena-puzle',
  'escena-opciones',
  'notificacion-toast',
  'banner-certificado'
];

idsRequeridos.forEach(id => {
  const regex = new RegExp(`id=["']${id}["']`);
  assert(regex.test(html), `index.html contiene el elemento con id='${id}'`);
});

assert(/<video[^>]+id=["']intro-video["'][^>]*autoplay[^>]*muted/i.test(html),
  "La introducción incluye vídeo local con reproducción automática silenciada");
assert(/src=["']intro\.mp4["']/i.test(html),
  "La introducción carga el archivo intro.mp4");
assert(/id=["']btn-intro-sonido["']/.test(html),
  "La introducción ofrece un control accesible para activar el sonido");

// -----------------------------------------------------------------
// 4. VALIDACIÓN DEL MOTOR (juego.js) Y SISTEMA DE GUARDADO
// -----------------------------------------------------------------
console.log("\n4. Validación de lógica del motor y seguridad de guardado:");
const rutaJuego = path.join(baseDir, 'js/juego.js');
const contenidoJuego = fs.readFileSync(rutaJuego, 'utf-8');
const juegoMod = await import(`file://${rutaJuego}`);
const EstadoJuego = juegoMod.default || juegoMod;

assert(typeof EstadoJuego.validarEstructuraPartida === 'function', "EstadoJuego contiene función de validación de partidas");

const inicioEjecutarOpcion = contenidoJuego.indexOf("  ejecutarOpcion(opc, mision, escena) {");
const finEjecutarOpcion = contenidoJuego.indexOf("  // ==========================================\n  // SISTEMA DE PUZLES BLINDADO", inicioEjecutarOpcion);
const bloqueEjecutarOpcion = contenidoJuego.slice(inicioEjecutarOpcion, finEjecutarOpcion);
assert((bloqueEjecutarOpcion.match(/this\.aplicarEfectos\(opc\.efectos\);/g) || []).length === 1,
  "ejecutarOpcion aplica los efectos de una decisión una sola vez");
assert(bloqueEjecutarOpcion.includes("confianza: opc.confianza || null"),
  "Las decisiones morales conservan la confianza asociada al volver a elegir");
assert(contenidoJuego.includes("programarTemporizadorEscena(callback, demora)"),
  "El motor dispone de temporizadores vinculados a la escena activa");
assert(contenidoJuego.includes("this.temporizadoresPendientes.forEach(id => clearTimeout(id))"),
  "Los callbacks pendientes se cancelan al abandonar una escena");
assert(contenidoJuego.includes("if (token !== this.tokenEscena) return;"),
  "Los callbacks antiguos quedan invalidados aunque ya estén encolados");

// Probar validador con objeto correcto
const partidaValida = {
  perfil: { nombre: "Cassandra Test" },
  misionesCompletadas: [1, 2],
  artefactosObtenidos: ["lanza-del-destino"],
  equipoSeleccionado: ["flynn", "eve"],
  conocimiento: 45,
  corazones: 4
};
assert(EstadoJuego.validarEstructuraPartida(partidaValida) === true, "validarEstructuraPartida acepta una estructura válida");

// Probar validador con objeto corrupto
const partidaCorrupta1 = null;
const partidaCorrupta2 = { perfil: "no-es-objeto" };
const partidaCorrupta3 = { perfil: { nombre: "X" }, misionesCompletadas: "no-array" };
assert(EstadoJuego.validarEstructuraPartida(partidaCorrupta1) === false, "validarEstructuraPartida rechaza null");
assert(EstadoJuego.validarEstructuraPartida(partidaCorrupta2) === false, "validarEstructuraPartida rechaza perfiles malformados");
assert(EstadoJuego.validarEstructuraPartida(partidaCorrupta3) === false, "validarEstructuraPartida rechaza arrays corruptos");

// Probar lógica de habilidades
assert(EstadoJuego.tieneHabilidad('flynn', 'magia') === true, "Flynn posee la habilidad 'magia'");
assert(EstadoJuego.tieneHabilidad('flynn', 'robo') === false, "Flynn NO posee la habilidad 'robo'");
assert(EstadoJuego.tieneHabilidad('ezekiel', 'robo') === true, "Ezekiel posee la habilidad 'robo'");

// -----------------------------------------------------------------
// 5. VALIDACIÓN DE ESTILOS CSS
// -----------------------------------------------------------------
console.log("\n5. Validación de reglas CSS:");
const css = fs.readFileSync(path.join(baseDir, 'css/estilo.css'), 'utf-8');
assert(css.includes('.opcion-bloqueada'), "CSS define la clase .opcion-bloqueada");
assert(css.includes('.badge-habilidad'), "CSS define la clase .badge-habilidad");
assert(css.includes('.tarjeta-puzle'), "CSS define la clase .tarjeta-puzle");
assert(css.includes('@media (max-width: 768px)'), "CSS incluye diseño responsive para móvil (@media max-width: 768px)");

// -----------------------------------------------------------------
// RESULTADOS FINALES
// -----------------------------------------------------------------
console.log("\n=================================================");
console.log(`RESUMEN: ${pruebasExitosas} de ${totalPruebas} pruebas superadas.`);
if (errores.length === 0) {
  console.log("¡TODAS LAS PRUEBAS AUTOMATIZADAS HAN PASADO CON ÉXITO! (100% OK)");
  console.log("=================================================\\n");
  process.exit(0);
} else {
  console.error(`SE ENCONTRARON ${errores.length} ERRORES:`);
  errores.forEach(e => console.error(` - ${e}`));
  console.log("=================================================\\n");
  process.exit(1);
}
