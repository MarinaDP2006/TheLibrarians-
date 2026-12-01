(() => {
  "use strict";
  const D = DATOS_JUEGO;
  if (!D) return;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const STORAGE_PREFIX = "TheLibrarians_Perfil_v2:";
  const ACTIVE_KEY = "TheLibrarians_PerfilActivo_v2";
  const INDEX_KEY = "TheLibrarians_Perfiles_v2";
  let filtro = "todos";
  let busqueda = "";
  let perfilClave = localStorage.getItem(ACTIVE_KEY) || "";
  let registros = [];
  let mapa = new Map();
  let descubiertos = new Set();

  function agregar(lista, registro) {
    registro.relaciones = registro.relaciones || [];
    lista.push(registro);
    return registro;
  }
  function construirRegistros() {
    const lista = [], porId = new Map();
    const add = r => { agregar(lista, r); porId.set(r.id, r); };
    Object.values(D.personajes || {}).forEach(p => add({
      id:"personaje:"+p.id, tipo:"personaje", nombre:p.nombre, subtitulo:p.rol,
      descripcion:p.descripcion, imagen:p.imagen || "", clave:p.id,
      departamentos:clasificarDepartamento(p.rol)
    }));
    Object.values(D.artefactos || {}).forEach(a => add({
      id:"artefacto:"+a.id, tipo:"artefacto", nombre:a.nombre, subtitulo:a.origen || "Reliquia catalogada",
      descripcion:a.poder, imagen:a.imagen || "", clave:a.id
    }));
    Object.values(D.villanos || {}).forEach(v => add({
      id:"antagonista:"+v.id, tipo:"antagonista", nombre:v.nombre, subtitulo:v.titulo || "Expediente de amenaza",
      descripcion:v.descripcion, imagen:v.imagen || "", clave:v.id
    }));
    Object.values(D.dependenciasBiblioteca || []).forEach(d => add({
      id:"dependencia:"+d.id, tipo:"dependencia", nombre:d.nombre, subtitulo:d.tipo,
      descripcion:d.descripcion, imagen:d.imagen||"", clave:d.id, fuente:d.fuente||""
    }));
    Object.values(D.bibliotecas || {}).forEach(b => add({
      id:"biblioteca:"+b.id, tipo:"biblioteca", nombre:b.nombre, subtitulo:b.tipo+" · "+b.ubicacion,
      descripcion:b.descripcion, imagen:b.imagen||"", clave:b.id, fuente:b.fuente||""
    }));
    Object.values(D.lineasLey || []).forEach(l => add({
      id:"linea:"+l.id, tipo:"linea", nombre:l.nombre, subtitulo:l.tipo,
      descripcion:l.descripcion, imagen:l.imagen||"", clave:l.id, fuente:l.fuente||"",
      referencias:(l.referencias||[]).map(eid=>{const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);return ep?{tipo:"EPISODIO",titulo:ep.tituloOriginal,detalle:"Temporada "+ep.temporada+" · Episodio "+ep.episodio+" · "+ep.fechaEmision}:null;}).filter(Boolean)
    }));
    Object.values(D.magia || []).forEach(m => add({
      id:"magia:"+m.id, tipo:"magia", nombre:m.nombre, subtitulo:m.tipo,
      descripcion:m.descripcion, imagen:m.imagen||"", clave:m.id, fuente:m.fuente||"",
      referencias:(m.referencias||[]).map(eid=>{const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);return ep?{tipo:"EPISODIO",titulo:ep.tituloOriginal,detalle:"Temporada "+ep.temporada+" · Episodio "+ep.episodio+" · "+ep.fechaEmision}:null;}).filter(Boolean)
    }));
    const enlazar = (a,b) => {
      const x=porId.get(a), y=porId.get(b);
      if(!x||!y||a===b)return;
      if(!x.relaciones.includes(b))x.relaciones.push(b);
      if(!y.relaciones.includes(a))y.relaciones.push(a);
    };
    (D.archivoPeliculas || []).forEach(p => {
      const relacionados=[];
      (p.personajesRelacionados||[]).forEach(id=>relacionados.push("personaje:"+id));
      (p.antagonistasRelacionados||[]).forEach(id=>relacionados.push("antagonista:"+id));
      (p.artefactosRelacionados||[]).forEach(id=>relacionados.push("artefacto:"+id));
      (p.lugares||[]).forEach((nombre,i)=>{
        const id="lugar:"+p.id+":"+i;
        add({id,tipo:"lugar",nombre,subtitulo:p.tituloEspanol,descripcion:"Escenario registrado en el archivo cinematográfico. "+(p.conexion||""),imagen:"",clave:id,referencias:[{tipo:"PELÍCULA",titulo:p.tituloEspanol,detalle:(p.anio||"Año no registrado")+" · Campaña "+p.misionId}]});
        relacionados.push(id);
      });
      for(let i=0;i<relacionados.length;i++)for(let j=i+1;j<relacionados.length;j++)enlazar(relacionados[i],relacionados[j]);
    });
    (D.lugaresTemporada||[]).forEach(l=>{
      const m=(D.misiones||[]).find(x=>x.id===l.misionId), escena=m&&m.escenas[l.escenaId];
      const id="lugar:"+l.id;
      const referencias=(l.episodiosRelacionados||[]).map(eid=>{
        const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);
        return ep?{tipo:"EPISODIO",titulo:ep.tituloOriginal,detalle:"Temporada "+ep.temporada+" · Episodio "+ep.episodio+" · "+ep.fechaEmision}:null;
      }).filter(Boolean);
      add({id,tipo:"lugar",nombre:l.nombre,subtitulo:"Temporada "+l.temporada+" · "+(m?m.titulo:"Campaña"),descripcion:l.descripcion,imagen:l.imagen||escena&&escena.imagen||"",clave:l.id,referencias});
      const rel=[];
      if(m&&m.villano)rel.push("antagonista:"+m.villano);
      if(m&&m.artefacto)rel.push("artefacto:"+m.artefacto);
      (l.episodiosRelacionados||[]).forEach(eid=>{
        const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);
        (ep&&ep.personajesRelacionados||[]).forEach(pid=>rel.push("personaje:"+pid));
      });
      [...new Set(rel)].forEach(ref=>enlazar(id,ref));
    });
    return lista;
  }
  function cargarPerfiles() {
    let indice={};
    try { indice=JSON.parse(localStorage.getItem(INDEX_KEY)||"{}"); } catch {}
    const select=$("#enc-perfil-select");
    const entradas=Object.entries(indice);
    if(!entradas.length) {
      select.innerHTML='<option value="">Sin partidas guardadas en este navegador</option>';
      select.disabled=true; perfilClave=""; return;
    }
    if(!entradas.some(([key])=>key===perfilClave)) perfilClave=entradas[0][0];
    select.innerHTML=entradas.map(([key,p])=>'<option value="'+esc(key)+'">'+esc(p.nombre||p.rango||key)+'</option>').join("");
    select.value=perfilClave;
    select.disabled=false;
  }
  function cargarDescubrimientos() {
    descubiertos=new Set();
    if(!perfilClave)return;
    try {
      const partida=JSON.parse(localStorage.getItem(STORAGE_PREFIX+perfilClave)||"null");
      (partida&&Array.isArray(partida.descubrimientosBiblioteca)?partida.descubrimientosBiblioteca:[]).forEach(id=>descubiertos.add(id));
      const oc=partida&&partida.perfil&&partida.perfil.oc;
      const principal=oc&&oc.tipo==="canon"?oc.canonId:partida&&partida.personajeActivo;
      if(principal&&D.personajes[principal])descubiertos.add("personaje:"+principal);
    } catch {}
  }
  function tituloTipo(tipo){return ({personaje:"PERSONAL",artefacto:"ARTEFACTO",antagonista:"AMENAZA",lugar:"LUGAR",biblioteca:"BIBLIOTECA / ANEXO",dependencia:"DEPENDENCIA",linea:"LÍNEA LEY",magia:"MAGIA"})[tipo]||"REGISTRO";}
  function clasificarDepartamento(rol) {
    const texto=normalizarTexto(rol);
    const departamentos=[];
    if(texto.includes("bibliotecari"))departamentos.push("BIBLIOTECARIO");
    if(texto.includes("guardian"))departamentos.push("GUARDIAN");
    if(texto.includes("cuidador")||texto.includes("custodi")||texto.includes("cuidadora"))departamentos.push("CUIDADOR · CUSTODIO");
    return departamentos;
  }
  function coincideFiltro(registro) {
    if(filtro==="todos")return true;
    if(filtro==="bibliotecarios")return registro.tipo==="personaje"&&(registro.departamentos||[]).includes("BIBLIOTECARIO");
    if(filtro==="guardianes")return registro.tipo==="personaje"&&(registro.departamentos||[]).includes("GUARDIAN");
    if(filtro==="custodios")return registro.tipo==="personaje"&&(registro.departamentos||[]).includes("CUIDADOR · CUSTODIO");
    return registro.tipo===filtro;
  }
  function normalizarTexto(valor) {
    return String(valor ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
  }
  function renderizar() {
    const filtrados=registros.filter(r=>coincideFiltro(r)&&
      [r.nombre,r.subtitulo,r.descripcion,(r.referencias||[]).map(ref=>ref.titulo+" "+ref.detalle).join(" ")].some(valor=>normalizarTexto(valor).includes(busqueda)) );
    const total=registros.length, totalDesc=registros.filter(r=>descubiertos.has(r.id)).length;
    $("#enc-perfil").textContent=perfilClave?($("#enc-perfil-select").selectedOptions[0]?.textContent||"Perfil activo"):"Sin partida local";
    $("#enc-progreso-num").textContent=totalDesc+" / "+total;
    $("#enc-barra-progreso").style.width=(total?totalDesc/total*100:0)+"%";
    const grupos=[["personaje","Personajes"],["artefacto","Artefactos"],["antagonista","Amenazas"],["lugar","Lugares y escenarios"]];
    $("#enc-resultados").innerHTML=grupos.map(([tipo,titulo])=>{
      const items=filtrados.filter(r=>r.tipo===tipo);
      if(!items.length)return "";
      const vistos=items.filter(r=>descubiertos.has(r.id)).length;
      return '<section class="enc-grupo"><header class="enc-grupo-head"><div><span class="enc-label">ÍNDICE DE ARCHIVO</span><h2>'+titulo+'</h2></div><span class="enc-contador">'+vistos+' / '+items.length+'</span></header><div class="enc-grid">'+items.map(tarjeta).join("")+'</div></section>';
    }).join("")||'<p class="enc-vacio">'+(busqueda?'No hay expedientes que coincidan con «'+esc($("#enc-buscar").value.trim())+'». Prueba con otro término o cambia la categoría.':'No hay registros en esta categoría.')+'</p>';
    $("#enc-resultados").setAttribute("aria-label",filtrados.length+" registros encontrados");
    $("#enc-resultados").querySelectorAll("[data-registro]").forEach(b=>b.addEventListener("click",()=>abrirFicha(b.dataset.registro)));
  }
  function tarjeta(r) {
    const abierto=descubiertos.has(r.id);
    const imagen=abierto&&r.imagen?'<img src="'+esc(r.imagen)+'" alt="" loading="lazy" onerror="this.parentElement.classList.add(\'sin-imagen\');this.remove()">':'';
    return '<button class="enc-card '+(abierto?"descubierto":"sellado")+'" type="button" data-registro="'+esc(r.id)+'"><span class="enc-card-imagen '+(!imagen?"sin-imagen":"")+'">'+imagen+'<span class="enc-card-sello">'+(abierto?"✦":"✧")+'</span></span><span class="enc-card-meta">'+esc((r.departamentos||[]).join(" · ")||tituloTipo(r.tipo))+'</span><strong>'+(abierto?esc(r.nombre):"Registro sellado")+'</strong><span class="enc-card-sub">'+(abierto?esc(r.subtitulo||""):"Descúbrelo durante una crónica")+'</span>'+(abierto&&r.descripcion?'<span class="enc-card-desc">'+esc(r.descripcion)+'</span>':'')+'</button>';
  }
  function renderizarReferencias(r) {
    const referencias=r.referencias||[];
    if(!referencias.length)return "";
    return '<section class="enc-origen"><h3>Crónicas de origen</h3><ul>'+referencias.map(ref=>'<li><span>'+esc(ref.tipo)+'</span><strong>'+esc(ref.titulo)+'</strong><small>'+esc(ref.detalle||"")+'</small></li>').join("")+'</ul></section>';
  }
  function renderizarFuente(r) {
    if(!r.fuente)return "";
    return '<p class="enc-fuente"><span>FUENTE DE CONSULTA</span><a href="'+esc(r.fuente)+'" target="_blank" rel="noopener noreferrer">Consultar referencia del archivo ↗</a></p>';
  }
  function abrirFicha(id) {
    const r=mapa.get(id); if(!r)return;
    const abierto=descubiertos.has(id);
    const relacionados=abierto?r.relaciones.map(ref=>mapa.get(ref)).filter(x=>x&&descubiertos.has(x.id)):[];
    const dialogo=$("#enc-dialogo");
    dialogo.innerHTML='<article class="enc-ficha"><button class="enc-cerrar" type="button" aria-label="Cerrar">×</button><span class="enc-label">EXPEDIENTE · '+tituloTipo(r.tipo)+'</span><h2>'+(abierto?esc(r.nombre):"Registro sellado")+'</h2>'+(abierto?'<p class="enc-ficha-sub">'+esc(r.subtitulo||"")+'</p>'+(r.imagen?'<img class="enc-ficha-img" src="'+esc(r.imagen)+'" alt="'+esc(r.nombre)+'" onerror="this.hidden=true">':'')+'<p class="enc-ficha-desc">'+esc(r.descripcion||"No hay más datos en este registro.")+'</p>'+renderizarReferencias(r)+renderizarFuente(r)+'<section class="enc-relaciones"><h3>Registros relacionados</h3>'+(relacionados.length?relacionados.map(x=>'<button type="button" data-rel="'+esc(x.id)+'"><span>'+tituloTipo(x.tipo)+'</span>'+esc(x.nombre)+'</button>').join(""):'<p>Aún no hay conexiones descubiertas.</p>')+'</section>':'<p class="enc-ficha-desc">Este expediente todavía no forma parte del conocimiento de esta partida. Continúa explorando las crónicas para desbloquearlo.</p>')+'<button class="enc-cerrar-sec" type="button">Cerrar expediente</button></article>';
    const cerrar=()=>dialogo.close();
    dialogo.querySelectorAll(".enc-cerrar,.enc-cerrar-sec").forEach(b=>b.addEventListener("click",cerrar));
    dialogo.querySelectorAll("[data-rel]").forEach(b=>b.addEventListener("click",()=>abrirFicha(b.dataset.rel)));
    if(!dialogo.open)dialogo.showModal();
  }
  function iniciar() {
    registros=construirRegistros(); mapa=new Map(registros.map(r=>[r.id,r]));
    cargarPerfiles(); cargarDescubrimientos(); renderizar();
    $("#enc-buscar").addEventListener("input",e=>{busqueda=normalizarTexto(e.target.value.trim());renderizar();});
    document.querySelectorAll("[data-filtro]").forEach(b=>b.addEventListener("click",()=>{
      filtro=b.dataset.filtro;
      document.querySelectorAll("[data-filtro]").forEach(x=>{const activo=x===b;x.classList.toggle("activo",activo);x.setAttribute("aria-pressed",String(activo));});
      renderizar();
    }));
    const categoriaInicial=new URLSearchParams(window.location.search).get("categoria");
    const botonInicial=[...document.querySelectorAll("[data-filtro]")].find(b=>b.dataset.filtro===categoriaInicial);
    if(botonInicial)botonInicial.click();
    $("#enc-perfil-select").addEventListener("change",e=>{perfilClave=e.target.value;cargarDescubrimientos();renderizar();});
    window.addEventListener("storage",e=>{if(e.key===ACTIVE_KEY||e.key===INDEX_KEY||(perfilClave&&e.key===STORAGE_PREFIX+perfilClave)){perfilClave=localStorage.getItem(ACTIVE_KEY)||perfilClave;cargarPerfiles();cargarDescubrimientos();renderizar();}});
  }
  document.addEventListener("DOMContentLoaded",iniciar);
})();