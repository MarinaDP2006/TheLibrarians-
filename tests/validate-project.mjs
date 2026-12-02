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
console.log("=================================================\n");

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
  'js/biblioteca-3d.js',
  'README.md',
  'intro.mp4',
  'Intro-web.mp3',
];

archivosRequeridos.forEach(relPath => {
  const fullPath = path.join(baseDir, relPath);
  assert(fs.existsSync(fullPath), `El archivo ${relPath} existe`);
});

const rutaBiblioteca3D = path.join(baseDir, 'js/biblioteca-3d.js');
const codigoBiblioteca3D = fs.readFileSync(rutaBiblioteca3D, 'utf-8');
assert(codigoBiblioteca3D.includes('biblioteca-3d-movil'),
  "La Biblioteca 3D incluye controles táctiles para móvil");
assert(codigoBiblioteca3D.includes('data-zoom="in"') && codigoBiblioteca3D.includes('data-zoom="out"'),
  "La Biblioteca 3D ofrece controles táctiles para acercar y alejar");
assert(codigoBiblioteca3D.includes('data-move="w"') && codigoBiblioteca3D.includes('data-move="d"'),
  "La Biblioteca 3D ofrece desplazamiento táctil en cuatro direcciones");

assert(codigoBiblioteca3D.includes("addVaultArch") && codigoBiblioteca3D.includes("Galerías perimetrales superiores") &&
  codigoBiblioteca3D.includes("Escalinatas monumentales laterales"),
  "La Biblioteca principal incorpora bóvedas, galerías superiores y escalinatas arquitectónicas");
assert(codigoBiblioteca3D.includes("Candelabros más elaborados") && codigoBiblioteca3D.includes("addRail") &&
  codigoBiblioteca3D.includes("Balcón posterior"),
  "La arquitectura renovada incluye balaustradas, balcón y luminarias ornamentales");

// -----------------------------------------------------------------
// 2. VALIDACIÓN DE DATOS NARRATIVOS (datos.js)
// -----------------------------------------------------------------
console.log("\n2. Validación de datos narrativos y coherencia canónica:");
const rutaDatos = path.join(baseDir, 'js/datos.js');
const contenidoDatos = fs.readFileSync(rutaDatos, 'utf-8');
const datosMod = await import(`file://${rutaDatos}`);
const DATOS = datosMod.default || datosMod;

assert(DATOS.misiones && DATOS.misiones.length === 7, `Existen exactamente 7 misiones (Encontradas: ${DATOS.misiones?.length})`);
assert(DATOS.misiones.every(m => m.escenas && m.escenas.inicio),
  "Cada campaña tiene una escena de inicio identificable");
const referenciasEscenaRota = DATOS.misiones.flatMap(m => Object.values(m.escenas).flatMap(escena =>
  (escena.opciones || []).filter(opcion => opcion.ir && !m.escenas[opcion.ir])
    .map(opcion => `${m.slug}:${escena.id} → ${opcion.ir}`)));
assert(referenciasEscenaRota.length === 0,
  `Todas las opciones enlazan con escenas de su propia campaña (referencias rotas: ${referenciasEscenaRota.join(", ")})`);
assert(DATOS.misiones.every(m => Object.entries(m.escenas).every(([clave, escena]) => escena.id === clave)),
  "Las claves de escena coinciden con sus identificadores internos");
const escenasInalcanzables = DATOS.misiones.flatMap(m => {
  const visitadas = new Set();
  const pendientes = ["inicio"];
  while (pendientes.length) {
    const id = pendientes.pop();
    if (visitadas.has(id) || !m.escenas[id]) continue;
    visitadas.add(id);
    const escena = m.escenas[id];
    (escena.opciones || []).forEach(opcion => { if (opcion.ir) pendientes.push(opcion.ir); });
    if (escena.cuentaAtras && escena.cuentaAtras.ir) pendientes.push(escena.cuentaAtras.ir);
    if (escena.escenaCaos) pendientes.push(escena.escenaCaos);
  }
  return Object.keys(m.escenas).filter(id => !visitadas.has(id)).map(id => `${m.slug}:${id}`);
});
assert(escenasInalcanzables.length === 0,
  `Todas las escenas son alcanzables desde el inicio por opciones o transiciones especiales (inalcanzables: ${escenasInalcanzables.join(", ")})`);
assert([16, 13, 12].every((total, index) => Object.keys(DATOS.misiones[index].escenas).length === total),
  "Las tres campañas cinematográficas amplían sus rutas a 16, 13 y 12 escenas");
const rutasCinematograficas = [
  { mision: 0, enlaces: [
    ["prueba_final_m1", "observatorio_himalaya_m1"],
    ["observatorio_himalaya_m1", "cornisa_estelar_m1"],
    ["observatorio_himalaya_m1", "puesto_vigilancia_m1"],
    ["cornisa_estelar_m1", "umbral_hielo_m1"],
    ["puesto_vigilancia_m1", "umbral_hielo_m1"],
    ["umbral_hielo_m1", "enfrentamiento_final"]
  ] },
  { mision: 1, enlaces: [
    ["prueba_final_m2", "registro_minero_m2"],
    ["registro_minero_m2", "conducto_ventilacion_m2"],
    ["registro_minero_m2", "galeria_agua_m2"],
    ["conducto_ventilacion_m2", "camara_previa_m2"],
    ["galeria_agua_m2", "camara_previa_m2"],
    ["camara_previa_m2", "camara_salomon"]
  ] },
  { mision: 2, enlaces: [
    ["prueba_final_m3", "salon_jazz_m3"],
    ["salon_jazz_m3", "archivo_sangre_m3"],
    ["salon_jazz_m3", "galeria_espejos_m3"],
    ["archivo_sangre_m3", "antecámara_m3"],
    ["galeria_espejos_m3", "antecámara_m3"],
    ["antecámara_m3", "batalla_vlad"]
  ] }
];
assert(rutasCinematograficas.every(({ mision, enlaces }) => {
  const escenas = DATOS.misiones[mision].escenas;
  return enlaces.every(([origen, destino]) =>
    escenas[origen] && escenas[destino] &&
    (escenas[origen].opciones || []).some(opcion => opcion.ir === destino));
}), "Las tres películas incorporan rutas narrativas alternativas que convergen antes de sus clímax");

assert([22, 21].every((total, index) => Object.keys(DATOS.misiones[index + 4].escenas).length === total),
  "Los arcos de las temporadas dos y tres incluyen 22 y 21 escenas, respectivamente");
const rutasTemporadas = [
  { mision: 4, enlaces: [
    ["salvacion", "bucle_m5"], ["bucle_m5", "nucleo_bucle_m5"],
    ["nucleo_bucle_m5", "salida_bucle_m5"], ["salida_bucle_m5", "telón"],
    ["moriarty_duda", "pueblo_ideal_m5"], ["pueblo_ideal_m5", "ariel_m5"],
    ["ariel_m5", "puzle_epílogo"], ["prueba_final_m5", "shakespeare_1611_m5"],
    ["shakespeare_1611_m5", "decision_prospero"]
  ] },
  { mision: 5, enlaces: [
    ["charlene", "convencion_demonios_m6"], ["convencion_demonios_m6", "puzle_apep"],
    ["profecia", "vision_baird_m6"], ["vision_baird_m6", "triangulo"],
    ["pandora", "spa_vampiros_m6"], ["spa_vampiros_m6", "rescate"],
    ["rescate", "shangrila_m6"], ["shangrila_m6", "puzle_caja"],
    ["prueba_final_m6", "wrath_dosa_m6"], ["wrath_dosa_m6", "decision_apep"]
  ] }
];
assert(rutasTemporadas.every(({ mision, enlaces }) => {
  const escenas = DATOS.misiones[mision].escenas;
  return enlaces.every(([origen, destino]) => escenas[origen] && escenas[destino] &&
    (escenas[origen].opciones || []).some(opcion => opcion.ir === destino));
}), "Las temporadas dos y tres incluyen rutas jugables para sus episodios y convergencias narrativas");

assert([32, 37].every((total, index) => Object.keys(DATOS.misiones[index === 0 ? 3 : 6].escenas).length === total),
  "Los arcos de las temporadas uno y cuatro incluyen 32 y 37 escenas, respectivamente");
const rutasTemporadasUnoCuatro = [
  { mision: 3, enlaces: [
    ["anexo_jenkins", "trineo_m4"], ["trineo_m4", "laberinto"],
    ["puzle_henge", "manzana_discordia_m4"], ["manzana_discordia_m4", "traicion_cassandra"],
    ["puzle_laberinto", "regla_tres_m4"], ["regla_tres_m4", "casa_encantada"],
    ["casa_encantada", "fabulas_m4"], ["fabulas_m4", "telar"],
    ["telar", "ciudad_luz_m4"], ["ciudad_luz_m4", "guardar_puerta"]
  ] },
  { mision: 6, enlaces: [
    ["puzle_alejandria", "robo_navidad_m7"], ["robo_navidad_m7", "fortuna"],
    ["fortuna", "corona_sangrienta_m7"], ["corona_sangrienta_m7", "pantalla"],
    ["tumbas", "artefacto_tumbas_m7"], ["artefacto_tumbas_m7", "bosque"],
    ["puzle_bosque", "havenport_m7"], ["havenport_m7", "campanas"],
    ["campanas", "pueblo_feud_m7"], ["pueblo_feud_m7", "jenkins_jeff_m7"],
    ["jenkins_jeff_m7", "juicio_uno"]
  ] }
];
assert(rutasTemporadasUnoCuatro.every(({ mision, enlaces }) => {
  const escenas = DATOS.misiones[mision].escenas;
  return enlaces.every(([origen, destino]) => escenas[origen] && escenas[destino] &&
    (escenas[origen].opciones || []).some(opcion => opcion.ir === destino));
}), "Las temporadas uno y cuatro conectan sus episodios seleccionados con rutas y convergencias válidas");



