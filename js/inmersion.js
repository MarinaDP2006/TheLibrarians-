/**
 * Capa de inmersión: conversaciones del equipo, radio de verdad,
 * paso de página en 3D, polvo de biblioteca, chispas al resolver,
 * ambientes que cambian con cada lugar y sonidos con sala.
 */
(function () {
  if (typeof EstadoJuego === "undefined") return;
  const J = EstadoJuego;
  const reducido = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const azar = lista => lista[Math.floor(Math.random() * lista.length)];

  // Cámara 3D ligera para las ilustraciones de misión. No requiere WebGL ni librerías externas.
  const marcoEscena3D = document.querySelector("[data-escena-3d='true']");
  if (marcoEscena3D && !reducido() && !matchMedia("(pointer: coarse)").matches) {
    marcoEscena3D.addEventListener("pointermove", evento => {
      const r = marcoEscena3D.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((evento.clientX - r.left) / r.width - .5) * 2));
      const ny = Math.max(-1, Math.min(1, ((evento.clientY - r.top) / r.height - .5) * 2));
      marcoEscena3D.style.setProperty("--escena-x", `${(-nx * 9).toFixed(1)}px`);
      marcoEscena3D.style.setProperty("--escena-y", `${(-ny * 7).toFixed(1)}px`);
      marcoEscena3D.style.setProperty("--escena-fondo-x", `${(nx * 13).toFixed(1)}px`);
      marcoEscena3D.style.setProperty("--escena-fondo-y", `${(ny * 10).toFixed(1)}px`);
      marcoEscena3D.style.setProperty("--escena-giro-y", `${(nx * -1.15).toFixed(2)}deg`);
      marcoEscena3D.style.setProperty("--escena-giro-x", `${(ny * 1.05).toFixed(2)}deg`);
    }, { passive: true });
    marcoEscena3D.addEventListener("pointerleave", () => {
      ["--escena-x","--escena-y","--escena-fondo-x","--escena-fondo-y","--escena-giro-y","--escena-giro-x"]
        .forEach(propiedad => marcoEscena3D.style.removeProperty(propiedad));
    });
  }

  // ---------------------------------------------------------------
  // QUIÉN TE HABLA Y CÓMO
  // ---------------------------------------------------------------
  J.relacionCon = function (id) {
    const m = this.misionEnCurso();
    if (m && m.protagonistaFijo) return "relato";
    if (this.cercanos().includes(id)) return "familia";
    const c = this.estado.confianza[id];
    if (c === undefined) return "neutral";
    return c >= 65 ? "alta" : c < 45 ? "baja" : "neutral";
  };

  J.contextoEscena = function (escena) {
    if (!escena) return "general";
    if (escena.decisionMoral) return "decision";
    if (escena.puzle) return "puzle";
    if (escena.id === "inicio") return "inicio";
    if ((escena.opciones || []).some(o => o.coste)) return "peligro";
    return "general";
  };

  // Evita repetir la misma frase seguida
  J.elegirFrase = function (lista) {
    this._recientes = this._recientes || [];
    const libres = lista.filter(f => !this._recientes.includes(f));
    const f = azar(libres.length ? libres : lista);
    this._recientes.push(f);
    if (this._recientes.length > 14) this._recientes.shift();
    return f;
  };

  J.fraseDe = function (id, contexto) {
    if (typeof DIALOGOS === "undefined") return "";
    const base = DIALOGOS.personajes[id];
    if (!base) return "";
    const prota = this.protagonista();
    const rel = this.relacionCon(id);
    // Si juegas como alguien del equipo, a veces te hablan como a esa persona
    if (prota.canon && DIALOGOS.parejas[id] && DIALOGOS.parejas[id][prota.canon] && Math.random() < 0.45) {
      return this.elegirFrase(DIALOGOS.parejas[id][prota.canon]);
    }
    // Los tuyos te hablan como familia, pareja o amigo de siempre
    if (rel === "familia") {
      const oc = this.oc();
      const fam = DIALOGOS.familia[oc.origen] && DIALOGOS.familia[oc.origen][id];
      if (fam && (fam[contexto] || fam.general) && Math.random() < 0.8) return this.elegirFrase(fam[contexto] || fam.general);
    }
    let frase = this.elegirFrase(base[contexto] || base.general);
    if ((rel === "alta" || rel === "baja") && Math.random() < 0.5) frase += " " + azar(base[rel]);
    return frase;
  };

  // Escribe un texto letra a letra, como si lo dijeran en voz alta
  J.escribirTexto = function (el, texto, alTerminar) {
    if (reducido()) { el.textContent = texto; if (alTerminar) alTerminar(); return; }
    let i = 0;
    el.textContent = "";
    const paso = () => {
      i += 2;
      el.textContent = texto.slice(0, i);
      if (i % 8 === 0) this.sonidoSuave("tecla");
      if (i < texto.length) el._t = setTimeout(paso, 22);
      else if (alTerminar) alTerminar();
    };
    paso();
  };

  // ---------------------------------------------------------------
  // RADIO DE VERDAD
  // ---------------------------------------------------------------
  J.renderizarVocesRadio = function () {
    const cont = document.getElementById("radio-voces");
    const m = this.misionEnCurso();
    const enEquipo = m ? this.miembrosActivos() : [];
    cont.innerHTML = Object.entries(DATOS_JUEGO.radio).map(([id, v]) => {
      const p = DATOS_JUEGO.personajes[id];
      const img = p && p.imagen ? `<img src="${p.imagen}" alt="" loading="lazy">` : icono("persona");
      const marca = enEquipo.includes(id) ? " en-equipo" : "";
      const activa = this.vozRadio === id ? " activa" : "";
      return `<button class="voz-radio${marca}${activa}" data-voz="${id}" aria-pressed="${this.vozRadio === id}">${img}<span>${escHTML(v.nombre)}</span></button>`;
    }).join("");
    cont.querySelectorAll("[data-voz]").forEach(b => b.addEventListener("click", () => this.conectarRadio(b.dataset.voz)));
    const acc = document.getElementById("radio-acciones");
    if (acc && !acc._listo) {
      acc._listo = true;
      acc.querySelectorAll("[data-accion]").forEach(b => b.addEventListener("click", () => this.accionRadio(b.dataset.accion)));
    }
  };

  J.sintonizar = function (id) {
    const v = DATOS_JUEGO.radio[id];
    const frec = (88 + (Object.keys(DATOS_JUEGO.radio).indexOf(id) * 2.7)).toFixed(1);
    const f = document.getElementById("radio-frecuencia");
    const aguja = document.getElementById("radio-aguja");
    if (f) f.textContent = `${v.nombre} · ${frec} MHz`;
    if (aguja) aguja.style.setProperty("--pos", `${Math.min(96, ((+frec - 88) / 22) * 100)}%`);
  };

  J.conectarRadio = function (id) {
    if (this.conectandoRadio) return;
    this.vozRadio = id;
    this.renderizarVocesRadio();
    this.sintonizar(id);
    const led = document.getElementById("radio-led");
    const panel = document.getElementById("panel-radio");
    panel.classList.add("conectando");
    if (led) led.className = "radio-led parpadea";
    this.sonido("radio");
    this.conectandoRadio = true;
    setTimeout(() => {
      this.conectandoRadio = false;
      panel.classList.remove("conectando");
      panel.classList.add("conectada");
      if (led) led.className = "radio-led encendido";
      document.getElementById("radio-acciones").hidden = false;
      const v = DATOS_JUEGO.radio[id];
      const rel = this.relacionCon(id);
      const extra = rel === "familia" ? " Estoy aquí para ti, ¿vale?" : rel === "baja" ? " Habla rápido." : "";
      this.mensajeRadio(id, `${v.saludo}${extra} ¿Qué necesitas?`);
    }, reducido() ? 50 : 850);
  };

  J.accionRadio = function (accion) {
    const id = this.vozRadio;
    if (!id || this.conectandoRadio) return;
    this.mensajeTuyo({ pista: "Necesito ayuda con esto.", opina: "¿Qué opinas de esto?", animo: "Necesito ánimo…", confianza: "¿Confías en mí?" }[accion]);
    const m = this.misionEnCurso();
    const escena = m && m.escenas[this.estado.escenaActual];
    if (accion === "pista") { this.pedirAyuda(id); return; }
    if (accion === "opina") {
      const ctx = document.getElementById("pantalla-mision").classList.contains("activa") ? this.contextoEscena(escena) : "general";
      this.mensajeRadio(id, this.fraseDe(id, ctx) || "Sigue tu instinto.");
      return;
    }
    if (accion === "animo") {
      const oc = this.oc();
      const fam = this.relacionCon(id) === "familia" && DIALOGOS.familia[oc.origen] && DIALOGOS.familia[oc.origen][id];
      const lista = (fam && fam.animo) || (DIALOGOS.personajes[id] && DIALOGOS.personajes[id].animo) || ["Tú puedes."];
      this.mensajeRadio(id, this.elegirFrase(lista));
      return;
    }
    if (accion === "confianza") {
      if (m && m.protagonistaFijo) { this.mensajeRadio(id, "Ahora mismo eres Flynn contándome una historia. Cuando volvamos a la serie, te lo digo."); return; }
      const c = this.estado.confianza[id];
      if (c === undefined) { this.mensajeRadio(id, "Acabamos de conocernos. Dame tiempo."); return; }
      const d = m ? ((this.estado.confianzaMision[m.id] || {})[id] || 0) : 0;
      const cambio = d > 0 ? ` Y en esta misión me lo has puesto fácil (+${d}).` : d < 0 ? ` Aunque en esta misión me has hecho dudar (${d}).` : "";
      const rel = this.relacionCon(id);
      const base = rel === "familia" ? "¿Bromeas? Eres de los míos. " : "";
      const yo = c >= 85 ? "te confiaría mi vida" : c >= 65 ? "confío en ti" : c >= 45 ? "te estoy conociendo" : c >= 25 ? "aún te observo con cautela" : "no me fío de ti";
      this.mensajeRadio(id, `${base}Sinceramente: ${yo} (${c}/100).${cambio}`);
    }
  };

  J.mensajeTuyo = function (texto) {
    if (!texto) return;
    const caja = document.getElementById("radio-mensajes");
    const p = document.createElement("p");
    p.className = "radio-linea tuya";
    p.textContent = texto;
    caja.appendChild(p);
    caja.scrollTop = caja.scrollHeight;
  };

  J.mensajeRadio = function (id, texto) {
    const v = DATOS_JUEGO.radio[id];
    if (!v) return;
    const p = DATOS_JUEGO.personajes[id];
    this.sintonizar(id);
    const caja = document.getElementById("radio-mensajes");
    const linea = document.createElement("div");
    linea.className = "radio-linea suya";
    linea.innerHTML = `${p && p.imagen ? `<img src="${p.imagen}" alt="">` : ""}<p><strong>${escHTML(v.nombre)}:</strong> <span class="radio-texto"></span></p>`;
    caja.appendChild(linea);
    while (caja.children.length > 10) caja.removeChild(caja.firstChild);
    this.escribirTexto(linea.querySelector(".radio-texto"), this.texto(texto), () => { caja.scrollTop = caja.scrollHeight; });
    caja.scrollTop = caja.scrollHeight;
  };

  const abrirRadioOriginal = J.abrirRadio;
  J.abrirRadio = function (abrir) {
    abrirRadioOriginal.call(this, abrir);
    const panel = document.getElementById("panel-radio");
    if (panel && panel.hidden) {
      const led = document.getElementById("radio-led");
      if (led) led.className = "radio-led";
    }
  };

  // Las llamadas entrantes son opcionales: nunca abren la radio ni interrumpen la escena.
  J.vigilarAtasco = function () {
    if (!this.estado || this.estado.misionActual === null || !this.inicioEscena) return;
    if (!document.getElementById("pantalla-mision").classList.contains("activa") || document.hidden) return;
    if (this.llamadaPendiente || Date.now() - this.inicioEscena < 120000) return;
    const claveEscena = `${this.estado.misionActual}_${this.estado.escenaActual}`;
    if (this.llamadaEscenaAvisada === claveEscena) return;
    const todas = this.miembrosActivos().filter(id => id !== "oc" && DATOS_JUEGO.radio[id]);
    const suyos = todas.filter(id => this.cercanos().includes(id));
    const voces = suyos.length ? suyos : todas;
    const id = voces.length ? azar(voces) : "jenkins";
    this.llamadaEscenaAvisada = claveEscena;
    this.llamadaPendiente = id;
    const aviso = document.getElementById("radio-llamada");
    const texto = document.getElementById("radio-llamada-texto");
    if (texto) texto.textContent = `${DATOS_JUEGO.radio[id].nombre} intenta contactar contigo. Puedes responder ahora o continuar con la misión.`;
    if (aviso) aviso.hidden = false;
    this.sonido("radio-alerta");
  };

  const responder = document.getElementById("btn-radio-responder");
  const rechazar = document.getElementById("btn-radio-rechazar");
  const avisoLlamada = document.getElementById("radio-llamada");
  if (responder) responder.addEventListener("click", () => {
    const id = J.llamadaPendiente;
    if (!id) return;
    J.llamadaPendiente = null;
    if (avisoLlamada) avisoLlamada.hidden = true;
    J.abrirRadio(true);
    J.conectarRadio(id);
  });
  if (rechazar) rechazar.addEventListener("click", () => {
    J.llamadaPendiente = null;
    if (avisoLlamada) avisoLlamada.hidden = true;
  });

  // ---------------------------------------------------------------
  // ANIMACIONES: página que pasa, polvo en el aire, chispas
  // ---------------------------------------------------------------
  J.pasarPagina3D = function () {
    if (reducido()) return;
    const perg = document.querySelector(".pergamino-escena");
    if (!perg) return;
    perg.querySelectorAll(".hoja-que-pasa").forEach(n => n.remove());
    const hoja = document.createElement("div");
    hoja.className = "hoja-que-pasa";
    perg.appendChild(hoja);
    setTimeout(() => hoja.remove(), 900);
  };

  J.iniciarPolvo = function () {
    const marco = document.querySelector(".escena-marco-visual");
    if (!marco || reducido()) return;
    let lienzo = marco.querySelector(".polvo-lienzo");
    if (!lienzo) {
      lienzo = document.createElement("canvas");
      lienzo.className = "polvo-lienzo";
      lienzo.setAttribute("aria-hidden", "true");
      marco.appendChild(lienzo);
    }
    if (this.polvoActivo) return;
    this.polvoActivo = true;
    const ctx = lienzo.getContext("2d");
    const motas = Array.from({ length: 38 }, () => ({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, v: 0.02 + Math.random() * 0.05, f: Math.random() * 6.28 }));
    const dibujar = (t) => {
      if (!document.body.contains(lienzo)) { this.polvoActivo = false; return; }
      const w = lienzo.width = lienzo.clientWidth * (window.devicePixelRatio || 1);
      const h = lienzo.height = lienzo.clientHeight * (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, w, h);
      motas.forEach(m => {
        m.y -= m.v / 60; m.x += Math.sin(t / 2000 + m.f) / 4000;
        if (m.y < -0.02) { m.y = 1.02; m.x = Math.random(); }
        const brillo = 0.35 + 0.35 * Math.sin(t / 700 + m.f);
        const g = ctx.createRadialGradient(m.x * w, m.y * h, 0, m.x * w, m.y * h, m.r * 4 * (window.devicePixelRatio || 1));
        g.addColorStop(0, `rgba(255, 228, 160, ${brillo})`);
        g.addColorStop(1, "rgba(255, 228, 160, 0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(m.x * w, m.y * h, m.r * 4 * (window.devicePixelRatio || 1), 0, 6.283); ctx.fill();
      });
      if (!document.hidden) requestAnimationFrame(dibujar); else setTimeout(() => requestAnimationFrame(dibujar), 500);
    };
    requestAnimationFrame(dibujar);
  };

  J.chispasMagicas = function (origen) {
    if (reducido()) return;
    const el = origen || document.querySelector(".tarjeta-puzle") || document.querySelector(".pergamino-escena");
    if (!el) return;
    const r = el.getBoundingClientRect();
    const capa = document.createElement("div");
    capa.className = "chispas";
    capa.style.left = `${r.left + r.width / 2}px`;
    capa.style.top = `${r.top + Math.min(r.height / 2, 160)}px`;
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("span");
      const ang = (i / 26) * 6.283 + Math.random() * 0.3;
      const dist = 60 + Math.random() * 110;
      s.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      s.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      s.style.animationDelay = `${Math.random() * 120}ms`;
      capa.appendChild(s);
    }
    document.body.appendChild(capa);
    setTimeout(() => capa.remove(), 1400);
  };

  // ---------------------------------------------------------------
  // SONIDO: ambientes por lugar con fundido, efectos con sala
  // ---------------------------------------------------------------
  const RUTA_FX = {
    clic: "clic", tecla: "tecla", pagina: "pagina-pasar", libro: "libro-abrir",
    correr: "pasos-correr", puerta: "puerta-madera", piedra: "templo-piedra",
    mecanismo: "mecanismo-antiguo", exito: "exito", victoria: "victoria",
    fallo: "fallo", radio: "radio-conectar", "radio-alerta": "radio-estatica",
    estatica: "radio-estatica", magia: "magia", chispa: "magia"
  };
  const VOL_FX = {
    clic: 0.22, tecla: 0.14, pagina: 0.42, radio: 0.34,
    "radio-alerta": 0.26, estatica: 0.22, chispa: 0.4, magia: 0.45
  };
  J.reproducirFxArchivo = function (tipo) {
    if (!this.estado || !this.estado.sonido || typeof Audio === "undefined") return;
    const nombre = RUTA_FX[tipo];
    if (!nombre) return;
    const a = new Audio(`audio/efectos/${nombre}.wav`);
    a.volume = VOL_FX[tipo] !== undefined ? VOL_FX[tipo] : 0.55;
    a.play().catch(() => {});
  };
  J.sonidoSuave = function (tipo) {
    const ahora = Date.now();
    if (this._ultimoSuave && ahora - this._ultimoSuave < 70) return;
    this._ultimoSuave = ahora;
    this.reproducirFxArchivo(tipo);
  };

  const LUGARES = [
    [/hospital|médic|clínic|laboratorio|archivo|camerino|salón|salon|observatorio/, "interior"],
    [/casino|apuest|fortuna|cine|película|pantalla|teatro|proyector|recreativ|videojuego|arcade|multitud|concierto|aplausos/, "multitud"],
    [/cripta|cementerio|catacumba|tumba|mausoleo|vampir|drácula|dracula/, "crypt"],
    [/cueva|túnel|tunel|mina|minas|galería|galeria|laberinto|subterr|caverna/, "cueva"],
    [/mar\b|barco|océano|oceano|triángulo|triangulo|bermudas|costa|playa|naufragio|barca|muelle/, "mar"],
    [/bosque|selva negra|árbol|arbol|campamento|círculo de piedras|circulo de piedras/, "bosque"],
    [/selva|amazonas|jungla/, "jungle"],
    [/tormenta|tempestad|nieve|himalaya|tíbet|tibet|hielo/, "storm"],
    [/fuego|chimenea|incendio|llamas|lava|volcán|volcan/, "fuego"],
    [/telar|vínculo|vinculo|ritual|ceremonia|campanas/, "loom"],
    [/castillo|camelot|excalibur|espada|caballero/, "castle"],
    [/ciudad|calle|portland|londres|ginebra|torre|rascacielos|oklahoma|bar\b|nueva orleans|casablanca/, "ciudad"],
    [/anexo|biblioteca|libro/, "annex"]
  ];
  const AMBIENTES_POR_IMAGEN = [
    [/m1-amazonas/, "jungle"], [/m1-himalaya/, "storm"], [/m1-biblioteca/, "annex"],
    [/m2-paquete/, "interior"], [/m2-persecucion/, "ciudad"], [/m2-(puerta|minas)/, "mine"],
    [/m3-nueva-orleans/, "ciudad"], [/m3-(profesor|cripta)/, "crypt"],
    [/m4-(hospital|camara|casa)/, "interior"], [/m4-bar|m4-torre-londres/, "ciudad"],
    [/m4-circulo-piedras|m4-arbol/, "bosque"], [/m4-tunel|m4-laberinto/, "cueva"],
    [/m4-anexo/, "annex"], [/m5-cueva/, "cueva"], [/m5-tormenta|m5-final/, "storm"],
    [/m5-(libros|contrato|videojuego|moriarty)/, "interior"],
    [/m6-egipto|m6-final/, "egypt"], [/m6-agencia/, "interior"],
    [/m6-mar/, "mar"], [/m6-anexo/, "annex"],
    [/m7-casino|m7-cine/, "multitud"], [/m7-recuerdos|m7-final/, "loom"],
    [/m7-biblioteca|m7-anexo/, "annex"]
  ];
  J.ambienteParaEscena = function (mision, escena) {
    const titulo = String(escena && escena.titulo || "").toLowerCase();
    const texto = String(escena && escena.texto || "").toLowerCase();
    const imagen = String(escena && escena.imagen || mision && mision.imagenFondo || "").toLowerCase();
    const contexto = `${titulo} ${texto}`;
    if (/templo|puerta sagrada|santuario|altar/.test(contexto)) return mision.id === 6 ? "egypt" : "temple";
    if (/cripta|cementerio|catacumba|tumba|mausoleo|vampir|drácula|dracula/.test(contexto)) return "crypt";
    for (const [re, amb] of AMBIENTES_POR_IMAGEN) if (re.test(imagen)) return amb;
    for (const [re, amb] of LUGARES) if (re.test(contexto)) return amb;
    return this.ambienteParaMision(mision.id);
  };

  // Fundido entre ambientes, para que no corte de golpe
  J.cambiarAmbienteMision = function (id) {
    if (!this.estado || !this.estado.sonido || typeof Audio === "undefined") return;
    const nombre = this.ambienteParaMision(id);
    if (this.ambienteMisionNombre === nombre && this.audioAmbienteMision && !this.audioAmbienteMision.paused) return;
    const viejo = this.audioAmbienteMision;
    const nuevo = new Audio(`audio/ambientes/${nombre}.wav`);
    nuevo.loop = true;
    nuevo.volume = 0;
    this.audioAmbienteMision = nuevo;
    this.ambienteMisionNombre = nombre;
    nuevo.play().catch(() => {});
    const objetivo = 0.22;
    let paso = 0;
    clearInterval(this._fundido);
    this._fundido = setInterval(() => {
      paso++;
      const k = Math.min(1, paso / 20);
      nuevo.volume = objetivo * k;
      if (viejo) viejo.volume = Math.max(0, viejo.volume * (1 - k));
      if (k >= 1) { clearInterval(this._fundido); if (viejo) { viejo.pause(); viejo.currentTime = 0; } }
    }, 60);
  };

  // ---------------------------------------------------------------
  // ENGANCHES con el motor
  // ---------------------------------------------------------------
  const mostrarMisionOriginal = J.mostrarMision;
  J.mostrarMision = function (mision, idEscena) {
    mostrarMisionOriginal.call(this, mision, idEscena);
    this.llamadaPendiente = null;
    this.llamadaEscenaAvisada = null;
    const avisoLlamada = document.getElementById("radio-llamada");
    if (avisoLlamada) avisoLlamada.hidden = true;
    this.pasarPagina3D();
    this.iniciarPolvo();
  };

  const resultadoOriginal = J.procesarResultadoPuzle;
  if (resultadoOriginal) {
    J.procesarResultadoPuzle = function (esCorrecto, mision, escena, puzle) {
      if (esCorrecto) { this.chispasMagicas(); this.sonido("chispa"); }
      return resultadoOriginal.apply(this, arguments);
    };
  }
})();
