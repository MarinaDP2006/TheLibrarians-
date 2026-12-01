(() => {
  "use strict";
  const D = DATOS_JUEGO;
  if (!D) return;
  const $ = selector => document.querySelector(selector);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let filtro = "todos";
  let busqueda = "";
  let registros = [];
  let mapa = new Map();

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
      descripcion:p.descripcion, imagen:p.imagen || "", fuente:p.fuente || "", fuenteImagen:p.fuenteImagen || "", clave:p.id,
      departamentos:clasificarDepartamento(p.rol), metadatos:[{etiqueta:"Época",valor:p.epoca},{etiqueta:"Cargo",valor:p.rol},{etiqueta:"Habilidades",valor:(p.habilidades||[]).join(" · ")},{etiqueta:"Estado del retrato",valor:p.estadoImagen==="verificada"?"Verificado en fuente oficial":"Pendiente de verificación"},{etiqueta:"Frase de ambientación (no es diálogo literal)",valor:p.cita}]
    }));
    Object.values(D.artefactos || {}).forEach(a => add({
      id:"artefacto:"+a.id, tipo:"artefacto", nombre:a.nombre, subtitulo:a.origen || "Reliquia catalogada",
      descripcion:a.poder, imagen:a.imagen || "", clave:a.id, fuente:a.fuente||"", metadatos:[{etiqueta:"Origen",valor:a.origen},{etiqueta:"Poder o propiedad",valor:a.poder}]
    }));
    Object.values(D.villanos || {}).forEach(v => add({
      id:"antagonista:"+v.id, tipo:"antagonista", nombre:v.nombre, subtitulo:v.titulo || "Expediente de amenaza",
      descripcion:v.descripcion, imagen:v.imagen || "", clave:v.id, fuente:v.fuente||"", metadatos:[{etiqueta:"Título",valor:v.titulo}]
    }));
    Object.values(D.dependenciasBiblioteca || []).forEach(d => add({
      id:"dependencia:"+d.id, tipo:"dependencia", nombre:d.nombre, subtitulo:d.tipo,
      descripcion:d.descripcion, imagen:d.imagen||"", clave:d.id, fuente:d.fuente||"", fuenteImagen:d.fuenteImagen||"", metadatos:[{etiqueta:"Tipo de dependencia",valor:d.tipo}]
    }));
    Object.values(D.bibliotecas || {}).forEach(b => add({
      id:"biblioteca:"+b.id, tipo:"biblioteca", nombre:b.nombre, subtitulo:b.tipo+" · "+b.ubicacion,
      descripcion:b.descripcion, imagen:b.imagen||"", clave:b.id, fuente:b.fuente||"", metadatos:[{etiqueta:"Tipo",valor:b.tipo},{etiqueta:"Ubicación",valor:b.ubicacion}]
    }));
    Object.values(D.lineasLey || []).forEach(l => add({
      id:"linea:"+l.id, tipo:"linea", nombre:l.nombre, subtitulo:l.tipo,
      descripcion:l.descripcion, imagen:l.imagen||"", clave:l.id, fuente:l.fuente||"", metadatos:[{etiqueta:"Clasificación",valor:l.tipo}],
      referencias:(l.referencias||[]).map(eid=>{const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);return ep?{tipo:"EPISODIO",titulo:ep.tituloOriginal,detalle:"Temporada "+ep.temporada+" · Episodio "+ep.episodio+" · "+ep.fechaEmision}:null;}).filter(Boolean)
    }));
    Object.values(D.magia || []).forEach(m => add({
      id:"magia:"+m.id, tipo:"magia", nombre:m.nombre, subtitulo:m.tipo,
      descripcion:m.descripcion, imagen:m.imagen||"", clave:m.id, fuente:m.fuente||"", metadatos:[{etiqueta:"Clasificación",valor:m.tipo}],
      referencias:(m.referencias||[]).map(eid=>{const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);return ep?{tipo:"EPISODIO",titulo:ep.tituloOriginal,detalle:"Temporada "+ep.temporada+" · Episodio "+ep.episodio+" · "+ep.fechaEmision}:null;}).filter(Boolean)
    }));
    (D.episodiosSerie || []).forEach(ep => add({
      id:"episodio:"+ep.id, tipo:"episodio",
      nombre:"T"+ep.temporada+" · E"+String(ep.episodio).padStart(2,"0")+" · "+ep.tituloOriginal,
      subtitulo:ep.fechaEmision||"Fecha no registrada", descripcion:ep.sinopsis||"Sinopsis no disponible.",
      clave:ep.id, metadatos:[{etiqueta:"Temporada",valor:ep.temporada},{etiqueta:"Episodio",valor:ep.episodio},{etiqueta:"Fecha de emisión",valor:ep.fechaEmision},{etiqueta:"Estado del registro",valor:ep.estadoContenido}]
    }));
    (D.archivoPeliculas || []).forEach(p => add({
      id:"pelicula:"+p.id, tipo:"pelicula", nombre:p.tituloEspanol||p.tituloOriginal,
      subtitulo:(p.anio||"Año desconocido")+" · Película "+p.numero,
      descripcion:p.sinopsis||"Sinopsis no disponible.", clave:p.id,
      metadatos:[{etiqueta:"Título original",valor:p.tituloOriginal},{etiqueta:"Año",valor:p.anio},{etiqueta:"Campaña relacionada",valor:p.misionId},{etiqueta:"Conexión narrativa",valor:p.conexion}]
    }));
    const enlazar = (a,b) => {
      const x=porId.get(a), y=porId.get(b);
      if(!x||!y||a===b)return;
      if(!x.relaciones.includes(b))x.relaciones.push(b);
      if(!y.relaciones.includes(a))y.relaciones.push(a);
    };
    (D.archivoPeliculas || []).forEach(p => {
      const relacionados=["pelicula:"+p.id];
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
    (D.episodiosSerie||[]).forEach(ep=>{
      const id="episodio:"+ep.id;
      (ep.personajesRelacionados||[]).forEach(pid=>enlazar(id,"personaje:"+pid));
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
        enlazar(id,"episodio:"+eid);
        const ep=(D.episodiosSerie||[]).find(x=>x.id===eid);
        (ep&&ep.personajesRelacionados||[]).forEach(pid=>rel.push("personaje:"+pid));
      });
      [...new Set(rel)].forEach(ref=>enlazar(id,ref));
    });
    return lista;
  }
  function tituloTipo(tipo){return ({personaje:"PERSONAL",artefacto:"ARTEFACTO",antagonista:"AMENAZA",lugar:"LUGAR",biblioteca:"BIBLIOTECA / ANEXO",dependencia:"DEPENDENCIA",linea:"LÍNEA LEY",magia:"MAGIA",episodio:"EPISODIO",pelicula:"PELÍCULA"})[tipo]||"REGISTRO";}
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
      [r.nombre,r.subtitulo,r.descripcion,(r.metadatos||[]).map(x=>x.etiqueta+" "+x.valor).join(" "),(r.referencias||[]).map(ref=>ref.titulo+" "+ref.detalle).join(" ")]
        .some(valor=>normalizarTexto(valor).includes(busqueda)));
    const grupos=[["personaje","Personal de la Biblioteca"],["artefacto","Cámara de Antigüedades"],["antagonista","Expedientes de Amenazas"],["lugar","Lugares y Escenarios"],["biblioteca","Bibliotecas y Anexos"],["dependencia","Salas y Dependencias"],["linea","Cartografía de Líneas Ley"],["magia","Fenómenos y Prácticas Mágicas"],["pelicula","Archivo cinematográfico"],["episodio","Archivo de episodios"]];
    const total=filtrados.length;
    const resumen=$("#enc-total-registros");
    if(resumen) resumen.textContent=total+" registros en consulta";
    $("#enc-resultados").innerHTML=grupos.map(([tipo,titulo])=>{
      const items=filtrados.filter(r=>r.tipo===tipo);
      if(!items.length)return "";
      return '<section class="enc-grupo"><header class="enc-grupo-head"><div><span class="enc-label">VOLUMENES DEL ARCHIVO</span><h2>'+titulo+'</h2></div><span class="enc-contador">'+items.length+' registros</span></header><div class="enc-grid">'+items.map(tarjeta).join("")+'</div></section>';
    }).join("")||'<p class="enc-vacio">'+(busqueda?'No hay expedientes que coincidan con «'+esc($("#enc-buscar").value.trim())+'». Prueba con otro término o cambia la categoría.':'No hay registros en esta categoría.')+'</p>';
    $("#enc-resultados").setAttribute("aria-label",filtrados.length+" registros encontrados");
    $("#enc-resultados").querySelectorAll("[data-registro]").forEach(b=>b.addEventListener("click",()=>abrirFicha(b.dataset.registro)));
  }
  function tarjeta(r) {
    const imagen=r.imagen?'<img src="'+esc(r.imagen)+'" alt="'+esc(r.nombre)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest(\'.enc-libro-retrato\').classList.add(\'sin-retrato\');this.remove()">':'';
    const tipo=esc((r.departamentos||[]).join(" · ")||tituloTipo(r.tipo));
    const descripcion=r.descripcion?'<span class="enc-card-desc">'+esc(r.descripcion)+'</span>':'';
    return '<button class="enc-libro enc-volumen" type="button" data-registro="'+esc(r.id)+'" aria-label="Abrir volumen: '+esc(r.nombre)+'">'+
      '<span class="enc-libro-cubierta">'+
        '<span class="enc-libro-banda"></span>'+
        '<span class="enc-libro-clasificacion">'+tipo+'</span>'+
        '<span class="enc-libro-retrato '+(!imagen?'sin-retrato':'')+'">'+(imagen||'<span aria-hidden="true">✦</span>')+'</span>'+
        '<strong class="enc-libro-titulo">'+esc(r.nombre)+'</strong>'+
        '<span class="enc-libro-subtitulo">'+esc(r.subtitulo||"Registro de archivo")+'</span>'+
        descripcion+
        '<span class="enc-libro-folio">CONSULTA ABIERTA</span>'+
        '<span class="enc-card-sello">✦</span>'+
      '</span></button>';
  }
  function renderizarReferencias(r) {
    const referencias=r.referencias||[];
    if(!referencias.length)return "";
    return '<section class="enc-origen"><h3>Crónicas de origen</h3><ul>'+referencias.map(ref=>'<li><span>'+esc(ref.tipo)+'</span><strong>'+esc(ref.titulo)+'</strong><small>'+esc(ref.detalle||"")+'</small></li>').join("")+'</ul></section>';
  }
  function renderizarFuente(r) {
    const enlaces=[];
    if(r.fuente) enlaces.push('<a href="'+esc(r.fuente)+'" target="_blank" rel="noopener noreferrer">Referencia del registro ↗</a>');
    if(r.fuenteImagen) enlaces.push('<a href="'+esc(r.fuenteImagen)+'" target="_blank" rel="noopener noreferrer">'+(r.estadoImagen==="verificada"?"Imagen original del retrato ↗":"Referencia de imagen pendiente de verificar ↗")+"</a>");
    if(!enlaces.length)return "";
    return '<p class="enc-fuente"><span>PROCEDENCIA Y REFERENCIAS</span>'+enlaces.join('<span class="enc-fuente-separador"> · </span>')+'</p>';
  }
  function renderizarMetadatos(r) {
    const datos=(r.metadatos||[]).filter(x=>x.valor!==undefined&&x.valor!==null&&String(x.valor).trim()!=="");
    if(!datos.length)return "";
    return '<dl class="enc-metadatos">'+datos.map(x=>'<div><dt>'+esc(x.etiqueta)+'</dt><dd>'+esc(Array.isArray(x.valor)?x.valor.join(" · "):x.valor)+'</dd></div>').join("")+'</dl>';
  }
  function abrirFicha(id) {
    const r=mapa.get(id); if(!r)return;
    const relacionados=r.relaciones.map(ref=>mapa.get(ref)).filter(Boolean);
    const dialogo=$("#enc-dialogo");
    const retrato=r.imagen?
      '<figure class="enc-retrato"><img class="enc-ficha-img" src="'+esc(r.imagen)+'" alt="'+esc(r.nombre)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" onerror="this.closest(\'figure\').hidden=true"><figcaption>Imagen de archivo · '+esc(r.nombre)+'</figcaption></figure>':
      '<div class="enc-retrato enc-retrato-vacio"><span>✦</span><small>IMAGEN NO DISPONIBLE EN EL CATÁLOGO</small></div>';
    const contenido=
      '<p class="enc-ficha-desc">'+esc(r.descripcion||"Este registro no contiene una descripción adicional.")+'</p>'+
      renderizarMetadatos(r)+renderizarReferencias(r)+renderizarFuente(r)+
      '<section class="enc-relaciones"><h3>Registros relacionados</h3>'+(relacionados.length?relacionados.map(x=>'<button type="button" data-rel="'+esc(x.id)+'"><span>'+tituloTipo(x.tipo)+'</span>'+esc(x.nombre)+'</button>').join(""):'<p>No hay relaciones documentadas para este registro.</p>')+'</section>';
    dialogo.innerHTML=
      '<article class="enc-libro-abierto">'+
        '<section class="enc-pagina enc-pagina-izq">'+
          '<button class="enc-cerrar" type="button" aria-label="Cerrar volumen">×</button>'+
          '<span class="enc-pagina-cabecera">ARCHIVO DE LA BIBLIOTECA · '+tituloTipo(r.tipo)+'</span>'+
          retrato+
          '<p class="enc-pagina-nota">CONSULTA PÚBLICA · REGISTRO COMPLETO</p>'+
          '<span class="enc-pagina-folio">FOLIO · '+esc(r.id.split(":").pop().toUpperCase())+'</span>'+
        '</section>'+
        '<section class="enc-pagina enc-pagina-der">'+
          '<span class="enc-label">REGISTRO · '+tituloTipo(r.tipo)+'</span>'+
          '<h2>'+esc(r.nombre)+'</h2>'+
          '<p class="enc-ficha-sub">'+esc(r.subtitulo||"")+'</p>'+
          contenido+
          '<button class="enc-cerrar-sec" type="button">Cerrar volumen</button>'+
        '</section>'+
      '</article>';
    const cerrar=()=>dialogo.close();
    dialogo.querySelectorAll(".enc-cerrar,.enc-cerrar-sec").forEach(b=>b.addEventListener("click",cerrar));
    dialogo.querySelectorAll("[data-rel]").forEach(b=>b.addEventListener("click",()=>abrirFicha(b.dataset.rel)));
    if(!dialogo.open)dialogo.showModal();
  }
  function iniciar() {
    registros=construirRegistros(); mapa=new Map(registros.map(r=>[r.id,r]));
    renderizar();
    $("#enc-buscar").addEventListener("input",e=>{busqueda=normalizarTexto(e.target.value.trim());renderizar();});
    document.querySelectorAll("[data-filtro]").forEach(b=>b.addEventListener("click",()=>{
      filtro=b.dataset.filtro;
      document.querySelectorAll("[data-filtro]").forEach(x=>{const activo=x===b;x.classList.toggle("activo",activo);x.setAttribute("aria-pressed",String(activo));});
      renderizar();
    }));
    const categoriaInicial=new URLSearchParams(window.location.search).get("categoria");
    const botonInicial=[...document.querySelectorAll("[data-filtro]")].find(b=>b.dataset.filtro===categoriaInicial);
    if(botonInicial)botonInicial.click();
  }
  document.addEventListener("DOMContentLoaded",iniciar);
})();