const totalEscenasAmpliadas = DATOS.misiones.reduce((n, m) => n + Object.keys(m.escenas).length, 0);
const totalPuzlesAmpliados = DATOS.misiones.reduce((n, m) => n + Object.values(m.escenas).filter(e => e.puzle).length, 0);
assert(totalEscenasAmpliadas === 153, `Las siete campañas suman 153 escenas (Encontradas: ${totalEscenasAmpliadas})`);
assert(totalPuzlesAmpliados === 35, `Las siete campañas contienen 35 acertijos y pruebas (Encontrados: ${totalPuzlesAmpliados})`);
assert(DATOS.misiones.every((m, i) => m.dificultad === [1, 2, 2, 3, 3, 4, 4][i]),
  "Las siete campañas siguen una progresión de cuatro niveles: fácil, medio, difícil y experto");
const todosLosPuzles = DATOS.misiones.flatMap(m => Object.values(m.escenas).filter(e => e.puzle).map(e => e.puzle));
assert(todosLosPuzles.every(p => [1, 2, 3, 4].includes(p.dificultad)), "Cada acertijo declara uno de los cuatro niveles de dificultad");
assert([1, 2, 3, 4].every(n => todosLosPuzles.some(p => p.dificultad === n)), "Hay acertijos representativos de los cuatro niveles");
assert(todosLosPuzles.filter(p => p.dificultad === 4).length >= 10,
  "El nivel experto contiene suficientes pruebas para sostener el tramo final de la campaña");
assert(todosLosPuzles.every(p => p.tipo !== "secuencia" || (p.patron?.length >= 3 && p.opcionesDisponibles?.length > p.patron.length)), "Las secuencias tienen al menos tres pasos y señuelos");
assert(todosLosPuzles.filter(p => p.tipo === "secuencia").every(p => p.pista && !p.ayuda),
  "Las ayudas de secuencia están normalizadas para que la radio las pueda ofrecer sin revelar el orden");
assert(todosLosPuzles.every(p => p.tipo !== "test" || (p.opciones?.length >= 4 && Number.isInteger(p.respuestaCorrecta) && p.opciones[p.respuestaCorrecta])), "Las pruebas de deducción tienen cuatro opciones plausibles y solución definida");
assert(todosLosPuzles.every(p => p.tipo !== "cifrado" || (p.cifrado && p.solucion && Number.isInteger(p.desplazamiento))), "Los cifrados tienen texto, solución y desplazamiento definidos");
assert(todosLosPuzles.every(p => typeof p.disciplina === "string" && p.disciplina.length > 3 &&
  typeof p.explicacion === "string" && p.explicacion.length > 20 &&
  Array.isArray(p.evidencias) && p.evidencias.length >= 2),
  "Los 35 retos incluyen disciplina, explicación y al menos dos evidencias verificables");
assert(todosLosPuzles.filter(p => p.tipo === "secuencia").every(p =>
  typeof p.enunciado === "string" && p.enunciado.length > 30 &&
  p.patron.every(item => p.opcionesDisponibles.includes(item)) &&
  new Set(p.patron).size === p.patron.length),
  "Las secuencias tienen instrucciones propias, patrón válido y elementos sin repetir");

const secuenciasExpertas = todosLosPuzles.filter(p => p.tipo === "secuencia" && p.dificultad === 4);
const revelaPatronCompleto = p => {
  const normalizar = texto => String(texto).toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const orientacion = normalizar(`${p.enunciado || ""} ${p.pista || ""}`);
  let cursor = -1;
  for (const elemento of p.patron) {
    const siguiente = orientacion.indexOf(normalizar(elemento), cursor + 1);
    if (siguiente < 0) return false;
    cursor = siguiente;
  }
  return true;
};
assert(secuenciasExpertas.length >= 5, "Hay suficientes secuencias expertas para sostener el tramo avanzado");
assert(secuenciasExpertas.every(p => !revelaPatronCompleto(p)),
  "Los enunciados y la primera ayuda no enumeran la solución completa de las secuencias expertas");
assert(todosLosPuzles.filter(p => ["palabra", "test", "cifrado"].includes(p.tipo))
  .every(p => typeof p.pregunta === "string" && p.pregunta.length > 60),
  "Los retos de palabra, deducción y cifrado presentan enunciados desarrollados");

assert(!todosLosPuzles.some(p => ["HONOR", "ECO", "FIN"].includes(p.solucion)),
  "Se han retirado respuestas triviales heredadas del catálogo anterior");

const cifrados = todosLosPuzles.filter(p => p.tipo === "cifrado");
const descifrarCesar = (texto, desplazamiento) => [...texto].map(letra =>
  String.fromCharCode(65 + (letra.charCodeAt(0) - 65 - desplazamiento + 26) % 26)).join("");
assert(cifrados.length === 6, `Hay seis retos de cifrado César (Encontrados: ${cifrados.length})`);
assert(cifrados.every(p => descifrarCesar(p.cifrado, p.desplazamiento) === p.solucion.toUpperCase()),
  "Los seis textos cifrados se descifran exactamente a su solución declarada");
assert(DATOS.misiones.every(m => Object.values(m.escenas).filter(e => e.puzle).length >= 3), "Cada campaña incluye al menos tres pruebas encadenadas");
assert(Object.keys(DATOS.personajes).length === 11, `Existen exactamente 11 personajes (Encontrados: ${Object.keys(DATOS.personajes).length})`);
assert(Object.keys(DATOS.villanos).length === 11, `Existen exactamente 11 villanos (Encontrados: ${Object.keys(DATOS.villanos).length})`);
assert(Object.keys(DATOS.artefactos).length === 11, `Existen exactamente 11 artefactos (Encontrados: ${Object.keys(DATOS.artefactos).length})`);

// Integridad de identificadores: las claves del catálogo y los IDs públicos deben ser únicos.
const catalogosConId = [
  ["personajes", Object.entries(DATOS.personajes || {})],
  ["antagonistas", Object.entries(DATOS.villanos || {})],
  ["artefactos", Object.entries(DATOS.artefactos || {})],
  ["episodios", (DATOS.episodiosSerie || []).map(registro => [registro.id, registro])],
  ["lugares", (DATOS.lugaresTemporada || []).map(registro => [registro.id, registro])],
  ["películas", (DATOS.archivoPeliculas || []).map(registro => [registro.id, registro])]
];
assert(catalogosConId.every(([, entradas]) =>
  entradas.every(([clave, registro]) => Boolean(clave) && registro.id === clave) &&
  new Set(entradas.map(([clave]) => clave)).size === entradas.length
), "Todos los catálogos mantienen IDs no vacíos, coherentes con sus claves y sin duplicados");
assert(Object.values(DATOS.artefactos).every(a => !a.imagen || fs.existsSync(path.join(baseDir, a.imagen))),
  "Los artefactos solo referencian imágenes existentes o usan el recurso alternativo");
assert(Object.values(DATOS.villanos).every(v => !v.imagen || fs.existsSync(path.join(baseDir, v.imagen))),
  "Los antagonistas solo referencian imágenes existentes o usan el recurso alternativo");

// Integridad del inventario visual: personajes, fondos y escenas también deben existir.
const referenciasImagenes = [
  ...Object.values(DATOS.personajes || {}).map(p => p.imagen),
  ...Object.values(DATOS.artefactos || {}).map(a => a.imagen),
  ...Object.values(DATOS.villanos || {}).map(v => v.imagen),
  ...(DATOS.misiones || []).flatMap(m => [
    m.imagenFondo,
    ...Object.values(m.escenas || {}).map(escena => escena.imagen)
  ])
].filter(Boolean);
const referenciasLocales = referenciasImagenes.filter(ruta => !String(ruta).startsWith("https://"));
const imagenesFaltantes = [...new Set(referenciasLocales)]
  .filter(ruta => !fs.existsSync(path.join(baseDir, ruta)));
const retratosExternosSinFuente = Object.values(DATOS.personajes || {}).filter(p =>
  String(p.imagen || "").startsWith("https://") &&
  !["https://ovationtv.com/","https://www.tvmaze.com/","https://www.imdb.com/"].some(host => String(p.fuenteImagen || "").startsWith(host)));
assert(imagenesFaltantes.length === 0 && retratosExternosSinFuente.length === 0,
  `Las referencias locales existen y las imágenes externas tienen una fuente identificada (faltan: ${imagenesFaltantes.join(", ")}; sin fuente: ${retratosExternosSinFuente.map(p => p.nombre).join(", ")})`);

