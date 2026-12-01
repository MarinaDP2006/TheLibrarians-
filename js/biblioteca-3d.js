/**
 * Biblioteca inmersiva de The Librarians.
 * Recreación espacial de la Reading Room y el Corridor of Doors:
 * geometría 3D propia y retratos fotográficos oficiales, sin imágenes generadas.
 */
(async function iniciarBiblioteca3D() {
  const mount = document.getElementById("biblioteca-3d");
  const canvas = document.getElementById("biblioteca-3d-canvas");
  const estado = document.getElementById("biblioteca-3d-estado");
  if (!mount || !canvas) return;

  const puertas = [
    { id:"lectura", nombre:"Sala de Lectura", detalle:"La mayor colección de libros de la Biblioteca y su imagen más reconocible.", href:"enciclopedia.html?categoria=todos", color:0x9b7545 },
    { id:"antiguedades", nombre:"Sala de Antigüedades", detalle:"La sala más antigua de esta encarnación de la Biblioteca; conserva artefactos de gran poder.", href:"enciclopedia.html?categoria=artefacto", color:0x9d633f },
    { id:"catalogo", nombre:"Catálogo de Fichas", detalle:"El índice que permite localizar libros y acceder al conocimiento de la Biblioteca.", href:"enciclopedia.html?categoria=todos", color:0x7d8b8b },
    { id:"corredor", nombre:"Corredor de las Puertas", detalle:"Pasillo de umbrales que funcionan como portales hacia lugares dentro y fuera de la Biblioteca.", href:"enciclopedia.html?categoria=biblioteca", color:0x668d83 },
    { id:"moderna", nombre:"Ala de Artefactos Modernos", detalle:"El ala más reciente, destinada a objetos creados en épocas modernas.", href:"enciclopedia.html?categoria=artefacto", color:0x76618e },
    { id:"restringida", nombre:"Sección Restringida", detalle:"Área donde se custodian artefactos especialmente peligrosos y sistemas de seguridad.", href:"enciclopedia.html?categoria=dependencia", color:0x8e5147 },
    { id:"recuerdos", nombre:"Cámara de los Recuerdos", detalle:"La Sala de las Velas: cada llama está vinculada al alma de alguien relacionado con la Biblioteca.", href:"enciclopedia.html?categoria=dependencia", color:0xb38a4d },
    { id:"catacumbas", nombre:"Catacumbas", detalle:"Red subterránea de la Biblioteca; su fractura puede liberar el Mal Puro.", href:"enciclopedia.html?categoria=dependencia", color:0x665b52 },
    { id:"mazmorra", nombre:"Calabozo de la Biblioteca", detalle:"Dependencia oculta bajo la entrada principal, vinculada a la custodia de Nicole Noone.", href:"enciclopedia.html?categoria=dependencia", color:0x714b45 }
  ];

  const retratos = [
    { nombre:"Flynn Carsen", url:"https://ovationtv.com/app/uploads/2019/05/Noah_Wyle_as_Flynn_Carsen_Librarians_thumb-255x260-c-default.jpg" },
    { nombre:"Eve Baird", url:"https://ovationtv.com/app/uploads/2019/05/Rebecca_Romijn_as_Eve_Baird_Librarians_thumb-255x260-c-default.jpg" },
    { nombre:"Cassandra Cillian", url:"https://ovationtv.com/app/uploads/2019/05/Lindy_Booth_as_Cassandra_Cillian_Librarians_thumb-255x260-c-default.jpg" },
    { nombre:"Jacob Stone", url:"https://ovationtv.com/app/uploads/2019/05/Christian_Kane_as_Jacob_Stone_Librarians_thumb-255x260-c-default.jpg" },
    { nombre:"Ezekiel Jones", url:"https://ovationtv.com/app/uploads/2019/05/John_Kim_as_Ezekiel_Jone_Librarians_thumb-255x260-c-default.jpg" },
    { nombre:"Jenkins", url:"https://ovationtv.com/app/uploads/2019/05/John_Larroquette_as_Jenkins_Librarians_thumb-255x260-c-default.jpg" }
  ];

  try {
    const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js");
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const libraryInterior = new THREE.Group();
    scene.add(libraryInterior);
    scene.background = new THREE.Color(0x080b0e);
    scene.fog = new THREE.FogExp2(0x080b0e, 0.018);

    const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 90);
    const target = new THREE.Vector3(0, 2.25, -2.7);
    let yaw = 0;
    let pitch = -0.035;
    let distance = 13.8;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias:true, alpha:false, powerPreference:"high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const mat = (color, roughness=0.78, metalness=0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
    const darkWood = mat(0x241810);
    const wood = mat(0x50351f);
    const woodLight = mat(0x785333);
    const brass = mat(0xb18a50,0.34,0.72);
    const stone = mat(0x393431);
    const floorMat = mat(0x33251b);
    const bookColors = [0x56352a,0x243b3a,0x4b4931,0x5a2930,0x30394c,0x765238,0x3e2d49,0x74623e,0x273b32];

    const addBox = (parent, w,h,d, material, x,y,z, cast=true, receive=true) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
      mesh.position.set(x,y,z);
      mesh.castShadow = cast;
      mesh.receiveShadow = receive;
      parent.add(mesh);
      return mesh;
    };

    // Sala principal: suelo de madera, muros altos, galerías y arcos.
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(31,25),floorMat);
    floor.rotation.x = -Math.PI/2;
    floor.position.set(0,0,1);
    floor.receiveShadow = true;
    libraryInterior.add(floor);
    for(let i=0;i<34;i++){
      const plank = addBox(libraryInterior,30.5,0.025,0.025,mat(i%2?0x5a402a:0x47311f),0,0.018,-10.5+i*0.72,false,false);
      plank.receiveShadow = false;
    }
    addBox(libraryInterior,31,9.5,0.55,darkWood,0,4.7,-9.3);
    addBox(libraryInterior,0.55,9.5,25,stone,-15.25,4.7,1);
    addBox(scene,0.55,9.5,25,stone,15.25,4.7,1);
    addBox(libraryInterior,31,0.45,25,darkWood,0,9.45,1,false,false);
    addBox(libraryInterior,31,0.38,0.75,woodLight,0,0.18,-9.0);
    for(const x of [-14,-10,10,14]){
      const pillar = new THREE.Group();
      pillar.position.set(x,0,-2.5);
      libraryInterior.add(pillar);
      addBox(pillar,.62,8.5,.72,stone,0,4.25,0);
      addBox(pillar,.9,.42,1.0,brass,0,8.3,0);
      addBox(pillar,.9,.35,1.0,woodLight,0,.2,0);
    }

    // Iluminación cálida y contrastada, con sombras suaves.
    scene.add(new THREE.HemisphereLight(0xc9d2dc,0x24160e,1.15));
    const ambient = new THREE.AmbientLight(0x9b866a,0.45);
    scene.add(ambient);
    const chandelier = new THREE.PointLight(0xffd49a,95,24,1.65);
    chandelier.position.set(0,7.8,-1.2);
    chandelier.castShadow = true;
    scene.add(chandelier);
    const chandelierCore = new THREE.Mesh(new THREE.SphereGeometry(.22,20,16),new THREE.MeshBasicMaterial({color:0xffd69a}));
    chandelierCore.position.copy(chandelier.position);
    scene.add(chandelierCore);
    for(const x of [-10,-5,5,10]){
      const light = new THREE.PointLight(0xe5b977,34,13,1.8);
      light.position.set(x,5.6,-4);
      scene.add(light);
    }
    const frontFill = new THREE.DirectionalLight(0xb7c9d5,0.55);
    frontFill.position.set(-5,8,10);
    scene.add(frontFill);

    // Librerías laterales con lomos individuales, no una imagen plana.
    const interactive = [];
    const books = [];
    const makeBook = (x,y,z,rotation,color,targetIndex,special=false) => {
      const group = new THREE.Group();
      group.position.set(x,y,z);
      group.rotation.y = rotation;
      const width = special ? .38 : .23;
      const height = special ? .95 : .72 + ((targetIndex%3)*.035);
      const depth = special ? .2 : .15;
      const coverMat = mat(color,0.72);
      const pageMat = mat(0xc6b58e,0.92);
      addBox(group,width,height,depth,coverMat,0,height/2,0);
      addBox(group,width*.78,height*.91,depth*.72,pageMat,0,height/2,depth*.08,false,false);
      addBox(group,.045,height,depth*1.12,brass,-width/2+.018,height/2,0,false,false);
      const hinge = new THREE.Group();
      hinge.position.set(-width/2+.035,height/2,depth/2+.015);
      group.add(hinge);
      const cover = addBox(hinge,width*.52,height*.98,.045,coverMat,width*.26,0,0,false,false);
      cover.userData.isCover = true;
      group.userData = { kind:"book", targetIndex, originalPosition:group.position.clone(), originalRotation:group.rotation.clone(), hinge };
      group.traverse(o=>{ if(o.isMesh){o.userData.rootBook=group;} });
      scene.add(group);
      books.push(group);
      interactive.push(group.children[0]);
      // Un pequeño sello en el lomo de los tomos destacados.
      if(special){
        const seal = new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),brass);
        seal.position.set(0,height*.72,depth/2+.035);
        group.add(seal);
      }
      return group;
    };

    const buildShelf = (side, zCenter, shelfIndex) => {
      const x = side*13.85;
      const inward = side < 0 ? Math.PI/2 : -Math.PI/2;
      const shelf = new THREE.Group();
      shelf.position.set(x,0,zCenter);
      shelf.rotation.y = inward;
      libraryInterior.add(shelf);
      addBox(shelf,4.9,4.8,.72,darkWood,0,2.4,0);
      addBox(shelf,4.7,4.55,.18,wood,0,2.42,.39);
      addBox(shelf,.14,4.75,.88,wood,-2.42,2.42,.54);
      addBox(shelf,.14,4.75,.88,wood,2.42,2.42,.54);
      for(const y of [.35,1.55,2.78,4.0,4.72]){
        addBox(shelf,4.95,.16,.9,woodLight,0,y,.58);
      }
      for(let row=0;row<3;row++){
        for(let col=0;col<10;col++){
          const bookColor = bookColors[(col*3+row+shelfIndex)%bookColors.length];
          const targetIndex = (col+row+shelfIndex)%puertas.length;
          const bx = -1.25+col*.27;
          const by = .46+row*1.22;
          const bz = .11 + ((col+shelfIndex)%3)*.018;
          const book = makeBook(x,by,zCenter, inward, bookColor,targetIndex,false);
          // El lomo mira hacia el pasillo; cada volumen queda delante del fondo de la balda.
          book.position.set(x+Math.sin(inward)*.48,by,zCenter-Math.sin(inward)*bx);
          book.rotation.y = inward;
          book.userData.originalPosition.copy(book.position);
          book.userData.originalRotation.copy(book.rotation);
        }
      }
      // Travesaño superior tallado.
      addBox(shelf,5.1,.22,.98,brass,0,4.95,.5);
    };
    buildShelf(-1,-5.5,0);
    buildShelf(-1,1.0,1);
    buildShelf(1,-5.5,2);
    buildShelf(1,1.0,3);

    // Corredor de las Puertas: cada puerta abre un acceso real del portal.
    const doorRefs = [];
    const makePlaque = (label) => {
      const c = document.createElement("canvas");
      c.width = 512; c.height = 128;
      const ctx = c.getContext("2d");
      ctx.fillStyle = "#1a130d"; ctx.fillRect(0,0,512,128);
      ctx.strokeStyle = "#b8955d"; ctx.lineWidth = 5; ctx.strokeRect(8,8,496,112);
      ctx.fillStyle = "#ead9b5"; ctx.font = "600 34px Georgia"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(label.toUpperCase(),256,65,460);
      const texture = new THREE.CanvasTexture(c);
      texture.colorSpace = THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({map:texture});
    };
    const doorSpacing = 2.65;
    puertas.forEach((door,index)=>{
      const x = (index-(puertas.length-1)/2)*doorSpacing;
      const frame = new THREE.Group();
      frame.position.set(x,0,-8.92);
      libraryInterior.add(frame);
      addBox(frame,2.15,4.2,.36,wood,-.0,2.1,0);
      addBox(frame,1.82,3.8,.18,mat(0x17120e),0,2.0,.22,false,false);
      addBox(frame,.15,4.1,.48,brass,-1.03,2.05,.12);
      addBox(frame,.15,4.1,.48,brass,1.03,2.05,.12);
      addBox(frame,2.25,.18,.5,brass,0,4.18,.1);
      const pivot = new THREE.Group();
      pivot.position.set(-.86,.18,.34);
      frame.add(pivot);
      const leaf = addBox(pivot,1.72,3.72,.17,mat(door.color,0.56),.86,1.86,0);
      leaf.userData.kind = "door";
      leaf.userData.doorIndex = index;
      const panelMat = mat(0x2a2119);
      for(const py of [.78,2.62]){
        const panel = addBox(pivot,1.34,.9,.07,panelMat,.86,py,.12,false,false);
        panel.userData.kind="door";
        panel.userData.doorIndex=index;
      }
      const knob = new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),brass);
      knob.position.set(1.48,1.8,.16);
      pivot.add(knob);
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.72,.42),makePlaque(door.nombre));
      plaque.position.set(0,4.55,.18);
      frame.add(plaque);
      doorRefs.push({ ...door, frame, pivot, leaf, opening:false, navigated:false, openAmount:0 });
      interactive.push(leaf);
      frame.traverse(o=>{ if(o.isMesh && o.userData.kind==="door") interactive.push(o); });
    });

    // Mesa de consulta con siete volúmenes destacados que se pueden extraer y abrir.
    const table = new THREE.Group();
    table.position.set(0,0,3.0);
    libraryInterior.add(table);
    addBox(table,5.2,.28,2.35,woodLight,0,1.22,0);
    addBox(table,4.9,.08,2.12,brass,0,1.39,0,false,false);
    for(const x of [-2.15,2.15]) for(const z of [-.88,.88]) addBox(table,.24,1.2,.24,darkWood,x,.62,z);
    for(let i=0;i<7;i++){
      const book=makeBook(-1.85+i*.62,1.48,2.85+(i%2)*.42,0,bookColors[(i+2)%bookColors.length],i,true);
      book.position.set(-1.85+i*.62,1.48,2.85+(i%2)*.42);
      book.rotation.z = (i%2 ? -.06 : .04);
    }
    // Tintero, pluma y lámpara contemporánea de consulta: lo antiguo y lo actual conviven.
    const inkwell = new THREE.Mesh(new THREE.CylinderGeometry(.13,.17,.28,20),mat(0x161b1d,.28,.5));
    inkwell.position.set(1.95,1.62,3.0); table.add(inkwell);
    const pen = new THREE.Mesh(new THREE.CylinderGeometry(.025,.01,.8,10),brass);
    pen.position.set(2.35,1.8,3.0); pen.rotation.z=-.25; table.add(pen);
    const deskLamp = new THREE.PointLight(0xffd49b,18,6,2);
    deskLamp.position.set(0,3.5,3.0); scene.add(deskLamp);

    // Retratos fotográficos oficiales en marcos de archivo.
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");
    retratos.forEach((portrait,index)=>{
      const side = index<3 ? -1 : 1;
      const slot = index%3;
      const frame = new THREE.Group();
      frame.position.set(side*14.88,5.15,3.6-slot*3.1);
      frame.rotation.y = side<0 ? Math.PI/2 : -Math.PI/2;
      scene.add(frame);
      addBox(frame,1.75,2.15,.18,brass,0,0,0);
      const backing = addBox(frame,1.55,1.95,.08,darkWood,0,0,.12,false,false);
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(1.42,1.7),new THREE.MeshBasicMaterial({color:0x7e6a4e}));
      plane.position.z=.19; frame.add(plane);
      loader.load(portrait.url,texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;
        plane.material.map=texture;
        plane.material.color.set(0xffffff);
        plane.material.needsUpdate=true;
      },undefined,()=>{});
      const plaque = new THREE.Mesh(new THREE.PlaneGeometry(1.45,.24),makePlaque(portrait.nombre));
      plaque.position.set(0,-1.15,.2); frame.add(plaque);
    });

    // Una escalera y una galería superior dan escala vertical a la sala.
    addBox(libraryInterior,6.8,.35,1.15,woodLight,-10,2.5,2.8);
    for(let i=0;i<8;i++) addBox(libraryInterior,.68,.28,1.05,woodLight,-12.7+i*.68,2.5+i*.34,2.25-i*.18);
    addBox(libraryInterior,7.8,.18,.24,brass,-10,5.3,-1.0);
    addBox(scene,7.8,.18,.24,brass,10,5.3,-1.0);


    // Cada puerta conduce a una dependencia 3D propia. No se abandona la Biblioteca para ver una tarjeta.
    const roomGroups = new Map();
    let activeRoom = null;
    const roomHud = document.getElementById("biblioteca-3d-sala");
    const roomTitle = document.getElementById("biblioteca-3d-sala-titulo");
    const roomText = document.getElementById("biblioteca-3d-sala-texto");
    const roomArchive = document.getElementById("biblioteca-3d-sala-archivo");
    const roomBack = document.getElementById("biblioteca-3d-sala-volver");
    const buildRoom = door => {
      const group = new THREE.Group();
      const wall = mat(0x282522), trim = mat(0x927247,.42,.35), floor = mat(0x30271f);
      addBox(group,24,.24,20,floor,0,.02,0);
      addBox(group,24,7,.35,wall,0,3.5,-9.8);
      addBox(group,.35,7,20,wall,-11.8,3.5,0);
      addBox(group,.35,7,20,wall,11.8,3.5,0);
      addBox(group,24,.25,20,mat(0x151719),0,7.1,0,false,false);
      for(const x of [-10.8,10.8]) addBox(group,.28,6.7,.3,trim,x,3.35,-9.5);
      if(door.id==="lectura"){
        for(const x of [-9,-5,5,9]) {
          addBox(group,2.2,5.7,.65,wood,x,2.85,-7.7);
          for(const y of [1.0,2.25,3.5,4.75,5.55]) addBox(group,2.28,.13,.9,woodLight,x,y,-7.25);
          for(let row=0;row<4;row++) for(let col=0;col<7;col++) addBox(group,.18,.72,.24,mat(bookColors[(row*7+col)%bookColors.length]),x-0.88+col*.29,1.35+row*1.12,-6.95);
        }
        addBox(group,5.8,.25,2.4,woodLight,0,1.25,1.5);
        for(const x of [-2.4,2.4]) addBox(group,.22,1.2,.22,wood,x,.6,1.5);
        for(let i=0;i<5;i++) addBox(group,.3,.11,.45,mat(bookColors[i]),-1.6+i*.72,1.44,1.45);
      } else if(door.id==="antiguedades"||door.id==="moderna"){
        for(let i=0;i<5;i++){
          const x=-8+i*4;
          addBox(group,2.15,.22,2.1,trim,x,.8,-1.5);
          addBox(group,1.65,1.25,1.6,mat(door.id==="moderna"?0x293a42:0x4a3828),x,1.55,-1.5);
          const glass=new THREE.Mesh(new THREE.BoxGeometry(1.9,1.7,1.85),new THREE.MeshPhysicalMaterial({color:0xb7c9c7,transparent:true,opacity:.12,roughness:.08,metalness:.1}));
          glass.position.set(x,1.75,-1.5); group.add(glass);
          const artifact=new THREE.Mesh(i%2?new THREE.TorusKnotGeometry(.38,.12,80,12):new THREE.IcosahedronGeometry(.48,1),mat(i%2?0xb18a50:0x8c7654,.32,.72));
          artifact.position.set(x,1.65,-1.5); group.add(artifact);
        }
        for(const x of [-8,-4,0,4,8]) { const light=new THREE.PointLight(0xffd49a,10,5);light.position.set(x,4,-1.5);group.add(light); }
      } else if(door.id==="catalogo"){
        for(let row=0;row<2;row++) for(let col=0;col<5;col++){
          const x=-8+col*4, z=-5+row*5;
          addBox(group,2.7,2.4,1.2,wood,x,1.3,z);
          for(let drawer=0;drawer<3;drawer++){
            addBox(group,2.45,.58,.08,woodLight,x,0.48+drawer*.72,z+.64);
            addBox(group,.16,.12,.08,brass,x,0.48+drawer*.72,z+.71,false,false);
          }
        }
        addBox(group,5,.22,2.2,woodLight,0,1.05,3);
        for(let i=0;i<8;i++) addBox(group,.42,.035,.68,mat(0xc8b78f),-1.65+i*.46,1.19,2.8,false,false);
      } else if(door.id==="corredor"){
        for(let i=0;i<7;i++){
          const z=-7+i*2.15;
          addBox(group,.35,5.6,.4,trim,-8,2.8,z);
          addBox(group,.35,5.6,.4,trim,8,2.8,z);
          addBox(group,16,.3,.4,trim,0,5.6,z);
          for(const x of [-8,8]){
            addBox(group,1.65,3.8,.18,wood,x,1.95,z-.22);
            addBox(group,1.25,.12,.06,trim,x,2.0,z-.1,false,false);
          }
        }
      } else if(door.id==="restringida"){
        for(const x of [-9,-5,5,9]){
          addBox(group,2,5.8,.75,darkWood,x,2.9,-7.6);
          for(const y of [1.1,2.3,3.5,4.7,5.5]) addBox(group,2.1,.14,.9,trim,x,y,-7.2);
        }
        for(let i=0;i<13;i++) addBox(group,.09,4.8,.12,trim,-2.4+i*.4,2.4,-8.7);
        const warning=new THREE.PointLight(0x9d3027,18,8);warning.position.set(0,4,-5);group.add(warning);
      } else if(door.id==="recuerdos"){
        for(let row=0;row<4;row++) for(let col=0;col<7;col++){
          const x=-8+col*2.65,z=-5+row*3.1;
          addBox(group,.8,.42,.8,trim,x,.22,z);
          addBox(group,.18,.95,.18,mat(0x9b7a50),x,.85,z);
          const flame=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),new THREE.MeshBasicMaterial({color:0xffc56c}));
          flame.position.set(x,1.42,z);group.add(flame);
          const glow=new THREE.PointLight(0xffb85e,1.7,2.2);glow.position.set(x,1.55,z);group.add(glow);
        }
      } else if(door.id==="catacumbas"){
        for(let i=0;i<8;i++){
          const x=-9+i*2.55;
          addBox(group,.65,5.8,.7,stone,x,2.9,-6.8);
          addBox(group,.65,5.8,.7,stone,x,2.9,6.8);
        }
        addBox(group,8,.35,2.8,stone,0,.35,-2);
        const fissure=new THREE.PointLight(0xd05c28,22,10);fissure.position.set(0,.8,-2);group.add(fissure);
      } else if(door.id==="mazmorra"){
        for(const x of [-8,-3,3,8]){
          addBox(group,.2,5.8,.2,trim,x,2.9,-6.8);
          addBox(group,.2,5.8,.2,trim,x,2.9,-1.5);
          addBox(group,5.2,.2,.2,trim,(x===-8||x===-3)?-5.5:5.5,5.5,-4.15);
          for(let bar=0;bar<7;bar++) addBox(group,.08,4.8,.12,trim,x-1.2+bar*.4,2.4,-6.5);
        }
      }
      group.visible=false;
      scene.add(group);
      roomGroups.set(door.id,group);
      return group;
    };
    const returnToLibrary = () => {
      if(activeRoom) activeRoom.visible=false;
      activeRoom=null;
      libraryInterior.visible=true;
      if(roomHud) roomHud.hidden=true;
      yaw=0; pitch=-.035; distance=13.8; target.set(0,2.25,-2.7);
      doorRefs.forEach(door=>{door.opening=false;door.navigated=false;door.openAmount=0;door.pivot.rotation.y=0;});
      updateCamera();
      if(estado) estado.textContent="Sala central · arrastra para explorar y abre cualquiera de las puertas.";
    };
    const enterRoom = door => {
      if(!door)return;
      libraryInterior.visible=false;
      activeRoom=roomGroups.get(door.id)||buildRoom(door);
      activeRoom.visible=true;
      door.opening=false;
      yaw=0; pitch=-.025; distance=13.2; target.set(0,2.2,-2.1);
      updateCamera();
      if(roomTitle) roomTitle.textContent=door.nombre;
      if(roomText) roomText.textContent=door.detalle;
      if(roomArchive) roomArchive.href=door.href;
      if(roomHud) roomHud.hidden=false;
      if(estado) estado.textContent="Has entrado en "+door.nombre+". Explora la estancia y sus elementos.";
    };
    if(roomBack) roomBack.addEventListener("click",returnToLibrary);
    if(roomArchive) roomArchive.addEventListener("click",()=>{if(activeRoom&&roomArchive.href)window.location.href=roomArchive.href;});

    const ficha = document.getElementById("biblioteca-3d-ficha");
    const fichaTitulo = document.getElementById("biblioteca-3d-ficha-titulo");
    const fichaTexto = document.getElementById("biblioteca-3d-ficha-texto");
    const abrirFicha = document.getElementById("biblioteca-3d-ficha-abrir");
    let libroSeleccionado = null;
    let destinoFicha = 0;

    const closeBook = () => {
      if(!libroSeleccionado) { if(ficha) ficha.hidden=true; return; }
      libroSeleccionado.userData.selected=false;
      libroSeleccionado.userData.returning=true;
      libroSeleccionado = null;
      if(ficha) ficha.hidden=true;
    };
    const showBook = (book) => {
      if(libroSeleccionado && libroSeleccionado!==book) closeBook();
      libroSeleccionado=book;
      destinoFicha=book.userData.targetIndex;
      book.userData.returning=false;
      book.userData.selected=true;
      const door=puertas[destinoFicha];
      if(fichaTitulo) fichaTitulo.textContent=door.nombre;
      if(fichaTexto) fichaTexto.textContent=door.detalle;
      if(ficha) ficha.hidden=false;
      if(estado) estado.textContent="Has extraído un volumen. Su registro señala una puerta de la Biblioteca.";
    };
    const openDoor = (door) => {
      if(!door || door.opening) return;
      closeBook();
      door.opening=true;
      door.navigated=false;
      if(estado) estado.textContent="La puerta se está abriendo…";
    };
    if(abrirFicha) abrirFicha.addEventListener("click",()=>{
      const door=doorRefs[destinoFicha];
      if(door) openDoor(door);
    });
    const closeButton=document.getElementById("biblioteca-3d-cerrar");
    if(closeButton) closeButton.addEventListener("click",closeBook);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let pointerDown = null;
    let dragged = false;
    const updateCamera = () => {
      const cosPitch=Math.cos(pitch);
      camera.position.set(
        target.x+Math.sin(yaw)*distance*cosPitch,
        target.y+Math.sin(pitch)*distance,
        target.z+Math.cos(yaw)*distance*cosPitch
      );
      camera.lookAt(target);
    };
    updateCamera();

    const resetView = () => { if(activeRoom){returnToLibrary();return;} yaw=0; pitch=-.035; distance=13.8; target.set(0,2.25,-2.7); updateCamera(); };
    const resetButton=document.getElementById("biblioteca-3d-restablecer");
    if(resetButton) resetButton.addEventListener("click",resetView);

    const onPointerDown = event => {
      pointerDown={x:event.clientX,y:event.clientY};
      dragged=false;
      canvas.setPointerCapture(event.pointerId);
    };
    const onPointerMove = event => {
      if(!pointerDown) return;
      const dx=event.clientX-pointerDown.x;
      const dy=event.clientY-pointerDown.y;
      if(Math.abs(dx)+Math.abs(dy)>3) dragged=true;
      if(dragged){
        yaw-=dx*.004;
        pitch=Math.max(-.32,Math.min(.24,pitch+dy*.0028));
        pointerDown={x:event.clientX,y:event.clientY};
        updateCamera();
      }
    };
    const onPointerUp = event => {
      if(!pointerDown) return;
      if(!dragged){
        const rect=canvas.getBoundingClientRect();
        pointer.set(((event.clientX-rect.left)/rect.width)*2-1,-((event.clientY-rect.top)/rect.height)*2+1);
        raycaster.setFromCamera(pointer,camera);
        const hit=raycaster.intersectObjects(interactive,true).find(item=>item.object.userData.kind==="door"||item.object.userData.rootBook);
        if(hit){
          const object=hit.object;
          const doorIndex=object.userData.doorIndex;
          if(Number.isInteger(doorIndex)) openDoor(doorRefs[doorIndex]);
          else {
            const book=object.userData.rootBook;
            if(book) showBook(book);
          }
        }
      }
      pointerDown=null;
    };
    canvas.addEventListener("pointerdown",onPointerDown);
    canvas.addEventListener("pointermove",onPointerMove);
    canvas.addEventListener("pointerup",onPointerUp);
    canvas.addEventListener("pointercancel",()=>{pointerDown=null;});
    canvas.addEventListener("wheel",event=>{
      event.preventDefault();
      distance=Math.max(8.5,Math.min(20,distance+event.deltaY*.012));
      updateCamera();
    },{passive:false});

    const keys=new Set();
    window.addEventListener("keydown",event=>{
      if(["w","a","s","d","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(event.key)) keys.add(event.key.toLowerCase());
    });
    window.addEventListener("keyup",event=>keys.delete(event.key.toLowerCase()));

    const resize=()=>{
      const rect=mount.getBoundingClientRect();
      if(!rect.width||!rect.height) return;
      renderer.setSize(rect.width,rect.height,false);
      camera.aspect=rect.width/rect.height;
      camera.updateProjectionMatrix();
    };
    const observer=new ResizeObserver(resize);
    observer.observe(mount);
    resize();

    const clock=new THREE.Clock();
    const animate=()=>{
      const delta=Math.min(clock.getDelta(),.04);
      if(keys.has("a")) yaw+=delta*.75;
      if(keys.has("d")) yaw-=delta*.75;
      if(keys.has("w")) distance=Math.max(8.5,distance-delta*3.2);
      if(keys.has("s")) distance=Math.min(20,distance+delta*3.2);
      if(keys.size) updateCamera();

      books.forEach(book=>{
        const u=book.userData;
        if(u.selected){
          book.position.z=THREE.MathUtils.damp(book.position.z,u.originalPosition.z+1.55,5,delta);
          book.position.y=THREE.MathUtils.damp(book.position.y,u.originalPosition.y+.18,5,delta);
          if(u.hinge) u.hinge.rotation.y=THREE.MathUtils.damp(u.hinge.rotation.y,-1.85,5,delta);
        } else if(u.returning){
          book.position.lerp(u.originalPosition,Math.min(1,delta*5));
          book.rotation.y=THREE.MathUtils.damp(book.rotation.y,u.originalRotation.y,5,delta);
          if(u.hinge) u.hinge.rotation.y=THREE.MathUtils.damp(u.hinge.rotation.y,0,5,delta);
          if(book.position.distanceTo(u.originalPosition)<.025){
            u.returning=false; u.selected=false; book.position.copy(u.originalPosition); book.rotation.copy(u.originalRotation);
          }
        }
      });
      doorRefs.forEach(door=>{
        if(!door.opening) return;
        const goal=door.id==="restringida" ? 1.28 : -1.28;
        door.openAmount=THREE.MathUtils.damp(door.openAmount,goal, reduced?100:4.6,delta);
        door.pivot.rotation.y=door.openAmount;
        if(reduced || Math.abs(door.openAmount-goal)<.035){
          door.pivot.rotation.y=goal;
          if(!door.navigated){
            door.navigated=true;
            enterRoom(door);
          }
        }
      });
      renderer.render(scene,camera);
    };
    renderer.setAnimationLoop(()=>animate());
    document.documentElement.classList.add("biblioteca-webgl-activa");
    if(estado) estado.textContent="Sala central · arrastra para mirar, rueda para acercarte y abre una puerta para entrar en una dependencia.";
    const contextLost=event=>{
      event.preventDefault();
      renderer.setAnimationLoop(null);
      document.documentElement.classList.remove("biblioteca-webgl-activa");
      if(estado) estado.textContent="La vista 3D no está disponible en este dispositivo. Usa los accesos de texto.";
    };
    canvas.addEventListener("webglcontextlost",contextLost,false);
    document.addEventListener("visibilitychange",()=>{
      renderer.setAnimationLoop(document.hidden?null:()=>animate());
    });
  } catch(error) {
    console.warn("No se pudo iniciar la Biblioteca WebGL:",error);
    if(estado) estado.textContent="No se ha podido cargar la vista 3D. Los accesos alternativos siguen disponibles.";
  }
})();
