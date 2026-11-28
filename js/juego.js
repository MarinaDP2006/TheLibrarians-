// En entorno Node.js, importar datos.js si no estan definidos globalmente
if (typeof DATOS_JUEGO === 'undefined' && typeof require !== 'undefined') {
  try {
    globalThis.DATOS_JUEGO = require('./datos.js');
  } catch (e) {}
}
/**
 * THE LIBRARIANS: CRÓNICAS DEL ANEXO
 * Motor principal del juego, gestión de estado, puzles, habilidades y guardado.
 */

// Icono SVG del juego (definidos en index.html)
function icono(nombre, clase = "") {
  return `<svg class="ico ${clase}" aria-hidden="true"><use href="#i-${nombre}"/></svg>`;
}

// Escapar texto del usuario antes de meterlo en HTML
function escHTML(t) {
  return String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Estado global y reactivo del juego
const EstadoJuego = {
  CLAVE_STORAGE: "TheLibrarians_Partida_v1",
  
  // Datos predeterminados de un nuevo perfil
  datosPorDefecto: {
    perfil: {
      nombre: "Bibliotecaria Aspirante",
      rango: "Iniciada del Anexo",
      fechaCreacion: new Date().toISOString()
    },
    misionesCompletadas: [],
    artefactosObtenidos: [],
    conocimiento: 0,
    corazones: 5,
    corazonesMax: 5,
    misionActual: null,
    escenaActual: "inicio",
    equipoSeleccionado: ["flynn", "nicole"],
    personajeActivo: "flynn",
    historial: [],
    puzlesResueltos: [],
    escenasVisitadas: [],
    recordConocimiento: 0
  },

  // Estado activo en memoria
  estado: null,
  temporizadorActivo: null,
  estaProcesandoPuzle: false,
  secuenciaJugador: [],

  // Inicialización
  iniciar() {
    this.cargarPartida();
    this.normalizarPartida();
    this.vincularEventosGlobales();
    this.renderizarPantallaSegunEstado();
    if (!this.estado.perfil.oc) this.mostrarCreadorOC(true);
  },

  // Completa partidas antiguas con los campos nuevos sin perder progreso
  normalizarPartida() {
    const e = this.estado;
    e.perfil = e.perfil || { nombre: "Bibliotecaria Aspirante" };
    if (e.perfil.oc === undefined) e.perfil.oc = null;
    ["historial", "puzlesResueltos", "escenasVisitadas", "misionesCompletadas", "artefactosObtenidos", "equipoSeleccionado"].forEach(k => {
      if (!Array.isArray(e[k])) e[k] = [];
    });
    e.equipoSeleccionado = e.equipoSeleccionado.filter(id => DATOS_JUEGO.personajes[id]).slice(0, 3);
    if (typeof e.corazonesMax !== "number") e.corazonesMax = 5;
    if (typeof e.recordConocimiento !== "number") e.recordConocimiento = e.conocimiento || 0;
  },

  // ==========================================
  // TU PERSONAJE (OC)
  // ==========================================
  oc() { return this.estado && this.estado.perfil ? this.estado.perfil.oc : null; },

  // Cambia [masculino|femenino] y {nombre} en los textos
  texto(t) {
    if (!t) return "";
    const oc = this.oc();
    const fem = !oc || oc.genero !== "chico";
    return String(t)
      .replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, masc, f) => (fem ? f : masc))
      .replace(/\{nombre\}/g, oc ? oc.nombre : "Bibliotecaria");
  },

  tituloBibliotecaria() { return this.texto("[Bibliotecario|Bibliotecaria]"); },

  personajeOC() {
    const oc = this.oc();
    if (!oc) return null;
    const origen = DATOS_JUEGO.origenesOC[oc.origen] || DATOS_JUEGO.origenesOC.normal;
    return {
      id: "oc",
      nombre: oc.nombre,
      rol: this.texto(origen.titulo),
      habilidades: origen.habilidades,
      descripcion: this.texto(origen.descripcion),
      imagen: oc.foto || "",
      epoca: "Viaja por toda la historia de la Biblioteca"
    };
  },

  pj(id) { return id === "oc" ? this.personajeOC() : DATOS_JUEGO.personajes[id]; },

  miembrosActivos() {
    const lista = this.oc() ? ["oc"] : [];
    return lista.concat(this.estado ? this.estado.equipoSeleccionado : []);
  },

  mostrarCreadorOC(esNueva) {
    const oc = this.oc() || {};
    const sel = { nombre: oc.nombre || "", genero: oc.genero || "chica", origen: oc.origen || "normal" };
    const capa = document.createElement("div");
    capa.className = "capa-modal";
    capa.id = "creador-oc";
    const dibujar = () => {
      const fem = sel.genero !== "chico";
      const t = x => String(x).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (fem ? b : a));
      capa.innerHTML = `
        <div class="modal-pergamino">
          <p class="modal-kicker">${esNueva ? "La Biblioteca te ha elegido" : "Tu ficha en la Biblioteca"}</p>
          <h2>${esNueva ? "Crea tu personaje" : "Editar tu personaje"}</h2>
          <label class="oc-label">Tu nombre</label>
          <input id="oc-nombre" class="input-pergamino" maxlength="24" placeholder="¿Cómo te llamas?" value="${escHTML(sel.nombre)}">
          <label class="oc-label">Eres…</label>
          <div class="oc-genero">
            <button class="oc-chip ${fem ? "activo" : ""}" data-genero="chica">Chica</button>
            <button class="oc-chip ${!fem ? "activo" : ""}" data-genero="chico">Chico</button>
          </div>
          <label class="oc-label">Tu historia</label>
          <div class="oc-origenes">
            ${Object.values(DATOS_JUEGO.origenesOC).map(o => `
              <button class="oc-origen ${sel.origen === o.id ? "activo" : ""}" data-origen="${o.id}">
                <span class="oc-emoji">${icono(o.icono)}</span>
                <span class="oc-titulo">${t(o.titulo)}</span>
                <span class="oc-resumen">${t(o.resumen)}</span>
              </button>`).join("")}
          </div>
          <div class="oc-detalle">
            <p>${t(DATOS_JUEGO.origenesOC[sel.origen].descripcion)}</p>
            <p class="oc-habs">Habilidades: ${DATOS_JUEGO.origenesOC[sel.origen].habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}</p>
          </div>
          <button id="oc-confirmar" class="boton-dorado oc-confirmar">${esNueva ? "Cruzar la Puerta de Traslación" : "Guardar cambios"}</button>
          ${esNueva ? "" : `<button id="oc-cancelar" class="boton-secundario oc-confirmar">Cancelar</button>`}
        </div>`;
      const inp = capa.querySelector("#oc-nombre");
      inp.addEventListener("input", () => { sel.nombre = inp.value; });
      capa.querySelectorAll("[data-genero]").forEach(b => b.addEventListener("click", () => { sel.genero = b.dataset.genero; dibujar(); }));
      capa.querySelectorAll("[data-origen]").forEach(b => b.addEventListener("click", () => { sel.origen = b.dataset.origen; dibujar(); }));
      capa.querySelector("#oc-confirmar").addEventListener("click", () => {
        const nombre = sel.nombre.trim();
        if (!nombre) { inp.focus(); inp.classList.add("input-error"); return; }
        this.estado.perfil.oc = { nombre, genero: sel.genero, origen: sel.origen };
        this.estado.perfil.nombre = nombre;
        this.estado.perfil.rango = this.texto(DATOS_JUEGO.origenesOC[sel.origen].titulo);
        this.registrarHistorial(`${nombre} se une a la Biblioteca como ${this.estado.perfil.rango}.`);
        this.guardarPartida();
        capa.remove();
        this.irAlAnexo();
      });
      const cancelar = capa.querySelector("#oc-cancelar");
      if (cancelar) cancelar.addEventListener("click", () => capa.remove());
    };
    document.querySelectorAll("#creador-oc").forEach(n => n.remove());
    dibujar();
    document.body.appendChild(capa);
  },

  // ==========================================
  // PREPARAR LA EXPEDICIÓN (compañeros por misión, máx. 3)
  // ==========================================
  mostrarPreparacion(mision) {
    const disponibles = mision.disponibles || Object.keys(DATOS_JUEGO.personajes);
    let sel = (mision.equipoPorDefecto || []).filter(id => disponibles.includes(id)).slice(0, 3);
    const capa = document.createElement("div");
    capa.className = "capa-modal";
    const oc = this.personajeOC();
    const dibujar = () => {
      capa.innerHTML = `
        <div class="modal-pergamino">
          <p class="modal-kicker">${escHTML(mision.peliculaSerie)}</p>
          <h2>${escHTML(mision.titulo)}</h2>
          <p class="prep-intro">${escHTML(mision.introduccion)}</p>
          <p class="prep-dificultad">Dificultad de los enigmas: ${"★".repeat(mision.dificultad || 1)}${"☆".repeat(3 - (mision.dificultad || 1))}</p>
          <h3 class="prep-sub">Elige hasta 3 compañeros <span>(${sel.length}/3)</span></h3>
          <div class="prep-equipo">
            ${oc ? `<div class="prep-pj fijo"><span class="prep-ini">${escHTML(oc.nombre[0].toUpperCase())}</span><b>${escHTML(oc.nombre)}</b><small>Tú · ${oc.habilidades.join(", ")}</small></div>` : ""}
            ${disponibles.map(id => {
              const p = DATOS_JUEGO.personajes[id];
              const on = sel.includes(id);
              return `<button class="prep-pj ${on ? "activo" : ""}" data-id="${id}">
                <span class="prep-ini">${escHTML(p.nombre[0])}</span><b>${escHTML(p.nombre)}</b><small>${p.habilidades.join(", ")}</small></button>`;
            }).join("")}
          </div>
          <p class="prep-nota">Solo aparecen los personajes que existen en esta época de la historia.</p>
          <button id="prep-ir" class="boton-dorado oc-confirmar" ${sel.length ? "" : "disabled"}>Abrir la Puerta de Traslación</button>
          <button id="prep-cancelar" class="boton-secundario oc-confirmar">Volver al Anexo</button>
        </div>`;
      capa.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => {
        const id = b.dataset.id;
        if (sel.includes(id)) sel = sel.filter(x => x !== id);
        else if (sel.length < 3) sel.push(id);
        else { b.classList.add("lleno"); setTimeout(() => b.classList.remove("lleno"), 400); return; }
        dibujar();
      }));
      capa.querySelector("#prep-ir").addEventListener("click", () => {
        if (!sel.length) return;
        this.estado.equipoSeleccionado = sel.slice();
        capa.remove();
        this.iniciarMision(mision.id);
      });
      capa.querySelector("#prep-cancelar").addEventListener("click", () => capa.remove());
    };
    dibujar();
    document.body.appendChild(capa);
  },

  // ==========================================
  // SISTEMA DE GUARDADO, IMPORTACIÓN Y EXPORTACIÓN
  // ==========================================
  guardarPartida() {
    try {
      if (!this.estado) return;
      if (this.estado.conocimiento > this.estado.recordConocimiento) {
        this.estado.recordConocimiento = this.estado.conocimiento;
      }
      const serializado = JSON.stringify(this.estado);
      localStorage.setItem(this.CLAVE_STORAGE, serializado);
      // El aviso de guardado sale como mucho una vez cada 20 segundos para no tapar el juego
      const ahora = Date.now();
      if (!this.ultimoAvisoGuardado || ahora - this.ultimoAvisoGuardado > 20000) {
        this.ultimoAvisoGuardado = ahora;
        this.mostrarNotificacionGuardado("Partida guardada automáticamente");
      }
    } catch (e) {
      console.warn("No se pudo guardar en localStorage:", e);
    }
  },

  cargarPartida() {
    try {
      const guardado = localStorage.getItem(this.CLAVE_STORAGE);
      if (guardado) {
        const datosParseados = JSON.parse(guardado);
        if (this.validarEstructuraPartida(datosParseados)) {
          this.estado = datosParseados;
          return true;
        }
      }
    } catch (e) {
      console.error("Error al cargar partida de localStorage:", e);
    }
    // Si no hay datos válidos, iniciar nuevo estado
    this.estado = JSON.parse(JSON.stringify(this.datosPorDefecto));
    return false;
  },

  validarEstructuraPartida(obj) {
    if (!obj || typeof obj !== 'object') return false;
    // Validaciones estrictas de tipos
    const tienePerfil = obj.perfil && typeof obj.perfil.nombre === 'string';
    const tieneArrays = Array.isArray(obj.misionesCompletadas) &&
                        Array.isArray(obj.artefactosObtenidos) &&
                        Array.isArray(obj.equipoSeleccionado);
    const tieneNumeros = typeof obj.conocimiento === 'number' &&
                         typeof obj.corazones === 'number';
    return Boolean(tienePerfil && tieneArrays && tieneNumeros);
  },

  exportarPartidaJSON() {
    this.guardarPartida();
    const blob = new Blob([JSON.stringify(this.estado, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `TheLibrarians_Save_${this.estado.perfil.nombre.replace(/\s+/g, '_')}_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    this.mostrarNotificacionGuardado("Archivo JSON de partida exportado");
  },

  importarPartidaJSON(archivo) {
    const lector = new FileReader();
    lector.onload = (evento) => {
      try {
        const contenido = JSON.parse(evento.target.result);
        if (this.validarEstructuraPartida(contenido)) {
          this.estado = contenido;
          this.guardarPartida();
          this.renderizarPantallaSegunEstado();
          alert("¡Partida restaurada con éxito desde archivo JSON!");
        } else {
          alert("El archivo no tiene una estructura de guardado válida de The Librarians.");
        }
      } catch (err) {
        alert("Error al leer el archivo JSON: archivo corrupto o inválido.");
      }
    };
    lector.readAsText(archivo);
  },

  reiniciarPartida() {
    if (confirm("¿Estás seguro de reiniciar tu partida? Se borrará todo tu progreso actual.")) {
      this.detenerTemporizadores();
      this.estado = JSON.parse(JSON.stringify(this.datosPorDefecto));
      this.guardarPartida();
      this.irAlAnexo();
    }
  },

  // ==========================================
  // GESTIÓN DE PANTALLAS Y NAVEGACIÓN
  // ==========================================
  cambiarPantalla(idPantalla) {
    this.detenerTemporizadores();
    this.estaProcesandoPuzle = false;
    document.querySelectorAll(".pantalla").forEach(p => p.classList.remove("activa"));
    const objetivo = document.getElementById(idPantalla);
    if (objetivo) {
      objetivo.classList.add("activa");
      window.scrollTo(0, 0);
    }
    this.actualizarBarraSuperior();
  },

  renderizarPantallaSegunEstado() {
    if (this.estado.misionActual !== null) {
      const mision = DATOS_JUEGO.misiones.find(m => m.id === this.estado.misionActual);
      if (mision && mision.escenas[this.estado.escenaActual]) {
        this.mostrarMision(mision, this.estado.escenaActual);
        return;
      }
    }
    this.irAlAnexo();
  },

  irAlAnexo() {
    this.detenerTemporizadores();
    this.estado.misionActual = null;
    this.estado.escenaActual = "inicio";
    this.guardarPartida();
    this.cambiarPantalla("pantalla-anexo");
    this.renderizarEstanteriaMisiones();
    this.renderizarVitrinaArtefactos();
    this.renderizarArchivoVillanos();
    this.renderizarSelectorEquipo();
    this.renderizarBitacora();
    this.comprobarCertificadoFinal();
  },

  // ==========================================
  // GESTIÓN DE EQUIPO Y HABILIDADES
  // ==========================================
  tieneHabilidad(idPersonaje, habilidadBuscada) {
    if (!idPersonaje || !habilidadBuscada) return false;
    const pj = this.pj(idPersonaje);
    if (!pj || !pj.habilidades) return false;
    return pj.habilidades.map(h => h.toLowerCase()).includes(habilidadBuscada.toLowerCase());
  },

  equipoTieneHabilidad(habilidadBuscada) {
    if (!this.estado || !this.estado.equipoSeleccionado) return false;
    return this.miembrosActivos().some(id => this.tieneHabilidad(id, habilidadBuscada));
  },

  quienTieneHabilidad(habilidadBuscada) {
    if (!this.estado || !this.estado.equipoSeleccionado) return null;
    return this.miembrosActivos().find(id => this.tieneHabilidad(id, habilidadBuscada));
  },

  alternarMiembroEquipo(idPersonaje) {
    const idx = this.estado.equipoSeleccionado.indexOf(idPersonaje);
    if (idx >= 0) {
      if (this.estado.equipoSeleccionado.length <= 1) {
        alert("Debes llevar al menos a un miembro en el equipo de expedición.");
        return;
      }
      this.estado.equipoSeleccionado.splice(idx, 1);
    } else {
      if (this.estado.equipoSeleccionado.length >= 3) {
        alert("El equipo de expedición solo puede llevar un máximo de 3 miembros.");
        return;
      }
      this.estado.equipoSeleccionado.push(idPersonaje);
    }
    this.guardarPartida();
    this.renderizarSelectorEquipo();
  },

  seleccionarPersonajeActivo(idPersonaje) {
    if (this.estado.equipoSeleccionado.includes(idPersonaje)) {
      this.estado.personajeActivo = idPersonaje;
      this.guardarPartida();
      this.actualizarBarraSuperior();
    }
  },

  // ==========================================
  // FLUJO DE MISIONES Y ESCENAS
  // ==========================================
  iniciarMision(idMision) {
    const mision = DATOS_JUEGO.misiones.find(m => m.id === idMision);
    if (!mision) return;

    this.detenerTemporizadores();
    this.estaProcesandoPuzle = false;
    this.estado.misionActual = idMision;
    this.estado.escenaActual = "inicio";
    this.estado.corazones = this.estado.corazonesMax; // Restablecer corazones al iniciar
    this.registrarHistorial(`Iniciada misión: ${mision.titulo}`);
    this.guardarPartida();
    this.mostrarMision(mision, "inicio");
  },

  mostrarMision(mision, idEscena) {
    const escena = mision.escenas[idEscena];
    if (!escena) {
      console.error(`Escena ${idEscena} no encontrada en misión ${mision.id}`);
      this.irAlAnexo();
      return;
    }

    this.detenerTemporizadores();
    this.estaProcesandoPuzle = false;
    this.estado.escenaActual = idEscena;
    const claveEscena = `m${mision.id}_${idEscena}`;
    if (!this.estado.escenasVisitadas.includes(claveEscena)) {
      this.estado.escenasVisitadas.push(claveEscena);
    }
    this.guardarPartida();
    this.cambiarPantalla("pantalla-mision");

    // Elementos del DOM
    const elTituloMision = document.getElementById("mision-titulo");
    const elSubtituloMision = document.getElementById("mision-subtitulo");
    const elTituloEscena = document.getElementById("escena-titulo");
    const elTextoEscena = document.getElementById("escena-texto");
    const elImagenEscena = document.getElementById("escena-imagen");
    const elContenedorOpciones = document.getElementById("escena-opciones");
    const elContenedorPuzle = document.getElementById("escena-puzle");

    elTituloMision.textContent = mision.titulo;
    elSubtituloMision.textContent = `${mision.subtitulo} · (${mision.peliculaSerie})`;
    elTituloEscena.textContent = this.texto(escena.titulo);
    elTextoEscena.textContent = this.texto(escena.texto);
    document.querySelectorAll(".historia-oc").forEach(n => n.remove());
    const oc = this.oc();
    const historia = oc && DATOS_JUEGO.historiasOC[oc.origen] && DATOS_JUEGO.historiasOC[oc.origen][mision.id];
    if (idEscena === "inicio" && historia) {
      const caja = document.createElement("aside");
      caja.className = "historia-oc";
      caja.innerHTML = `<span class="historia-oc-titulo">Tu historia · ${escHTML(oc.nombre)}</span><p>${escHTML(this.texto(historia))}</p>`;
      elTextoEscena.parentNode.insertBefore(caja, elTextoEscena);
    }

    // Asignar imagen o fondo
    if (elImagenEscena) {
      elImagenEscena.src = escena.imagen || mision.imagenFondo || "imagenes/escenarios/m1-biblioteca.jpg";
      elImagenEscena.alt = escena.titulo;
      elImagenEscena.onerror = () => {
        elImagenEscena.src = "data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22800%22%20height%3D%22450%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%232c1d11%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23d4af37%22%20font-family%3D%22Cinzel%2C%20serif%22%20font-size%3D%2224%22%20text-anchor%3D%22middle%22%3E" + encodeURIComponent(escena.titulo) + "%3C%2Ftext%3E%3C%2Fsvg%3E";
      };
    }

    // Gestionar Puzle
    if (escena.puzle) {
      elContenedorPuzle.style.display = "block";
      this.renderizarPuzle(escena.puzle, mision, escena);
      elContenedorOpciones.style.display = "none";
    } else {
      elContenedorPuzle.style.display = "none";
      elContenedorOpciones.style.display = "flex";
      this.renderizarOpciones(escena.opciones || [], mision, escena);
    }

    // Si es escena final de misión
    if (escena.fin) {
      this.procesarVictoriaMision(mision, escena);
    }
  },

  renderizarOpciones(opciones, mision, escena) {
    const contenedor = document.getElementById("escena-opciones");
    contenedor.innerHTML = "";

    opciones.forEach((opc, index) => {
      const boton = document.createElement("button");
      boton.className = "boton-opcion";
      boton.setAttribute("tabindex", "0");

      let tieneHabilidadRequerida = true;
      let portadorHabilidad = null;

      if (opc.nec) {
        portadorHabilidad = this.quienTieneHabilidad(opc.nec);
        tieneHabilidadRequerida = Boolean(portadorHabilidad);
      }

      // Etiqueta de habilidad
      let badgeHabilidad = "";
      if (opc.nec) {
        const nombreHabilidad = opc.nec;
        if (tieneHabilidadRequerida && portadorHabilidad) {
          const nombrePj = escHTML(portadorHabilidad === "oc" ? "Tú" : this.pj(portadorHabilidad).nombre);
          badgeHabilidad = `<span class="badge-habilidad disponible">${icono("chispa")} ${nombrePj} · ${nombreHabilidad.toLowerCase()}</span>`;
        } else {
          badgeHabilidad = `<span class="badge-habilidad no-disponible">${icono("candado")} Necesita ${nombreHabilidad.toLowerCase()}</span>`;
        }
      }

      boton.innerHTML = `
        <span class="opcion-texto">${this.texto(opc.texto)}</span>
        ${badgeHabilidad}
      `;

      // CORRECCIÓN TÉCNICA OBLIGATORIA:
      // Las opciones que requieren habilidades que el equipo no posee
      // se deshabilitan visualmente Y se bloquean estrictamente desde JS.
      if (opc.nec && !tieneHabilidadRequerida) {
        boton.disabled = true;
        boton.classList.add("opcion-bloqueada");
        boton.setAttribute("aria-disabled", "true");
        boton.setAttribute("title", `Opción bloqueada: Ningún miembro activo posee la habilidad "${opc.nec}".`);
      } else {
        boton.addEventListener("click", () => {
          // Doble verificación estricta en el controlador de eventos
          if (opc.nec && !this.equipoTieneHabilidad(opc.nec)) {
            console.warn("Intento de ejecutar opción bloqueada evitado por seguridad de motor.");
            return;
          }
          this.ejecutarOpcion(opc, mision, escena);
        });
      }

      contenedor.appendChild(boton);
    });
  },

  ejecutarOpcion(opc, mision, escena) {
    if (this.estaProcesandoPuzle) return;

    // Coste de corazones
    if (opc.coste) {
      this.modificarCorazones(-opc.coste);
      if (this.estado.corazones <= 0) {
        this.procesarDerrota(mision);
        return;
      }
    }

    // Ganancia de conocimiento (evitando duplicaciones mediante registro de escenas)
    const claveRecompensa = `recompensa_m${mision.id}_${escena.id}_${opc.ir}`;
    if (opc.gana && !this.estado.puzlesResueltos.includes(claveRecompensa)) {
      this.modificarConocimiento(opc.gana);
      this.estado.puzlesResueltos.push(claveRecompensa);
    }

    this.registrarHistorial(`Decisión en ${escena.titulo}: "${opc.texto}"`);
    this.mostrarMision(mision, opc.ir);
  },

  // ==========================================
  // SISTEMA DE PUZLES BLINDADO
  // ==========================================
  renderizarPuzle(puzle, mision, escena) {
    const contenedor = document.getElementById("escena-puzle");
    contenedor.innerHTML = "";
    this.estaProcesandoPuzle = false;
    this.detenerTemporizadores();

    const clavePuzle = `puzle_m${mision.id}_${escena.id}`;
    const yaResuelto = this.estado.puzlesResueltos.includes(clavePuzle);

    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-puzle";

    const dif = mision.dificultad || 1;
    const nombresTipo = { acertijo: "Acertijo", cifrado: "Cifrado", secuencia: "Secuencia", test: "Pregunta", palabra: "Completa la palabra" };
    this.fallosPuzle = 0;
    let contenidoHTML = `
      <div class="puzle-cabecera">
        <span class="puzle-tipo-badge">${icono("pieza")} ${nombresTipo[puzle.tipo] || puzle.tipo}</span>
        <span class="puzle-dificultad" title="Dificultad">${"★".repeat(dif)}${"☆".repeat(3 - dif)}</span>
      </div>
    `;

    if (puzle.tipo === "palabra") {
      this.prepararPalabra(puzle, dif);
      contenidoHTML += `
        <p class="puzle-enunciado">${this.texto(puzle.pregunta)}</p>
        <div id="palabra-zona">${yaResuelto ? `<div class="fichas"><span class="palabra-grupo">${[...puzle.solucion].map(c => `<span class="ficha fija">${c}</span>`).join("")}</span></div>` : this.htmlPalabra()}</div>
        ${puzle.pista ? `<p class="puzle-pista oculta" id="pista-palabra">${icono("vela")} Pista: <em>${puzle.pista}</em></p>` : ""}
      `;
    } else if (puzle.tipo === "acertijo") {
      contenidoHTML += `
        <p class="puzle-enunciado">${puzle.pregunta}</p>
        <div class="puzle-input-area">
          <input type="text" id="input-puzle-acertijo" class="input-pergamino" placeholder="Escribe tu respuesta..." ${yaResuelto ? 'disabled value="' + puzle.solucion + '"' : ''}>
          <button id="btn-resolver-acertijo" class="boton-dorado" ${yaResuelto ? 'disabled' : ''}>Comprobar</button>
        </div>
        ${puzle.pista ? `<p class="puzle-pista">${icono("vela")} Pista del Libro: <em>${puzle.pista}</em></p>` : ''}
      `;
    } else if (puzle.tipo === "cifrado") {
      contenidoHTML += `
        <p class="puzle-enunciado">Texto Cifrado: <strong class="texto-cifrado">${puzle.cifrado}</strong> (Desplazamiento César: ${puzle.desplazamiento})</p>
        <div class="puzle-input-area">
          <input type="text" id="input-puzle-cifrado" class="input-pergamino" placeholder="Palabra descifrada..." ${yaResuelto ? 'disabled value="' + puzle.solucion + '"' : ''}>
          <button id="btn-resolver-cifrado" class="boton-dorado" ${yaResuelto ? 'disabled' : ''}>Descifrar</button>
        </div>
        ${puzle.pista ? `<p class="puzle-pista">${icono("vela")} Pista de Jenkins: <em>${puzle.pista}</em></p>` : ''}
      `;
    } else if (puzle.tipo === "secuencia") {
      contenidoHTML += `
        <p class="puzle-enunciado">Selecciona los elementos en el orden ritual correcto:</p>
        <div class="secuencia-display" id="secuencia-display">Secuencia ingresada: [ ]</div>
        <div class="secuencia-botones" id="secuencia-botones">
          ${puzle.opcionesDisponibles.map(op => `<button class="btn-secuencia boton-dorado-sm" data-val="${op}" ${yaResuelto ? 'disabled' : ''}>${op.toUpperCase()}</button>`).join(" ")}
        </div>
        <div style="margin-top:10px;">
          <button id="btn-limpiar-secuencia" class="boton-secundario-sm" ${yaResuelto ? 'disabled' : ''}>Borrar Secuencia</button>
          <button id="btn-comprobar-secuencia" class="boton-dorado-sm" ${yaResuelto ? 'disabled' : ''}>Verificar Secuencia</button>
        </div>
        ${puzle.ayuda ? `<p class="puzle-pista ${puzle.ayudaSiempre || dif <= 1 ? "" : "oculta"}" id="ayuda-secuencia">${icono("vela")} Ayuda: <em>${puzle.ayuda}</em></p>` : ''}
      `;
    } else if (puzle.tipo === "test") {
      contenidoHTML += `
        <p class="puzle-enunciado">${puzle.pregunta}</p>
        <div class="test-opciones">
          ${puzle.opciones.map((op, idx) => `
            <button class="boton-opcion-test" data-idx="${idx}" ${yaResuelto ? 'disabled' : ''}>
              ${op}
            </button>
          `).join("")}
        </div>
      `;
    }

    contenidoHTML += `<div id="puzle-feedback" class="puzle-feedback"></div>`;
    tarjeta.innerHTML = contenidoHTML;
    contenedor.appendChild(tarjeta);

    if (yaResuelto) {
      const fb = document.getElementById("puzle-feedback");
      fb.className = "puzle-feedback exito";
      fb.textContent = "Este enigma ya está resuelto y registrado en el Anexo.";
      this.mostrarOpcionesTrasPuzle(mision, escena);
      return;
    }

    // Vincular lógica de puzles con protección antirrebote
    if (puzle.tipo === "palabra") {
      this.vincularPalabra(puzle, mision, escena);
    } else if (puzle.tipo === "acertijo") {
      const btn = document.getElementById("btn-resolver-acertijo");
      const input = document.getElementById("input-puzle-acertijo");
      btn.addEventListener("click", () => {
        if (this.estaProcesandoPuzle) return;
        const resp = input.value.trim().toLowerCase();
        const esCorrecto = puzle.respuestasPosibles.map(r => r.toLowerCase()).includes(resp);
        this.procesarResultadoPuzle(esCorrecto, mision, escena, puzle);
      });
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") btn.click();
      });
    } else if (puzle.tipo === "cifrado") {
      const btn = document.getElementById("btn-resolver-cifrado");
      const input = document.getElementById("input-puzle-cifrado");
      btn.addEventListener("click", () => {
        if (this.estaProcesandoPuzle) return;
        const resp = input.value.trim().toUpperCase();
        const esCorrecto = resp === puzle.solucion.toUpperCase();
        this.procesarResultadoPuzle(esCorrecto, mision, escena, puzle);
      });
      input.addEventListener("keypress", (e) => {
        if (e.key === "Enter") btn.click();
      });
    } else if (puzle.tipo === "secuencia") {
      this.secuenciaJugador = [];
      const display = document.getElementById("secuencia-display");
      document.querySelectorAll(".btn-secuencia").forEach(btn => {
        btn.addEventListener("click", (e) => {
          if (this.estaProcesandoPuzle) return;
          const val = e.target.getAttribute("data-val");
          this.secuenciaJugador.push(val);
          display.textContent = `Secuencia ingresada: [ ${this.secuenciaJugador.join(" → ")} ]`;
        });
      });
      document.getElementById("btn-limpiar-secuencia").addEventListener("click", () => {
        if (this.estaProcesandoPuzle) return;
        this.secuenciaJugador = [];
        display.textContent = `Secuencia ingresada: [ ]`;
      });
      document.getElementById("btn-comprobar-secuencia").addEventListener("click", () => {
        if (this.estaProcesandoPuzle) return;
        const esCorrecto = JSON.stringify(this.secuenciaJugador) === JSON.stringify(puzle.patron);
        this.procesarResultadoPuzle(esCorrecto, mision, escena, puzle);
      });
    } else if (puzle.tipo === "test") {
      document.querySelectorAll(".boton-opcion-test").forEach(btn => {
        btn.addEventListener("click", (e) => {
          if (this.estaProcesandoPuzle) return;
          const idx = parseInt(e.currentTarget.getAttribute("data-idx"), 10);
          const esCorrecto = idx === puzle.respuestaCorrecta;
          this.procesarResultadoPuzle(esCorrecto, mision, escena, puzle);
        });
      });
    }
  },

  procesarResultadoPuzle(esCorrecto, mision, escena, puzle) {
    this.estaProcesandoPuzle = true;
    const fb = document.getElementById("puzle-feedback");

    // Deshabilitar botones para evitar clics duplicados
    document.querySelectorAll(".tarjeta-puzle button, .tarjeta-puzle input").forEach(el => el.disabled = true);

    if (esCorrecto) {
      fb.className = "puzle-feedback exito";
      fb.textContent = "¡Resolución Brillante! Has descifrado el mecanismo del Anexo (+5 Conocimiento).";
      
      const clavePuzle = `puzle_m${mision.id}_${escena.id}`;
      if (!this.estado.puzlesResueltos.includes(clavePuzle)) {
        this.estado.puzlesResueltos.push(clavePuzle);
        this.modificarConocimiento(5);
      }

      this.temporizadorActivo = setTimeout(() => {
        this.estaProcesandoPuzle = false;
        this.mostrarOpcionesTrasPuzle(mision, escena);
      }, 1200);

    } else {
      this.fallosPuzle = (this.fallosPuzle || 0) + 1;
      const ayuda = document.getElementById("ayuda-secuencia");
      if (ayuda) ayuda.classList.remove("oculta");
      fb.className = "puzle-feedback error";
      if (this.fallosPuzle === 1) {
        fb.textContent = "¡Casi! Este primer fallo no cuenta. Inténtalo otra vez.";
        this.temporizadorActivo = setTimeout(() => {
          this.estaProcesandoPuzle = false;
          document.querySelectorAll(".tarjeta-puzle button, .tarjeta-puzle input").forEach(el => el.disabled = false);
          if (puzle.tipo === "secuencia") { this.secuenciaJugador = []; const d = document.getElementById("secuencia-display"); if (d) d.textContent = "Secuencia ingresada: [ ]"; }
        }, 900);
        return;
      }
      fb.textContent = "Mecanismo fallido: la trampa arcana se activa y pierdes un corazón. Inténtalo de nuevo.";
      this.modificarCorazones(-1);

      if (this.estado.corazones <= 0) {
        this.temporizadorActivo = setTimeout(() => {
          this.estaProcesandoPuzle = false;
          this.procesarDerrota(mision);
        }, 1200);
        return;
      }

      this.temporizadorActivo = setTimeout(() => {
        this.estaProcesandoPuzle = false;
        // Reactivar botones para reintentar
        document.querySelectorAll(".tarjeta-puzle button, .tarjeta-puzle input").forEach(el => el.disabled = false);
      }, 1000);
    }
  },

  // ---------- Puzle de palabra con fichas de letras reales ----------
  prepararPalabra(puzle, dif) {
    const palabra = puzle.solucion.toUpperCase();
    const esLetra = c => /[A-ZÁÉÍÓÚÜÑ]/.test(c);
    // Cuantas más estrellas, más letras ocultas (la primera siempre se ve)
    const oculta = (i) => (dif <= 1 ? i % 3 === 1 : dif === 2 ? i % 2 === 1 : i % 3 !== 0);
    let n = 0;
    this.palabra = {
      huecos: [...palabra].map(c => {
        if (!esLetra(c)) return { fijo: c };
        const idx = n++;
        return oculta(idx) ? { ok: c, v: "" } : { fijo: c };
      })
    };
    if (!this.palabra.huecos.some(h => h.ok)) this.palabra.huecos[1] = { ok: this.palabra.huecos[1].fijo, v: "" };
    const faltan = this.palabra.huecos.filter(h => h.ok).map(h => h.ok);
    const extra = [..."AEIOURSNLTCMD"].filter(c => !faltan.includes(c)).sort(() => Math.random() - 0.5).slice(0, dif + 1);
    this.palabra.letras = faltan.concat(extra).sort(() => Math.random() - 0.5).map(c => ({ c, usada: false }));
  },

  htmlPalabra() {
    const P = this.palabra;
    const grupos = [[]];
    P.huecos.forEach((h, i) => {
      if (h.fijo === " ") { grupos.push([]); return; }
      grupos[grupos.length - 1].push(h.fijo != null
        ? `<span class="ficha fija">${h.fijo}</span>`
        : `<button class="ficha hueco ${h.v ? "llena" : ""} ${h.mal ? "mal" : ""}" data-hueco="${i}">${h.v || ""}</button>`);
    });
    const larga = Math.max(...grupos.map(g => g.length));
    return `<div class="fichas" style="--n:${larga}">${grupos.map(g => `<span class="palabra-grupo">${g.join("")}</span>`).join("")}</div>
      <div class="letras">${P.letras.map((l, i) => `<button class="letra ${l.usada ? "usada" : ""}" data-letra="${i}" ${l.usada ? "disabled" : ""}>${l.c}</button>`).join("")}</div>
      <div class="palabra-acciones"><button class="boton-secundario-sm" id="palabra-borrar">Borrar</button><button class="boton-secundario-sm" id="palabra-pista">${icono("vela")} Pista</button></div>`;
  },

  vincularPalabra(puzle, mision, escena) {
    const zona = document.getElementById("palabra-zona");
    const P = this.palabra;
    const refrescar = () => { zona.innerHTML = this.htmlPalabra(); enlazar(); };
    const comprobar = () => {
      const mal = P.huecos.filter(h => h.ok && h.v !== h.ok);
      if (!mal.length) { this.procesarResultadoPuzle(true, mision, escena, puzle); return; }
      // Fallar una palabra nunca quita corazones
      mal.forEach(h => (h.mal = true));
      refrescar();
      const fb = document.getElementById("puzle-feedback");
      fb.className = "puzle-feedback error";
      fb.textContent = "Alguna letra no encaja. ¡Sin perder corazones, prueba otra vez!";
      this.fallosPuzle = (this.fallosPuzle || 0) + 1;
      if (this.fallosPuzle >= 2) { const p = document.getElementById("pista-palabra"); if (p) p.classList.remove("oculta"); }
      setTimeout(() => { mal.forEach(h => { P.letras[h.de].usada = false; h.v = ""; h.mal = false; }); refrescar(); }, 900);
    };
    const enlazar = () => {
      zona.querySelectorAll("[data-letra]").forEach(b => b.addEventListener("click", () => {
        const l = P.letras[+b.dataset.letra];
        const h = P.huecos.find(x => x.ok && !x.v);
        if (!h || l.usada) return;
        h.v = l.c; h.de = +b.dataset.letra; l.usada = true;
        if (P.huecos.every(x => !x.ok || x.v)) { refrescar(); setTimeout(comprobar, 250); } else refrescar();
      }));
      zona.querySelectorAll("[data-hueco]").forEach(b => b.addEventListener("click", () => {
        const h = P.huecos[+b.dataset.hueco];
        if (!h.v) return;
        P.letras[h.de].usada = false; h.v = ""; refrescar();
      }));
      const borrar = zona.querySelector("#palabra-borrar");
      if (borrar) borrar.addEventListener("click", () => { P.huecos.forEach(h => { if (h.ok) h.v = ""; }); P.letras.forEach(l => (l.usada = false)); refrescar(); });
      const pista = zona.querySelector("#palabra-pista");
      if (pista) pista.addEventListener("click", () => { const p = document.getElementById("pista-palabra"); if (p) p.classList.remove("oculta"); });
    };
    enlazar();
  },

  mostrarOpcionesTrasPuzle(mision, escena) {
    const elContenedorOpciones = document.getElementById("escena-opciones");
    elContenedorOpciones.style.display = "flex";
    this.renderizarOpciones(escena.opciones || [], mision, escena);
  },

  detenerTemporizadores() {
    if (this.temporizadorActivo) {
      clearTimeout(this.temporizadorActivo);
      clearInterval(this.temporizadorActivo);
      this.temporizadorActivo = null;
    }
  },

  // ==========================================
  // GESTIÓN DE RECOMPENSAS, DERROTA Y VICTORIA
  // ==========================================
  modificarCorazones(delta) {
    this.estado.corazones = Math.max(0, Math.min(this.estado.corazonesMax, this.estado.corazones + delta));
    this.actualizarBarraSuperior();
    this.guardarPartida();
  },

  modificarConocimiento(puntos) {
    this.estado.conocimiento += puntos;
    if (this.estado.conocimiento > this.estado.recordConocimiento) {
      this.estado.recordConocimiento = this.estado.conocimiento;
    }
    this.actualizarBarraSuperior();
    this.guardarPartida();
  },

  procesarDerrota(mision) {
    this.detenerTemporizadores();
    alert("¡Tus corazones se han agotado! Jenkins ha tenido que intervenir mediante la Puerta de Traslación para evacuar al equipo al Anexo. Puedes reorganizar tu equipo y reintentar la misión.");
    this.estado.corazones = this.estado.corazonesMax;
    this.registrarHistorial(`Derrota en misión ${mision.titulo}. Evacuación de emergencia.`);
    this.irAlAnexo();
  },

  procesarVictoriaMision(mision, escena) {
    if (!this.estado.misionesCompletadas.includes(mision.id)) {
      this.estado.misionesCompletadas.push(mision.id);
      this.modificarConocimiento(20);
    }
    [escena.artefactoObtenido].concat(escena.artefactosExtra || []).forEach(a => {
      if (a && !this.estado.artefactosObtenidos.includes(a)) this.estado.artefactosObtenidos.push(a);
    });
    this.registrarHistorial(`¡Misión completada con éxito! ${mision.titulo}. Artefacto rescatado.`);
    this.guardarPartida();

    const contenedorOpciones = document.getElementById("escena-opciones");
    contenedorOpciones.innerHTML = `
      <div class="mision-completada-banner">
        <div class="sello-victoria">${icono("sello")}</div>
        <h3>Misión completada y artefacto asegurado</h3>
        <p>${escHTML(this.texto("{nombre}, has asegurado la reliquia en el Anexo y protegido al mundo de la magia desatada."))}</p>
        <button id="btn-volver-anexo-victoria" class="boton-dorado">Regresar al Anexo Central</button>
      </div>
    `;
    document.getElementById("btn-volver-anexo-victoria").addEventListener("click", () => {
      this.irAlAnexo();
    });
  },

  comprobarCertificadoFinal() {
    const totalMisiones = DATOS_JUEGO.misiones.length;
    const completadas = this.estado.misionesCompletadas.length;
    const banner = document.getElementById("banner-certificado");
    if (!banner) return;

    if (completadas >= totalMisiones) {
      banner.style.display = "block";
      banner.innerHTML = `
        <div class="certificado-marco">
          <h2>Certificado maestro de ${this.tituloBibliotecaria().toLowerCase()}</h2>
          <p>Por la presente, la Biblioteca Metropolitana y el Anexo de Portland confieren a:</p>
          <h3 class="nombre-certificado">${escHTML(this.estado.perfil.nombre)}</h3>
          <p>El título supremo de <strong>${this.texto("[Bibliotecario Plenipotenciario|Bibliotecaria Plenipotenciaria]")}</strong>, habiendo completado las 7 crónicas de la Biblioteca y derrotado a las fuerzas del Caos.</p>
          <div class="sello-biblioteca">${icono("sello")} Sello del primer Bibliotecario, custodia eterna</div>
        </div>
      `;
    } else {
      banner.style.display = "none";
    }
  },

  // ==========================================
  // RENDERIZADO DEL ANEXO
  // ==========================================
  renderizarEstanteriaMisiones() {
    const contenedor = document.getElementById("estanteria-misiones");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    DATOS_JUEGO.misiones.forEach((mision, index) => {
      const estaCompletada = this.estado.misionesCompletadas.includes(mision.id);
      // Misiones disponibles: la 1 siempre; las siguientes si la anterior está completada
      const estaDesbloqueada = index === 0 || this.estado.misionesCompletadas.includes(DATOS_JUEGO.misiones[index - 1].id);

      const libro = document.createElement("div");
      libro.className = `tomo-mision ${estaCompletada ? 'completada' : ''} ${!estaDesbloqueada ? 'bloqueada' : ''}`;
      libro.innerHTML = `
        <div class="lomo-libro">
          <span class="numero-tomo">Tomo ${mision.id}</span>
          <span class="titulo-tomo">${mision.titulo.replace(/^Misión \d+:\s*/, '')}</span>
          <span class="icono-estado">${estaCompletada ? icono("hecho") + " Asegurado" : (estaDesbloqueada ? icono("libro") + " Abierto" : icono("candado") + " Sellado")}</span>
        </div>
        <div class="detalle-libro">
          <p class="subtitulo-libro">${mision.subtitulo}</p>
          <p class="origen-libro">${mision.peliculaSerie}</p>
          <button class="boton-abrir-mision boton-dorado" ${!estaDesbloqueada ? 'disabled' : ''}>
            ${estaCompletada ? 'Rejugar Misión' : 'Emprender Misión'}
          </button>
        </div>
      `;

      if (estaDesbloqueada) {
        libro.querySelector(".boton-abrir-mision").addEventListener("click", () => {
          if (!this.oc()) { this.mostrarCreadorOC(true); return; }
          this.mostrarPreparacion(mision);
        });
      }

      contenedor.appendChild(libro);
    });
  },

  renderizarVitrinaArtefactos() {
    const contenedor = document.getElementById("vitrina-artefactos");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    Object.values(DATOS_JUEGO.artefactos).forEach(art => {
      const obtenido = this.estado.artefactosObtenidos.includes(art.id);
      const card = document.createElement("div");
      card.className = `tarjeta-artefacto ${obtenido ? 'obtenido' : 'bloqueado'}`;
      card.innerHTML = `
        <div class="marco-artefacto">
          <img src="${art.imagen}" alt="${art.nombre}" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22150%22%20height%3D%22150%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%232c1d11%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23d4af37%22%20font-size%3D%2212%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(art.nombre)}%3C%2Ftext%3E%3C%2Fsvg%3E'">
        </div>
        <h4>${art.nombre}</h4>
        <p class="origen-artefacto">${obtenido ? art.origen : 'Ubicación desconocida'}</p>
        <p class="poder-artefacto">${obtenido ? art.poder : 'Bloqueado. Completa su misión para asegurar la reliquia.'}</p>
      `;
      contenedor.appendChild(card);
    });
  },

  renderizarArchivoVillanos() {
    const contenedor = document.getElementById("archivo-villanos");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    Object.values(DATOS_JUEGO.villanos).forEach(v => {
      const card = document.createElement("div");
      card.className = "tarjeta-villano";
      card.innerHTML = `
        <div class="marco-villano">
          <img src="${v.imagen}" alt="${v.nombre}" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22150%22%20height%3D%22200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%231b120c%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23d4af37%22%20font-size%3D%2212%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(v.nombre)}%3C%2Ftext%3E%3C%2Fsvg%3E'">
        </div>
        <h4>${v.nombre}</h4>
        <span class="titulo-villano">${v.titulo}</span>
        <p class="desc-villano">${v.descripcion}</p>
      `;
      contenedor.appendChild(card);
    });
  },

  renderizarSelectorEquipo() {
    const contenedor = document.getElementById("selector-equipo");
    if (!contenedor) return;
    contenedor.innerHTML = "";

    const ocPj = this.personajeOC();
    if (ocPj) {
      const cardOC = document.createElement("div");
      cardOC.className = "tarjeta-personaje seleccionado tarjeta-oc";
      cardOC.innerHTML = `
        <div class="marco-pj marco-oc"><span class="inicial-oc">${escHTML(ocPj.nombre[0].toUpperCase())}</span></div>
        <h4>${escHTML(ocPj.nombre)}</h4>
        <span class="rol-pj">${escHTML(ocPj.rol)}</span>
        <div class="habilidades-pj">${ocPj.habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}</div>
        <p class="desc-pj">${escHTML(ocPj.descripcion)}</p>
        <button class="btn-editar-oc boton-dorado-sm">${icono("pluma")} Editar mi personaje</button>`;
      cardOC.querySelector(".btn-editar-oc").addEventListener("click", () => this.mostrarCreadorOC(false));
      contenedor.appendChild(cardOC);
    }

    Object.values(DATOS_JUEGO.personajes).forEach(pj => {
      const enEquipo = this.estado.equipoSeleccionado.includes(pj.id);
      const card = document.createElement("div");
      card.className = `tarjeta-personaje ${enEquipo ? 'seleccionado' : ''}`;
      card.innerHTML = `
        <div class="marco-pj">
          <img src="${pj.imagen}" alt="${pj.nombre}" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22150%22%20height%3D%22200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%232c1d11%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23d4af37%22%20font-size%3D%2212%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(pj.nombre)}%3C%2Ftext%3E%3C%2Fsvg%3E'">
        </div>
        <h4>${pj.nombre}</h4>
        <span class="rol-pj">${pj.rol}</span>
        <div class="habilidades-pj">
          ${pj.habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}
        </div>
        <p class="desc-pj">${pj.descripcion}</p>
        <p class="epoca-pj">${icono("reloj")} ${pj.epoca || ""}</p>
      `;

      contenedor.appendChild(card);
    });
  },

  renderizarBitacora() {
    const lista = document.getElementById("lista-bitacora");
    if (!lista) return;
    lista.innerHTML = "";

    if (this.estado.historial.length === 0) {
      lista.innerHTML = `<li>No hay registros todavía. Emprende tu primera misión en el Libro de Misiones.</li>`;
      return;
    }

    this.estado.historial.slice(-10).reverse().forEach(h => {
      const item = document.createElement("li");
      item.textContent = `${h.fecha} — ${h.evento}`;
      lista.appendChild(item);
    });
  },

  registrarHistorial(evento) {
    const entrada = {
      fecha: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      evento: evento
    };
    this.estado.historial.push(entrada);
  },

  // ==========================================
  // BARRA SUPERIOR Y ESTADO DEL JUGADOR
  // ==========================================
  actualizarBarraSuperior() {
    const elNombre = document.getElementById("stat-nombre");
    const elCorazones = document.getElementById("stat-corazones");
    const elConocimiento = document.getElementById("stat-conocimiento");
    const elEquipo = document.getElementById("stat-equipo");

    if (elNombre) elNombre.textContent = this.estado.perfil.nombre;
    if (elCorazones) {
      let corazonesIconos = "";
      for (let i = 0; i < this.estado.corazonesMax; i++) {
        corazonesIconos += icono("corazon", i < this.estado.corazones ? "lleno" : "vacio");
      }
      elCorazones.innerHTML = corazonesIconos;
      elCorazones.setAttribute("aria-label", `${this.estado.corazones} de ${this.estado.corazonesMax} corazones`);
    }
    if (elConocimiento) elConocimiento.innerHTML = `${icono("libro")} <span class="num">${this.estado.conocimiento}</span>`;
    if (elEquipo) {
      const nombresEquipo = (this.oc() ? ["Tú"] : []).concat(this.estado.equipoSeleccionado
        .map(id => DATOS_JUEGO.personajes[id] ? DATOS_JUEGO.personajes[id].nombre.split(" ")[0] : id))
        .join(", ");
      elEquipo.innerHTML = `${icono("equipo")} ${escHTML(nombresEquipo)}`;
    }
  },

  mostrarNotificacionGuardado(texto) {
    const notif = document.getElementById("notificacion-toast");
    if (!notif) return;
    notif.textContent = texto;
    notif.classList.add("visible");
    setTimeout(() => {
      notif.classList.remove("visible");
    }, 2500);
  },

  // ==========================================
  // VINCULACIÓN DE EVENTOS DEL DOM
  // ==========================================
  vincularEventosGlobales() {
    // Pestañas del Anexo
    document.querySelectorAll(".tab-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        const objetivo = e.currentTarget.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("activa"));
        document.querySelectorAll(".seccion-anexo").forEach(s => s.classList.remove("activa"));
        e.currentTarget.classList.add("activa");
        const seccion = document.getElementById(objetivo);
        if (seccion) seccion.classList.add("activa");
      });
    });

    // Guardado manual y reinicio
    const btnExportar = document.getElementById("btn-exportar-json");
    if (btnExportar) btnExportar.addEventListener("click", () => this.exportarPartidaJSON());

    const inputImportar = document.getElementById("input-importar-json");
    if (inputImportar) {
      inputImportar.addEventListener("change", (e) => {
        if (e.target.files.length > 0) {
          this.importarPartidaJSON(e.target.files[0]);
        }
      });
    }

    const btnReiniciar = document.getElementById("btn-reiniciar-partida");
    if (btnReiniciar) btnReiniciar.addEventListener("click", () => this.reiniciarPartida());

    const btnVolverAnexo = document.getElementById("btn-volver-anexo");
    if (btnVolverAnexo) btnVolverAnexo.addEventListener("click", () => this.irAlAnexo());

    // Edición de nombre de perfil
    const btnEditarNombre = document.getElementById("btn-editar-nombre");
    if (btnEditarNombre) {
      btnEditarNombre.addEventListener("click", () => this.mostrarCreadorOC(!this.oc()));
    }
  }
};

// Autoarranque al cargar el DOM en el navegador
if (typeof document !== 'undefined') {
  document.addEventListener("DOMContentLoaded", () => {
    EstadoJuego.iniciar();
  });
}

// Exportación para entornos de prueba Node.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = EstadoJuego;
}
