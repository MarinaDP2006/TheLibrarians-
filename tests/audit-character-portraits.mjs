import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const modulePath = pathToFileURL(path.join(root, "js", "datos.js")).href;
const imported = await import(modulePath);
const datos = imported.default || imported;
const personajes = datos.personajes || {};

const retratosOficiales = {
  flynn: "Noah_Wyle_as_Flynn_Carsen_Librarians_thumb-255x260-c-default.jpg",
  eve: "Rebecca_Romijn_as_Eve_Baird_Librarians_thumb-255x260-c-default.jpg",
  cassandra: "Lindy_Booth_as_Cassandra_Cillian_Librarians_thumb-255x260-c-default.jpg",
  stone: "Christian_Kane_as_Jacob_Stone_Librarians_thumb-255x260-c-default.jpg",
  ezekiel: "John_Kim_as_Ezekiel_Jone_Librarians_thumb-255x260-c-default.jpg",
  jenkins: "John_Larroquette_as_Jenkins_Librarians_thumb-255x260-c-default.jpg"
};
const pendientes = ["nicole", "judson", "charlene", "emily", "simone"];

for (const [id, archivo] of Object.entries(retratosOficiales)) {
  const personaje = personajes[id];
  assert.ok(personaje, `Existe el personaje ${id}`);
  const urlEsperada = `https://ovationtv.com/app/uploads/2019/05/${archivo}`;
  assert.equal(personaje.estadoImagen, "verificada", `${personaje.nombre}: estado verificado`);
  assert.equal(personaje.imagen, urlEsperada, `${personaje.nombre}: imagen oficial correcta`);
  assert.equal(personaje.fuenteImagen, urlEsperada, `${personaje.nombre}: enlace directo a la fotografía`);
}
for (const id of pendientes) {
  const personaje = personajes[id];
  assert.ok(personaje, `Existe el personaje ${id}`);
  assert.equal(personaje.estadoImagen, "pendiente", `${personaje.nombre}: no se presenta como verificado`);
  assert.ok(personaje.imagen && personaje.fuenteImagen, `${personaje.nombre}: conserva imagen y referencia para revisión`);
}
const urlsOficiales = Object.values(retratosOficiales).map(nombre =>
  `https://ovationtv.com/app/uploads/2019/05/${nombre}`);
assert.equal(new Set(urlsOficiales).size, urlsOficiales.length,
  "Los seis personajes principales tienen fotografías distintas");
assert.equal(Object.keys(personajes).length, 11,
  "El catálogo mantiene sus once personajes y no pierde registros");

console.log("AUDITORÍA DE RETRATOS");
console.log(`✓ ${Object.keys(retratosOficiales).length} retratos principales enlazan con imágenes oficiales directas de Ovation.`);
console.log(`✓ ${pendientes.length} retratos secundarios quedan explícitamente pendientes de verificación visual.`);
console.log("✓ No hay asignaciones duplicadas entre los seis retratos oficiales.");
