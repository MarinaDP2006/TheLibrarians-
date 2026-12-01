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
    descubrimientosBiblioteca: [],
    conocimiento: 0,
    corazones: 5,
    corazonesMax: 5,
    misionActual: null,
    escenaActual: "inicio",
    equipoSeleccionado: [],
    personajeActivo: "flynn",
    historial: [],
    puzlesResueltos: [],
    escenasVisitadas: [],
    recordConocimiento: 0,
    confianza: {},
    confianzaMision: {},
    decisiones: {},
    finalesVistos: [],
    sonido: true
  },

  // Estado activo en memoria
  estado: null,
  temporizadorActivo: null,
  temporizadoresPendientes: [],
  tokenEscena: 0,
  intervaloAtasco: null,
  estaProcesandoPuzle: false,
  secuenciaJugador: [],

  // Inicialización
  iniciar() {
    this.cargarPartida();
    this.normalizarPartida();
    this.sinGuardar = false;
    this.pilaAtras = [];
    this.vincularEventosGlobales();
    document.body.classList.add("en-biblioteca");
    this.musica("intro");
    this.aplicarSonido();
    const portalInicial = document.getElementById("portal-biblioteca");
    if (portalInicial) portalInicial.hidden = true;
    this.mostrarIntro(false);
    this.actualizarAccesoPartida();
    // Ayuda automática: un único vigilante global durante toda la sesión.
    if (this.intervaloAtasco) clearInterval(this.intervaloAtasco);
    this.intervaloAtasco = setInterval(() => this.vigilarAtasco(), 5000);
  },

  // Completa partidas antiguas con los campos nuevos sin perder progreso
  normalizarPartida() {
    const e = this.estado;
    e.perfil = e.perfil || { nombre: "Bibliotecaria Aspirante" };
    if (e.perfil.oc === undefined) e.perfil.oc = null;
    ["historial", "puzlesResueltos", "escenasVisitadas", "misionesCompletadas", "artefactosObtenidos", "descubrimientosBiblioteca", "equipoSeleccionado"].forEach(k => {
      if (!Array.isArray(e[k])) e[k] = [];
    });
    e.equipoSeleccionado = e.equipoSeleccionado.filter(id => DATOS_JUEGO.personajes[id]).slice(0, 3);
    if (typeof e.corazonesMax !== "number") e.corazonesMax = 5;
    if (typeof e.recordConocimiento !== "number") e.recordConocimiento = e.conocimiento || 0;
    // Consecuencias que viajan entre misiones
    const d = e.destino || {};
    e.destino = {
      vinculo: typeof d.vinculo === "number" ? d.vinculo : 0,
      caos: typeof d.caos === "number" ? d.caos : 0,
      compasion: Boolean(d.compasion),
      firmeza: Boolean(d.firmeza)
    };
    if (!Array.isArray(e.finalesVistos)) e.finalesVistos = [];
    if (!e.decisiones || typeof e.decisiones !== "object") e.decisiones = {};
    if (!e.confianza || typeof e.confianza !== "object") e.confianza = {};
    if (!e.confianzaMision || typeof e.confianzaMision !== "object") e.confianzaMision = {};
    if (e.perfil.oc && !e.perfil.oc.tipo) e.perfil.oc.tipo = "oc";
    if (e.perfil.oc && !Object.keys(e.confianza).length) this.iniciarConfianza();
    if (typeof e.sonido !== "boolean") e.sonido = false;
  },

  // ==========================================
  // DESTINO: VÍNCULO, CAOS Y DECISIONES
  // ==========================================
  cambiarDestino(clave, delta) {
    const d = this.estado.destino;
    d[clave] = Math.max(0, Math.min(10, d[clave] + delta));
  },

  aplicarEfectos(ef) {
    if (!ef) return;
    const d = this.estado.destino;
    if (ef.vinculo) this.cambiarDestino("vinculo", ef.vinculo);
    if (ef.caos) this.cambiarDestino("caos", ef.caos);
    if (ef.compasion) { d.compasion = true; d.firmeza = false; }
    if (ef.firmeza) { d.firmeza = true; d.compasion = false; }
  },

  // Devuelve null si se cumple, o el motivo por el que no
  motivoReq(req) {
    if (!req) return null;
    const d = this.estado.destino;
    const faltas = [];
    if (req.vinculo && d.vinculo < req.vinculo) faltas.push(`Vínculo ${req.vinculo} (tienes ${d.vinculo})`);
    if (req.compasion && !d.compasion) faltas.push("haber sido compasiva con Nicole".replace("compasiva", this.texto("[compasivo|compasiva]")));
    return faltas.length ? "Necesita " + faltas.join(" y ") : null;
  },

  ecoDestino(mision) {
    if (mision.id < 2 || !DATOS_JUEGO.ecos) return null;
    const d = this.estado.destino;
    const tipo = d.caos >= 5 && d.caos > d.vinculo ? "caosAlto" : d.vinculo >= 4 && d.vinculo > d.caos ? "vinculoAlto" : "equilibrio";
    const lista = DATOS_JUEGO.ecos[tipo];
    return { tipo, frase: lista[mision.id % lista.length] };
  },

  // ==========================================
  // TU PERSONAJE (OC)
  // ==========================================
  oc() { return this.estado && this.estado.perfil ? this.estado.perfil.oc : null; },

  misionEnCurso() {
    return this.estado && this.estado.misionActual !== null ? DATOS_JUEGO.misiones.find(m => m.id === this.estado.misionActual) : null;
  },

  // El personaje elegido es el avatar jugable también en los relatos cinematográficos.
  // Flynn conserva su papel en la historia, pero deja de ser un bloqueo de selección.
  protagonista() {
    const oc = this.oc();
    if (oc) return { nombre: oc.nombre, genero: oc.genero || "chica", canon: oc.tipo === "canon" ? oc.canonId : null };
    const m = this.misionEnCurso();
    if (m && m.protagonistaFijo) {
      const p = DATOS_JUEGO.personajes[m.protagonistaFijo];
      return { nombre: p.nombre.split(" ")[0], genero: "chico", canon: m.protagonistaFijo };
    }
    return { nombre: "Bibliotecaria", genero: "chica" };
  },

  // Cambia [masculino|femenino] y {nombre} en los textos
  texto(t) {
    if (!t) return "";
    const p = this.protagonista();
    const fem = p.genero !== "chico";
    return String(t)
      .replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, masc, f) => (fem ? f : masc))
      .replace(/\{nombre\}/g, p.nombre);
  },

  tituloBibliotecaria() { return this.texto("[Bibliotecario|Bibliotecaria]"); },

  personajeOC() {
    const oc = this.oc();
    if (!oc) return null;
    if (oc.tipo === "canon") {
      const base = DATOS_JUEGO.personajes[oc.canonId];
      return Object.assign({}, base, { id: "oc", nombre: base.nombre, rol: "Juegas como " + base.nombre.split(" ")[0], canonId: oc.canonId, epoca: "Protagonista de tu crónica" });
    }
    const origen = DATOS_JUEGO.origenesOC[oc.origen] || DATOS_JUEGO.origenesOC.normal;
    return {
      id: "oc",
      nombre: oc.nombre,
      rol: this.texto(origen.titulo),
      habilidades: origen.habilidades,
      descripcion: this.texto(origen.descripcion),
      imagen: oc.foto || "",
      edad: oc.edad,
      rasgos: origen.rasgos || "",
      epoca: "Protagonista de tu crónica"
    };
  },

  pj(id) { return id === "oc" ? this.personajeOC() : DATOS_JUEGO.personajes[id]; },

  miembrosActivos() {
    const m = this.misionEnCurso();
    const oc = this.oc();
    const principal = oc ? (oc.tipo === "canon" ? oc.canonId : "oc") : (m && m.protagonistaFijo);
    const lista = principal ? [principal] : [];
    return lista.concat(this.estado ? this.estado.equipoSeleccionado.filter(id => !lista.includes(id)) : []);
  },

  // ==========================================
  // CONFIANZA DE LOS PERSONAJES EN TI
  // ==========================================
  iniciarConfianza() {
    const oc = this.oc();
    const conf = {};
    const origen = oc && oc.tipo !== "canon" ? DATOS_JUEGO.origenesOC[oc.origen] : null;
    Object.keys(DATOS_JUEGO.personajes).forEach(id => {
      if (oc && oc.tipo === "canon") conf[id] = 70;
      else if (origen && (origen.conocen || []).includes(id)) conf[id] = 85;
      else conf[id] = origen && origen.id === "aspirante" ? 25 : 40;
    });
    if (oc && oc.tipo === "canon") delete conf[oc.canonId];
    this.estado.confianza = conf;
  },

  // Los tuyos (padres, hermana, pareja, amigo) según tu historia
  cercanos() {
    const oc = this.oc();
    if (!oc || oc.tipo === "canon") return [];
    const o = DATOS_JUEGO.origenesOC[oc.origen];
    return (o && o.cercanos) || [];
  },

  // En las decisiones importantes, tu historia te da una forma propia de pensar y de elegir
  opcionesDeEscena(escena) {
    const base = (escena && escena.opciones) || [];
    const m = this.misionEnCurso();
    const oc = this.oc();
    if (!escena || !escena.decisionMoral || !oc || oc.tipo === "canon" || !base.length) return base;
    const o = DATOS_JUEGO.origenesOC[oc.origen];
    if (!o || !o.opcionDecision) return base;
    const cerc = (o.cercanos || []).filter(id => !m || (m.disponibles || []).includes(id));
    if (o.cercanos && o.cercanos.length && !cerc.length) return base;
    return base.concat([Object.assign({ ir: base[0].ir, deOrigen: true }, o.opcionDecision)]);
  },

  cambiarConfianza(id, delta) {
    if (!id || id === "oc" || !delta) return;
    // Quien te conoce de verdad confía más rápido y perdona antes
    if (this.cercanos().includes(id)) delta = delta > 0 ? Math.ceil(delta * 1.5) : Math.trunc(delta / 2) || 0;
    if (!delta) return;
    const c = this.estado.confianza;
    if (c[id] === undefined) return;
    const m = this.misionEnCurso();
    c[id] = Math.max(0, Math.min(100, c[id] + delta));
    if (m) {
      const cm = this.estado.confianzaMision[m.id] = this.estado.confianzaMision[m.id] || {};
      cm[id] = (cm[id] || 0) + delta;
    }
    this.renderizarConfianza(id, delta);
  },

  nivelConfianza(v) {
    return v >= 85 ? "Te confiaría su vida" : v >= 65 ? "Confía en ti" : v >= 45 ? "Te está conociendo" : v >= 25 ? "Te observa con cautela" : "No se fía de ti";
  },

  renderizarConfianza(cambiado, delta) {
    const panel = document.getElementById("panel-confianza");
    if (!panel) return;
    const m = this.misionEnCurso();
    if (!m) { panel.innerHTML = ""; return; }
    const ids = this.estado.equipoSeleccionado.concat(["eve", "flynn", "jenkins"]).filter((x, i, a) => a.indexOf(x) === i && this.estado.confianza[x] !== undefined && (m.disponibles || []).includes(x));
    const cm = this.estado.confianzaMision[m.id] || {};
    panel.innerHTML = `<h4 class="confianza-titulo">${icono("corazon")} Confianza en ti</h4>` + ids.map(id => {
      const p = DATOS_JUEGO.personajes[id];
      const v = this.estado.confianza[id];
      const d = cm[id] || 0;
      return `<div class="confianza-fila ${id === cambiado ? (delta > 0 ? "sube" : "baja") : ""}">
        <img src="${p.imagen}" alt="" loading="lazy">
        <div class="confianza-datos"><span class="confianza-nombre">${escHTML(p.nombre.split(" ")[0])} <small>${escHTML(this.nivelConfianza(v))}</small></span>
        <span class="medidor-barra" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}" aria-label="Confianza de ${escHTML(p.nombre)}"><span style="width:${v}%"></span></span></div>
        <span class="confianza-delta num ${d > 0 ? "pos" : d < 0 ? "neg" : ""}">${d > 0 ? "+" : ""}${d || "·"}</span>
      </div>`;
    }).join("");
  },

  mostrarCreadorOC(esNueva) {
    const oc = this.oc() || {};
    const sel = {
      modo: oc.tipo === "canon" ? "canon" : "crear",
      nombre: oc.tipo === "canon" ? "" : (oc.nombre || ""),
      genero: oc.genero || "chica", origen: oc.origen || "normal",
      edad: oc.edad || 25, foto: oc.foto || "", canonId: oc.canonId || ""
    };
    const capa = document.createElement("div");
    capa.className = "capa-modal";
    capa.id = "creador-oc";
    const dibujar = () => {
      const fem = sel.genero !== "chico";
      const t = x => String(x).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (m, a, b) => (fem ? b : a));
      const o = DATOS_JUEGO.origenesOC[sel.origen];
      const crear = `
          <div class="oc-ficha">
            <div class="oc-foto-col">
              <label class="oc-foto ${sel.foto ? "con-foto" : ""}" for="oc-foto-input" title="Subir foto">
                ${sel.foto ? `<img src="${sel.foto}" alt="Tu foto">` : `${icono("camara")}<span>Subir foto</span>`}
              </label>
              <input type="file" id="oc-foto-input" accept="image/*" class="oculto-visual">
              ${sel.foto ? `<button class="boton-secundario-sm" id="oc-quitar-foto">Quitar foto</button>` : `<small class="oc-ayuda">Opcional. Se guarda dentro de tu .json.</small>`}
            </div>
            <div class="oc-campos">
              <label class="oc-label" for="oc-nombre">Nombre</label>
              <input id="oc-nombre" class="input-pergamino" maxlength="24" placeholder="¿Cómo te llamas?" value="${escHTML(sel.nombre)}">
              <label class="oc-label" for="oc-edad">Edad</label>
              <input id="oc-edad" class="input-pergamino oc-edad" type="number" min="8" max="99" value="${escHTML(sel.edad)}">
              <span class="oc-label">Eres…</span>
              <div class="oc-genero">
                <button class="oc-chip ${fem ? "activo" : ""}" data-genero="chica">Chica</button>
                <button class="oc-chip ${!fem ? "activo" : ""}" data-genero="chico">Chico</button>
              </div>
            </div>
          </div>
          <span class="oc-label">Tu historia con la Biblioteca</span>
          <div class="oc-origenes">
            ${Object.values(DATOS_JUEGO.origenesOC).map(x => `
              <button class="oc-origen ${sel.origen === x.id ? "activo" : ""}" data-origen="${x.id}">
                <span class="oc-emoji">${icono(x.icono)}</span>
                <span class="oc-titulo">${t(x.titulo)}</span>
                <span class="oc-resumen">${t(x.resumen)}</span>
              </button>`).join("")}
          </div>
          <div class="oc-detalle">
            <p>${t(o.descripcion)}</p>
            ${o.rasgos ? `<p class="oc-rasgos">${icono("persona")} ${escHTML(o.rasgos)}</p>` : ""}
            <p class="oc-habs">Habilidades: ${o.habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}</p>
            <p class="oc-conocen">${(o.conocen || []).length ? "Te conocen desde el principio: " + o.conocen.map(id => DATOS_JUEGO.personajes[id].nombre.split(" ")[0]).join(", ") + "." : "Nadie te conoce todavía: tendrás que ganarte su confianza."}</p>
          </div>`;
      const canon = `
          <p class="prep-intro">Vive la serie en la piel de alguien del equipo. En los Relatos de Flynn jugarás igualmente como Flynn.</p>
          <div class="oc-canon">
            ${(DATOS_JUEGO.protagonistas || []).map(id => { const p = DATOS_JUEGO.personajes[id]; return `
              <button class="oc-canon-pj ${sel.canonId === id ? "activo" : ""}" data-canon="${id}">
                <img src="${p.imagen}" alt="" loading="lazy"><b>${escHTML(p.nombre)}</b><small>${escHTML(p.rol || "")}</small>
              </button>`; }).join("")}
          </div>`;
      capa.innerHTML = `
        <div class="modal-pergamino modal-creador">
          <p class="modal-kicker">${esNueva ? "La Biblioteca te ha elegido" : "Tu ficha en la Biblioteca"}</p>
          <h2>${esNueva ? "¿Quién eres?" : "Editar tu personaje"}</h2>
          <div class="oc-modos" role="tablist">
            <button class="oc-chip ${sel.modo === "crear" ? "activo" : ""}" data-modo="crear" role="tab">${icono("pluma")} Crear mi personaje</button>
            <button class="oc-chip ${sel.modo === "canon" ? "activo" : ""}" data-modo="canon" role="tab">${icono("equipo")} Ser alguien del equipo</button>
          </div>
          ${sel.modo === "crear" ? crear : canon}
          <p class="oc-error" id="oc-error" hidden></p>
          <button id="oc-confirmar" class="boton-dorado oc-confirmar">${esNueva ? "Entrar en la Biblioteca" : "Guardar cambios"}</button>
          ${esNueva ? `<button id="oc-cancelar" class="boton-secundario oc-confirmar">Volver al inicio</button>` : `<button id="oc-cancelar" class="boton-secundario oc-confirmar">Cancelar</button>`}
        </div>`;
      const q = x => capa.querySelector(x);
      capa.querySelectorAll("[data-modo]").forEach(b => b.addEventListener("click", () => { sel.modo = b.dataset.modo; this.sonido("pagina"); dibujar(); }));
      capa.querySelectorAll("[data-canon]").forEach(b => b.addEventListener("click", () => { sel.canonId = b.dataset.canon; this.sonido("clic"); dibujar(); }));
      const inp = q("#oc-nombre");
      if (inp) inp.addEventListener("input", () => { sel.nombre = inp.value; });
      const edad = q("#oc-edad");
      if (edad) edad.addEventListener("input", () => { sel.edad = edad.value; });
      capa.querySelectorAll("[data-genero]").forEach(b => b.addEventListener("click", () => { sel.genero = b.dataset.genero; this.sonido("clic"); dibujar(); }));
      capa.querySelectorAll("[data-origen]").forEach(b => b.addEventListener("click", () => { sel.origen = b.dataset.origen; this.sonido("clic"); dibujar(); }));
      const fi = q("#oc-foto-input");
      if (fi) fi.addEventListener("change", () => {
        const f = fi.files && fi.files[0];
        if (!f) return;
        this.reducirFoto(f).then(url => { sel.foto = url; dibujar(); }).catch(() => this.mostrarNotificacionGuardado("No he podido leer esa imagen. Prueba con un JPG o PNG.", 4000));
      });
      const qf = q("#oc-quitar-foto");
      if (qf) qf.addEventListener("click", () => { sel.foto = ""; dibujar(); });
      q("#oc-confirmar").addEventListener("click", () => {
        const err = q("#oc-error");
        let nuevo;
        if (sel.modo === "canon") {
          if (!sel.canonId) { err.hidden = false; err.textContent = "Elige a quién quieres ser."; return; }
          const p = DATOS_JUEGO.personajes[sel.canonId];
          nuevo = { tipo: "canon", canonId: sel.canonId, nombre: p.nombre.split(" ")[0], genero: ["eve", "cassandra"].includes(sel.canonId) ? "chica" : "chico" };
        } else {
          const nombre = sel.nombre.trim();
          if (!nombre) { inp.focus(); inp.classList.add("input-error"); err.hidden = false; err.textContent = "Escribe tu nombre."; return; }
          const e = Math.max(8, Math.min(99, parseInt(sel.edad, 10) || 25));
          nuevo = { tipo: "oc", nombre, genero: sel.genero, origen: sel.origen, edad: e, foto: sel.foto };
        }
        const cambiaIdentidad = !this.oc() || this.oc().tipo !== nuevo.tipo || this.oc().origen !== nuevo.origen || this.oc().canonId !== nuevo.canonId;
        this.estado.perfil.oc = nuevo;
        this.estado.perfil.nombre = nuevo.nombre;
        this.estado.perfil.rango = nuevo.tipo === "canon" ? DATOS_JUEGO.personajes[nuevo.canonId].rol : this.texto(DATOS_JUEGO.origenesOC[nuevo.origen].titulo);
        this.estado.equipoSeleccionado = this.estado.equipoSeleccionado.filter(id => id !== nuevo.canonId);
        if (cambiaIdentidad) this.iniciarConfianza();
        this.registrarHistorial(`${nuevo.nombre} entra en la Biblioteca: ${this.estado.perfil.rango}.`);
        this.guardarPartida();
        capa.remove();
        this.sonido("puerta");
        this.cerrarIntro();
        this.irAlAnexo();
      });
      q("#oc-cancelar").addEventListener("click", () => { capa.remove(); if (esNueva && !this.oc()) { document.body.classList.add("en-biblioteca"); const menu = document.getElementById("menu-cronicas"); if (menu) menu.hidden = false; this.actualizarAccesoPartida(); } });
    };
    document.querySelectorAll("#creador-oc").forEach(n => n.remove());
    dibujar();
    document.body.appendChild(capa);
  },

  // Reduce la foto a 320 px para que el .json no pese
  reducirFoto(archivo) {
    return new Promise((ok, mal) => {
      const lector = new FileReader();
      lector.onerror = mal;
      lector.onload = () => {
        const img = new Image();
        img.onerror = mal;
        img.onload = () => {
          const lado = 320, esc = Math.min(1, lado / Math.max(img.width, img.height));
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * esc); c.height = Math.round(img.height * esc);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          ok(c.toDataURL("image/jpeg", 0.82));
        };
        img.src = lector.result;
      };
      lector.readAsDataURL(archivo);
    });
  },

  retratoHTML(p, clase = "") {
    if (p && p.imagen) return `<img class="${clase}" src="${p.imagen}" alt="" loading="lazy">`;
    return `<span class="prep-ini ${clase}">${escHTML(((p && p.nombre) || "?")[0].toUpperCase())}</span>`;
  },

  // ==========================================
  // PREPARAR LA EXPEDICIÓN (compañeros por misión, máx. 3)
  // ==========================================
  mostrarPreparacion(mision) {
    const prota = this.personajeOC() || (mision.protagonistaFijo ? DATOS_JUEGO.personajes[mision.protagonistaFijo] : null);
    if (!prota) return;
    const excluir = this.oc() && this.oc().tipo === "canon" ? this.oc().canonId : null;
    const disponibles = (mision.disponibles || Object.keys(DATOS_JUEGO.personajes)).filter(id => id !== excluir);
    const fijos = this.cercanos().filter(id => disponibles.includes(id));
    let sel = (mision.equipoPorDefecto || []).filter(id => disponibles.includes(id) && !fijos.includes(id)).slice(0, 3);
    const capa = document.createElement("div");
    capa.className = "capa-modal";
    const dibujar = () => {
      capa.innerHTML = `
        <div class="modal-pergamino">
          <p class="modal-kicker">${mision.relato ? "Relato de Flynn" : "Crónica de la Biblioteca"}</p>
          <h2>${escHTML(mision.titulo)}</h2>
          <p class="prep-intro">${escHTML(mision.introduccion)}</p>
          <p class="prep-dificultad">Dificultad de los enigmas: ${"★".repeat(Math.min(4, mision.dificultad || 1))}${"☆".repeat(Math.max(0, 4 - (mision.dificultad || 1)))} · ${Object.keys(mision.escenas).length} escenas</p>
          <h3 class="prep-sub">Elige hasta 3 compañeros <span>(${sel.length}/3)</span></h3>
          <div class="prep-equipo">
            <div class="prep-pj fijo">${this.retratoHTML(prota)}<b>${escHTML(prota.nombre)}</b><small>Tú · ${prota.habilidades.join(", ")}</small></div>
            ${fijos.map(id => { const p = DATOS_JUEGO.personajes[id]; return `<div class="prep-pj fijo activo">${this.retratoHTML(p)}<b>${escHTML(p.nombre)}</b><small>Siempre a tu lado · no cuenta en los 3</small></div>`; }).join("")}
            ${disponibles.filter(id => !fijos.includes(id)).map(id => {
              const p = DATOS_JUEGO.personajes[id];
              const on = sel.includes(id);
              const c = this.estado.confianza[id];
              const conf = c !== undefined ? `<span class="prep-confianza" title="${escHTML(this.nivelConfianza(c))}"><span style="width:${c}%"></span></span>` : "";
              return `<button class="prep-pj ${on ? "activo" : ""}" data-id="${id}">
                ${this.retratoHTML(p)}<b>${escHTML(p.nombre)}</b><small>${p.habilidades.join(", ")}</small>${conf}</button>`;
            }).join("")}
          </div>
          <p class="prep-nota">Solo aparecen los personajes que están en esta parte de la historia.</p>
          <button id="prep-ir" class="boton-dorado oc-confirmar" ${sel.length || fijos.length ? "" : "disabled"}>Cruzar la Puerta Trasera</button>
          <button id="prep-cancelar" class="boton-secundario oc-confirmar">Volver al Anexo</button>
        </div>`;
      capa.querySelectorAll("[data-id]").forEach(b => b.addEventListener("click", () => {
        const id = b.dataset.id;
        if (sel.includes(id)) sel = sel.filter(x => x !== id);
        else if (sel.length < 3) sel.push(id);
        else { b.classList.add("lleno"); setTimeout(() => b.classList.remove("lleno"), 400); return; }
        this.sonido("clic");
        dibujar();
      }));
      capa.querySelector("#prep-ir").addEventListener("click", () => {
        if (!sel.length && !fijos.length) return;
        this.estado.equipoSeleccionado = fijos.concat(sel);
        capa.remove();
        this.transicionPuerta(() => this.iniciarMision(mision.id));
      });
      capa.querySelector("#prep-cancelar").addEventListener("click", () => capa.remove());
    };
    dibujar();
    document.body.appendChild(capa);
  },

  // ==========================================
  // SISTEMA DE GUARDADO POR PERFIL + JSON
  // ==========================================
  // Cada bibliotecario u OC tiene una clave independiente en este navegador.
  clavePerfilActual() {
    const perfil = (this.estado && this.estado.perfil) || {};
    const oc = perfil.oc;
    if (oc && oc.tipo === "canon" && oc.canonId) return "canon-" + oc.canonId;
    if (oc && oc.id) return "oc-" + oc.id;
    if (oc && oc.nombre) return "oc-" + oc.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    return "canon-" + ((this.estado && this.estado.personajeActivo) || "sin-seleccionar");
  },

  guardarPartida() {
    if (!this.estado) return;
    if (this.estado.conocimiento > this.estado.recordConocimiento) {
      this.estado.recordConocimiento = this.estado.conocimiento;
    }
    try {
      if (typeof localStorage === "undefined") throw new Error("Almacenamiento local no disponible");
      const clave = this.clavePerfilActual();
      const prefijo = "TheLibrarians_Perfil_v2:";
      localStorage.setItem(prefijo + clave, JSON.stringify(this.estado));
      const indice = JSON.parse(localStorage.getItem("TheLibrarians_Perfiles_v2") || "{}");
      indice[clave] = {
        clave,
        nombre: this.estado.perfil.nombre || "Bibliotecario",
        tipo: this.estado.perfil.oc && this.estado.perfil.oc.tipo === "canon" ? "canon" : (this.estado.perfil.oc ? "oc" : "pendiente"),
        canonId: this.estado.perfil.oc && this.estado.perfil.oc.canonId || this.estado.personajeActivo || null,
        actualizado: new Date().toISOString()
      };
      localStorage.setItem("TheLibrarians_Perfiles_v2", JSON.stringify(indice));
      localStorage.setItem("TheLibrarians_PerfilActivo_v2", clave);
      this.sinGuardar = false;
      const aviso = document.getElementById("aviso-sin-guardar");
      if (aviso) aviso.hidden = true;
    } catch (error) {
      this.sinGuardar = true;
      const aviso = document.getElementById("aviso-sin-guardar");
      if (aviso) aviso.hidden = false;
      console.warn("No se pudo guardar la partida en este navegador.", error);
    }
  },

  cargarPartida(claveSolicitada) {
    const prefijo = "TheLibrarians_Perfil_v2:";
    if (typeof localStorage === "undefined") { this.estado = JSON.parse(JSON.stringify(this.datosPorDefecto)); this.estado.perfil.fechaCreacion = new Date().toISOString(); return false; }
    let clave = claveSolicitada;
    try { clave = clave || localStorage.getItem("TheLibrarians_PerfilActivo_v2"); }
    catch (error) { console.warn("No se pudo consultar el perfil local.", error); }
    if (clave) {
      try {
        const guardada = localStorage.getItem(prefijo + clave);
        if (guardada) {
          const datos = JSON.parse(guardada);
          if (this.validarEstructuraPartida(datos)) {
            this.estado = datos;
            this.sinGuardar = false;
            return true;
          }
        }
      } catch (error) {
        console.warn("La partida local no se pudo recuperar.", error);
      }
    }
    this.estado = JSON.parse(JSON.stringify(this.datosPorDefecto));
    this.estado.perfil.fechaCreacion = new Date().toISOString();
    this.sinGuardar = false;
    return false;
  },

  validarEstructuraPartida(obj) {
    if (!obj || typeof obj !== 'object') return false;
    const tienePerfil = obj.perfil && typeof obj.perfil.nombre === 'string';
    const tieneArrays = Array.isArray(obj.misionesCompletadas) &&
                        Array.isArray(obj.artefactosObtenidos) &&
                        Array.isArray(obj.equipoSeleccionado);
    const tieneNumeros = typeof obj.conocimiento === 'number' &&
                         typeof obj.corazones === 'number';
    return Boolean(tienePerfil && tieneArrays && tieneNumeros);
  },

  exportarPartidaJSON() {
    if (!this.estado || !this.oc()) { this.mostrarNotificacionGuardado("Todavía no hay partida que exportar.", 3000); return; }
    const datos = Object.assign({ _juego: "TheLibrarians-CronicasDelAnexo", _version: DATOS_JUEGO.version, _exportada: new Date().toISOString() }, this.estado);
    const blob = new Blob([JSON.stringify(datos, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const limpio = (this.estado.perfil.nombre || "partida").normalize("NFD").replace(/[^\w-]+/g, "_");
    const fecha = new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-");
    a.href = url;
    a.download = `TheLibrarians_${limpio}_${fecha}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    this.sinGuardar = false;
    const aviso = document.getElementById("aviso-sin-guardar");
    if (aviso) aviso.hidden = true;
    this.sonido("exito");
    this.mostrarNotificacionGuardado("Partida exportada. Guarda el archivo .json para seguir otro día.", 3500);
  },

  importarPartidaJSON(archivo) {
    const lector = new FileReader();
    lector.onload = (evento) => {
      try {
        const contenido = JSON.parse(evento.target.result);
        if (!this.validarEstructuraPartida(contenido)) {
          this.mostrarNotificacionGuardado("Ese archivo no es una partida de The Librarians.", 4000);
          return;
        }
        ["_juego", "_version", "_exportada"].forEach(k => delete contenido[k]);
        this.detenerTemporizadores();
        this.estado = contenido;
        this.normalizarPartida();
        this.guardarPartida();
        this.pilaAtras = [];
        this.sinGuardar = false;
        const aviso = document.getElementById("aviso-sin-guardar");
        if (aviso) aviso.hidden = true;
        document.querySelectorAll(".capa-modal").forEach(n => n.remove());
        this.cerrarIntro();
        this.aplicarSonido();
        this.renderizarPantallaSegunEstado();
        this.sonido("puerta");
        this.mostrarNotificacionGuardado(`Bienvenida de vuelta, ${this.estado.perfil.nombre}.`.replace("Bienvenida", this.texto("[Bienvenido|Bienvenida]")), 3500);
        if (!this.oc()) this.mostrarCreadorOC(true);
      } catch (err) {
        this.mostrarNotificacionGuardado("No he podido leer el archivo: está dañado o no es .json.", 4000);
      }
    };
    lector.readAsText(archivo);
  },

  reiniciarPartida() {
    const msg = this.sinGuardar ? "Tienes cambios sin exportar. ¿Empezar una partida nueva y perderlos?" : "¿Empezar una partida nueva desde cero?";
    if (!confirm(msg)) return;
    this.detenerTemporizadores();
    this.cargarPartida();
    this.normalizarPartida();
    this.sinGuardar = false;
    this.pilaAtras = [];
    this.mostrarIntro(true);
  },

  // ==========================================
  // INTRO, TRANSICIONES Y AYUDA AUTOMÁTICA
  // ==========================================
  // Portal de la Biblioteca y acceso al juego.
  hayPartidaLocal() {
    try {
      const clave = localStorage.getItem("TheLibrarians_PerfilActivo_v2");
      const guardada = clave && localStorage.getItem("TheLibrarians_Perfil_v2:" + clave);
      return Boolean(guardada && this.validarEstructuraPartida(JSON.parse(guardada)));
    } catch { return false; }
  },

  actualizarAccesoPartida() {
    const boton = document.getElementById("cronicas-continuar");
    const estado = document.getElementById("cronicas-estado-guardado");
    if (!boton) return;
    const disponible = this.hayPartidaLocal();
    boton.disabled = !disponible;
    const detalle = boton.querySelector("small");
    if (detalle) detalle.textContent = disponible ? "Retomar el perfil guardado en este dispositivo" : "Todavía no hay una crónica guardada en este dispositivo";
    if (estado) estado.textContent = disponible ? "Se ha localizado una crónica en este dispositivo." : "Puedes crear una nueva crónica o importar un archivo guardado.";
  },

  mostrarMenuCronicas() {
    const menu = document.getElementById("menu-cronicas");
    if (!menu) return;
    this.actualizarAccesoPartida();
    menu.hidden = false;
    this.sonido("puerta");
    const volver = document.getElementById("cronicas-volver-biblioteca");
    if (volver) volver.focus();
  },

  volverBiblioteca() {
    const menu = document.getElementById("menu-cronicas");
    if (menu) menu.hidden = true;
    document.body.classList.add("en-biblioteca");
    const portal = document.getElementById("portal-biblioteca");
    if (portal) portal.hidden = false;
  },

  iniciarDesdePortal() {
    const portal = document.getElementById("portal-biblioteca");
    const menu = document.getElementById("menu-cronicas");
    if (portal) portal.hidden = true;
    if (menu) menu.hidden = true;
    document.body.classList.remove("en-biblioteca");
    this.estado = JSON.parse(JSON.stringify(this.datosPorDefecto));
    this.estado.perfil.fechaCreacion = new Date().toISOString();
    this.normalizarPartida();
    this.sinGuardar = false;
    this.mostrarCreadorOC(true);
  },

  continuarDesdePortal() {
    if (!this.hayPartidaLocal()) return;
    this.cargarPartida();
    this.normalizarPartida();
    const portal = document.getElementById("portal-biblioteca");
    const menu = document.getElementById("menu-cronicas");
    if (portal) portal.hidden = true;
    if (menu) menu.hidden = true;
    document.body.classList.remove("en-biblioteca");
    this.irAlAnexo();
  },

  cargarDesdePortal(archivo) {
    if (!archivo) return;
    const portal = document.getElementById("portal-biblioteca");
    const menu = document.getElementById("menu-cronicas");
    if (portal) portal.hidden = true;
    if (menu) menu.hidden = true;
    document.body.classList.remove("en-biblioteca");
    this.importarPartidaJSON(archivo);
  },

  mostrarIntro(directo) {
    const intro = document.getElementById("pantalla-intro");
    if (!intro) return;
    document.body.classList.remove("en-biblioteca");
    document.body.classList.add("en-intro");
    intro.hidden = false;
    intro.dataset.finalizada = "false";
    intro.classList.remove("abierta", "cerrando", "puertas-abriendo", "puertas-abiertas");
    intro.classList.add("video-activo");
    const menu = document.getElementById("intro-menu");
    const menuFinal = document.getElementById("intro-menu-final");
    const botonInicio = document.getElementById("btn-intro-entrar");
    if (menu) menu.hidden = true;
    if (menuFinal) menuFinal.hidden = true;
    if (botonInicio) botonInicio.hidden = true;
    const video = document.getElementById("intro-video");
    const portal = document.getElementById("portal-biblioteca");
    if (portal) portal.hidden = true;
    if (video) {
      video.pause();
      video.muted = true;
      video.currentTime = 0;
      video.playsInline = true;
      const reproduccion = video.play();
      if (reproduccion && typeof reproduccion.catch === "function") {
        reproduccion.catch(() => {
          if (menu) menu.hidden = false;
          if (botonInicio) botonInicio.hidden = false;
        });
      }
    }
    const botonSonido = document.getElementById("btn-intro-sonido");
    if (botonSonido) {
      botonSonido.hidden = Boolean(directo);
      botonSonido.textContent = "ACTIVAR SONIDO";
      botonSonido.setAttribute("aria-pressed", "false");
    }
    if (directo) intro.classList.add("abierta");
  },

  abrirPuertasIntro() {
    const intro = document.getElementById("pantalla-intro");
    if (!intro || intro.classList.contains("abierta")) return;
    this.aplicarSonido();
    this.musica("intro");
    const video = document.getElementById("intro-video");
    if (video) video.pause();
    const botonSonido = document.getElementById("btn-intro-sonido");
    if (botonSonido) botonSonido.hidden = true;
    this.sonido("puerta");
    intro.classList.add("abierta");
    document.getElementById("intro-menu").hidden = true;
    setTimeout(() => { document.getElementById("intro-menu-final").hidden = false; }, 1600);
  },

  cerrarIntro() {
    const intro = document.getElementById("pantalla-intro");
    if (!intro || intro.hidden || intro.dataset.finalizada === "true") return;
    intro.dataset.finalizada = "true";
    intro.classList.add("cerrando");
    const video = document.getElementById("intro-video");
    if (video) video.pause();
    document.body.classList.remove("en-intro");
    const portal = document.getElementById("portal-biblioteca");
    setTimeout(() => {
      intro.hidden = true;
      intro.classList.remove("cerrando", "video-activo", "puertas-abriendo", "puertas-abiertas");
      if (portal) portal.hidden = false;
      document.body.classList.add("en-biblioteca");
      this.actualizarAccesoPartida();
      window.dispatchEvent(new CustomEvent("biblioteca:entrada"));
    }, 700);
  },

  transicionPuerta(despues) {
    const t = document.getElementById("transicion-puerta");
    this.sonido("puerta");
    const reducido = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!t || reducido) { despues(); return; }
    t.classList.remove("activa"); void t.offsetWidth; t.classList.add("activa");
    setTimeout(despues, 420);
    setTimeout(() => t.classList.remove("activa"), 1100);
  },

  // Si te quedas 2 minutos en la misma escena, alguien del equipo te llama por radio
  vigilarAtasco() {
    if (!this.estado || this.estado.misionActual === null || !this.inicioEscena) return;
    if (!document.getElementById("pantalla-mision").classList.contains("activa") || document.hidden) return;
    if (Date.now() - this.inicioEscena < 120000) return;
    this.inicioEscena = Date.now();
    const todas = this.miembrosActivos().filter(id => id !== "oc" && DATOS_JUEGO.radio[id]);
    const suyos = todas.filter(id => this.cercanos().includes(id));
    const voces = suyos.length ? suyos : todas;
    const id = voces.length ? voces[Math.floor(Math.random() * voces.length)] : (DATOS_JUEGO.radio.jenkins ? "jenkins" : null);
    if (!id) return;
    this.abrirRadio(true);
    this.sonido("radio");
    this.pedirAyuda(id, true);
  },

  // ==========================================
  // VOLVER ATRÁS
  // ==========================================
  guardarPasoAtras(mision, idEscena) {
    const copia = JSON.parse(JSON.stringify(this.estado));
    if (copia.perfil && copia.perfil.oc) copia.perfil.oc = Object.assign({}, copia.perfil.oc, { foto: undefined });
    this.pilaAtras.push({ mision: mision.id, escena: idEscena, estado: copia });
    if (this.pilaAtras.length > 40) this.pilaAtras.shift();
    this.actualizarBotonAtras();
  },

  volverAtras() {
    const paso = this.pilaAtras.pop();
    if (!paso) return;
    const foto = this.oc() && this.oc().foto;
    this.estado = paso.estado;
    if (foto && this.estado.perfil.oc) this.estado.perfil.oc.foto = foto;
    this.sonido("pagina");
    const mision = DATOS_JUEGO.misiones.find(m => m.id === paso.mision);
    this.actualizarBarraSuperior();
    this.mostrarMision(mision, paso.escena);
    this.mostrarNotificacionGuardado("Has vuelto a la escena anterior. Lo que pasó después se ha deshecho.", 3000);
  },

  actualizarBotonAtras() {
    const b = document.getElementById("btn-atras");
    if (b) b.disabled = !this.pilaAtras || !this.pilaAtras.length;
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
        this.musica(mision.relato ? "relato" : "mision", mision.id);
        this.mostrarMision(mision, this.estado.escenaActual);
        return;
      }
    }
    this.irAlAnexo();
  },

  irAlAnexo() {
    this.detenerTemporizadores();
    this.pilaAtras = [];
    this.inicioEscena = null;
    this.abrirRadio(false);
    this.musica("anexo");
    this.detenerAmbienteMision();
    this.reproducirFxArchivo("libro");
    this.cambiarAmbienteMision("annex");
    this.estado.misionActual = null;
    this.estado.escenaActual = "inicio";
    this.guardarPartida();
    this.cambiarPantalla("pantalla-anexo");
    this.renderizarEstanteriaMisiones();
    this.renderizarVitrinaArtefactos();
    this.renderizarArchivoVillanos();
    this.renderizarEnciclopedia();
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
        this.mostrarNotificacionGuardado("Tu equipo necesita al menos un miembro de expedición.", 3200);
        return;
      }
      this.estado.equipoSeleccionado.splice(idx, 1);
    } else {
      if (this.estado.equipoSeleccionado.length >= 3) {
        this.mostrarNotificacionGuardado("El equipo de expedición admite un máximo de tres miembros.", 3200);
        return;
      }
      this.estado.equipoSeleccionado.push(idPersonaje);
    }
    this.guardarPartida();
    this.renderizarSelectorEquipo();
  },

  seleccionarPersonajeActivo(idPersonaje) {
    const jugables = ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"];
    if (!jugables.includes(idPersonaje)) return;
    const base = DATOS_JUEGO.personajes[idPersonaje];
    if (!base) return;

    // Cada bibliotecario conserva su propia partida: guarda la identidad actual
    // antes de cambiar y recupera el perfil del personaje elegido, si ya existe.
    const claveDestino = "canon-" + idPersonaje;
    if (this.clavePerfilActual() !== claveDestino) {
      this.guardarPartida();
      this.cargarPartida(claveDestino);
      this.normalizarPartida();
    }

    const identidadAnterior = this.oc();
    this.estado.perfil.oc = {
      tipo: "canon",
      canonId: idPersonaje,
      nombre: base.nombre.split(" ")[0],
      genero: ["eve", "cassandra"].includes(idPersonaje) ? "chica" : "chico"
    };
    this.estado.perfil.nombre = this.estado.perfil.oc.nombre;
    this.estado.perfil.rango = base.rol;
    this.estado.personajeActivo = idPersonaje;
    if (!identidadAnterior || identidadAnterior.canonId !== idPersonaje || identidadAnterior.tipo !== "canon") this.iniciarConfianza();
    this.registrarHistorial(`${base.nombre} toma el protagonismo de la crónica.`);
    this.guardarPartida();
    this.actualizarBarraSuperior();

    // Todos los protagonistas pueden recorrer las películas y las cuatro temporadas.
    const rango = [1, 2, 3, 4, 5, 6, 7];
    const siguiente = rango.map(id => DATOS_JUEGO.misiones.find(m => m.id === id)).find(m => m && !this.estado.misionesCompletadas.includes(m.id))
      || DATOS_JUEGO.misiones.find(m => m.id === rango[0]);
    this.renderizarEstanteriaMisiones();
    if (siguiente) {
      this.sonido("pagina");
      this.mostrarPreparacion(siguiente);
    }
  },

  // ==========================================
  // FLUJO DE MISIONES Y ESCENAS
  // ==========================================
  iniciarMision(idMision) {
    const mision = DATOS_JUEGO.misiones.find(m => m.id === idMision);
    if (!mision) return;
    if (idMision > 1 && !this.estado.misionesCompletadas.includes(idMision - 1)) {
      this.mostrarNotificacionGuardado("Este tomo sigue sellado. Completa primero el anterior.", 3000);
      return;
    }

    this.detenerTemporizadores();
    this.estaProcesandoPuzle = false;
    this.estado.misionActual = idMision;
    this.estado.escenaActual = "inicio";
    this.estado.corazones = this.estado.corazonesMax; // Restablecer corazones al iniciar
    this.estado.confianzaMision[idMision] = {};
    this.pilaAtras = [];
    this.musica(mision.relato ? "relato" : "mision", mision.id);
    this.registrarHistorial(`Iniciada misión: ${mision.titulo}`);
    this.guardarPartida();
    this.mostrarMision(mision, "inicio");
  },

  mostrarMision(mision, idEscena) {
    let escena = mision.escenas[idEscena];
    // Si el Caos acumulado es demasiado, el Telar no espera a que elijas
    if (escena && escena.caosMaximo && this.estado.destino.caos >= escena.caosMaximo && mision.escenas[escena.escenaCaos]) {
      idEscena = escena.escenaCaos;
      escena = mision.escenas[idEscena];
    }
    if (!escena) {
      console.error(`Escena ${idEscena} no encontrada en misión ${mision.id}`);
      this.irAlAnexo();
      return;
    }

    this.detenerTemporizadores();
    this.estaProcesandoPuzle = false;
    this.estado.escenaActual = idEscena;
    if (escena.puzle) this.fallosPuzle = 0;
    this.cambiarAmbienteMision(this.ambienteParaEscena(mision, escena));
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
    elSubtituloMision.textContent = mision.subtitulo;
    const elCap = document.getElementById("escena-capitulo");
    if (elCap) elCap.textContent = this.texto(escena.capitulo || "");
    this.inicioEscena = Date.now();
    this.actualizarBotonAtras();
    this.renderizarConfianza();
    const perg = document.querySelector(".pergamino-escena");
    if (perg) { perg.classList.remove("pasar-pagina"); void perg.offsetWidth; perg.classList.add("pasar-pagina"); }
    const contextoSonoro = `${escena.titulo || ""} ${escena.texto || ""}`.toLowerCase();
    const efectoEscena = /persecuci[oó]n|correr|corres|huida|a toda velocidad/.test(contextoSonoro)
      ? "correr"
      : escena.puzle ? "mecanismo"
      : /templo|piedra|puerta monol[ií]tica|cripta/.test(contextoSonoro) ? "puerta"
      : idEscena === "inicio" ? "libro" : "pagina";
    this.sonido(efectoEscena);
    elTituloEscena.textContent = this.texto(escena.titulo);
    elTextoEscena.textContent = this.texto(escena.texto);
    document.querySelectorAll(".historia-oc, .aviso-tiempo").forEach(n => n.remove());
    const oc = this.oc();
    const historia = oc && DATOS_JUEGO.historiasOC[oc.origen] && DATOS_JUEGO.historiasOC[oc.origen][mision.id];
    if (idEscena === "inicio" && historia) {
      const caja = document.createElement("aside");
      caja.className = "historia-oc";
      caja.innerHTML = `<span class="historia-oc-titulo">Tu historia · ${escHTML(oc.nombre)}</span><p>${escHTML(this.texto(historia))}</p>`;
      elTextoEscena.parentNode.insertBefore(caja, elTextoEscena);
    }
    const eco = idEscena === "inicio" ? this.ecoDestino(mision) : null;
    if (eco) {
      const caja = document.createElement("aside");
      caja.className = `historia-oc eco-destino eco-${eco.tipo}`;
      caja.innerHTML = `<span class="historia-oc-titulo">${icono(eco.tipo === "caosAlto" ? "serpiente" : "chispa")} Ecos de tus decisiones</span><p>${escHTML(eco.frase)}</p>`;
      elTextoEscena.parentNode.insertBefore(caja, elTextoEscena);
    }

    // Asignar imagen o fondo
    if (elImagenEscena) {
      elImagenEscena.src = escena.imagen || mision.imagenFondo || "imagenes/escenarios/m1-biblioteca.jpg";
      elImagenEscena.parentNode.style.setProperty("--fondo", `url("${new URL(elImagenEscena.getAttribute("src"), document.baseURI).href}")`);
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
      this.renderizarOpciones(this.opcionesDeEscena(escena), mision, escena);
    }

    if (escena.decisionMoral) {
      const aviso = document.createElement("aside");
      aviso.className = "historia-oc eco-destino";
      aviso.innerHTML = `<span class="historia-oc-titulo">${icono("pergamino")} Decisión con consecuencias</span><p>Lo que elijas aquí cambia el Vínculo o el Caos, y la última crónica lo recordará. No hay prisa.</p>`;
      elContenedorOpciones.parentNode.insertBefore(aviso, elContenedorOpciones);
      const oc = this.oc();
      const orig = oc && oc.tipo !== "canon" ? DATOS_JUEGO.origenesOC[oc.origen] : null;
      if (orig && orig.pensamiento) {
        const piensa = document.createElement("aside");
        piensa.className = "historia-oc";
        piensa.innerHTML = `<span class="historia-oc-titulo">${icono(orig.icono || "persona")} Lo que piensas tú</span><p>${escHTML(this.texto(orig.pensamiento))}</p>`;
        elContenedorOpciones.parentNode.insertBefore(piensa, elContenedorOpciones);
      }
    }

    if (escena.cuentaAtras) this.iniciarCuentaAtras(escena.cuentaAtras, mision, elContenedorOpciones);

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

      const motivo = this.motivoReq(opc.req);
      if (opc.req) {
        badgeHabilidad += motivo
          ? `<span class="badge-habilidad no-disponible">${icono("candado")} ${escHTML(motivo)}</span>`
          : `<span class="badge-habilidad disponible">${icono("estrella")} Tus decisiones lo han abierto</span>`;
      }
      if (opc.coste) badgeHabilidad += `<span class="badge-habilidad riesgo">${icono("serpiente")} Riesgo narrativo: +${opc.coste} Caos</span>`;

      boton.innerHTML = `
        <span class="opcion-texto">${escHTML(this.texto(opc.texto))}</span>
        ${badgeHabilidad}
      `;

      // CORRECCIÓN TÉCNICA OBLIGATORIA:
      // Las opciones que requieren habilidades que el equipo no posee
      // se deshabilitan visualmente Y se bloquean estrictamente desde JS.
      if (motivo) {
        boton.disabled = true;
        boton.classList.add("opcion-bloqueada");
        boton.setAttribute("aria-disabled", "true");
        boton.setAttribute("title", `Opción bloqueada: ${motivo}.`);
      } else if (opc.nec && !tieneHabilidadRequerida) {
        boton.disabled = true;
        boton.classList.add("opcion-bloqueada");
        boton.setAttribute("aria-disabled", "true");
        boton.setAttribute("title", `Opción bloqueada: Ningún miembro activo posee la habilidad "${opc.nec}".`);
      } else {
        boton.addEventListener("click", () => {
          // Doble verificación estricta en el controlador de eventos
          if ((opc.nec && !this.equipoTieneHabilidad(opc.nec)) || this.motivoReq(opc.req)) {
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
    if (this.estaProcesandoPuzle || !opc || !mision || !escena) return;
    if (opc.nec && !this.equipoTieneHabilidad(opc.nec)) return;
    if (opc.req && this.motivoReq(opc.req)) return;
    this.guardarPasoAtras(mision, escena.id);
    this.sonido("clic");

    // Confianza: quien aporta su talento confía más en ti; ir a lo bruto preocupa al equipo
    if (opc.nec) { const quien = this.quienTieneHabilidad(opc.nec); if (quien && quien !== "oc") this.cambiarConfianza(quien, 4); }
    if (opc.coste) this.estado.equipoSeleccionado.forEach(id => this.cambiarConfianza(id, -3));
    if (opc.confianza) Object.entries(opc.confianza).forEach(([id, d]) => this.cambiarConfianza(id, d));

    // Consecuencias: el trabajo en equipo une, ir a lo bruto desata Caos
    if (opc.nec) this.cambiarDestino("vinculo", 1);
    if (opc.coste) this.cambiarDestino("caos", opc.coste);
    if (escena.decisionMoral) {
      // Al repetir una misión, la decisión nueva sustituye a la antigua
      const prev = this.estado.decisiones[escena.id];
      if (prev && prev.efectos) {
        if (prev.efectos.vinculo) this.cambiarDestino("vinculo", -prev.efectos.vinculo);
        if (prev.efectos.caos) this.cambiarDestino("caos", -prev.efectos.caos);
      }
      if (prev && prev.confianza) Object.entries(prev.confianza).forEach(([id, d]) => this.cambiarConfianza(id, -d));
      this.estado.decisiones[escena.id] = { texto: this.texto(opc.texto), efectos: opc.efectos || {}, confianza: opc.confianza || null, mision: mision.id };
      const ef = opc.efectos || {};
      const partes = [ef.vinculo ? `+${ef.vinculo} Vínculo` : "", ef.caos ? `+${ef.caos} Caos` : ""].filter(Boolean).join(" · ");
      if (partes) this.mostrarNotificacionGuardado(`La Biblioteca lo recordará: ${partes}`, 3500);
    }
    this.aplicarEfectos(opc.efectos);

    

    // Las decisiones arriesgadas nunca quitan vida: solo alteran confianza y Caos.
    // Los corazones se reservan exclusivamente para fallos reales de puzles.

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
    this.puzleActual = yaResuelto ? null : { puzle, mision, escena, pistas: 0 };

    const dif = Math.min(4, Math.max(1, puzle.dificultad || mision.dificultad || 1));
    const nombresTipo = { acertijo: "Acertijo", cifrado: "Cifrado", secuencia: "Secuencia", test: "Deducción", palabra: "Completa la palabra" };
    this.fallosPuzle = 0;
    let contenidoHTML = `
      <div class="puzle-cabecera">
        <span class="puzle-tipo-badge">${icono("pieza")} ${nombresTipo[puzle.tipo] || puzle.tipo}</span>
        <span class="puzle-dificultad" title="Dificultad ${["", "Fácil", "Media", "Difícil", "Experta"][dif]}">${"★".repeat(dif)}${"☆".repeat(4 - dif)} <small>${["", "Fácil", "Media", "Difícil", "Experta"][dif]}</small></span>
      </div>
    `;

    if (puzle.tipo === "palabra") {
      this.prepararPalabra(puzle, dif);
      contenidoHTML += `
        <p class="puzle-enunciado">${this.texto(puzle.pregunta)}</p>
        <div id="palabra-zona">${yaResuelto ? `<div class="fichas"><span class="palabra-grupo">${[...puzle.solucion].map(c => `<span class="ficha fija">${c}</span>`).join("")}</span></div>` : this.htmlPalabra()}</div>

      `;
    } else if (puzle.tipo === "acertijo") {
      contenidoHTML += `
        <p class="puzle-enunciado">${puzle.pregunta}</p>
        <div class="puzle-input-area">
          <input type="text" id="input-puzle-acertijo" class="input-pergamino" placeholder="Escribe tu respuesta..." ${yaResuelto ? 'disabled value="' + puzle.solucion + '"' : ''}>
          <button id="btn-resolver-acertijo" class="boton-dorado" ${yaResuelto ? 'disabled' : ''}>Comprobar</button>
        </div>

      `;
    } else if (puzle.tipo === "cifrado") {
      contenidoHTML += `
        <p class="puzle-enunciado">${this.texto(puzle.pregunta || "Descifra el texto y escribe el mensaje original.")}</p>
        <p class="texto-cifrado-linea">Texto cifrado: <strong class="texto-cifrado">${puzle.cifrado}</strong></p>
        <div class="puzle-input-area">
          <input type="text" id="input-puzle-cifrado" class="input-pergamino" placeholder="Palabra descifrada..." ${yaResuelto ? 'disabled value="' + puzle.solucion + '"' : ''}>
          <button id="btn-resolver-cifrado" class="boton-dorado" ${yaResuelto ? 'disabled' : ''}>Descifrar</button>
        </div>

      `;
    } else if (puzle.tipo === "secuencia") {
      contenidoHTML += `
        <p class="puzle-enunciado">${this.texto(puzle.enunciado || "Selecciona los elementos en el orden indicado por las evidencias:")}</p>
        <div class="secuencia-display" id="secuencia-display">Secuencia ingresada: [ ]</div>
        <div class="secuencia-botones" id="secuencia-botones">
          ${puzle.opcionesDisponibles.map(op => `<button class="btn-secuencia boton-dorado-sm" data-val="${op}" ${yaResuelto ? 'disabled' : ''}>${op.toUpperCase()}</button>`).join(" ")}
        </div>
        <div style="margin-top:10px;">
          <button id="btn-limpiar-secuencia" class="boton-secundario-sm" ${yaResuelto ? 'disabled' : ''}>Borrar Secuencia</button>
          <button id="btn-comprobar-secuencia" class="boton-dorado-sm" ${yaResuelto ? 'disabled' : ''}>Verificar Secuencia</button>
        </div>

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
      this.sonido("exito");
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
      this.puzleActual = null;
      fb.className = "puzle-feedback exito";
      fb.textContent = "¡Resolución Brillante! Has descifrado el mecanismo del Anexo (+5 Conocimiento).";
      
      const clavePuzle = `puzle_m${mision.id}_${escena.id}`;
      if (!this.estado.puzlesResueltos.includes(clavePuzle)) {
        this.estado.puzlesResueltos.push(clavePuzle);
        this.modificarConocimiento(5);
      }

      this.programarTemporizadorEscena(() => {
        this.estaProcesandoPuzle = false;
        this.mostrarOpcionesTrasPuzle(mision, escena);
      }, 1200);

    } else {
      this.fallosPuzle = (this.fallosPuzle || 0) + 1;
      fb.className = "puzle-feedback error";
      fb.textContent = "Respuesta incorrecta: el mecanismo reacciona y pierdes un corazón. La prueba sigue abierta; puedes pedir orientación por radio y volver a intentarlo.";
      this.sonido("fallo");
      this.estado.equipoSeleccionado.forEach(id => this.cambiarConfianza(id, -1));
      this.cambiarDestino("caos", 1);
      this.modificarCorazones(-1);

      if (this.estado.corazones <= 0) {
        this.programarTemporizadorEscena(() => {
          this.estaProcesandoPuzle = false;
          this.procesarDerrota(mision);
        }, 1200);
        return;
      }

      this.programarTemporizadorEscena(() => {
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
    // Cuatro escalones reales: cada nivel oculta más letras y añade más señuelos.
    const oculta = (i) => {
      if (dif <= 1) return i % 3 === 1;
      if (dif === 2) return i % 2 === 1;
      if (dif === 3) return i % 4 !== 0;
      return i % 5 !== 0;
    };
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
      <div class="palabra-acciones"><button class="boton-secundario-sm" id="palabra-borrar">Borrar</button></div>`;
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
      this.programarTemporizadorEscena(() => { mal.forEach(h => { P.letras[h.de].usada = false; h.v = ""; h.mal = false; }); refrescar(); }, 900);
    };
    const enlazar = () => {
      zona.querySelectorAll("[data-letra]").forEach(b => b.addEventListener("click", () => {
        const l = P.letras[+b.dataset.letra];
        const h = P.huecos.find(x => x.ok && !x.v);
        if (!h || l.usada) return;
        h.v = l.c; h.de = +b.dataset.letra; l.usada = true;
        if (P.huecos.every(x => !x.ok || x.v)) { refrescar(); this.programarTemporizadorEscena(comprobar, 250); } else refrescar();
      }));
      zona.querySelectorAll("[data-hueco]").forEach(b => b.addEventListener("click", () => {
        const h = P.huecos[+b.dataset.hueco];
        if (!h.v) return;
        P.letras[h.de].usada = false; h.v = ""; refrescar();
      }));
      const borrar = zona.querySelector("#palabra-borrar");
      if (borrar) borrar.addEventListener("click", () => { P.huecos.forEach(h => { if (h.ok) h.v = ""; }); P.letras.forEach(l => (l.usada = false)); refrescar(); });
    };
    enlazar();
  },

  mostrarOpcionesTrasPuzle(mision, escena) {
    const elContenedorOpciones = document.getElementById("escena-opciones");
    elContenedorOpciones.style.display = "flex";
    this.renderizarOpciones(this.opcionesDeEscena(escena), mision, escena);

    // La continuación no puede quedar escondida bajo el pliegue en móvil.
    // Si solo existe una salida válida, el botón la ejecuta directamente.
    const tarjeta = document.querySelector("#escena-puzle .tarjeta-puzle");
    if (!tarjeta) return;
    tarjeta.querySelector(".puzle-continuar")?.remove();
    const disponibles = [...elContenedorOpciones.querySelectorAll("button.boton-opcion:not(:disabled)")];
    if (!disponibles.length) return;
    const continuar = document.createElement("button");
    continuar.type = "button";
    continuar.className = "boton-dorado puzle-continuar";
    continuar.textContent = disponibles.length === 1 ? "Continuar" : "Ver opciones";
    continuar.setAttribute("aria-label", disponibles.length === 1 ? "Continuar a la siguiente escena" : "Mostrar las opciones para continuar");
    continuar.addEventListener("click", () => {
      if (disponibles.length === 1) disponibles[0].click();
      else {
        elContenedorOpciones.scrollIntoView({ behavior: "smooth", block: "center" });
        disponibles[0].focus({ preventScroll: true });
      }
    });
    tarjeta.appendChild(continuar);
  },

  // La única prisa del juego: siempre avisada en pantalla
  iniciarCuentaAtras(cfg, mision, antes) {
    let quedan = cfg.segundos;
    const caja = document.createElement("aside");
    caja.className = "aviso-tiempo";
    caja.setAttribute("role", "timer");
    const pintar = () => {
      const m = Math.floor(quedan / 60), sg = String(quedan % 60).padStart(2, "0");
      caja.innerHTML = `<span>${icono("reloj")} ${escHTML(cfg.aviso)}</span><strong>${m}:${sg}</strong>`;
    };
    pintar();
    antes.parentNode.insertBefore(caja, antes);
    this.mostrarNotificacionGuardado("Aviso del Telar: esta decisión tiene cuenta atrás.", 4000);
    this.cuentaAtrasId = setInterval(() => {
      quedan--;
      if (quedan <= 0) {
        this.detenerCuentaAtras();
        this.registrarHistorial("El tiempo se agotó en el corazón del Telar.");
        this.mostrarMision(mision, cfg.ir);
        return;
      }
      pintar();
    }, 1000);
  },

  detenerCuentaAtras() {
    if (this.cuentaAtrasId) { clearInterval(this.cuentaAtrasId); this.cuentaAtrasId = null; }
  },

  // Programa callbacks vinculados a la escena actual. Al navegar, todos se invalidan.
  programarTemporizadorEscena(callback, demora) {
    const token = this.tokenEscena;
    const id = setTimeout(() => {
      this.temporizadoresPendientes = this.temporizadoresPendientes.filter(x => x !== id);
      if (token !== this.tokenEscena) return;
      callback();
    }, demora);
    this.temporizadoresPendientes.push(id);
    return id;
  },

  detenerTemporizadores() {
    // Invalida también callbacks que ya estuvieran encolados por el navegador.
    this.tokenEscena++;
    this.temporizadoresPendientes.forEach(id => clearTimeout(id));
    this.temporizadoresPendientes = [];
    this.detenerCuentaAtras();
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
    this.cambiarDestino("caos", 2);
    this.estado.corazones = this.estado.corazonesMax;
    this.mostrarNotificacionGuardado("Sin corazones: Jenkins os ha evacuado al Anexo por la Puerta. El Caos crece. Puedes reintentarlo.", 6000);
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
    this.pilaAtras = [];
    this.actualizarBotonAtras();
    this.sonido("victoria");
    if (escena.final) {
      this.mostrarFinal(escena.final);
      return;
    }
    this.guardarPartida();
    const cm = this.estado.confianzaMision[mision.id] || {};
    const resumen = Object.entries(cm).filter(([, d]) => d).map(([id, d]) => `<li><b>${escHTML(DATOS_JUEGO.personajes[id].nombre.split(" ")[0])}</b> <span class="num ${d > 0 ? "pos" : "neg"}">${d > 0 ? "+" : ""}${d}</span> · ${escHTML(this.nivelConfianza(this.estado.confianza[id]))}</li>`).join("");

    const contenedorOpciones = document.getElementById("escena-opciones");
    contenedorOpciones.innerHTML = `
      <div class="mision-completada-banner">
        <div class="sello-victoria">${icono("sello")}</div>
        <h3>Misión completada y artefacto asegurado</h3>
        <p>${escHTML(mision.relato ? "Flynn cierra el libro: 'Y así fue'. La reliquia ya descansa en la Biblioteca." : this.texto("{nombre}, has asegurado la reliquia en el Anexo y protegido al mundo de la magia desatada."))}</p>
        ${resumen ? `<div class="resumen-confianza"><h4>Cómo ha cambiado la confianza en ti</h4><ul>${resumen}</ul></div>` : ""}
        <p class="nota-exportar">${icono("descarga")} Recuerda exportar tu partida si quieres conservarla.</p>
        <button id="btn-volver-anexo-victoria" class="boton-dorado">Regresar al Anexo Central</button>
      </div>
    `;
    document.getElementById("btn-volver-anexo-victoria").addEventListener("click", () => {
      this.irAlAnexo();
    });
  },

  mostrarFinal(idFinal) {
    const F = DATOS_JUEGO.finales[idFinal];
    this.musica("final");
    const nuevo = !this.estado.finalesVistos.includes(idFinal);
    if (nuevo) this.estado.finalesVistos.push(idFinal);
    this.registrarHistorial(`Final descubierto: ${F.titulo}`);
    this.guardarPartida();
    const oc = this.oc();
    const extraOC = idFinal === "oc" && oc && DATOS_JUEGO.finalesOC[oc.origen] ? `<p class="final-epilogo">${escHTML(this.texto(DATOS_JUEGO.finalesOC[oc.origen]))}</p>` : "";
    const total = Object.keys(DATOS_JUEGO.finales).length;
    const tono = ["oc", "caos"].includes(idFinal) ? "final-sombrio" : idFinal === "flynn" || idFinal === "despedida" ? "final-agridulce" : "final-luminoso";
    const contenedor = document.getElementById("escena-opciones");
    contenedor.style.display = "flex";
    contenedor.innerHTML = `
      <div class="mision-completada-banner final-banner ${tono}">
        <div class="sello-victoria">${icono(F.icono || "sello")}</div>
        <span class="final-contador">Final ${this.estado.finalesVistos.length} de ${total} descubiertos${nuevo ? " · ¡nuevo!" : ""}</span>
        <h3>${escHTML(F.titulo)}</h3>
        ${extraOC}
        <p>${escHTML(F.resumen)} En la Bitácora del Destino puedes ver qué otros caminos quedan por abrir.</p>
        <div class="final-acciones">
          <button id="btn-rejugar-final" class="boton-secundario">${icono("vela")} Volver a vivir la última crónica</button>
          <button id="btn-volver-anexo-victoria" class="boton-dorado">Regresar al Anexo</button>
        </div>
      </div>
    `;
    document.getElementById("btn-volver-anexo-victoria").addEventListener("click", () => this.irAlAnexo());
    document.getElementById("btn-rejugar-final").addEventListener("click", () => {
      const m = DATOS_JUEGO.misiones[DATOS_JUEGO.misiones.length - 1];
      this.mostrarMision(m, "ceremonia_vinculo");
    });
  },

  renderizarDestino() {
    const panel = document.getElementById("panel-destino");
    if (!panel) return;
    const d = this.estado.destino;
    const barra = (nombre, valor, clase, ico) => `
      <div class="medidor ${clase}">
        <span class="medidor-nombre">${icono(ico)} ${nombre}</span>
        <span class="medidor-barra" role="meter" aria-valuemin="0" aria-valuemax="10" aria-valuenow="${valor}" aria-label="${nombre}"><span style="width:${valor * 10}%"></span></span>
        <span class="medidor-num num">${valor}/10</span>
      </div>`;
    const postura = d.compasion ? "Fuiste compasiva con Nicole".replace("compasiva", this.texto("[compasivo|compasiva]")) : d.firmeza ? "Plantaste cara a Nicole" : "Aún no has juzgado a Nicole";
    const finales = Object.entries(DATOS_JUEGO.finales).map(([id, F]) => {
      const visto = this.estado.finalesVistos.includes(id);
      return `<li class="final-ficha ${visto ? "vista" : "oculta-final"}">
        <span class="final-ficha-icono">${icono(visto ? F.icono : "candado")}</span>
        <span><strong>${visto ? escHTML(F.titulo) : "Final sin descubrir"}</strong><br><small>${escHTML(visto ? F.resumen : "Pista: " + F.como)}</small></span>
      </li>`;
    }).join("");
    const decis = Object.entries(this.estado.decisiones || {}).sort((a, b) => a[1].mision - b[1].mision).map(([, x]) => {
      const ef = x.efectos || {};
      const marca = ef.caos ? `<small class="riesgo">+${ef.caos} Caos</small>` : `<small>+${ef.vinculo || 0} Vínculo</small>`;
      return `<li class="final-ficha vista"><span class="final-ficha-icono">${icono(ef.caos ? "serpiente" : "equipo")}</span><span><strong>Crónica ${x.mision}</strong><br>${escHTML(x.texto)}<br>${marca}</span></li>`;
    }).join("");
    panel.innerHTML = `
      <div class="medidores">
        ${barra("Vínculo", d.vinculo, "medidor-vinculo", "equipo")}
        ${barra("Caos", d.caos, "medidor-caos", "serpiente")}
        <p class="postura-nicole">${icono("pergamino")} ${escHTML(postura)}</p>
      </div>
      <h4 class="subtitulo-bitacora">Decisiones que pesan</h4>
      <ul class="galeria-finales">${decis || '<li class="final-ficha oculta-final"><span><small>Todavía no has tomado ninguna. Llegan al final de cada crónica.</small></span></li>'}</ul>
      <h4 class="subtitulo-bitacora">Finales (${this.estado.finalesVistos.length}/${Object.keys(DATOS_JUEGO.finales).length})</h4>
      <ul class="galeria-finales">${finales}</ul>`;
  },

  // ==========================================
  // LA RADIO DEL ANEXO
  // ==========================================
  abrirRadio(abrir) {
    const panel = document.getElementById("panel-radio");
    const btn = document.getElementById("btn-radio");
    if (!panel) return;
    const mostrar = abrir === undefined ? panel.hidden : abrir;
    panel.hidden = !mostrar;
    btn.setAttribute("aria-expanded", String(mostrar));
    if (mostrar) this.renderizarVocesRadio();
  },

  renderizarVocesRadio() {
    const cont = document.getElementById("radio-voces");
    cont.innerHTML = Object.entries(DATOS_JUEGO.radio).map(([id, v]) => {
      const p = DATOS_JUEGO.personajes[id];
      const img = p && p.imagen ? `<img src="${p.imagen}" alt="" loading="lazy">` : icono("persona");
      return `<button class="voz-radio" data-voz="${id}">${img}<span>${escHTML(v.nombre)}</span></button>`;
    }).join("");
    cont.querySelectorAll("[data-voz]").forEach(b => b.addEventListener("click", () => this.pedirAyuda(b.dataset.voz)));
  },

  mensajeRadio(id, texto) {
    const v = DATOS_JUEGO.radio[id];
    const caja = document.getElementById("radio-mensajes");
    const linea = document.createElement("p");
    linea.className = "radio-linea";
    linea.innerHTML = `<strong>${escHTML(v.nombre)}:</strong> ${escHTML(this.texto(texto))}`;
    caja.appendChild(linea);
    while (caja.children.length > 6) caja.removeChild(caja.firstChild);
    caja.scrollTop = caja.scrollHeight;
    this.sonarChispa();
  },

  pedirAyuda(id, automatica) {
    const v = DATOS_JUEGO.radio[id];
    this.ultimaVoz = id;
    if (!automatica) { this.sonido("radio"); this.inicioEscena = Date.now(); }
    const clave = `${this.estado.misionActual}_${this.estado.escenaActual}_${id}`;
    if (!automatica && this.estado.misionActual !== null && !(this.radioUsada || (this.radioUsada = {}))[clave]) { this.radioUsada[clave] = true; this.cambiarConfianza(id, 1); }
    const base = v.estilo[Math.floor(Math.random() * v.estilo.length)];
    const estilo = automatica ? `Llevas un rato en el mismo sitio, así que te llamo yo. ${base}` : base;
    const enMision = document.getElementById("pantalla-mision").classList.contains("activa");
    if (!enMision) {
      const siguiente = DATOS_JUEGO.misiones.find(m => !this.estado.misionesCompletadas.includes(m.id));
      this.mensajeRadio(id, siguiente
        ? `${v.saludo} ${estilo} el siguiente tomo es "${siguiente.titulo}". Elige compañeros con talentos distintos: cuantas más habilidades, más caminos se abren y más crece el Vínculo.`
        : `${v.saludo} Has cerrado las siete crónicas. Mira la Bitácora del Destino: quedan finales por descubrir.`);
      return;
    }
    const P = this.puzleActual;
    if (P && document.getElementById("escena-puzle").style.display !== "none") {
      this.mensajeRadio(id, `${estilo} ${this.pistaPuzle(P)}`);
      return;
    }
    // Sin puzle: aconseja la mejor decisión disponible
    const botones = [...document.querySelectorAll("#escena-opciones .boton-opcion")];
    const mision = DATOS_JUEGO.misiones.find(m => m.id === this.estado.misionActual);
    const escena = mision && mision.escenas[this.estado.escenaActual];
    const opciones = this.opcionesDeEscena(escena);
    if (!botones.length || !opciones.length) {
      this.mensajeRadio(id, `${v.saludo} Aquí ya está todo hecho. Vuelve al Anexo cuando quieras.`);
      return;
    }
    const disponibles = opciones.filter(o => !this.motivoReq(o.req) && (!o.nec || this.equipoTieneHabilidad(o.nec)));
    const sinCoste = disponibles.filter(o => !o.coste);
    if (sinCoste.length) {
      this.mensajeRadio(id, `${estilo} revisa qué opción aprovecha mejor las habilidades de tu equipo y qué consecuencias puede tener más adelante. No te precipites: las decisiones también cuentan.`);
    } else if (disponibles.length) {
      this.mensajeRadio(id, `${estilo} todas las salidas disponibles tienen un coste. Comprueba tus recursos y las consecuencias antes de decidir.`);
    } else {
      this.mensajeRadio(id, `${estilo} no parece que este equipo tenga ahora la habilidad necesaria. Quizá convenga volver al Anexo y reorganizarlo.`);
    }
  },

  pistaPuzle(P) {
    const { puzle } = P;
    P.pistas = (P.pistas || 0) + 1;
    // La radio orienta sin marcar opciones, introducir letras ni revelar la solución.
    if (P.pistas === 1 && puzle.pista) return this.texto(puzle.pista);
    if (puzle.tipo === "palabra") {
      return "Lee otra vez el enunciado y observa los huecos y las letras disponibles. Busca primero la palabra que encaje con el contexto; no hace falta colocar letras al azar.";
    }
    if (puzle.tipo === "secuencia") {
      return "Compara los elementos y busca qué regla determina el orden. Revisa si hay una relación histórica, simbólica o lógica entre ellos antes de introducir el siguiente.";
    }
    if (puzle.tipo === "test") {
      return "Vuelve a leer exactamente qué pregunta el expediente. Contrasta cada opción con los datos que ya has encontrado y descarta las que contradigan las pruebas.";
    }
    if (puzle.tipo === "cifrado") {
      return "No confundas el texto cifrado con la clave. Comprueba qué transformación se ha aplicado y trabaja letra por letra antes de escribir el resultado.";
    }
    return "Separa los datos del enunciado, identifica qué relación tienen y comprueba qué interpretación encaja con todas las pruebas. No te quedes con la primera asociación.";
  },


  // ==========================================
  // MÚSICA Y SONIDO (WebAudio, compuesto en tiempo real, sin archivos)
  // ==========================================
  alternarSonido() {
    this.estado.sonido = !this.estado.sonido;
    this.aplicarSonido();
    if (this.estado.sonido) this.sonido("chispa");
  },

  prepararAudio() {
    if (this.audio) return this.audio;
    const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    const ctx = new AC();
    const comp = ctx.createDynamicsCompressor();
    comp.connect(ctx.destination);
    const maestro = ctx.createGain(); maestro.gain.value = 0; maestro.connect(comp);
    const bus = ctx.createGain(); bus.gain.value = 0.55; bus.connect(maestro);   // música
    const fx = ctx.createGain(); fx.gain.value = 0.9; fx.connect(maestro);       // efectos
    // Reverb sencilla: ecos cortos filtrados, como una sala de piedra
    const eco = ctx.createDelay(1); eco.delayTime.value = 0.23;
    const realim = ctx.createGain(); realim.gain.value = 0.32;
    const filtroEco = ctx.createBiquadFilter(); filtroEco.type = "lowpass"; filtroEco.frequency.value = 2200;
    eco.connect(filtroEco); filtroEco.connect(realim); realim.connect(eco); filtroEco.connect(maestro);
    const envioEco = ctx.createGain(); envioEco.gain.value = 0.35; envioEco.connect(eco);
    bus.connect(envioEco);
    // Ruido para pasos de página, puertas y radio
    const buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.audio = { ctx, maestro, bus, fx, envioEco, ruido: buf };
    return this.audio;
  },

  prepararMusicaWeb() {
    if (this.musicaWeb) return this.musicaWeb;
    if (typeof document === "undefined") return null;
    let el = document.getElementById("musica-web");
    if (!el && typeof Audio !== "undefined") {
      el = new Audio("Intro-web.mp3");
    }
    if (!el) return null;
    el.loop = true;
    el.volume = this.volumenMusicaActual();
    el.addEventListener("error", () => {
      this.musicaWebFallida = true;

    });
    if (!this.vigilanteVisibilidadAudio) {
      this.vigilanteVisibilidadAudio = () => {
        if (!this.musicaWeb || !this.estado || !this.estado.sonido) return;
        if (document.hidden) this.musicaWeb.pause();
        else this.musicaWeb.play().catch(() => {});
      };
      document.addEventListener("visibilitychange", this.vigilanteVisibilidadAudio);
    }
    this.musicaWeb = el;
    return el;
  },

  aplicarSonido() {
    const btn = document.getElementById("btn-sonido");
    const on = Boolean(this.estado && this.estado.sonido);
    if (btn) {
      btn.setAttribute("aria-pressed", String(on));
      btn.setAttribute("aria-label", on ? "Silenciar música y sonido" : "Activar música y sonido");
      btn.innerHTML = `<svg class="ico" aria-hidden="true"><use href="#i-${on ? "musica" : "silencio"}"/></svg>`;
    }
    const portalAudio = document.getElementById("btn-portal-sonido");
    const A = this.prepararAudio();
    const M = this.prepararMusicaWeb();
    const actualizarBotonPortal = reproduciendo => {
      if (!portalAudio) return;
      portalAudio.setAttribute("aria-pressed", String(Boolean(reproduciendo)));
      portalAudio.setAttribute("aria-label", reproduciendo ? "Silenciar música ambiental" : "Activar música ambiental");
      portalAudio.textContent = reproduciendo ? "♫ MÚSICA ACTIVADA" : "♪ ACTIVAR MÚSICA";
    };
    actualizarBotonPortal(Boolean(on && M && !M.paused));
    if (on) {
      if (A) {
        A.ctx.resume();
        A.maestro.gain.setTargetAtTime(0.9, A.ctx.currentTime, 0.6);
      }
      if (M && !this.musicaWebFallida) {
        M.play().then(() => actualizarBotonPortal(true)).catch(() => actualizarBotonPortal(false));
      }
      if (this.estado.misionActual !== null) {
        const m = this.misionEnCurso();
        const e = m && m.escenas[this.estado.escenaActual];
        this.cambiarAmbienteMision(m && e ? this.ambienteParaEscena(m, e) : this.estado.misionActual);
      } else this.cambiarAmbienteMision("annex");
    } else {
      if (M) M.pause();
      actualizarBotonPortal(false);
      this.detenerAmbienteMision();
      if (A) A.maestro.gain.setTargetAtTime(0, A.ctx.currentTime, 0.2);
    }
  },

  volumenMusicaActual() {
    const ambiente = this.ambiente || "anexo";
    const idMision = this.misionAudio;
    if (ambiente === "anexo") return 0.42;
    if (ambiente === "intro") return 0.32;
    if (ambiente === "relato") return 0.24;
    if (ambiente === "final") return 0.2;
    return ({ 4: 0.22, 5: 0.17, 6: 0.16, 7: 0.2 }[idMision] || 0.18);
  },

  musica(ambiente, idMision) {
    const ambientesValidos = ["intro", "anexo", "mision", "relato", "final"];
    if (!ambientesValidos.includes(ambiente)) return;
    this.ambiente = ambiente;
    this.misionAudio = idMision || null;
    // Solo hay una pista musical en el repositorio. Se usa como tema del
    // Anexo y se atenúa en las misiones, sin inventar bandas sonoras.
    if (this.musicaWeb) this.musicaWeb.volume = this.volumenMusicaActual();
  },

  ruidoFx(t, dur, tipoFiltro, desde, hasta, vol) {
    const A = this.audio;
    const src = A.ctx.createBufferSource(); src.buffer = A.ruido;
    const f = A.ctx.createBiquadFilter(); f.type = tipoFiltro; f.Q.value = 1.2;
    f.frequency.setValueAtTime(desde, t); f.frequency.exponentialRampToValueAtTime(hasta, t + dur);
    const g = A.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(A.fx);
    src.start(t, Math.random()); src.stop(t + dur + 0.05);
  },

  reproducirFxArchivo(tipo) {
    if (!this.estado || !this.estado.sonido || typeof Audio === "undefined") return;
    const archivos = {
      clic: "audio/efectos/clic.wav",
      tecla: "audio/efectos/tecla.wav",
      pagina: "audio/efectos/pagina-pasar.wav",
      libro: "audio/efectos/libro-abrir.wav",
      correr: "audio/efectos/pasos-correr.wav",
      puerta: "audio/efectos/puerta-madera.wav",
      templo: "audio/efectos/templo-piedra.wav",
      mecanismo: "audio/efectos/mecanismo-antiguo.wav",
      exito: "audio/efectos/exito.wav",
      victoria: "audio/efectos/victoria.wav",
      fallo: "audio/efectos/fallo.wav",
      radio: "audio/efectos/radio-estatica.wav",
      "radio-conectar": "audio/efectos/radio-conectar.wav",
      magia: "audio/efectos/magia.wav",
      chispa: "audio/efectos/magia.wav"
    };
    const ruta = archivos[tipo];
    if (!ruta) return;
    const audio = new Audio(ruta);
    audio.volume = ({ clic: 0.22, tecla: 0.16, radio: 0.28, "radio-conectar": 0.34 })[tipo] || 0.52;
    audio.play().catch(() => {});
  },

  sonido(tipo) {
    // Efectos grabados/generados como recursos WAV independientes; nada de pitidos sintéticos.
    this.reproducirFxArchivo(tipo);
  },

  ambienteParaMision(id) {
    if (typeof id === "string") return id;
    return ({ 1: "jungle", 2: "mine", 3: "crypt", 4: "castle", 5: "storm", 6: "egypt", 7: "loom" })[id] || "annex";
  },

  ambienteParaEscena(mision, escena) {
    const texto = `${escena?.titulo || ""} ${escena?.texto || ""}`.toLowerCase();
    const imagen = String(escena?.imagen || mision?.imagenFondo || "").toLowerCase();
    if (mision.id === 1 && /templo|puerta sagrada|cripta/.test(texto)) return "temple";
    const porImagen = [
      [/m1-amazonas/, "jungle"],
      [/m1-himalaya/, "storm"],
      [/m1-biblioteca/, "annex"],
      [/m2-paquete/, "interior"],
      [/m2-persecucion/, "ciudad"],
      [/m2-(puerta|minas)/, "mine"],
      [/m3-nueva-orleans/, "ciudad"],
      [/m3-(profesor|cripta)/, "crypt"],
      [/m4-(hospital|camara|casa)/, "interior"],
      [/m4-bar|m4-torre-londres/, "ciudad"],
      [/m4-circulo-piedras|m4-arbol/, "bosque"],
      [/m4-tunel|m4-laberinto/, "cueva"],
      [/m4-anexo/, "annex"],
      [/m5-cueva/, "cueva"],
      [/m5-tormenta|m5-final/, "storm"],
      [/m5-(libros|contrato|videojuego|moriarty)/, "interior"],
      [/m6-egipto|m6-final/, "egypt"],
      [/m6-agencia/, "interior"],
      [/m6-mar/, "mar"],
      [/m6-anexo/, "annex"],
      [/m7-casino|m7-cine/, "multitud"],
      [/m7-recuerdos|m7-final/, "loom"],
      [/m7-biblioteca|m7-anexo/, "annex"]
    ];
    const coincidencia = porImagen.find(([patron]) => patron.test(imagen));
    if (coincidencia) return coincidencia[1];

    const reglasTexto = [
      [/himalaya|tibet|tíbet|hielo|tormenta|tempestad/, "storm"],
      [/mar|oceano|océano|naufragio|barca|barco|puerto|muelle|río|rio/, "mar"],
      [/bosque|selva|jungla|henge|árbol|arbol|vegetación|vegetacion/, "bosque"],
      [/cripta|cementerio|catacumba|tumba|mausoleo|vampiro/, "crypt"],
      [/mina|galería|galeria|túnel|tunel|cueva|caverna|abismo|subterráneo|subterraneo/, mision.id === 2 ? "mine" : "cueva"],
      [/templo|santuario|pirámide|piramide|altar/, mision.id === 6 ? "egypt" : "temple"],
      [/castillo|camelot|caballero|corte/, "castle"],
      [/hospital|laboratorio|archivo|camerino|salón|salon|biblioteca|observatorio/, "interior"],
      [/ciudad|calle|barrio|ginebra|londres|alejandría|alejandria|casablanca|mercado/, "ciudad"],
      [/teatro|multitud|público|publico|concierto|aplausos|plaza/, "multitud"],
      [/fuego|lava|volcán|volcan|explosión|explosion|forja|horno/, "fuego"]
    ];
    const regla = reglasTexto.find(([patron]) => patron.test(texto));
    return regla ? regla[1] : this.ambienteParaMision(mision.id);
  },

  cambiarAmbienteMision(id) {
    if (!this.estado || !this.estado.sonido || typeof Audio === "undefined") return;
    const nombre = this.ambienteParaMision(id);
    if (this.ambienteMisionNombre === nombre && this.audioAmbienteMision && !this.audioAmbienteMision.paused) return;
    this.detenerAmbienteMision();
    const audio = new Audio(`audio/ambientes/${nombre}.wav`);
    audio.loop = true;
    audio.volume = 0.2;
    this.audioAmbienteMision = audio;
    this.ambienteMisionNombre = nombre;
    audio.play().catch(() => {});
  },

  detenerAmbienteMision() {
    if (this.audioAmbienteMision) {
      this.audioAmbienteMision.pause();
      this.audioAmbienteMision.currentTime = 0;
      this.audioAmbienteMision = null;
    }
    this.ambienteMisionNombre = null;
  },

  sonarChispa() { this.sonido("chispa"); },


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
  renderizarSalaBiblioteca3D() {
    const contenedor = document.getElementById("estanteria-misiones");
    if (!contenedor) return;
    const sala = document.createElement("section");
    sala.className = "biblioteca-sala-3d";
    sala.setAttribute("aria-label", "Vista tridimensional de la Biblioteca");
    sala.innerHTML = `
      <div class="sala-3d-cabecera">
        <div>
          <span class="estanteria-kicker">EL ANEXO · SALA DE COLECCIONES</span>
          <h4>La Biblioteca</h4>
          <p>Explora los lomos de las crónicas y abre el volumen que buscas.</p>
        </div>
        <div class="sala-3d-controles" aria-label="Controles de perspectiva">
          <button type="button" data-giro="-1" aria-label="Girar la sala a la izquierda">‹</button>
          <button type="button" data-restablecer aria-label="Restablecer perspectiva">Vista frontal</button>
          <button type="button" data-giro="1" aria-label="Girar la sala a la derecha">›</button>
        </div>
      </div>
      <div class="sala-3d-ventana">
        <div class="sala-3d-escena">
          <div class="sala-3d-pared sala-3d-pared-fondo"></div>
          <div class="sala-3d-pared sala-3d-pared-izquierda"></div>
          <div class="sala-3d-pared sala-3d-pared-derecha"></div>
          <div class="sala-3d-techo"></div>
          <div class="sala-3d-suelo"></div>
          <div class="sala-3d-arco sala-3d-arco-izquierdo"></div>
          <div class="sala-3d-arco sala-3d-arco-derecho"></div>
          <div class="sala-3d-lampara" aria-hidden="true"><span></span></div>
          <div class="sala-3d-estanteria sala-3d-estanteria-superior">
            <div class="sala-3d-letrero">ARCHIVO CINEMATOGRÁFICO</div>
            <div class="sala-3d-libros" data-coleccion="peliculas"></div>
          </div>
          <div class="sala-3d-estanteria sala-3d-estanteria-inferior">
            <div class="sala-3d-letrero">CRÓNICAS DE LAS CUATRO TEMPORADAS</div>
            <div class="sala-3d-libros" data-coleccion="temporadas"></div>
          </div>
        </div>
      </div>
      <p class="sala-3d-ayuda">Usa las flechas para girar la perspectiva. Selecciona un libro para abrir su ficha o campaña.</p>
    `;
    const ventana = sala.querySelector(".sala-3d-ventana");
    const escena = sala.querySelector(".sala-3d-escena");
    let giro = 0;
    const aplicarGiro = () => { escena.style.setProperty("--sala-giro", giro + "deg"); };
    sala.querySelectorAll("[data-giro]").forEach(boton => boton.addEventListener("click", () => {
      giro = Math.max(-14, Math.min(14, giro + Number(boton.dataset.giro) * 7));
      aplicarGiro();
    }));
    sala.querySelector("[data-restablecer]").addEventListener("click", () => { giro = 0; aplicarGiro(); });

    const colecciones = [
      { tipo:"peliculas", ids:[1,2,3], etiqueta:"Película" },
      { tipo:"temporadas", ids:[4,5,6,7], etiqueta:"Temporada" }
    ];
    colecciones.forEach(coleccion => {
      const estante = sala.querySelector('[data-coleccion="' + coleccion.tipo + '"]');
      coleccion.ids.forEach((id,index) => {
        const mision = DATOS_JUEGO.misiones.find(m => m.id === id);
        if (!mision) return;
        const desbloqueada = id === 1 || this.estado.misionesCompletadas.includes(id - 1) || this.estado.misionesCompletadas.includes(id);
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "sala-3d-libro " + (desbloqueada ? "" : "sellado");
        boton.disabled = !desbloqueada;
        boton.dataset.mision = String(id);
        boton.style.setProperty("--libro-orden", String(index));
        boton.innerHTML = `
          <span class="sala-3d-libro-banda">${coleccion.etiqueta} ${index + 1}</span>
          <span class="sala-3d-libro-titulo">${escHTML(mision.titulo.replace(/^(Relato \d+:|Misión \d+:)\s*/, ""))}</span>
          <span class="sala-3d-libro-sello" aria-hidden="true">${desbloqueada ? "✦" : "✧"}</span>
        `;
        boton.setAttribute("aria-label", (desbloqueada ? "Abrir " : "Bloqueado: ") + coleccion.etiqueta + " " + (index + 1) + ", " + mision.titulo);
        boton.addEventListener("click", () => {
          const destino = document.querySelector("#tomo-mision-" + id + " .boton-tapa-libro");
          if (destino && !destino.disabled) {
            destino.scrollIntoView({behavior:"smooth",block:"center"});
            destino.click();
          }
        });
        estante.appendChild(boton);
      });
    });

    // Arrastre suave de la perspectiva: solo se inicia desde el fondo de la sala.
    let inicioX = null;
    ventana.addEventListener("pointerdown", event => {
      if (event.target.closest("button")) return;
      inicioX = event.clientX;
      ventana.setPointerCapture(event.pointerId);
    });
    ventana.addEventListener("pointerup", event => {
      if (inicioX === null) return;
      const delta = event.clientX - inicioX;
      inicioX = null;
      giro = Math.max(-14, Math.min(14, giro + delta * .045));
      aplicarGiro();
    });
    contenedor.appendChild(sala);
  },

  renderizarEstanteriaMisiones() {
    const contenedor = document.getElementById("estanteria-misiones");
    if (!contenedor) return;
    contenedor.innerHTML = "";
    this.renderizarSalaBiblioteca3D();

    // La Biblioteca separa la colección cinematográfica de las cuatro temporadas.
    // Cada tomo conserva su campaña y sus escenas jugables existentes.
    const colecciones = [
      { id: "peliculas", titulo: "Archivo cinematográfico", subtitulo: "Los tres relatos que abrieron el camino de la Biblioteca.", ids: [1, 2, 3], etiqueta: "Película" },
      { id: "temporadas", titulo: "Crónicas de la serie", subtitulo: "Los cuatro volúmenes correspondientes a las temporadas.", ids: [4, 5, 6, 7], etiqueta: "Temporada" }
    ];

    colecciones.forEach(coleccion => {
      const seccion = document.createElement("section");
      seccion.className = "estanteria-coleccion estanteria-" + coleccion.id;
      seccion.innerHTML = `
        <header class="estanteria-cabecera">
          <span class="estanteria-kicker">CATÁLOGO DEL ANEXO · ${coleccion.id === "peliculas" ? "COLECCIÓN I" : "COLECCIÓN II"}</span>
          <h4>${coleccion.titulo}</h4>
          <p>${coleccion.subtitulo}</p>
        </header>
        <div class="estanteria-fila" role="list"></div>
      `;
      const fila = seccion.querySelector(".estanteria-fila");

      coleccion.ids.forEach((id, index) => {
        const mision = DATOS_JUEGO.misiones.find(m => m.id === id);
        if (!mision) return;
        const estaCompletada = this.estado.misionesCompletadas.includes(mision.id);
        const anteriorCompletada = mision.id === 1 || this.estado.misionesCompletadas.includes(mision.id - 1);
        const estaDesbloqueada = anteriorCompletada || estaCompletada;
        const libro = document.createElement("article");
        libro.id = "tomo-mision-" + mision.id;
        libro.className = `tomo-mision ${estaCompletada ? "completada" : ""} ${!estaDesbloqueada ? "bloqueada" : ""}`;
        libro.setAttribute("role", "listitem");
        const numero = coleccion.id === "peliculas" ? index + 1 : index + 1;
        const tipo = coleccion.etiqueta + " " + numero;
        const escenas = Object.keys(mision.escenas || {}).length;

        libro.innerHTML = `
          <button class="lomo-libro boton-tapa-libro" type="button" aria-label="Consultar ${escHTML(tipo)}: ${escHTML(mision.titulo)}" ${!estaDesbloqueada ? "disabled" : ""}>
            <span class="numero-tomo">${tipo}</span>
            <span class="titulo-tomo">${escHTML(mision.titulo.replace(/^(Relato \d+:|Misión \d+:)\s*/, ""))}</span>
            <span class="icono-estado">${estaCompletada ? icono("hecho") + " Descubierto" : (estaDesbloqueada ? icono("libro") + " Disponible" : icono("candado") + " Sellado")}</span>
            <span class="adorno-lomo" aria-hidden="true">✦</span>
          </button>
          <div class="detalle-libro">
            <p class="subtitulo-libro">${escHTML(mision.subtitulo || "")}</p>
            <p class="origen-libro">${coleccion.id === "peliculas" ? "Película · relato de Flynn" : "Temporada " + numero} · ${escenas} escenas jugables</p>
            ${coleccion.id === "peliculas" ? '<button class="boton-ficha-pelicula" type="button">Consultar archivo cinematográfico</button>' : ""}
            <button class="boton-abrir-mision boton-dorado" type="button" ${!estaDesbloqueada ? "disabled" : ""}>
              ${estaCompletada ? "Volver a explorar" : "Abrir este tomo"}
            </button>
          </div>
        `;

        const abrir = () => {
          if (!estaDesbloqueada) return;
          if (!this.oc()) { this.mostrarCreadorOC(true); return; }
          this.sonido("libro");
          this.mostrarPreparacion(mision);
        };
        libro.querySelector(".boton-tapa-libro").addEventListener("click", abrir);
        libro.querySelector(".boton-abrir-mision").addEventListener("click", abrir);
        const botonFicha = libro.querySelector(".boton-ficha-pelicula");
        if (botonFicha) {
          const ficha = (DATOS_JUEGO.archivoPeliculas || []).find(p => p.misionId === mision.id);
          botonFicha.addEventListener("click", () => this.mostrarFichaPelicula(ficha));
        }
        fila.appendChild(libro);
      });
      contenedor.appendChild(seccion);
    });

    // Índice físico de los 42 episodios: cada temporada se despliega como una balda propia.
    const temporadas = [1, 2, 3, 4];
    const archivoEpisodios = document.createElement("section");
    archivoEpisodios.className = "archivo-episodios";
    archivoEpisodios.innerHTML = `
      <header class="estanteria-cabecera">
        <span class="estanteria-kicker">ÍNDICE DE LA SERIE · 42 REGISTROS</span>
        <h4>Los volúmenes de las cuatro temporadas</h4>
        <p>Cada episodio ocupa su propio libro. Los títulos originales se conservan para evitar traducciones inventadas.</p>
      </header>
    `;

    temporadas.forEach(numeroTemporada => {
      const episodios = (DATOS_JUEGO.episodiosSerie || []).filter(ep => ep.temporada === numeroTemporada);
      const volumen = document.createElement("section");
      volumen.className = "estanteria-temporada";
      const boton = document.createElement("button");
      boton.className = "tapa-temporada";
      boton.type = "button";
      boton.setAttribute("aria-expanded", "false");
      boton.innerHTML = `
        <span class="tapa-temporada-kicker">COLECCIÓN II · VOLUMEN ${numeroTemporada}</span>
        <span class="tapa-temporada-titulo">The Librarians · Temporada ${numeroTemporada}</span>
        <span class="tapa-temporada-meta">${episodios.length} episodios catalogados</span>
        <span class="tapa-temporada-accion">Abrir índice <span aria-hidden="true">⌄</span></span>
      `;
      const indice = document.createElement("div");
      indice.className = "indice-episodios";
      indice.hidden = true;
      indice.setAttribute("aria-label", "Episodios de la temporada " + numeroTemporada);
      const balda = document.createElement("div");
      balda.className = "estanteria-fila estanteria-fila-episodios";

      episodios.forEach(ep => {
        const tomo = document.createElement("article");
        tomo.className = "tomo-episodio";
        const fecha = new Date(ep.fechaEmision + "T12:00:00").toLocaleDateString("es-ES", {day:"2-digit",month:"short",year:"numeric"});
        tomo.innerHTML = `
          <button class="libro-episodio" type="button" aria-label="Abrir ficha del episodio ${ep.temporada} por ${ep.episodio}: ${escHTML(ep.tituloOriginal)}">
            <span class="libro-episodio-numero">S${String(ep.temporada).padStart(2,"0")} · E${String(ep.episodio).padStart(2,"0")}</span>
            <span class="libro-episodio-titulo">${escHTML(ep.tituloOriginal)}</span>
            <span class="libro-episodio-fecha">${fecha}</span>
            <span class="libro-episodio-simbolo" aria-hidden="true">✦</span>
          </button>
        `;
        tomo.querySelector("button").addEventListener("click", () => this.mostrarFichaEpisodio(ep));
        balda.appendChild(tomo);
      });
      indice.appendChild(balda);
      boton.addEventListener("click", () => {
        const abierto = boton.getAttribute("aria-expanded") === "true";
        boton.setAttribute("aria-expanded", String(!abierto));
        indice.hidden = abierto;
        boton.querySelector(".tapa-temporada-accion").innerHTML = abierto
          ? 'Abrir índice <span aria-hidden="true">⌄</span>'
          : 'Cerrar índice <span aria-hidden="true">⌃</span>';
        if (!abierto) this.sonido("libro");
      });
      volumen.append(boton, indice);
      archivoEpisodios.appendChild(volumen);
    });
    contenedor.appendChild(archivoEpisodios);
  },

  mostrarFichaPelicula(pelicula) {
    if (!pelicula) return;
    this.sonido("pagina");
    let dialogo = document.getElementById("dialogo-ficha-pelicula");
    if (!dialogo) {
      dialogo = document.createElement("dialog");
      dialogo.id = "dialogo-ficha-pelicula";
      dialogo.className = "dialogo-ficha-pelicula";
      document.body.appendChild(dialogo);
    }
    const renderEtiquetas = (ids, origen) => (ids || []).map(id => origen[id]).filter(Boolean)
      .map(item => `<span class="ficha-pelicula-etiqueta">${escHTML(item.nombre)}</span>`).join("")
      || '<span class="ficha-pelicula-vacio">Sin registros relacionados.</span>';
    const artefactos = renderEtiquetas(pelicula.artefactosRelacionados, DATOS_JUEGO.artefactos);
    const personajes = renderEtiquetas(pelicula.personajesRelacionados, DATOS_JUEGO.personajes);
    const antagonistas = renderEtiquetas(pelicula.antagonistasRelacionados, DATOS_JUEGO.villanos);
    dialogo.innerHTML = `
      <article class="ficha-pelicula-marco">
        <button class="cerrar-ficha-pelicula" type="button" aria-label="Cerrar ficha">×</button>
        <span class="estanteria-kicker">ARCHIVO CINEMATOGRÁFICO · ${pelicula.anio}</span>
        <h3>${escHTML(pelicula.titulo)}</h3>
        <p class="ficha-pelicula-titulo-es">${escHTML(pelicula.tituloEspanol)}</p>
        <div class="ficha-pelicula-separador" aria-hidden="true">✦</div>
        <p class="ficha-pelicula-resumen">${escHTML(pelicula.sinopsis)}</p>
        <section class="ficha-pelicula-seccion">
          <h4>Personajes</h4><div class="ficha-pelicula-etiquetas">${personajes}</div>
        </section>
        <section class="ficha-pelicula-seccion">
          <h4>Antagonistas</h4><div class="ficha-pelicula-etiquetas">${antagonistas}</div>
        </section>
        <section class="ficha-pelicula-seccion">
          <h4>Artefactos</h4><div class="ficha-pelicula-etiquetas">${artefactos}</div>
        </section>
        <section class="ficha-pelicula-seccion">
          <h4>Escenarios y lugares</h4>
          <ul class="ficha-pelicula-lugares">${(pelicula.lugares || []).map(lugar => `<li>${escHTML(lugar)}</li>`).join("")}</ul>
        </section>
        <section class="ficha-pelicula-conexion">
          <h4>Conexión con la Biblioteca</h4>
          <p>${escHTML(pelicula.conexion)}</p>
          <span>Campaña vinculada: ${pelicula.misionId} · ${escHTML((DATOS_JUEGO.misiones.find(m => m.id === pelicula.misionId) || {}).titulo || "Sin campaña")}</span>
        </section>
        <p class="ficha-pelicula-nota">Ficha de archivo cinematográfico. La campaña vinculada conserva sus propias escenas y progreso; esta ficha no desbloquea contenido por sí sola.</p>
      </article>
    `;
    const cerrar = () => dialogo.close();
    dialogo.querySelector(".cerrar-ficha-pelicula").addEventListener("click", cerrar);
    dialogo.onclick = event => { if (event.target === dialogo) cerrar(); };
    if (!dialogo.open) dialogo.showModal();
  },

  mostrarFichaEpisodio(episodio) {
    if (!episodio) return;
    this.sonido("pagina");
    const fecha = new Date(episodio.fechaEmision + "T12:00:00").toLocaleDateString("es-ES", {day:"numeric",month:"long",year:"numeric"});
    const campanaTemporada = DATOS_JUEGO.misiones.find(m => m.id === episodio.misionId);
    const lugaresRelacionados = (DATOS_JUEGO.lugaresTemporada || []).filter(lugar =>
      (lugar.episodiosRelacionados || []).includes(episodio.id));
    let dialogo = document.getElementById("dialogo-ficha-episodio");
    if (!dialogo) {
      dialogo = document.createElement("dialog");
      dialogo.id = "dialogo-ficha-episodio";
      dialogo.className = "dialogo-ficha-episodio";
      document.body.appendChild(dialogo);
    }
    dialogo.innerHTML = `
      <div class="ficha-episodio-marco">
        <button class="cerrar-ficha-episodio" type="button" aria-label="Cerrar ficha">×</button>
        <span class="estanteria-kicker">ARCHIVO DE LA BIBLIOTECA · REGISTRO S${String(episodio.temporada).padStart(2,"0")}E${String(episodio.episodio).padStart(2,"0")}</span>
        <h3>${escHTML(episodio.tituloOriginal)}</h3>
        <p class="ficha-episodio-fecha">Primera emisión: ${fecha}</p>
        <div class="ficha-episodio-separador" aria-hidden="true">✦</div>
        <p class="ficha-episodio-resumen">${escHTML(episodio.sinopsis || "Este registro todavía no contiene una sinopsis.")}</p>
        <section class="ficha-episodio-relaciones" aria-label="Personajes relacionados">
          <h4>Personajes relacionados</h4>
          <div class="ficha-episodio-etiquetas">${(episodio.personajesRelacionados || []).map(id => DATOS_JUEGO.personajes[id]).filter(Boolean).map(personaje => `<span class="ficha-episodio-etiqueta">${escHTML(personaje.nombre)}</span>`).join("") || "<span class='ficha-episodio-sin-datos'>Sin personajes indexados en este registro.</span>"}</div>
        </section>
        <section class="ficha-episodio-relaciones" aria-label="Lugares relacionados">
          <h4>Lugares relacionados</h4>
          <div class="ficha-episodio-etiquetas">${lugaresRelacionados.map(lugar => `<span class="ficha-episodio-etiqueta">${escHTML(lugar.nombre)}</span>`).join("") || "<span class='ficha-episodio-sin-datos'>Sin escenarios indexados en este registro.</span>"}</div>
        </section>
        <section class="ficha-episodio-campana">
          <h4>Volumen narrativo relacionado</h4>
          <p>${campanaTemporada ? escHTML(campanaTemporada.titulo) : "Campaña de temporada pendiente de vincular"}</p>
          <span>El episodio está indexado dentro del arco de su temporada. La campaña conserva su propio recorrido y no convierte esta ficha en una misión individual.</span>
          <button class="boton-dorado boton-episodio-campana" type="button" ${campanaTemporada ? "" : "disabled"}>Abrir campaña de temporada</button>
        </section>
        <p class="ficha-episodio-nota">Registro de catálogo de la temporada ${episodio.temporada}. Esta ficha describe el episodio de la serie; no es una aventura jugable individual. La campaña vinculada representa el arco general de temporada.</p>
        <button class="boton-dorado cerrar-ficha-episodio-final" type="button">Volver a la estantería</button>
      </div>
    `;
    const cerrar = () => { if (dialogo.open) dialogo.close(); };
    dialogo.querySelector(".cerrar-ficha-episodio").addEventListener("click", cerrar);
    dialogo.querySelector(".cerrar-ficha-episodio-final").addEventListener("click", cerrar);
    const botonCampana = dialogo.querySelector(".boton-episodio-campana");
    if (botonCampana && campanaTemporada) {
      botonCampana.addEventListener("click", () => {
        cerrar();
        const tomo = document.getElementById("tomo-mision-" + episodio.misionId);
        if (!tomo) return;
        tomo.scrollIntoView({behavior: "smooth", block: "center"});
        const botonTomo = tomo.querySelector(".boton-tapa-libro");
        if (botonTomo && !botonTomo.disabled) botonTomo.click();
        else this.mostrarNotificacionGuardado("Este volumen sigue sellado. Completa primero las campañas anteriores.", 3500);
      });
    }
    dialogo.addEventListener("click", event => { if (event.target === dialogo) cerrar(); }, {once:true});
    if (!dialogo.open) dialogo.showModal();
  },

  // ==========================================
  // ENCICLOPEDIA INTERCONECTADA DE LA BIBLIOTECA
  // ==========================================
  obtenerRegistrosEnciclopedia() {
    const registros = [];
    const porId = new Map();
    const agregar = registro => {
      registro.relaciones = registro.relaciones || [];
      registros.push(registro);
      porId.set(registro.id, registro);
      return registro;
    };
    const relacionar = (a, b) => {
      const origen = porId.get(a);
      const destino = porId.get(b);
      if (!origen || !destino || a === b) return;
      if (!origen.relaciones.includes(b)) origen.relaciones.push(b);
      if (!destino.relaciones.includes(a)) destino.relaciones.push(a);
    };

    Object.values(DATOS_JUEGO.personajes).forEach(p => agregar({
      id: "personaje:" + p.id, tipo: "personaje", clave: p.id,
      nombre: p.nombre, subtitulo: p.rol, descripcion: p.descripcion,
      imagen: p.imagen || "", relaciones: []
    }));
    Object.values(DATOS_JUEGO.artefactos).forEach(a => agregar({
      id: "artefacto:" + a.id, tipo: "artefacto", clave: a.id,
      nombre: a.nombre, subtitulo: a.origen || "Reliquia catalogada",
      descripcion: a.poder, imagen: a.imagen || "", relaciones: []
    }));
    Object.values(DATOS_JUEGO.villanos).forEach(v => agregar({
      id: "antagonista:" + v.id, tipo: "antagonista", clave: v.id,
      nombre: v.nombre, subtitulo: v.titulo || "Expediente de amenaza",
      descripcion: v.descripcion, imagen: v.imagen || "", relaciones: []
    }));

    (DATOS_JUEGO.archivoPeliculas || []).forEach(pelicula => {
      const ids = [];
      (pelicula.personajesRelacionados || []).forEach(id => ids.push("personaje:" + id));
      (pelicula.antagonistasRelacionados || []).forEach(id => ids.push("antagonista:" + id));
      (pelicula.artefactosRelacionados || []).forEach(id => ids.push("artefacto:" + id));
      (pelicula.lugares || []).forEach((nombre, indice) => {
        const id = "lugar:" + pelicula.id + ":" + indice;
        agregar({
          id, tipo: "lugar", clave: id, nombre,
          subtitulo: pelicula.tituloEspanol,
          descripcion: "Escenario registrado en el archivo cinematográfico. " + pelicula.conexion,
          imagen: "", relaciones: []
        });
        ids.push(id);
      });
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) relacionar(ids[i], ids[j]);
      }
    });

    (DATOS_JUEGO.lugaresTemporada || []).forEach(lugar => {
      const mision = DATOS_JUEGO.misiones.find(m => m.id === lugar.misionId);
      const escena = mision && mision.escenas[lugar.escenaId];
      const id = "lugar:" + lugar.id;
      agregar({
        id, tipo: "lugar", clave: lugar.id, nombre: lugar.nombre,
        subtitulo: `Temporada ${lugar.temporada} · ${mision ? mision.titulo : "Campaña de temporada"}`,
        descripcion: lugar.descripcion,
        imagen: escena && escena.imagen || "", relaciones: []
      });
      const relacionados = [];
      if (mision && mision.villano) relacionados.push("antagonista:" + mision.villano);
      if (mision && mision.artefacto) relacionados.push("artefacto:" + mision.artefacto);
      (lugar.episodiosRelacionados || []).forEach(idEpisodio => {
        const episodio = (DATOS_JUEGO.episodiosSerie || []).find(ep => ep.id === idEpisodio);
        (episodio && episodio.personajesRelacionados || []).forEach(idPersonaje => relacionados.push("personaje:" + idPersonaje));
      });
      [...new Set(relacionados)].forEach(ref => relacionar(id, ref));
    });

    (DATOS_JUEGO.episodiosSerie || []).forEach(episodio => {
      const ids = (episodio.personajesRelacionados || []).map(id => "personaje:" + id);
      for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) relacionar(ids[i], ids[j]);
      }
    });

    (DATOS_JUEGO.misiones || []).forEach(mision => {
      const relacionados = [];
      if (mision.villano) relacionados.push("antagonista:" + mision.villano);
      if (mision.artefacto) relacionados.push("artefacto:" + mision.artefacto);
      const pelicula = (DATOS_JUEGO.archivoPeliculas || []).find(p => p.misionId === mision.id);
      if (pelicula) {
        (pelicula.personajesRelacionados || []).forEach(id => relacionados.push("personaje:" + id));
        (pelicula.antagonistasRelacionados || []).forEach(id => relacionados.push("antagonista:" + id));
        (pelicula.artefactosRelacionados || []).forEach(id => relacionados.push("artefacto:" + id));
        (pelicula.lugares || []).forEach((_, indice) => relacionados.push("lugar:" + pelicula.id + ":" + indice));
      } else if (mision.id >= 4 && mision.id <= 7) {
        (DATOS_JUEGO.episodiosSerie || []).filter(ep => ep.temporada === mision.id - 3)
          .forEach(ep => (ep.personajesRelacionados || []).forEach(id => relacionados.push("personaje:" + id)));
      }
      for (let i = 0; i < relacionados.length; i++) {
        for (let j = i + 1; j < relacionados.length; j++) relacionar(relacionados[i], relacionados[j]);
      }
    });

    return registros;
  },

  sincronizarDescubrimientosBiblioteca() {
    if (!this.estado) return [];
    const antes = Array.isArray(this.estado.descubrimientosBiblioteca)
      ? this.estado.descubrimientosBiblioteca.slice() : [];
    const descubiertos = new Set(antes);
    const agregar = id => { if (id) descubiertos.add(id); };
    const protagonista = this.oc();
    const idProtagonista = protagonista && protagonista.tipo === "canon"
      ? protagonista.canonId : this.estado.personajeActivo;
    if (idProtagonista && DATOS_JUEGO.personajes[idProtagonista]) agregar("personaje:" + idProtagonista);
    (this.estado.equipoSeleccionado || []).forEach(id => agregar("personaje:" + id));
    (this.estado.artefactosObtenidos || []).forEach(id => agregar("artefacto:" + id));

    (this.estado.misionesCompletadas || []).forEach(idMision => {
      const mision = DATOS_JUEGO.misiones.find(m => m.id === idMision);
      if (!mision) return;
      if (mision.villano) agregar("antagonista:" + mision.villano);
      if (mision.artefacto) agregar("artefacto:" + mision.artefacto);
      const pelicula = (DATOS_JUEGO.archivoPeliculas || []).find(p => p.misionId === idMision);
      if (pelicula) {
        (pelicula.personajesRelacionados || []).forEach(id => agregar("personaje:" + id));
        (pelicula.antagonistasRelacionados || []).forEach(id => agregar("antagonista:" + id));
        (pelicula.artefactosRelacionados || []).forEach(id => agregar("artefacto:" + id));
        (pelicula.lugares || []).forEach((_, indice) => agregar("lugar:" + pelicula.id + ":" + indice));
      } else if (idMision >= 4 && idMision <= 7) {
        (DATOS_JUEGO.episodiosSerie || []).filter(ep => ep.temporada === idMision - 3)
          .forEach(ep => (ep.personajesRelacionados || []).forEach(id => agregar("personaje:" + id)));
      }
    });

    const escenasVisitadas = new Set(this.estado.escenasVisitadas || []);
    (DATOS_JUEGO.lugaresTemporada || []).forEach(lugar => {
      const claveEscena = `m${lugar.misionId}_${lugar.escenaId}`;
      if (escenasVisitadas.has(claveEscena)) agregar("lugar:" + lugar.id);
    });

    const despues = [...descubiertos];
    const cambio = despues.length !== antes.length;
    this.estado.descubrimientosBiblioteca = despues;
    if (cambio) this.guardarPartida();
    return despues;
  },

  renderizarEnciclopedia() {
    const contenedor = document.getElementById("enciclopedia-biblioteca");
    if (!contenedor) return;
    const registros = this.obtenerRegistrosEnciclopedia();
    const descubiertos = new Set(this.sincronizarDescubrimientosBiblioteca());
    const grupos = [
      { tipo: "personaje", titulo: "Personajes", etiqueta: "Personaje" },
      { tipo: "artefacto", titulo: "Artefactos", etiqueta: "Artefacto" },
      { tipo: "antagonista", titulo: "Antagonistas", etiqueta: "Antagonista" },
      { tipo: "lugar", titulo: "Lugares y escenarios", etiqueta: "Lugar" }
    ];
    contenedor.innerHTML = grupos.map(grupo => {
      const items = registros.filter(r => r.tipo === grupo.tipo);
      const conocidos = items.filter(r => descubiertos.has(r.id)).length;
      return `
        <section class="enciclopedia-grupo" aria-label="${grupo.titulo}">
          <header class="enciclopedia-grupo-cabecera">
            <h4>${grupo.titulo}</h4>
            <span>${conocidos} / ${items.length} descubiertos</span>
          </header>
          <div class="enciclopedia-grid">
            ${items.map(registro => {
              const abierto = descubiertos.has(registro.id);
              return `
                <button class="enciclopedia-registro ${abierto ? "descubierto" : "sellado"}" type="button"
                  data-enciclopedia-id="${escHTML(registro.id)}" aria-label="${abierto ? "Consultar " + escHTML(registro.nombre) : "Registro sellado"}">
                  <span class="enciclopedia-sello" aria-hidden="true">${abierto ? "✦" : "✧"}</span>
                  <span class="enciclopedia-tipo">${grupo.etiqueta}</span>
                  <strong>${abierto ? escHTML(registro.nombre) : "Registro sellado"}</strong>
                  <span class="enciclopedia-subtitulo">${abierto ? escHTML(registro.subtitulo || "") : "Continúa explorando para descubrirlo"}</span>
                </button>
              `;
            }).join("")}
          </div>
        </section>`;
    }).join("");

    const dialogo = document.getElementById("dialogo-enciclopedia") || document.createElement("dialog");
    if (!dialogo.id) {
      dialogo.id = "dialogo-enciclopedia";
      dialogo.className = "dialogo-enciclopedia";
      document.body.appendChild(dialogo);
    }
    const mapa = new Map(registros.map(r => [r.id, r]));
    contenedor.querySelectorAll("[data-enciclopedia-id]").forEach(boton => {
      boton.addEventListener("click", () => this.mostrarFichaEnciclopedia(boton.dataset.enciclopediaId, mapa, descubiertos));
    });
  },

  mostrarFichaEnciclopedia(id, mapa, descubiertos) {
    const registro = mapa.get(id);
    if (!registro) return;
    let dialogo = document.getElementById("dialogo-enciclopedia");
    if (!dialogo) {
      dialogo = document.createElement("dialog");
      dialogo.id = "dialogo-enciclopedia";
      dialogo.className = "dialogo-enciclopedia";
      document.body.appendChild(dialogo);
    }
    const abierto = descubiertos.has(registro.id);
    const relaciones = abierto ? registro.relaciones.map(ref => mapa.get(ref))
      .filter(item => item && descubiertos.has(item.id)) : [];
    dialogo.innerHTML = `
      <article class="enciclopedia-ficha">
        <button class="enciclopedia-cerrar" type="button" aria-label="Cerrar ficha">×</button>
        <span class="estanteria-kicker">ARCHIVO PERSONAL · ${escHTML(registro.tipo.toUpperCase())}</span>
        <h3>${abierto ? escHTML(registro.nombre) : "Registro sellado"}</h3>
        ${abierto ? `
          <p class="enciclopedia-ficha-subtitulo">${escHTML(registro.subtitulo || "")}</p>
          <p class="enciclopedia-ficha-descripcion">${escHTML(registro.descripcion || "No hay más datos en este registro.")}</p>
          <section class="enciclopedia-relaciones">
            <h4>Registros relacionados</h4>
            <div class="enciclopedia-relaciones-lista">
              ${relaciones.length ? relaciones.map(item => `
                <button type="button" data-enciclopedia-ref="${escHTML(item.id)}">
                  <span>${escHTML(item.tipo)}</span>${escHTML(item.nombre)}
                </button>`).join("") : "<p>Este registro todavía no tiene conexiones descubiertas.</p>"}
            </div>
          </section>
        ` : `<p class="enciclopedia-bloqueo">Este expediente aún no forma parte de tu conocimiento. Continúa con las crónicas y vuelve cuando hayas descubierto más.</p>`}
        <button class="boton-dorado enciclopedia-volver" type="button">Volver a la enciclopedia</button>
      </article>`;
    const cerrar = () => { if (dialogo.open) dialogo.close(); };
    dialogo.querySelector(".enciclopedia-cerrar").addEventListener("click", cerrar);
    dialogo.querySelector(".enciclopedia-volver").addEventListener("click", cerrar);
    dialogo.onclick = event => {
      if (event.target === dialogo) { cerrar(); return; }
      const enlace = event.target.closest("[data-enciclopedia-ref]");
      if (enlace) this.mostrarFichaEnciclopedia(enlace.dataset.enciclopediaRef, mapa, descubiertos);
    };
    if (!dialogo.open) dialogo.showModal();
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
        <div class="marco-pj marco-oc">${ocPj.imagen ? `<img src="${ocPj.imagen}" alt="${escHTML(ocPj.nombre)}">` : `<span class="inicial-oc">${escHTML(ocPj.nombre[0].toUpperCase())}</span>`}</div>
        <h4>${escHTML(ocPj.nombre)}${ocPj.edad ? ` <small class="edad-pj">${escHTML(ocPj.edad)} años</small>` : ""}</h4>
        <span class="rol-pj">${escHTML(ocPj.rol)}</span>
        <div class="habilidades-pj">${ocPj.habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}</div>
        <p class="desc-pj">${escHTML(ocPj.descripcion)}</p>
        <button class="btn-editar-oc boton-dorado-sm">${icono("pluma")} Editar mi personaje</button>`;
      cardOC.querySelector(".btn-editar-oc").addEventListener("click", () => this.mostrarCreadorOC(false));
      contenedor.appendChild(cardOC);
    }

    Object.values(DATOS_JUEGO.personajes).filter(pj => !(this.oc() && this.oc().canonId === pj.id)).forEach(pj => {
      const enEquipo = this.estado.equipoSeleccionado.includes(pj.id);
      const card = document.createElement("div");
      const jugable = ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"].includes(pj.id);
      const activo = this.oc() && this.oc().tipo === "canon" && this.oc().canonId === pj.id;
      card.className = `tarjeta-personaje ${enEquipo ? 'seleccionado' : ''} ${activo ? "protagonista-activo" : ""}`;
      if (jugable) {
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        card.setAttribute("aria-current", activo ? "true" : "false");
        card.setAttribute("aria-label", `Jugar como ${pj.nombre}`);
        card.title = `Jugar como ${pj.nombre}`;
      } else {
        card.classList.add("personaje-archivo");
        card.setAttribute("aria-label", `${pj.nombre}, personaje del archivo`);
      }
      card.innerHTML = `
        <div class="marco-pj">
          <img src="${pj.imagen}" alt="${pj.nombre}" onerror="this.src='data:image/svg+xml;charset=UTF-8,%3Csvg%20width%3D%22150%22%20height%3D%22200%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22100%25%22%20height%3D%22100%25%22%20fill%3D%22%232c1d11%22%2F%3E%3Ctext%20x%3D%2250%25%22%20y%3D%2250%25%22%20fill%3D%22%23d4af37%22%20font-size%3D%2212%22%20text-anchor%3D%22middle%22%3E${encodeURIComponent(pj.nombre)}%3C%2Ftext%3E%3C%2Fsvg%3E'">
        </div>
        <h4>${pj.nombre}</h4>
        ${jugable ? `<span class="tag-protagonista">${activo ? "Protagonista activo" : "Jugar como protagonista"}</span>` : ""}
        <span class="rol-pj">${pj.rol}</span>
        <div class="habilidades-pj">
          ${pj.habilidades.map(h => `<span class="tag-hab">${h}</span>`).join(" ")}
        </div>
        <p class="desc-pj">${pj.descripcion}</p>
        ${this.estado.confianza[pj.id] !== undefined ? `<div class="confianza-tarjeta"><span>${icono("corazon")} ${escHTML(this.nivelConfianza(this.estado.confianza[pj.id]))}</span><span class="medidor-barra" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${this.estado.confianza[pj.id]}" aria-label="Confianza de ${escHTML(pj.nombre)} en ti"><span style="width:${this.estado.confianza[pj.id]}%"></span></span></div>` : ""}
      `;

      if (jugable) {
        card.addEventListener("click", () => this.seleccionarPersonajeActivo(pj.id));
        card.addEventListener("keydown", e => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.seleccionarPersonajeActivo(pj.id); }
        });
      }
      contenedor.appendChild(card);
    });
  },

  renderizarBitacora() {
    this.renderizarDestino();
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
      const nombresEquipo = (this.oc() ? [this.protagonista().nombre] : []).concat(this.estado.equipoSeleccionado
        .map(id => DATOS_JUEGO.personajes[id] ? DATOS_JUEGO.personajes[id].nombre.split(" ")[0] : id))
        .join(", ");
      elEquipo.innerHTML = `${icono("equipo")} ${escHTML(nombresEquipo)}`;
    }
  },

  mostrarNotificacionGuardado(texto, ms) {
    const notif = document.getElementById("notificacion-toast");
    if (!notif) return;
    notif.textContent = texto;
    notif.classList.add("visible");
    setTimeout(() => {
      notif.classList.remove("visible");
    }, ms || 2500);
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
        this.sonido("libro");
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
        e.target.value = "";
      });
    }

    const btnReiniciar = document.getElementById("btn-reiniciar-partida");
    if (btnReiniciar) btnReiniciar.addEventListener("click", () => this.reiniciarPartida());

    const btnVolverAnexo = document.getElementById("btn-volver-anexo");
    if (btnVolverAnexo) btnVolverAnexo.addEventListener("click", () => this.irAlAnexo());

    // Radio y sonido
    const btnRadio = document.getElementById("btn-radio");
    if (btnRadio) btnRadio.addEventListener("click", () => this.abrirRadio());
    const btnCerrarRadio = document.getElementById("btn-cerrar-radio");
    if (btnCerrarRadio) btnCerrarRadio.addEventListener("click", () => this.abrirRadio(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") this.abrirRadio(false); });
    const btnSonido = document.getElementById("btn-sonido");
    if (btnSonido) btnSonido.addEventListener("click", () => this.alternarSonido());
    // Los navegadores solo dejan sonar tras un toque: arranca con el primero
    const arrancar = (evento) => {
      if (evento.target && evento.target.closest && evento.target.closest("#btn-portal-sonido,#btn-sonido")) return;
      if (this.estado.sonido) this.aplicarSonido();
      document.removeEventListener("pointerdown", arrancar);
    };
    document.addEventListener("pointerdown", arrancar);

    // Portal de la Biblioteca y menú de crónicas.
    const on = (id, ev, fn) => { const el = document.getElementById(id); if (el) el.addEventListener(ev, fn); };
    on("portal-ir-cronicas", "click", (e) => {
      e.preventDefault();
      this.transicionPuerta(() => this.mostrarMenuCronicas());
    });
    document.querySelectorAll('.portal-sala[href^="enciclopedia.html"]').forEach(enlace => {
      enlace.addEventListener("click", event => {
        event.preventDefault();
        const destino = enlace.href;
        this.transicionPuerta(() => { window.location.href = destino; });
      });
    });
    on("btn-portal-sonido", "click", () => {
      const pista = this.prepararMusicaWeb();
      if (this.estado.sonido && pista && pista.paused) {
        this.aplicarSonido();
      } else {
        this.alternarSonido();
      }
    });
    on("cronicas-volver-biblioteca", "click", () => this.volverBiblioteca());
    on("cronicas-seguir-biblioteca", "click", () => this.volverBiblioteca());
    on("cronicas-nueva", "click", () => this.iniciarDesdePortal());
    on("cronicas-continuar", "click", () => this.continuarDesdePortal());
    on("cronicas-cargar", "change", (e) => { if (e.target.files.length) this.cargarDesdePortal(e.target.files[0]); e.target.value = ""; });

    // Intro heredada, conservada para compatibilidad.
    on("btn-intro-entrar", "click", () => {
      const video = document.getElementById("intro-video");
      if (!video) { this.cerrarIntro(); return; }
      video.muted = true;
      video.play().then(() => {
        const menu = document.getElementById("intro-menu");
        if (menu) menu.hidden = true;
      }).catch(() => {
        const boton = document.getElementById("btn-intro-entrar");
        if (boton) boton.textContent = "NO SE PUDO REPRODUCIR · OMITIR";
      });
    });
    on("btn-intro-saltar", "click", () => this.cerrarIntro());
    on("btn-intro-sonido", "click", () => {
      const video = document.getElementById("intro-video");
      const boton = document.getElementById("btn-intro-sonido");
      if (!video || !boton) return;
      video.muted = !video.muted;
      if (!video.muted) {
        video.volume = 0.85;
        const reproduccion = video.play();
        if (reproduccion && typeof reproduccion.catch === "function") reproduccion.catch(() => {
          video.muted = true;
          boton.textContent = "ACTIVAR SONIDO";
          boton.setAttribute("aria-pressed", "false");
        });
      }
      boton.textContent = video.muted ? "ACTIVAR SONIDO" : "SILENCIAR VÍDEO";
      boton.setAttribute("aria-pressed", String(!video.muted));
    });
    on("intro-video", "ended", () => this.cerrarIntro());
    on("btn-intro-nueva", "click", () => { this.sonido("pagina"); this.mostrarCreadorOC(true); });
    on("input-intro-cargar", "change", (e) => { if (e.target.files.length) this.importarPartidaJSON(e.target.files[0]); e.target.value = ""; });
    on("btn-exportar-hud", "click", () => this.exportarPartidaJSON());
    on("btn-atras", "click", () => this.volverAtras());
    // Aviso al cerrar la pestaña con cambios sin exportar
    window.addEventListener("beforeunload", (e) => { if (this.sinGuardar && this.oc()) { e.preventDefault(); e.returnValue = ""; } });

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