const carpetasVisuales = ["personajes", "artefactos", "villanos", "escenarios"];
const imagenesDisponibles = carpetasVisuales.flatMap(carpeta =>
  fs.readdirSync(path.join(baseDir, "imagenes", carpeta))
    .filter(nombre => /\.(png|jpe?g|webp|gif|svg)$/i.test(nombre))
    .map(nombre => `imagenes/${carpeta}/${nombre}`)
);
const referenciasUnicas = new Set(referenciasImagenes);
const imagenesSinReferencia = imagenesDisponibles.filter(ruta => !referenciasUnicas.has(ruta));
console.log(`  [INFO] Recursos visuales sin referencia en datos: ${imagenesSinReferencia.length ? imagenesSinReferencia.join(", ") : "ninguno"}`);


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

assert(/<video[^>]+id=["']intro-video["'][^>]*muted/i.test(html) &&
  !/<video[^>]+id=["']intro-video["'][^>]*autoplay/i.test(html) &&
  html.includes('src="intro.mp4"'),
  "La introducción usa un vídeo local, silenciado por defecto y sin controles de inicio obligatorios");
assert(/src=["']intro\.mp4["']/i.test(html),
  "La introducción carga el archivo intro.mp4");
assert(/id=["']btn-intro-sonido["']/.test(html),
  "La introducción ofrece un control accesible para activar el sonido");

assert(!html.includes('class="intro-insignia"'),
  "La intro no muestra el símbolo encima de Crónicas del Anexo");
assert(!html.includes('class="intro-lema"') && !html.includes('class="intro-texto"') &&
  html.includes('id="intro-video"'),
  "La intro es una secuencia cinematográfica directa, sin pantalla de título ni menú intermedio");
assert(!html.includes('class="anexo-bajada"') && !html.includes('class="seccion-intro"'),
  "El Anexo no muestra párrafos de instrucciones redundantes");

// -----------------------------------------------------------------
// 4. VALIDACIÓN DEL MOTOR (juego.js) Y SISTEMA DE GUARDADO
// -----------------------------------------------------------------
console.log("\n4. Validación de lógica del motor y seguridad de guardado:");
const rutaJuego = path.join(baseDir, 'js/juego.js');
const contenidoJuego = fs.readFileSync(rutaJuego, 'utf-8');
assert(contenidoJuego.includes('this.texto(puzle.enunciado || "Selecciona los elementos en el orden indicado por las evidencias:")'),
  "El motor presenta el enunciado específico de cada secuencia");
const contenidoInmersion = fs.readFileSync(path.join(baseDir, 'js/inmersion.js'), 'utf-8');
const contenidoDialogos = fs.readFileSync(path.join(baseDir, 'js/dialogos.js'), 'utf-8');
const contenidoHTML = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');
assert(/Math\.min\(4, Math\.max\(1, puzle\.dificultad/.test(contenidoJuego), "La interfaz muestra cuatro niveles de dificultad por acertijo");
assert(contenidoJuego.includes('puzle.pregunta || "Descifra el texto y escribe el mensaje original."') &&
  !contenidoJuego.includes("Desplazamiento César:"),
  "Los cifrados muestran el enunciado y el texto, pero no revelan directamente la clave");
assert(!contenidoJuego.includes("ayudaPalabra"),
  "La radio ofrece orientación contextual, pero nunca coloca letras ni resuelve el acertijo");
assert(!contenidoJuego.includes("btn-mostrar-pista") && !contenidoJuego.includes("palabra-pista") &&
  !contenidoJuego.includes("puzle-pista"),
  "Los acertijos no duplican las ayudas de la radio con pistas en pantalla");

const juegoMod = await import(`file://${rutaJuego}`);
const EstadoJuego = juegoMod.default || juegoMod;

const inicioAyudaRadio = contenidoJuego.indexOf("  pistaPuzle(P) {");
const finAyudaRadio = contenidoJuego.indexOf("\n  // ==========================================", inicioAyudaRadio);
const codigoAyudaRadio = contenidoJuego.slice(inicioAyudaRadio, finAyudaRadio);
assert(codigoAyudaRadio.includes("this.texto(puzle.pista)") &&
  !codigoAyudaRadio.includes("puzle.solucion") &&
  !codigoAyudaRadio.includes("radio-marca") &&
  !codigoAyudaRadio.includes("ayudaPalabra"),
  "La radio orienta sin revelar respuestas, marcar opciones ni colocar letras");
assert(contenidoHTML.includes('data-accion="pista">Ayúdame con esto</button>'),
  "La radio conserva la acción explícita para pedir ayuda");
assert(contenidoHTML.includes('id="radio-llamada"') &&
  contenidoHTML.includes('id="btn-radio-responder"') &&
  contenidoHTML.includes('id="btn-radio-rechazar"'),
  "Las llamadas entrantes permiten responder o rechazarlas sin interrumpir la misión");
assert(contenidoInmersion.includes("if (this.llamadaPendiente || Date.now() - this.inicioEscena < 120000)") &&
  !contenidoInmersion.includes("this.abrirRadio(true);\n    this.vozRadio = id;"),
  "Las llamadas no abren la radio automáticamente ni fuerzan la conversación");
assert(contenidoDialogos.includes("judson: {") && contenidoDialogos.includes("charlene: {"),
  "Judson y Charlene tienen diálogos propios en la radio");
assert(!contenidoInmersion.includes("mostrarDialogoEscena") &&
  !contenidoInmersion.includes("oradorEscena"),
  "Se elimina el comentario automático redundante en pantalla; las conversaciones quedan en la radio");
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

assert(contenidoJuego.includes('this.mostrarNotificacionGuardado("Tu equipo necesita al menos un miembro de expedición.", 3200)') &&
  contenidoJuego.includes('this.mostrarNotificacionGuardado("El equipo de expedición admite un máximo de tres miembros.", 3200)') &&
  !contenidoJuego.includes("alert("),
  "Los límites del equipo se comunican con avisos accesibles integrados, sin diálogos nativos del navegador");

const inicioSeleccion = contenidoJuego.indexOf("  seleccionarPersonajeActivo(idPersonaje) {");
const finSeleccion = contenidoJuego.indexOf("  // ==========================================\n  // FLUJO DE MISIONES", inicioSeleccion);
const bloqueSeleccion = contenidoJuego.slice(inicioSeleccion, finSeleccion);
assert(["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"].every(id => bloqueSeleccion.includes(`"${id}"`)),
  "El selector permite jugar como los seis protagonistas establecidos");
assert(bloqueSeleccion.includes("this.mostrarPreparacion(siguiente)"),
  "Elegir un protagonista abre la preparación de su primera misión disponible");
assert(!contenidoJuego.includes("rutaSoloTemporadas"),
  "La Biblioteca no restringe las películas según el protagonista elegido");
assert(!contenidoJuego.includes("idMision < 4"),
  "El motor no bloquea las tres campañas cinematográficas para otros protagonistas");
assert(contenidoJuego.includes("Date.now() - this.inicioEscena < 120000"),
  "La radio automática espera dos minutos en la misma escena");
assert(contenidoJuego.includes("this.pedirAyuda(id, true)"),
  "La radio automática envía una intervención contextual del equipo");
assert(contenidoJuego.includes('this.musicaWeb.volume = this.volumenMusicaActual()'),
  "El nivel musical se adapta al Anexo, relatos y misiones");
const inicioSonido = contenidoJuego.indexOf("  sonido(tipo) {");
const finSonido = contenidoJuego.indexOf("\n  sonarChispa()", inicioSonido);
const bloqueSonido = contenidoJuego.slice(inicioSonido, finSonido);
assert(!bloqueSonido.includes("this.voz(") && !bloqueSonido.includes('"square"') && !bloqueSonido.includes('"sawtooth"'),
  "Los efectos dejan de usar pitidos y tonos electrónicos sintéticos");
assert(contenidoJuego.includes('this.modificarCorazones(-1)') && !contenidoJuego.includes('this.modificarCorazones(-opc.coste)'),
  "Los corazones solo se descuentan por fallar un puzle, nunca por elegir una ruta arriesgada");
assert(!contenidoJuego.includes("Este primer fallo no cuenta"),
  "Cada respuesta incorrecta tiene una consecuencia real de vida, sin fallo gratuito");
assert(contenidoJuego.includes('audio/efectos/libro-abrir.wav') && contenidoJuego.includes('audio/efectos/pasos-correr.wav'),
  "El motor reproduce efectos propios de apertura de libros y carrera");
assert(contenidoJuego.includes('audio/ambientes/${nombre}.wav') && contenidoJuego.includes('4: "castle"'),
  "Cada misión cambia a su propio ambiente sonoro contextual");
assert([
  'victoria: "audio/efectos/victoria.wav"',
  'exito: "audio/efectos/exito.wav"',
  'fallo: "audio/efectos/fallo.wav"',
  'puerta: "audio/efectos/puerta-madera.wav"',
  'magia: "audio/efectos/magia.wav"',
  '"radio-conectar": "audio/efectos/radio-conectar.wav"',
  'clic: "audio/efectos/clic.wav"'
].every(ref => contenidoJuego.includes(ref)),
  "Los eventos principales usan efectos WAV específicos en vez de reutilizar sonidos genéricos");
assert([
  'radio: "radio-conectar"',
  '"radio-alerta": "radio-estatica"',
  'exito: "exito"',
  'victoria: "victoria"',
  'fallo: "fallo"',
  'puerta: "puerta-madera"',
  'magia: "magia"'
].every(ref => contenidoInmersion.includes(ref)) &&
  contenidoInmersion.includes('this.sonido("radio-alerta")'),
  "La capa de inmersión separa la conexión de radio de las alertas entrantes y usa efectos propios");
assert(contenidoInmersion.includes("const AMBIENTES_POR_IMAGEN") &&
  ["m3-nueva-orleans", "m4-circulo-piedras", "m5-tormenta", "m6-mar", "m7-cine"]
    .every(ref => contenidoInmersion.includes(ref)),
  "La capa de inmersión asigna ambientes según la imagen y el lugar de cada escena");

for (const archivo of [
  'audio/efectos/clic.wav','audio/efectos/exito.wav','audio/efectos/fallo.wav',
  'audio/efectos/libro-abrir.wav','audio/efectos/magia.wav','audio/efectos/mecanismo-antiguo.wav',
  'audio/efectos/pagina-pasar.wav','audio/efectos/pasos-correr.wav','audio/efectos/puerta-madera.wav',
  'audio/efectos/radio-conectar.wav','audio/efectos/radio-estatica.wav','audio/efectos/tecla.wav',
  'audio/efectos/templo-piedra.wav','audio/efectos/victoria.wav',
  'audio/ambientes/annex.wav','audio/ambientes/bosque.wav','audio/ambientes/castle.wav',
  'audio/ambientes/ciudad.wav','audio/ambientes/crypt.wav','audio/ambientes/cueva.wav',
  'audio/ambientes/egypt.wav','audio/ambientes/fuego.wav','audio/ambientes/interior.wav',
  'audio/ambientes/jungle.wav','audio/ambientes/loom.wav','audio/ambientes/mar.wav',
  'audio/ambientes/mine.wav','audio/ambientes/multitud.wav','audio/ambientes/storm.wav',
  'audio/ambientes/temple.wav'
]) assert(fs.existsSync(path.join(baseDir, archivo)), `Existe el recurso sonoro ${archivo}`);

// Catálogo de episodios oficiales: 10 + 10 + 10 + 12 = 42.
assert(Array.isArray(DATOS.episodiosSerie), "Existe un catálogo independiente de episodios");
assert(DATOS.episodiosSerie.length === 42, "El catálogo contiene los 42 episodios de la serie original");
[10, 10, 10, 12].forEach((total, index) => {
  assert(DATOS.episodiosSerie.filter(ep => ep.temporada === index + 1).length === total,
    `La temporada ${index + 1} contiene ${total} episodios`);
});
assert(DATOS.episodiosSerie.every(ep => ep.id && ep.tituloOriginal && ep.fechaEmision),
  "Todos los episodios tienen identificador, título original y fecha de emisión");
assert(DATOS.episodiosSerie.every(ep => typeof ep.sinopsis === "string" && ep.sinopsis.length >= 80),
  "Los 42 episodios incluyen una sinopsis narrativa en español");
assert(DATOS.episodiosSerie.every(ep => ep.estadoContenido === "catalogo"),
  "Las fichas distinguen el catálogo de las aventuras jugables");
assert(DATOS.episodiosSerie.every(ep => ep.misionId === ep.temporada + 3),
  "Cada episodio está vinculado al arco narrativo de su temporada: S1→M4, S2→M5, S3→M6 y S4→M7");
assert(DATOS.episodiosSerie.every(ep => DATOS.misiones.some(m => m.id === ep.misionId)),
  "Todos los vínculos episódicos apuntan a una campaña existente");
assert(contenidoJuego.includes("campanaTemporada") && contenidoJuego.includes("ficha-episodio-campana"),
  "La ficha episódica muestra el volumen narrativo de temporada al que pertenece");
assert(contenidoJuego.includes("boton-episodio-campana") && contenidoJuego.includes('tomo.querySelector(".boton-tapa-libro")'),
  "La ficha permite abrir la campaña de temporada desde el episodio y respeta el bloqueo de progresión");
assert(contenidoJuego.includes("no es una aventura jugable individual"),
  "La ficha deja claro que la relación con una campaña no inventa una misión individual");

assert(DATOS.episodiosSerie.every(ep => Array.isArray(ep.personajesRelacionados) &&
  ep.personajesRelacionados.every(id => DATOS.personajes[id])),
  "Las relaciones de personajes de los episodios apuntan a fichas existentes");
assert(contenidoJuego.includes("episodio.sinopsis") && contenidoJuego.includes("episodio.personajesRelacionados"),
  "Las fichas muestran sinopsis y personajes relacionados");

assert(contenidoJuego.includes("mostrarFichaEpisodio") && contenidoJuego.includes("episodiosSerie"),
  "La Biblioteca representa los episodios como libros consultables");
assert(Array.isArray(DATOS.archivoPeliculas) && DATOS.archivoPeliculas.length === 3,
  "El archivo cinematográfico contiene las tres películas");
assert(DATOS.archivoPeliculas.every(p => p.id && p.titulo && p.tituloEspanol && p.anio && p.sinopsis.length >= 100),
  "Cada película tiene títulos, año y sinopsis narrativa");
assert(DATOS.archivoPeliculas.every(p => DATOS.misiones.some(m => m.id === p.misionId)),
  "Cada película está vinculada a su campaña jugable correspondiente");
assert(DATOS.archivoPeliculas.every(p =>
  p.personajesRelacionados.every(id => DATOS.personajes[id]) &&
  p.antagonistasRelacionados.every(id => DATOS.villanos[id]) &&
  p.artefactosRelacionados.every(id => DATOS.artefactos[id]) &&
  p.lugares.length >= 3),
  "Las fichas cinematográficas solo enlazan personajes, antagonistas y artefactos existentes e incluyen escenarios");
assert(contenidoJuego.includes("mostrarFichaPelicula") && contenidoJuego.includes("archivoPeliculas"),
  "Las fichas cinematográficas se pueden abrir desde la Biblioteca");

assert(contenidoJuego.includes("renderizarSalaBiblioteca3D") && contenidoJuego.includes("sala-3d-escena"),
  "La Biblioteca incorpora una sala tridimensional con controles de perspectiva");

assert(contenidoJuego.includes("renderizarEnciclopedia") && contenidoJuego.includes("obtenerRegistrosEnciclopedia"),
  "La Biblioteca incorpora una enciclopedia con fichas interconectadas");
assert(contenidoJuego.includes("descubrimientosBiblioteca") && contenidoJuego.includes("sincronizarDescubrimientosBiblioteca"),
  "Los descubrimientos de la enciclopedia se guardan en el estado individual de cada partida");
assert(html.includes('id="tab-enciclopedia"') && html.includes('id="enciclopedia-biblioteca"'),
  "La enciclopedia tiene una pestaña y un panel propios en el Anexo");
const registrosEnciclopedia = EstadoJuego.obtenerRegistrosEnciclopedia();
const idsEnciclopedia = new Set(registrosEnciclopedia.map(r => r.id));
assert(idsEnciclopedia.size === registrosEnciclopedia.length,
  "La enciclopedia no genera identificadores duplicados entre sus registros");
assert(["personaje", "artefacto", "antagonista", "lugar"].every(tipo => registrosEnciclopedia.some(r => r.tipo === tipo)),
  "La enciclopedia contiene personajes, artefactos, antagonistas y lugares");
assert(registrosEnciclopedia.every(r => r.relaciones.every(id => idsEnciclopedia.has(id))),
  "Todas las relaciones de la enciclopedia apuntan a registros existentes");
assert(registrosEnciclopedia.some(r => r.id === "lugar:pelicula-1:0"),
  "Los escenarios cinematográficos se incorporan como registros de lugar");
const lugaresTemporada = DATOS.lugaresTemporada || [];
const episodiosPorId = new Map((DATOS.episodiosSerie || []).map(ep => [ep.id, ep]));
assert(lugaresTemporada.length >= 24 && [1, 2, 3, 4].every(temporada =>
  lugaresTemporada.some(lugar => lugar.temporada === temporada)),
  "La enciclopedia incorpora al menos 24 escenarios repartidos entre las cuatro temporadas");
assert(lugaresTemporada.every(lugar => {
  const mision = DATOS.misiones.find(m => m.id === lugar.misionId);
  return lugar.id && lugar.nombre && lugar.descripcion && lugar.temporada >= 1 && lugar.temporada <= 4 &&
    lugar.misionId === lugar.temporada + 3 && mision && mision.escenas[lugar.escenaId] &&
    Array.isArray(lugar.episodiosRelacionados) && lugar.episodiosRelacionados.length > 0 &&
    lugar.episodiosRelacionados.every(id => episodiosPorId.has(id) && episodiosPorId.get(id).temporada === lugar.temporada);
}), "Cada lugar enlaza con una escena y con episodios de su temporada");
assert(lugaresTemporada.every(lugar => idsEnciclopedia.has("lugar:" + lugar.id)),
  "Todos los escenarios de temporada aparecen como registros de la enciclopedia");
assert(contenidoJuego.includes("Lugares relacionados") && contenidoJuego.includes("episodiosRelacionados"),
  "Las fichas de episodio muestran sus escenarios indexados");

const estadoEnciclopediaOriginal = EstadoJuego.estado;
const guardarEnciclopediaOriginal = EstadoJuego.guardarPartida;
const ocEnciclopediaOriginal = EstadoJuego.oc;
let guardadoDescubrimientos = false;
EstadoJuego.estado = {
  perfil: { nombre: "Prueba de enciclopedia", oc: { tipo: "canon", canonId: "flynn" } },
  personajeActivo: "flynn",
  equipoSeleccionado: ["eve"],
  misionesCompletadas: [1],
  artefactosObtenidos: [],
  escenasVisitadas: ["m4_cassandra_hospital"],
  descubrimientosBiblioteca: []
};
EstadoJuego.oc = () => EstadoJuego.estado.perfil.oc;
EstadoJuego.guardarPartida = () => { guardadoDescubrimientos = true; };
const descubrimientosPrueba = EstadoJuego.sincronizarDescubrimientosBiblioteca();
assert(descubrimientosPrueba.includes("personaje:flynn") && descubrimientosPrueba.includes("personaje:eve"),
  "La enciclopedia registra el protagonista y su equipo en el perfil activo");
assert(descubrimientosPrueba.includes("antagonista:edward-wilde") &&
  descubrimientosPrueba.includes("artefacto:lanza-del-destino") &&
  descubrimientosPrueba.includes("lugar:pelicula-1:0"),
  "Completar una campaña descubre sus amenazas, reliquias y escenarios relacionados");
assert(descubrimientosPrueba.includes("lugar:hospital-cassandra"),
  "Visitar una escena de temporada descubre su lugar sin tener que completar toda la campaña");
assert(guardadoDescubrimientos && EstadoJuego.estado.descubrimientosBiblioteca.length === descubrimientosPrueba.length,
  "Los descubrimientos nuevos se guardan en la partida y no en datos globales");

// La normalización de partidas antiguas y los datos JSON conservan el nuevo índice.
const estadoAntesNormalizar = EstadoJuego.estado;
EstadoJuego.estado = {
  perfil: { nombre: "Partida migrada", oc: null },
  misionesCompletadas: [1],
  artefactosObtenidos: ["lanza-del-destino"],
  equipoSeleccionado: [],
  descubrimientosBiblioteca: ["personaje:flynn", "artefacto:lanza-del-destino"],
  conocimiento: 20,
  corazones: 5
};
EstadoJuego.normalizarPartida();
assert(EstadoJuego.estado.descubrimientosBiblioteca.includes("personaje:flynn") &&
  EstadoJuego.estado.descubrimientosBiblioteca.includes("artefacto:lanza-del-destino"),
  "La normalización conserva los descubrimientos de una partida exportada e importada");
const jsonDescubrimientos = JSON.parse(JSON.stringify(EstadoJuego.estado));
assert(jsonDescubrimientos.descubrimientosBiblioteca.length === 2,
  "La exportación JSON conserva el índice de descubrimientos del perfil");
EstadoJuego.estado = {
  perfil: { nombre: "Partida antigua", oc: null },
  misionesCompletadas: [],
  artefactosObtenidos: [],
  equipoSeleccionado: [],
  conocimiento: 0,
  corazones: 5
};
EstadoJuego.normalizarPartida();
assert(Array.isArray(EstadoJuego.estado.descubrimientosBiblioteca) &&
  EstadoJuego.estado.descubrimientosBiblioteca.length === 0,
  "Las partidas antiguas reciben un índice vacío sin perder compatibilidad");
EstadoJuego.estado = estadoAntesNormalizar;
EstadoJuego.estado = {
  perfil: { nombre: "Perfil independiente", oc: null },
  personajeActivo: "cassandra",
  equipoSeleccionado: [],
  misionesCompletadas: [],
  artefactosObtenidos: [],
  descubrimientosBiblioteca: []
};
EstadoJuego.oc = () => null;
const descubrimientosPerfilNuevo = EstadoJuego.sincronizarDescubrimientosBiblioteca();
assert(descubrimientosPerfilNuevo.length === 1 && descubrimientosPerfilNuevo[0] === "personaje:cassandra",
  "Un perfil nuevo no hereda los descubrimientos de otra partida");
EstadoJuego.estado = estadoEnciclopediaOriginal;
EstadoJuego.guardarPartida = guardarEnciclopediaOriginal;
EstadoJuego.oc = ocEnciclopediaOriginal;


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

assert(Object.keys(DATOS.finales || {}).length === 6, "La narrativa mantiene exactamente seis finales principales");
const misionSiete = DATOS.misiones.find(m => m.id === 7);
assert(Object.keys(misionSiete.escenas).length >= 20, "La misión 7 conserva una estructura extensa y ramificada");
assert(Object.values(misionSiete.escenas).some(e => e.cuentaAtras && e.cuentaAtras.segundos === 120 && e.cuentaAtras.aviso),
  "El clímax del Telar conserva su cuenta atrás de 120 segundos con aviso");
assert(contenidoJuego.includes("TheLibrarians_Perfil_v2:") && contenidoJuego.includes("TheLibrarians_Perfiles_v2"),
  "Las partidas se guardan automáticamente en el navegador con perfiles separados");
assert(contenidoJuego.includes("exportarPartidaJSON") && contenidoJuego.includes("importarPartidaJSON"),
  "La exportación e importación JSON siguen disponibles como copia portátil");

// Prueba funcional aislada de selección y aislamiento de perfiles de bibliotecario.
const estadoOriginal = EstadoJuego.estado;
const metodosOriginales = {};
["iniciarConfianza", "registrarHistorial", "guardarPartida", "cargarPartida", "normalizarPartida",
 "clavePerfilActual", "oc", "actualizarBarraSuperior", "renderizarEstanteriaMisiones",
 "sonido", "mostrarPreparacion"].forEach(k => { metodosOriginales[k] = EstadoJuego[k]; });
let misionPreparada = null;
let perfilGuardadoAntesDelCambio = false;
let clavePerfilCargada = null;
EstadoJuego.estado = {
  perfil: { nombre: "Prueba", oc: null },
  equipoSeleccionado: [],
  misionesCompletadas: [],
  personajeActivo: "flynn"
};
EstadoJuego.clavePerfilActual = () => "canon-flynn";
EstadoJuego.guardarPartida = () => { perfilGuardadoAntesDelCambio = true; };
EstadoJuego.cargarPartida = clave => {
  clavePerfilCargada = clave;
  EstadoJuego.estado = {
    perfil: { nombre: "Bibliotecaria Aspirante", oc: null },
    equipoSeleccionado: [],
    misionesCompletadas: [],
    artefactosObtenidos: [],
    conocimiento: 0,
    corazones: 5,
    corazonesMax: 5,
    personajeActivo: "flynn",
    historial: [],
    confianza: {},
    confianzaMision: {},
    decisiones: {},
    finalesVistos: []
  };
};
EstadoJuego.normalizarPartida = () => {};
EstadoJuego.oc = () => EstadoJuego.estado.perfil.oc;
EstadoJuego.iniciarConfianza = () => {};
EstadoJuego.registrarHistorial = () => {};
EstadoJuego.actualizarBarraSuperior = () => {};
EstadoJuego.renderizarEstanteriaMisiones = () => {};
EstadoJuego.sonido = () => {};
EstadoJuego.mostrarPreparacion = m => { misionPreparada = m.id; };
EstadoJuego.seleccionarPersonajeActivo("eve");
assert(perfilGuardadoAntesDelCambio, "El perfil actual se guarda antes de cambiar de bibliotecario");
assert(clavePerfilCargada === "canon-eve", "El selector recupera la partida propia del bibliotecario elegido");
assert(EstadoJuego.estado.perfil.oc.canonId === "eve", "La selección de Eve fija su identidad canónica");
assert(misionPreparada === 1, "Eve puede comenzar también por la primera película");
EstadoJuego.estado = estadoOriginal;
Object.entries(metodosOriginales).forEach(([k, v]) => { EstadoJuego[k] = v; });

// -----------------------------------------------------------------
// 5. VALIDACIÓN DE ESTILOS CSS
// -----------------------------------------------------------------
console.log("\n5. Validación de reglas CSS:");
const css = fs.readFileSync(path.join(baseDir, 'css/estilo.css'), 'utf-8');
assert(css.includes("transform-style:preserve-3d") && css.includes(".sala-3d-libro:hover"),
  "La sala y los libros tienen profundidad y animación CSS 3D");
assert(css.includes("@media (prefers-reduced-motion: reduce)") &&
  css.includes("animation-duration: 0.01ms !important") &&
  css.includes("transition-duration: 0.01ms !important"),
  "Todas las animaciones y transiciones respetan la preferencia de movimiento reducido");
assert(css.includes('.opcion-bloqueada'), "CSS define la clase .opcion-bloqueada");
assert(css.includes('.badge-habilidad'), "CSS define la clase .badge-habilidad");
assert(css.includes('.tarjeta-puzle'), "CSS define la clase .tarjeta-puzle");
assert(css.includes('@media (max-width: 768px)'), "CSS incluye diseño responsive para móvil (@media max-width: 768px)");

// Enciclopedia independiente: su consulta ya no ocupa una pestaña dentro del juego.
const htmlEnciclopedia = fs.readFileSync(path.join(baseDir, "enciclopedia.html"), "utf-8");
const jsEnciclopedia = fs.readFileSync(path.join(baseDir, "js/enciclopedia.js"), "utf-8");
const cssEnciclopedia = fs.readFileSync(path.join(baseDir, "css/enciclopedia.css"), "utf-8");
assert(html.includes('href="enciclopedia.html"') && html.includes('id="tab-enciclopedia"'),
  "El Anexo enlaza a la enciclopedia como página independiente");
assert(htmlEnciclopedia.includes('id="enc-resultados"') && htmlEnciclopedia.includes('id="enc-buscar"'),
  "La enciclopedia independiente incorpora resultados y búsqueda");
assert(htmlEnciclopedia.includes('href="index.html"') &&
  htmlEnciclopedia.includes('href="css/estilo.css"') &&
  htmlEnciclopedia.includes('src="js/datos.js"'),
  "El juego y la enciclopedia son páginas del mismo sitio y comparten estilos y datos");
assert(["personaje", "artefacto", "antagonista", "lugar"].every(tipo => jsEnciclopedia.includes('tipo:"' + tipo + '"')),
  "La enciclopedia independiente conserva las cuatro categorías de archivo");
assert(!jsEnciclopedia.includes("descubrimientos") && !jsEnciclopedia.includes("localStorage") &&
  jsEnciclopedia.includes("CONSULTA ABIERTA") && jsEnciclopedia.includes("renderizarMetadatos"),
  "La enciclopedia muestra todos los registros y sus metadatos sin depender del progreso del juego");
assert(cssEnciclopedia.includes("@media(prefers-reduced-motion:reduce)") &&
  cssEnciclopedia.includes(".enc-card:hover"),
  "La enciclopedia incorpora microinteracciones y respeta movimiento reducido");
assert(jsEnciclopedia.includes("normalizarTexto") &&
  jsEnciclopedia.includes("r.descripcion") &&
  jsEnciclopedia.includes("busqueda=normalizarTexto"),
  "La búsqueda encuentra nombres, subtítulos y descripciones sin distinguir acentos");
assert(jsEnciclopedia.includes("aria-label", jsEnciclopedia.indexOf("function renderizar")) &&
  jsEnciclopedia.includes("Prueba con otro término o cambia la categoría"),
  "La enciclopedia anuncia el total de resultados y ofrece un estado vacío útil");
assert(jsEnciclopedia.includes("enc-card-desc") && cssEnciclopedia.includes(".enc-card-desc"),
  "Los volúmenes del archivo muestran sus descripciones desde la primera visita");
assert(jsEnciclopedia.includes('tipo:"PELÍCULA"') &&
  jsEnciclopedia.includes('tipo:"EPISODIO"') &&
  jsEnciclopedia.includes("renderizarReferencias"),
  "Las fichas de lugares muestran su película o los episodios de origen");
assert(jsEnciclopedia.includes('tipo:"episodio"') && jsEnciclopedia.includes('tipo:"pelicula"') &&
  htmlEnciclopedia.includes('data-filtro="episodio"') && htmlEnciclopedia.includes('data-filtro="pelicula"'),
  "El archivo incluye películas y episodios completos como entradas consultables");
assert(jsEnciclopedia.includes("ref.titulo") && jsEnciclopedia.includes("ref.detalle") &&
  jsEnciclopedia.includes("r.referencias"),
  "Las referencias cronológicas también se pueden localizar desde la búsqueda");
assert(htmlEnciclopedia.includes("Archivo de consulta del Anexo") &&
  !htmlEnciclopedia.includes("Archivo independiente de la Biblioteca"),
  "Los metadatos presentan la enciclopedia como parte del Anexo y del mismo sitio");

assert(["bibliotecarios", "guardianes", "custodios"].every(filtro => htmlEnciclopedia.includes('data-filtro="' + filtro + '"')),
  "El índice ofrece filtros separados para Bibliotecarios, Guardianes y Cuidadores/Custodios");
assert(jsEnciclopedia.includes("clasificarDepartamento") &&
  jsEnciclopedia.includes('texto.includes("bibliotecari")') &&
  jsEnciclopedia.includes('texto.includes("guardian")') &&
  jsEnciclopedia.includes('texto.includes("cuidador")') &&
  jsEnciclopedia.includes('texto.includes("cuidadora")') &&
  jsEnciclopedia.includes('texto.includes("custodi")'),
  "La clasificación del personal se deriva de los roles declarados en los datos, sin duplicar registros");
assert(jsEnciclopedia.includes("coincideFiltro") &&
  jsEnciclopedia.includes('filtro==="bibliotecarios"') &&
  jsEnciclopedia.includes('filtro==="guardianes"') &&
  jsEnciclopedia.includes('filtro==="custodios"'),
  "Los filtros departamentales aplican criterios específicos sobre el personal catalogado");

// Portal de entrada: Biblioteca y selección explícita del modo de acceso.
const cssBiblioteca = fs.readFileSync(path.join(baseDir, "css/biblioteca.css"), "utf-8");
const biblioteca3dJs = fs.readFileSync(path.join(baseDir, "js/biblioteca-3d.js"), "utf-8");
assert(!html.includes('portal-sala-icono') && !html.includes('portal-sala-numero') &&
  !html.includes('portal-sala-acceso') && !html.includes('class="portal-sala portal-sala-'),
  "El inicio no usa tarjetas: la navegación alternativa es un índice textual y las salas se recorren en 3D");
assert(html.includes('id="portal-biblioteca"') && html.includes('id="portal-ir-cronicas"') &&
  html.includes('href="enciclopedia.html?categoria=todos"'),
  "La página inicial presenta la Biblioteca y enlaza con su archivo de conocimiento");
assert(["cronicas-continuar", "cronicas-nueva", "cronicas-cargar", "cronicas-seguir-biblioteca"]
  .every(id => html.includes('id="' + id + '"')),
  "El acceso a Crónicas ofrece continuar, nueva partida, cargar archivo o permanecer en Biblioteca");
assert(contenidoJuego.includes('TheLibrarians_PerfilActivo_v2') && contenidoJuego.includes("continuarDesdePortal") &&
  contenidoJuego.includes("cargarDesdePortal") && contenidoJuego.includes("iniciarDesdePortal"),
  "La continuidad y la importación reutilizan el guardado local y el creador de personaje existentes");
assert(cssBiblioteca.includes(".portal-arquitectura") && cssBiblioteca.includes(".portal-sala:hover") &&
  cssBiblioteca.includes("@media(prefers-reduced-motion:reduce)") &&
  cssBiblioteca.includes("@media(max-width:520px)"),
  "El portal incluye salas interactivas, diseño adaptable y respeto por movimiento reducido");

assert(!html.includes('class="portal-video"') && (html.match(/id="intro-video"/g) || []).length === 1,
  "El vídeo de introducción aparece una sola vez y no permanece como fondo del portal");
assert(html.includes('id="intro-video"') && html.includes('src="intro.mp4"') &&
  html.includes('poster="imagenes/escenarios/m1-biblioteca.jpg"') &&
  cssBiblioteca.includes(".intro-video") && cssBiblioteca.includes("prefers-reduced-motion:reduce"),
  "La introducción cinematográfica conserva vídeo local, imagen de respaldo y tratamiento accesible");
assert(html.includes('id="btn-portal-sonido"') && contenidoJuego.includes('on("btn-portal-sonido", "click"') &&
  contenidoJuego.includes('getElementById("btn-portal-sonido")') &&
  contenidoJuego.includes('M.play().then(() => actualizarBotonPortal(true)') &&
  fs.existsSync(path.join(baseDir, "Intro-web.mp3")),
  "La música MP3 de la Biblioteca se puede activar y silenciar desde un control visible y accesible");
assert(html.includes('enciclopedia.html?categoria=artefacto') &&
  html.includes('enciclopedia.html?categoria=biblioteca') &&
  html.includes('enciclopedia.html?categoria=dependencia') &&
  jsEnciclopedia.includes('new URLSearchParams(window.location.search)'),
  "Las salas enlazan directamente con artefactos, bibliotecas y dependencias, sin enviar al visitante a categorías genéricas");
assert(DATOS.lugaresTemporada.some(l => l.id === "anexo-jenkins" && l.imagen === "imagenes/escenarios/m4-anexo.jpg") &&
  DATOS.lugaresTemporada.some(l => l.id === "museo-cientifico-apep" && l.imagen === "imagenes/escenarios/m4-museo.jpg" && (l.episodiosRelacionados || []).includes("s3e01")) &&
  jsEnciclopedia.includes('imagen:l.imagen||escena&&escena.imagen||""'),
  "El archivo asigna imágenes disponibles a la sede del Anexo y al museo descrito en el episodio 3x01");

assert(["biblioteca", "linea", "magia"].every(tipo => htmlEnciclopedia.includes('data-filtro="' + tipo + '"')) &&
  ["bibliotecas", "lineasLey", "magia"].every(clave => contenidoDatos.includes('"' + clave + '"')),
  "El archivo incluye categorías y catálogos de bibliotecas, líneas ley y magia");
assert(jsEnciclopedia.includes('tipo:"biblioteca"') && jsEnciclopedia.includes('tipo:"linea"') &&
  jsEnciclopedia.includes('tipo:"magia"') && jsEnciclopedia.includes("renderizarFuente"),
  "Las fichas mágicas y de sedes se integran en la búsqueda y enlazan con sus fuentes");
assert(["lectura","antiguedades","catalogo","corredor","moderna","restringida","recuerdos","catacumbas","mazmorra","anexo","magia","lineas"].every(id => html.includes('data-room-target="'+id+'"')) &&
  html.includes("THE LIBRARY · ESPACIO INTERDIMENSIONAL") && !html.includes("PORTLAND · OREGON"),
  "El índice de salas incluye las dependencias principales y distingue el Anexo de Portland de la Biblioteca interdimensional");
assert(cssBiblioteca.includes(".portal-arquitectura{") && cssBiblioteca.includes("transform-style:preserve-3d") &&
  cssBiblioteca.includes("perspective:1400px") && cssBiblioteca.includes("translateZ(52px)") &&
  cssBiblioteca.includes("@media(prefers-reduced-motion:reduce)"),
  "La Biblioteca usa una galería CSS 3D con profundidad, interacción y alternativa de movimiento reducido");
assert([
  "imagenes/escenarios/m1-biblioteca.jpg",
  "imagenes/escenarios/sala-antiguedades.svg",
  "imagenes/escenarios/corredor-puertas.svg",
  "imagenes/escenarios/confluencias-magicas.svg",
  "imagenes/escenarios/camara-recuerdos.svg",
  "imagenes/escenarios/seccion-restringida.svg",
  "imagenes/escenarios/m4-anexo.jpg"
].every(ruta => fs.existsSync(path.join(baseDir, ruta))),
  "Cada acceso 3D del portal dispone de su imagen de sala correspondiente");
assert(biblioteca3dJs.includes('id:"antiguedades"') && biblioteca3dJs.includes('id:"catalogo"') &&
  biblioteca3dJs.includes('id:"moderna"') && biblioteca3dJs.includes('id:"recuerdos"'),
  "El motor 3D separa las dependencias canónicas y sus colecciones del índice temático");
assert(DATOS.bibliotecas.some(x => x.id === "biblioteca-principal" && x.imagen === "imagenes/escenarios/m7-biblioteca.jpg") &&
  DATOS.bibliotecas.some(x => x.id === "anexo-portland" && x.imagen === "imagenes/escenarios/m4-anexo.jpg") &&
  DATOS.lineasLey.some(x => x.id === "lineas-ley") && DATOS.magia.some(x => x.id === "magia-restaurada"),
  "Los registros de sedes, líneas ley y magia conservan sus recursos visuales y referencias");

assert(htmlEnciclopedia.includes('data-filtro="dependencia"') &&
  html.includes('enciclopedia.html?categoria=dependencia') &&
  jsEnciclopedia.includes('tipo:"dependencia"'),
  "La Sección Restringida abre el catálogo de salas y dependencias de la Biblioteca");
assert(Array.isArray(DATOS.dependenciasBiblioteca) &&
  ["sala-lectura", "sala-antiguedades", "corredor-puertas", "seccion-restringida", "catacumbas", "camara-recuerdos"].every(id => DATOS.dependenciasBiblioteca.some(x => x.id === id)),
  "El catálogo recoge las principales salas y dependencias documentadas");
assert(DATOS.personajes.charlene.rol.includes("Guardiana") &&
  jsEnciclopedia.includes('texto.includes("guardian")'),
  "Charlene figura como Guardiana histórica y entra en el filtro correspondiente");
assert(html.includes("Sección Restringida") && cssBiblioteca.includes(".portal-sala-restringida"),
  "El portal presenta una entrada visual específica a la Sección Restringida");

assert(DATOS.artefactos["llave-de-salomon"].imagen === "imagenes/artefactos/llave-de-salomon.svg" &&
  DATOS.artefactos["piedra-filosofal"].imagen === "imagenes/artefactos/piedra-filosofal.svg" &&
  DATOS.villanos["uncle-jerry"].imagen === "imagenes/villanos/uncle-jerry.svg" &&
  DATOS.villanos["sergei-kubichek"].imagen === "imagenes/villanos/sergei-kubichek.svg",
  "Los cuatro registros sin imagen ahora cuentan con ilustraciones SVG originales");
assert(["imagenes/artefactos/llave-de-salomon.svg", "imagenes/artefactos/piedra-filosofal.svg",
  "imagenes/villanos/uncle-jerry.svg", "imagenes/villanos/sergei-kubichek.svg"].every(ruta => fs.existsSync(path.join(baseDir, ruta))),
  "Las nuevas ilustraciones originales existen en sus carpetas de catálogo");

assert(DATOS.bibliotecas.every(x => Boolean(x.imagen)) &&
  DATOS.dependenciasBiblioteca.every(x => Boolean(x.imagen)) &&
  DATOS.lineasLey.every(x => Boolean(x.imagen)) &&
  DATOS.magia.every(x => Boolean(x.imagen)),
  "Todos los registros de sedes, dependencias, líneas ley y magia disponen de una imagen asignada");
assert(["imagenes/escenarios/anexo-serbia.svg", "imagenes/escenarios/sala-antiguedades.svg",
  "imagenes/escenarios/corredor-puertas.svg", "imagenes/escenarios/catalogo-fichas.svg",
  "imagenes/escenarios/seccion-restringida.svg", "imagenes/escenarios/catacumbas.svg",
  "imagenes/escenarios/camara-recuerdos.svg", "imagenes/escenarios/mazmorra-biblioteca.svg",
  "imagenes/escenarios/ala-artefactos-modernos.svg", "imagenes/escenarios/confluencias-magicas.svg"]
  .every(ruta => fs.existsSync(path.join(baseDir, ruta))),
  "Las ilustraciones SVG de salas, Anexo y confluencias están presentes en el repositorio");

assert(!html.includes(String.fromCharCode(92) + "n  <link rel=\"stylesheet\"") &&
  html.includes("Sala de Antigüedades") && html.includes("Corredor de las Puertas") &&
  html.includes("Cámara de los Recuerdos") && html.includes("Catacumbas") &&
  !html.includes("Cartografía de líneas ley") && !html.includes("Laboratorio de magia"),
  "La cabecera no contiene saltos escapados y el índice prioriza salas documentadas, no departamentos inventados");
assert(cssBiblioteca.includes(".portal-sala-lectura") &&
  cssBiblioteca.includes(".portal-sala-ley") &&
  cssBiblioteca.includes("sala-antiguedades.svg") &&
  cssBiblioteca.includes("corredor-puertas.svg") &&
  cssBiblioteca.includes("seccion-restringida.svg") &&
  cssBiblioteca.includes("confluencias-magicas.svg"),
  "Las salas principales utilizan ilustraciones propias en lugar de fondos intercambiados");

// Renovación visual de la introducción y controles de interfaz.
// Se normaliza el CSS porque las hojas del proyecto no requieren espacios entre tokens.
const cssExperiencia = fs.readFileSync(path.join(baseDir, "css/experiencia.css"), "utf-8");
const cssExperienciaNormalizado = cssExperiencia.replace(/\s+/g, "");
assert(html.includes('href="css/experiencia.css"') && html.includes('id="intro-video"'),
  "La introducción carga su capa visual y reproduce directamente el vídeo de bienvenida");

assert(cssExperiencia.includes(".intro-video") &&
  cssExperienciaNormalizado.includes("@media(prefers-reduced-motion:reduce)"),
  "La introducción tiene tratamiento cinematográfico accesible y movimiento reducido");
assert(cssExperiencia.includes(":focus-visible") && cssExperienciaNormalizado.includes("@media(max-width:700px)"),
  "La interfaz renovada incorpora foco visible y ajustes para pantallas pequeñas");

// -----------------------------------------------------------------
// 10. ENTRADA CINEMATOGRÁFICA Y TRANSICIONES DE PUERTA
// -----------------------------------------------------------------
const portalJs = fs.readFileSync(path.join(baseDir, "js/juego.js"), "utf-8");
const portalHtml = fs.readFileSync(path.join(baseDir, "index.html"), "utf-8");
const portalCss = fs.readFileSync(path.join(baseDir, "css/biblioteca.css"), "utf-8");
assert(portalHtml.includes('id="intro-video"') && portalHtml.includes('id="biblioteca-3d-canvas"') &&
  !portalHtml.includes('class="portal-video"') && !portalHtml.includes('id="intro-video" class="intro-video" autoplay'),
  "El vídeo se usa como introducción y después da paso al escenario 3D, no como fondo permanente");
assert(portalJs.includes('this.mostrarIntro(false)') && portalJs.includes('this.cerrarIntro()') &&
  portalJs.includes('document.body.classList.remove("en-biblioteca")'),
  "La introducción se reproduce antes de mostrar la Biblioteca, permanece visible y puede omitirse");
assert(portalJs.includes('const reproduccion = video.play()') &&
  portalJs.includes('window.dispatchEvent(new CustomEvent("biblioteca:entrada"))') &&
  biblioteca3dJs.includes('leftPivot.rotation.y=-1.24*t') &&
  biblioteca3dJs.includes('rightPivot.rotation.y=1.24*t'),
  "El vídeo comienza inmediatamente y al terminar se abren las dos hojas físicas 3D de entrada");
assert(portalJs.includes('this.transicionPuerta(() => this.mostrarMenuCronicas())') && portalJs.includes('window.location.href = destino'),
  "Los accesos de sala atraviesan una transición de puerta antes de navegar");


// -----------------------------------------------------------------
// 11. BIBLIOTECA WEBGL, IMÁGENES REALES Y ACCESOS FÍSICOS
// -----------------------------------------------------------------
let sintaxis3DValida = true;
try { new Function(biblioteca3dJs); new Function(contenidoJuego); } catch (error) { sintaxis3DValida = false; }
assert(sintaxis3DValida, "Los módulos de la Biblioteca 3D y el motor de juego pasan una comprobación de sintaxis JavaScript");
assert(!biblioteca3dJs.includes('image:"imagenes/artefactos/llave-de-salomon.svg"') && !biblioteca3dJs.includes('image:"imagenes/artefactos/piedra-filosofal.svg"'),
  "Las fichas 3D no usan ilustraciones SVG como si fueran fotografías reales de artefactos");
assert(biblioteca3dJs.includes("three.module.js") && biblioteca3dJs.includes("WebGLRenderer"),
  "La Biblioteca incorpora un motor WebGL real con Three.js");
assert(biblioteca3dJs.includes("Raycaster") && biblioteca3dJs.includes('leaf.userData.kind="door"') && biblioteca3dJs.includes('book.userData.kind="book"'),
  "La escena 3D permite seleccionar puertas y libros mediante interacción espacial");
assert(html.includes('id="biblioteca-3d-canvas"') && html.includes('id="biblioteca-3d-sala"'),
  "El portal incluye el escenario WebGL y un panel contextual de salas y artefactos");
assert(biblioteca3dJs.includes("const buildCorridor=") && biblioteca3dJs.includes("const buildRoom=") &&
  biblioteca3dJs.includes("const enterRoom=") && biblioteca3dJs.includes("const returnRoom=") &&
  !biblioteca3dJs.includes("anchor.click()"),
  "Las puertas abren estancias 3D dentro de la Biblioteca y permiten regresar por el corredor");
assert(["lectura","antiguedades","catalogo","corredor","moderna","restringida","recuerdos","catacumbas","mazmorra"].every(id => biblioteca3dJs.includes('id:"'+id+'"')),
  "El motor WebGL dispone de nueve puertas con destinos de sala diferenciados");
assert(html.includes('id="biblioteca-3d-sala"') && html.includes('id="biblioteca-3d-sala-volver"') && html.includes('id="biblioteca-3d-sala-fuente"') &&
  biblioteca3dJs.includes('window.addEventListener("biblioteca:entrada",startEntry)'),
  "Cada estancia tiene identificación y la entrada abre dos puertas 3D reales al finalizar el vídeo");

assert(biblioteca3dJs.includes('imagenes/escenarios/m1-biblioteca.jpg') &&
  biblioteca3dJs.includes('imagenes/escenarios/m7-biblioteca.jpg') &&
  biblioteca3dJs.includes('const modelArtifact=') &&
  ["Cáliz de Judas","Excalibur","Caja de Pandora","Báculo de Próspero","Ankh","Lanza del Destino","Mapa de las Minas de Salomón","Libro de Recortes"].every(nombre => biblioteca3dJs.includes(nombre)),
  "La sala 3D usa fotogramas de la serie, fotos de referencia y modelos 3D de objetos canónicos");
assert(biblioteca3dJs.includes("WASD") || html.includes("<kbd>W</kbd>"),
  "La cámara dispone de controles de desplazamiento además de giro y zoom");
assert(html.includes('href="imagenes/logo.svg"') &&
  fs.readFileSync(path.join(baseDir,"imagenes/logo.svg"),"utf-8").includes('viewBox="0 0 256 256"'),
  "El icono del sitio usa el nuevo emblema de la puerta y el libro");
assert(["flynn","eve","cassandra","stone","ezekiel","jenkins"].every(id =>
  DATOS.personajes[id].estadoImagen === "verificada" &&
  DATOS.personajes[id].imagen === DATOS.personajes[id].fuenteImagen &&
  DATOS.personajes[id].imagen.startsWith("https://ovationtv.com/app/uploads/2019/05/")),
  "Los seis retratos principales enlazan directamente con la imagen oficial de Ovation y declaran su verificación");
assert(["nicole","judson","charlene","emily","simone"].every(id => DATOS.personajes[id].estadoImagen === "pendiente"),
  "Los otros cinco retratos no se presentan como verificados mientras su procedencia visual siga pendiente");

// -----------------------------------------------------------------
// 12. ARCHIVO EN VOLÚMENES Y PÁGINAS DE PERGAMINO
// -----------------------------------------------------------------
const archivoJs = fs.readFileSync(path.join(baseDir, "js/enciclopedia.js"), "utf-8");
const archivoCss = fs.readFileSync(path.join(baseDir, "css/enciclopedia.css"), "utf-8");
const archivoHtml = fs.readFileSync(path.join(baseDir, "enciclopedia.html"), "utf-8");
assert(archivoJs.includes("enc-libro-abierto") && archivoJs.includes("enc-pagina-izq") && archivoJs.includes("enc-pagina-der"),
  "Las fichas se abren como libros de dos páginas y no como tarjetas");
assert(archivoJs.includes("fuenteImagen:p.fuenteImagen") &&
  archivoJs.includes("Imagen original del retrato") &&
  archivoJs.includes("Referencia de imagen pendiente de verificar") &&
  archivoJs.includes("Estado del retrato"),
  "Las fichas distinguen retratos oficiales verificados de referencias visuales pendientes");
assert(archivoJs.includes('["biblioteca","Bibliotecas y Anexos"]') && archivoJs.includes('["dependencia","Salas y Dependencias"]') &&
  archivoJs.includes('["linea","Cartografía de Líneas Ley"]') && archivoJs.includes('["magia","Fenómenos y Prácticas Mágicas"]'),
  "El archivo muestra bibliotecas, dependencias, líneas ley y magia como colecciones consultables");
assert(archivoCss.includes(".enc-libro-cubierta") && archivoCss.includes(".enc-libro-abierto") &&
  archivoCss.includes("IM Fell English") && archivoCss.includes("@keyframes enc-libro-abre"),
  "El diseño usa lomos de libros, papel envejecido y animación de apertura");
assert(archivoHtml.includes("El archivo está abierto desde el primer acceso") && archivoHtml.includes("enc-estanterias") &&
  archivoHtml.includes("ARCHIVO DEL ANEXO · PORTLAND") && !archivoHtml.includes("registros sellados") &&
  jsEnciclopedia.includes("fuenteImagen:d.fuenteImagen||\"\""),
  "La enciclopedia presenta volúmenes abiertos y conserva la procedencia de las fotografías de salas");

assert(contenidoDatos.includes("m.media-amazon.com/images/M/MV5BMTg1MDkyMjQ3MF5BMl5BanBnXkFtZTYwNTY0MDg3") &&
  contenidoDatos.includes("m.media-amazon.com/images/M/MV5BNDA4NjU1NjcxNV5BanBnXkFtZTcwNzUwOTkwMg") &&
  DATOS.personajes.emily.estadoImagen === "pendiente" && DATOS.personajes.simone.estadoImagen === "pendiente",
  "Los retratos atribuidos a Emily y Simone quedan marcados como pendientes de verificación visual");

// -----------------------------------------------------------------
// 13. CONTINUACIÓN VISIBLE, INTERFAZ MÓVIL Y AUSENCIA DE FOOTER
// -----------------------------------------------------------------
assert(contenidoJuego.includes('className = "boton-dorado puzle-continuar"') &&
  contenidoJuego.includes('disponibles[0].click()') &&
  contenidoJuego.includes('Mostrar las opciones para continuar'),
  "Todo puzle resuelto ofrece una continuación visible y ejecuta la única salida disponible");
assert(!portalHtml.includes('class="portal-footer"') &&
  !portalHtml.includes('class="pie-pagina"') &&
  !portalHtml.includes('class="intro-sub"') &&
  !portalHtml.includes('class="intro-lema"') &&
  cssExperiencia.includes('.pie-pagina{display:none!important}'),
  "La entrada elimina subtítulos ornamentales y el footer de todas las pantallas");
assert(cssExperiencia.includes('#pantalla-mision.activa{grid-template-columns:minmax(0,1fr);}') &&
  cssExperiencia.includes('.puzle-continuar{position:sticky') &&
  cssExperiencia.includes('#pantalla-mision .panel-confianza{position:static'),
  "La interfaz de misión adapta el panel de confianza y mantiene visible la acción de continuar en móvil");

assert(!htmlEnciclopedia.includes("<footer") && !html.includes("<footer"),
  "El juego y la enciclopedia no muestran footer");

// RESULTADOS FINALES
// -----------------------------------------------------------------
console.log("\n=================================================");
console.log(`RESUMEN: ${pruebasExitosas} de ${totalPruebas} pruebas superadas.`);
if (errores.length === 0) {
  console.log("¡TODAS LAS PRUEBAS AUTOMATIZADAS HAN PASADO CON ÉXITO! (100% OK)");
  console.log("=================================================\n");
  process.exit(0);
} else {
  console.error(`SE ENCONTRARON ${errores.length} ERRORES:`);
  errores.forEach(e => console.error(` - ${e}`));
  console.log("=================================================\n");
  process.exit(1);
}
