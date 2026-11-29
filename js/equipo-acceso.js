/**
 * THE LIBRARIANS · Hotfix de acceso a misiones y miembros del equipo
 * Sustituye la versión anterior de js/equipo-acceso.js.
 *
 * Principio de seguridad: no reemplazar la preparación original de misiones.
 * El motor nativo conserva su flujo de escenas, animaciones y transiciones.
 */
(() => {
  "use strict";

  if (typeof EstadoJuego === "undefined" || typeof DATOS_JUEGO === "undefined") {
    console.error("[Equipo] Motor no disponible. Comprueba el orden de scripts.");
    return;
  }

  const Juego = EstadoJuego;
  const seleccionarOriginal = Juego.seleccionarPersonajeActivo.bind(Juego);
  const iniciarOriginal = Juego.iniciarMision.bind(Juego);
  const idsEquipo = Object.keys(DATOS_JUEGO.personajes || {}).filter(id => id !== "flynn");

  // Asegura que la selección del equipo existe en partidas nuevas y antiguas.
  if (!Array.isArray(Juego.estado.equipoSeleccionado)) {
    Juego.estado.equipoSeleccionado = [];
  }

  // Flynn es el único personaje canónico seleccionable como protagonista.
  // Cualquier otro personaje del reparto se añade como compañero.
  Juego.seleccionarPersonajeActivo = function (id) {
    if (id === "flynn") {
      seleccionarOriginal(id);
      return;
    }
    if (!idsEquipo.includes(id)) return;

    const equipo = this.estado.equipoSeleccionado;
    const pos = equipo.indexOf(id);
    if (pos >= 0) {
      equipo.splice(pos, 1);
      this.mostrarNotificacionGuardado(
        `${DATOS_JUEGO.personajes[id].nombre} sale del equipo de esta expedición.`,
        2500
      );
    } else if (equipo.length < 3) {
      equipo.push(id);
      this.mostrarNotificacionGuardado(
        `${DATOS_JUEGO.personajes[id].nombre} se une al equipo de esta expedición.`,
        2500
      );
    } else {
      this.mostrarNotificacionGuardado(
        "El equipo de campo admite como máximo tres compañeros.",
        2500
      );
    }

    this.guardarPartida();
    this.renderizarSelectorEquipo();
  };

  // No se bloquea una misión por haber seleccionado anteriormente a un
  // miembro del reparto. La progresión narrativa secuencial se mantiene.
  Juego.iniciarMision = function (idMision) {
    const mision = DATOS_JUEGO.misiones.find(m => m.id === idMision);
    if (!mision) {
      this.mostrarNotificacionGuardado("No se ha encontrado esta misión.", 3000);
      return;
    }

    const oc = this.oc();
    const canon = oc && oc.tipo === "canon" ? oc.canonId : null;
    if (canon && canon !== "flynn") {
      // Compatibilidad con partidas creadas con la versión anterior:
      // normaliza al OC como protagonista y devuelve el canon a la selección
      // de compañeros, sin borrar el progreso guardado.
      this.estado.equipoSeleccionado = [
        ...new Set([...(this.estado.equipoSeleccionado || []), canon])
      ].filter(id => idsEquipo.includes(id)).slice(0, 3);
      if (this.estado.perfil && this.estado.perfil.oc) {
        this.estado.perfil.oc = {
          ...this.estado.perfil.oc,
          tipo: "oc",
          canonId: null
        };
      }
      this.estado.personajeActivo = "oc";
      this.guardarPartida();
    }

    iniciarOriginal(idMision);
  };

  console.info("[Equipo] Hotfix activo: preparación nativa restaurada.");
})();
