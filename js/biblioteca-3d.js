/**
 * THE LIBRARY · reconstrucción 3D de la Biblioteca de The Librarians.
 * Arquitectura y objetos son geometría 3D propia basada en fotogramas de la serie.
 * Los fotogramas locales se usan como referencia/proyección; los artefactos son recreaciones,
 * no escaneos oficiales ni modelos digitales publicados por la productora.
 */
(async function iniciarBiblioteca3D() {
  const mount=document.getElementById("biblioteca-3d");
  const canvas=document.getElementById("biblioteca-3d-canvas");
  const estado=document.getElementById("biblioteca-3d-estado");
  if(!mount||!canvas)return;
  const roomPanel=document.getElementById("biblioteca-3d-sala");
  const roomKicker=document.getElementById("biblioteca-3d-sala-kicker");
  const roomTitle=document.getElementById("biblioteca-3d-sala-titulo");
  const roomText=document.getElementById("biblioteca-3d-sala-texto");
  const roomImage=document.getElementById("biblioteca-3d-sala-imagen");
  const roomSource=document.getElementById("biblioteca-3d-sala-fuente");
  const roomArchive=document.getElementById("biblioteca-3d-sala-archivo");
  const roomBack=document.getElementById("biblioteca-3d-sala-volver");
  const roomClose=document.getElementById("biblioteca-3d-sala-cerrar");
  const reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  try {
    const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js");
    const scene=new THREE.Scene();
    scene.background=new THREE.Color(0x080c10);
    scene.fog=new THREE.FogExp2(0x080c10,.012);
    const camera=new THREE.PerspectiveCamera(54,1,.1,180);
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:"high-performance"});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.55));
    renderer.shadowMap.enabled=true;
    renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.12;

    const materials={
      walnut:new THREE.MeshStandardMaterial({color:0x382317,roughness:.72}),
      darkWood:new THREE.MeshStandardMaterial({color:0x1d120d,roughness:.8}),
      oak:new THREE.MeshStandardMaterial({color:0x65462b,roughness:.68}),
      oakLight:new THREE.MeshStandardMaterial({color:0x947047,roughness:.58}),
      brass:new THREE.MeshStandardMaterial({color:0xb18a50,metalness:.78,roughness:.28}),
      gold:new THREE.MeshPhysicalMaterial({color:0xd1ad68,metalness:.82,roughness:.2,clearcoat:.6}),
      stone:new THREE.MeshStandardMaterial({color:0x3c3934,roughness:.92}),
      marble:new THREE.MeshStandardMaterial({color:0x777066,roughness:.48}),
      glass:new THREE.MeshPhysicalMaterial({color:0xb6d1d1,metalness:.1,roughness:.08,transparent:true,opacity:.2,transmission:.35,thickness:.15}),
      velvet:new THREE.MeshStandardMaterial({color:0x45232a,roughness:.95}),
      paper:new THREE.MeshStandardMaterial({color:0xcbb98f,roughness:.94})
    };
    const bookColors=[0x4c2630,0x243b3b,0x57462c,0x303d50,0x6a4930,0x34253f,0x35452e,0x7b5d36,0x542e25];
    const addBox=(parent,w,h,d,material,x,y,z,cast=true,receive=true)=>{
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
      mesh.position.set(x,y,z);mesh.castShadow=cast;mesh.receiveShadow=receive;parent.add(mesh);return mesh;
    };
    const addCylinder=(parent,rt,rb,h,material,x,y,z,segments=32)=>{
      const mesh=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,segments),material);
      mesh.position.set(x,y,z);mesh.castShadow=true;mesh.receiveShadow=true;parent.add(mesh);return mesh;
    };
    const makePlaque=(label)=>{
      const c=document.createElement("canvas");c.width=512;c.height=128;
      const ctx=c.getContext("2d");ctx.fillStyle="#17110c";ctx.fillRect(0,0,512,128);
      ctx.strokeStyle="#b8955d";ctx.lineWidth=5;ctx.strokeRect(8,8,496,112);
      ctx.fillStyle="#ead9b5";ctx.font="600 32px Georgia";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.fillText(String(label).toUpperCase(),256,65,460);
      const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;
      return new THREE.MeshBasicMaterial({map:tex});
    };
    const loader=new THREE.TextureLoader();
    const loadTexture=(path,onReady)=>{
      loader.load(path,tex=>{
        tex.colorSpace=THREE.SRGBColorSpace;
        tex.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());
        if(onReady)onReady(tex);
      },undefined,()=>{});
    };
    const addPhotoPanel=(parent,path,x,y,z,w,h,rotationY=0)=>{
      const group=new THREE.Group();group.position.set(x,y,z);group.rotation.y=rotationY;parent.add(group);
      addBox(group,w+.24,h+.24,.16,materials.brass,0,0,0,false,false);
      addBox(group,w+.08,h+.08,.08,materials.darkWood,0,0,.09,false,false);
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:0x8c795e}));
      plane.position.z=.14;group.add(plane);
      loadTexture(path,tex=>{plane.material.map=tex;plane.material.color.set(0xffffff);plane.material.needsUpdate=true;});
      return group;
    };
    const addLight=(parent,color,intensity,x,y,z,distance=14)=>{
      const light=new THREE.PointLight(color,intensity,distance,1.7);light.position.set(x,y,z);parent.add(light);return light;
    };
    const makeBook=(parent,x,y,z,rotation=0,color=0x4b2d26,scale=1)=>{
      const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rotation;g.scale.setScalar(scale);parent.add(g);
      const cover=new THREE.MeshStandardMaterial({color,roughness:.8});
      addBox(g,.28,.92,.16,cover,0,.46,0);
      addBox(g,.23,.84,.105,materials.paper,0,.46,.035,false,false);
      addBox(g,.035,.92,.18,materials.brass,-.12,.46,.005,false,false);
      addBox(g,.018,.7,.018,materials.gold,.1,.46,.094,false,false);
      return g;
    };
    const buildShelf=(parent,x,y,z,width=5.8,height=6.2,rotation=0)=>{
      const g=new THREE.Group();g.position.set(x,y,z);g.rotation.y=rotation;parent.add(g);
      addBox(g,width,height,.62,materials.darkWood,0,height/2,0);
      addBox(g,width-.22,height-.22,.12,materials.walnut,0,height/2,.34);
      for(let row=0;row<5;row++){
        const shelfY=.28+row*(height-.55)/5;
        addBox(g,width+.08,.18,.9,materials.oakLight,0,shelfY,.48);
        let cursor=-width/2+.24;
        while(cursor<width/2-.3){
          const bookW=.16+Math.random()*.11;
          const bookH=.45+Math.random()*.58;
          const book=new THREE.Mesh(new THREE.BoxGeometry(bookW,bookH,.2),new THREE.MeshStandardMaterial({color:bookColors[Math.floor(Math.random()*bookColors.length)],roughness:.86}));
          book.position.set(cursor+bookW/2,shelfY+.09+bookH/2,.57);book.castShadow=true;g.add(book);cursor+=bookW+.035;
        }
      }
      addBox(g,width+.3,.2,1.02,materials.brass,0,height+.05,.45,false,false);
      return g;
    };
    const buildDesk=(parent,x,y,z,scale=1)=>{
      const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(scale);parent.add(g);
      addBox(g,4.2,.25,2.1,materials.oakLight,0,1.35,0);
      addBox(g,4,.07,1.92,materials.walnut,0,1.5,0,false,false);
      for(const dx of [-1.72,1.72])for(const dz of [-.72,.72])addBox(g,.22,1.28,.22,materials.darkWood,dx,.64,dz);
      for(let i=0;i<4;i++){const paper=addBox(g,.78,.018,.58,materials.paper,-1.15+i*.65,1.55,-.15+(i%2)*.24,false,false);paper.rotation.y=(i%2?-.12:.08);}
      makeBook(g,.45,1.56,.25,.04,0x4d3025,.68);
      addCylinder(g,.06,.12,.12,materials.brass,1.35,1.62,-.48,18);
      const stem=addCylinder(g,.025,.025,.62,materials.brass,1.35,1.96,-.48,12);stem.rotation.z=-.1;
      const shade=new THREE.Mesh(new THREE.ConeGeometry(.32,.35,24,1,true),materials.gold);shade.position.set(1.3,2.3,-.48);shade.rotation.z=Math.PI;g.add(shade);
      addLight(g,0xffc879,8,1.3,2.35,-.48,5);
      return g;
    };

    // Sala de Lectura: escala monumental, galerías altas, rosa de los vientos, mesas y escalera.
    const mainRoom=new THREE.Group();scene.add(mainRoom);
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(38,32),new THREE.MeshStandardMaterial({color:0x39291e,roughness:.48}));
    floor.rotation.x=-Math.PI/2;floor.position.set(0,.01,0);floor.receiveShadow=true;mainRoom.add(floor);
    for(let i=0;i<38;i++)addBox(mainRoom,37,.018,.025,materials.oakLight,0,.025,-15+i*.82,false,false);
    const compass=new THREE.Group();compass.position.set(0,.045,0);mainRoom.add(compass);
    const ring1=new THREE.Mesh(new THREE.RingGeometry(3.2,3.34,96),materials.gold);ring1.rotation.x=-Math.PI/2;compass.add(ring1);
    const ring2=new THREE.Mesh(new THREE.RingGeometry(2.65,2.72,96),materials.brass);ring2.rotation.x=-Math.PI/2;compass.add(ring2);
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4;const shape=new THREE.Shape();shape.moveTo(0,0);shape.lineTo(.34,2.55);shape.lineTo(0,1.35);shape.lineTo(-.34,2.55);shape.closePath();
      const mesh=new THREE.Mesh(new THREE.ShapeGeometry(shape),new THREE.MeshStandardMaterial({color:i%2?0x987344:0xd2b27a,metalness:.55,roughness:.34,side:THREE.DoubleSide}));
      mesh.rotation.x=-Math.PI/2;mesh.rotation.z=angle;mesh.position.y=.055;compass.add(mesh);
    }
    addCylinder(compass,.22,.22,.08,materials.gold,0,.07,0,48);
    addBox(mainRoom,38,13,.75,materials.darkWood,0,6.5,-15.8);
    addBox(mainRoom,.75,13,32,materials.darkWood,-18.8,6.5,0);
    addBox(mainRoom,.75,13,32,materials.darkWood,18.8,6.5,0);
    addBox(mainRoom,38,.55,32,materials.darkWood,0,13.1,0,false,false);
    for(const x of [-16,-11,-6,6,11,16]){
      addBox(mainRoom,.52,12,.65,materials.oak,x,6,-13.9);
      addBox(mainRoom,.9,.42,1.0,materials.brass,x,11.8,-13.9);
      addBox(mainRoom,.9,.3,1.0,materials.oakLight,x,.2,-13.9);
    }
    buildShelf(mainRoom,-17,0,-7,4.5,8,Math.PI/2);
    buildShelf(mainRoom,-17,0,2,4.5,8,Math.PI/2);
    buildShelf(mainRoom,17,0,-7,4.5,8,-Math.PI/2);
    buildShelf(mainRoom,17,0,2,4.5,8,-Math.PI/2);
    addBox(mainRoom,34,.5,4,materials.walnut,0,7.8,-11.8);
    addBox(mainRoom,34,.16,.22,materials.brass,0,8.35,-9.75);
    addBox(mainRoom,34,.16,.22,materials.brass,0,8.35,-13.7);
    for(let x=-16;x<=16;x+=1.2)addBox(mainRoom,.08,.75,.08,materials.brass,x,7.98,-9.75,false,false);
    addBox(mainRoom,34,.5,4,materials.walnut,0,7.8,11.8);
    addBox(mainRoom,34,.16,.22,materials.brass,0,8.35,9.75);
    for(let x=-16;x<=16;x+=1.2)addBox(mainRoom,.08,.75,.08,materials.brass,x,7.98,9.75,false,false);
    for(let i=0;i<15;i++)addBox(mainRoom,4.6,.24,1.0,materials.oakLight,13.5,1.1+i*.43,6.5-i*.92);
    addBox(mainRoom,4.6,.28,2.2,materials.walnut,13.5,7.1,-7.2);
    const rail1=addBox(mainRoom,.16,5.7,.16,materials.brass,11.25,4.2,.2);rail1.rotation.x=-.82;
    const rail2=addBox(mainRoom,.16,5.7,.16,materials.brass,15.75,4.2,.2);rail2.rotation.x=-.82;
    scene.add(new THREE.HemisphereLight(0xc9d3dc,0x24160e,1.35));
    scene.add(new THREE.AmbientLight(0xa58c6c,.38));
    const keyLight=new THREE.DirectionalLight(0xffdfae,2.2);keyLight.position.set(-7,16,8);keyLight.castShadow=true;keyLight.shadow.mapSize.set(1024,1024);scene.add(keyLight);
    for(const x of [-12,-6,0,6,12]){
      const fixture=new THREE.Group();fixture.position.set(x,10.8,-2);mainRoom.add(fixture);
      addCylinder(fixture,.045,.045,1.0,materials.brass,0,.5,0,12);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.68,.045,8,40),materials.gold);ring.position.y=-.15;fixture.add(ring);
      for(let i=0;i<6;i++){const a=i*Math.PI/3;addLight(fixture,0xffd08a,10,Math.cos(a)*.5,-.35,Math.sin(a)*.5,7);}
    }
    for(const x of [-17,17])for(const z of [-8,0,8]){
      addLight(mainRoom,0xffc47a,13,x,5,z,8);
      const sconce=new THREE.Mesh(new THREE.SphereGeometry(.16,14,12),new THREE.MeshBasicMaterial({color:0xffd28e}));sconce.position.set(x,5,z);mainRoom.add(sconce);
    }
    buildDesk(mainRoom,-6,0,-3,.9);buildDesk(mainRoom,6,0,-3,.9);
    buildDesk(mainRoom,-6,0,5,.9);buildDesk(mainRoom,6,0,5,.9);
    // Fotogramas reales de la serie proyectados en el fondo; la geometría 3D crea paralaje.
    addPhotoPanel(mainRoom,"imagenes/escenarios/m1-biblioteca.jpg",0,6.1,-15.32,10.5,5.8,0);
    addPhotoPanel(mainRoom,"imagenes/escenarios/m7-biblioteca.jpg",-18.34,5.8,-4.2,3.2,2.4,Math.PI/2);
    addPhotoPanel(mainRoom,"imagenes/escenarios/m1-biblioteca-secreta.jpg",18.34,5.8,-4.2,3.2,2.4,-Math.PI/2);

    // Rediseño arquitectónico: galerías, escalinatas, arcos y luminarias ornamentales.
    // La geometría se construye en 3D; las fotografías quedan como cuadros de referencia.
    const addRail=(parent,x1,z1,x2,z2,y,height=1.05)=>{
      const dx=x2-x1,dz=z2-z1,length=Math.hypot(dx,dz),angle=Math.atan2(dx,dz);
      const rail=new THREE.Group();rail.position.set((x1+x2)/2,y,(z1+z2)/2);rail.rotation.y=angle;parent.add(rail);
      addBox(rail,.16,.16,length,materials.gold,0,height,0,false,false);
      addBox(rail,.12,.12,length,materials.brass,0,.12,0,false,false);
      const count=Math.max(2,Math.floor(length/.55));
      for(let i=0;i<=count;i++){
        const z=-length/2+length*i/count;
        addBox(rail,.075,height-.12,.075,materials.brass,0,height/2,z,false,false);
        const cap=new THREE.Mesh(new THREE.SphereGeometry(.075,10,8),materials.gold);cap.position.set(0,height-.03,z);rail.add(cap);
      }
    };
    const addVaultArch=(parent,z)=>{
      const points=[];
      for(let i=0;i<=32;i++){
        const x=-18+i*(36/32),ratio=x/18;
        const y=9.35+3.45*Math.sqrt(Math.max(0,1-ratio*ratio));
        points.push(new THREE.Vector3(x,y,z));
      }
      const curve=new THREE.CatmullRomCurve3(points);
      const arch=new THREE.Mesh(new THREE.TubeGeometry(curve,64,.22,10,false),materials.oakLight);
      arch.castShadow=true;parent.add(arch);
      const inner=new THREE.Mesh(new THREE.TubeGeometry(curve,64,.065,8,false),materials.gold);
      inner.position.y=-.24;parent.add(inner);
    };
    // Galerías perimetrales superiores con balaustrada y estanterías de consulta.
    for(const side of [-1,1]){
      addBox(mainRoom,3.2,.48,27,materials.walnut,side*16.1,7.15,0);
      addBox(mainRoom,3.35,.12,27.15,materials.oakLight,side*16.1,7.43,0,false,false);
      addRail(mainRoom,side*14.45,-13.1,side*14.45,13.1,7.45,1.12);
      for(const z of [-10,-4,2,8]) {
        addBox(mainRoom,.22,7.9,.28,materials.oakLight,side*14.55,3.95,z);
        addBox(mainRoom,3.45,.18,.22,materials.gold,side*16.1,7.52,z);
      }
      // Estanterías altas sobre las galerías: continuidad visual entre plantas.
      for(const z of [-9,0,9]) buildShelf(mainRoom,side*17.35,7.55,z,4.2,4.8,side<0?Math.PI/2:-Math.PI/2);
    }
    // Balcón posterior que cierra visualmente el segundo nivel.
    addBox(mainRoom,29,.48,3.0,materials.walnut,0,7.15,-13.35);
    addBox(mainRoom,29.2,.12,3.12,materials.oakLight,0,7.43,-13.35,false,false);
    addRail(mainRoom,-14.5,-11.75,14.5,-11.75,7.45,1.08);
    // Escalinatas monumentales laterales, con huellas de madera y pasamanos dorados.
    for(const side of [-1,1]){
      const stair=new THREE.Group();mainRoom.add(stair);
      const steps=17,startZ=8.5,stepDepth=.78,stepRise=.43,x=side*12.35;
      for(let i=0;i<steps;i++){
        const z=startZ-i*stepDepth,y=.22+i*stepRise;
        addBox(stair,3.25,.24,stepDepth+.06,materials.oakLight,x,y,z);
        addBox(stair,3.28,.09,.09,materials.gold,x,y+.13,z+stepDepth/2-.04,false,false);
        addBox(stair,.16,.28,stepDepth+.08,materials.darkWood,x-side*1.55,y-.12,z);
      }
      const railCurve=[];
      for(let i=0;i<steps;i++)railCurve.push(new THREE.Vector3(x+side*1.72,.55+i*stepRise,startZ-i*stepDepth));
      const handrail=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railCurve),64,.095,10,false),materials.gold);
      handrail.castShadow=true;stair.add(handrail);
      for(let i=0;i<steps;i+=2){
        const post=new THREE.Mesh(new THREE.CylinderGeometry(.045,.07,.7,10),materials.brass);
        post.position.copy(railCurve[i]);post.position.y-=.32;stair.add(post);
      }
      const newel=new THREE.Mesh(new THREE.SphereGeometry(.24,16,12),materials.gold);
      newel.position.set(x+side*1.72,.62,startZ+.12);stair.add(newel);
    }
    // Arcos de madera que rompen el techo plano y dan escala de gran salón.
    for(const z of [-13,-7,-1,5,11]) addVaultArch(mainRoom,z);
    for(const z of [-13,-7,-1,5,11]){
      for(const x of [-17.8,17.8]){
        const capital=addBox(mainRoom,.95,.34,1.0,materials.gold,x,10.9,z);
        capital.rotation.y=Math.PI/4;
        addBox(mainRoom,.72,.26,1.05,materials.oakLight,x,10.55,z);
      }
    }
    // Candelabros más elaborados: brazos radiales, velas y cristales colgantes.
    for(const x of [-9,0,9]){
      const chandelier=new THREE.Group();chandelier.position.set(x,9.85,1.5);mainRoom.add(chandelier);
      addCylinder(chandelier,.11,.16,1.15,materials.brass,0,.35,0,20);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4,px=Math.cos(a)*1.05,pz=Math.sin(a)*1.05;
        const arm=addCylinder(chandelier,.045,.065,1.12,materials.gold,px/2,.05,pz/2,12);
        arm.rotation.z=Math.PI/2;arm.rotation.y=-a;
        addCylinder(chandelier,.07,.07,.38,materials.brass,px,.42,pz,12);
        const flame=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),new THREE.MeshBasicMaterial({color:0xffd99a}));
        flame.position.set(px,.66,pz);chandelier.add(flame);
        addLight(chandelier,0xffc979,2.4,px,.7,pz,3.5);
        const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.12),materials.glass);
        crystal.position.set(px*.72,-.48,pz*.72);chandelier.add(crystal);
      }
      const crown=new THREE.Mesh(new THREE.TorusGeometry(1.22,.075,12,64),materials.gold);crown.position.y=.12;chandelier.add(crown);
      addLight(chandelier,0xffd08a,5,0,.1,0,8);
    }
    // Molduras y paneles de madera en los muros para evitar superficies vacías.
    for(const z of [-12,-6,0,6,12]){
      for(const side of [-1,1]){
        addBox(mainRoom,.12,3.8,.18,materials.gold,side*18.34,5.1,z);
        addBox(mainRoom,.12,3.8,.18,materials.gold,side*18.34,5.1,z+2.6);
        addBox(mainRoom,.14,.14,2.7,materials.brass,side*18.34,7,z+1.3);
        addBox(mainRoom,.14,.14,2.7,materials.brass,side*18.34,3.2,z+1.3);
      }
    }

    const roomInfo={
      lectura:{title:"Sala de Lectura",text:"La mayor colección de libros de la Biblioteca y su imagen más reconocible. La sala conserva el conocimiento escrito a través de sus galerías y estanterías.",image:"imagenes/escenarios/m1-biblioteca.jpg",source:"https://thelibrarians.fandom.com/wiki/The_Library",category:"todos"},
      antiguedades:{title:"Sala de Antigüedades",text:"La sala más antigua de esta encarnación de la Biblioteca. Conserva artefactos poderosos, entre ellos piezas de origen grecorromano.",image:"https://m.media-amazon.com/images/S/pv-target-images/da84f2ea9956d32bdc88f4a9ad7290054b3651025db0eda0a3b497ba7300f32a._BR-6_AC_SX720_FMjpg_.jpg",source:"https://www.primevideo.com/-/ta/detail/The-Librarians/0L03EVKD4BF85UL54CE4MBG645",category:"artefacto"},
      catalogo:{title:"Catálogo de Fichas",text:"El catálogo tiene acceso a los libros conservados en la Biblioteca y funciona como espacio de trabajo de los Bibliotecarios. Su distribución es idéntica a la del Anexo.",image:"imagenes/escenarios/m4-anexo.jpg",source:"https://thelibrarians.fandom.com/wiki/The_Library",category:"todos"},
      corredor:{title:"Corredor de las Puertas",text:"Un pasillo de umbrales que conectan con lugares dentro y fuera de la Biblioteca. Las puertas son portales físicos, no enlaces decorativos.",image:"",category:"biblioteca"},
      moderna:{title:"Ala de Artefactos Modernos",text:"El ala más reciente de la Biblioteca, destinada a objetos creados en épocas modernas.",image:"",category:"artefacto"},
      restringida:{title:"Sección Restringida",text:"Aquí se custodian artefactos especialmente peligrosos. Algunos objetos incorporan sistemas de seguridad para impedir que vuelvan a causar daño.",image:"",category:"dependencia"},
      recuerdos:{title:"Cámara de los Recuerdos",text:"La Sala de las Velas. Cada llama está vinculada al alma de alguien relacionado con la Biblioteca: una llama encendida indica que sigue con vida.",image:"",category:"dependencia"},
      catacumbas:{title:"Catacumbas",text:"La red subterránea de la Biblioteca. Su fractura puede liberar el Mal Puro.",image:"",category:"dependencia"},
      mazmorra:{title:"Calabozo de la Biblioteca",text:"Una dependencia oculta bajo la entrada principal. Fue el lugar donde Nicole Noone permaneció cautiva durante un siglo.",image:"",category:"dependencia"},
      anexo:{title:"Anexo de Portland",text:"El Anexo está bajo el puente St. Johns, en Portland. Es un punto de conexión con la Biblioteca, no la sede de la Biblioteca interdimensional.",image:"imagenes/escenarios/m4-anexo.jpg",source:"https://whatimwatchingblog.wordpress.com/2015/10/19/the-librarians/",category:"biblioteca"},
      magia:{title:"Archivo de Fenómenos Mágicos",text:"Una sala de consulta para fenómenos, manifestaciones y prácticas mágicas documentadas en los expedientes.",image:"",category:"magia"},
      lineas:{title:"Cartografía de Líneas Ley",text:"Mapas, confluencias y rutas de energía mágica reunidos para su estudio.",image:"",category:"linea"}
    };
    const artifactInfo=[
      {name:"Cáliz de Judas",description:"Contraparte vampírica del Santo Grial, formada según el canon con las treinta monedas de plata de Judas. El modelo 3D es una recreación del objeto mostrado en pantalla.",image:"imagenes/artefactos/caliz-de-judas.jpg",source:"https://thelibrarians.fandom.com/wiki/Judas_Chalice",model:"chalice"},
      {name:"Excalibur",description:"La espada consciente asociada al ciclo artúrico y custodiada por la Biblioteca.",image:"imagenes/artefactos/excalibur.jpg",source:"https://thelibrarians.fandom.com/wiki/Excalibur",model:"sword"},
      {name:"Ankh",description:"Artefacto egipcio que abre el portal del Mal Puro. El modelo tridimensional es una recreación; la fotografía de referencia procede de una imagen promocional del episodio.",image:"https://icdn.cda.pl/vid/premium/25886677/548x767/49778a448881548c207be6640dd59024.webp",source:"https://www.cda.pl/video/258867073b/vfilm",model:"ankh"},
      {name:"Caja de Pandora",description:"Recipiente mítico que contiene un espíritu maligno y que la Biblioteca conserva como artefacto de alto riesgo.",image:"imagenes/artefactos/caja-de-pandora.jpg",source:"https://thelibrarians.fandom.com/wiki/List_of_known_artifacts",model:"box"},
      {name:"Báculo de Próspero",description:"Objeto mágico asociado a Próspero y a los fenómenos de su obra.",image:"imagenes/artefactos/baculo-de-prospero.jpg",source:"https://thelibrarians.fandom.com/wiki/List_of_known_artifacts",model:"staff"},
      {name:"Mapa de las Minas de Salomón",description:"Documento cartográfico asociado a la búsqueda de las Minas del Rey Salomón. Se presenta como objeto de archivo, no como artefacto mágico.",image:"imagenes/artefactos/mapa-minas-salomon.jpg",source:"https://thelibrarians.fandom.com/wiki/List_of_known_artifacts",model:"map"},
      {name:"Lanza del Destino",description:"Arma legendaria conservada entre los objetos de poder.",image:"imagenes/artefactos/lanza-del-destino.jpg",source:"https://thelibrarians.fandom.com/wiki/List_of_known_artifacts",model:"spear"},
      {name:"Libro de Recortes",description:"Volumen que reúne noticias y recortes relacionados con artefactos y sucesos que requieren la atención de la Biblioteca.",image:"imagenes/artefactos/libro-de-recortes.jpg",source:"https://thelibrarians.fandom.com/wiki/The_Library",model:"book"}
    ];
    const modelArtifact=(kind,parent)=>{
      const g=new THREE.Group();parent.add(g);
      if(kind==="chalice"){
        const pts=[new THREE.Vector2(.12,0),new THREE.Vector2(.42,.05),new THREE.Vector2(.32,.16),new THREE.Vector2(.18,.42),new THREE.Vector2(.28,.62),new THREE.Vector2(.56,.82),new THREE.Vector2(.64,1.12),new THREE.Vector2(.48,1.42),new THREE.Vector2(.2,1.5),new THREE.Vector2(.04,1.4)];
        const cup=new THREE.Mesh(new THREE.LatheGeometry(pts,48),materials.gold);cup.castShadow=true;g.add(cup);
        addCylinder(g,.12,.16,.55,materials.gold,0,.1,0,32);
        const base=new THREE.Mesh(new THREE.TorusGeometry(.32,.065,12,48),materials.brass);base.position.y=.03;g.add(base);
        const rim=new THREE.Mesh(new THREE.TorusGeometry(.48,.045,12,48),materials.brass);rim.position.y=1.38;g.add(rim);
        for(let i=0;i<8;i++){const a=i*Math.PI/4;const jewel=new THREE.Mesh(new THREE.SphereGeometry(.07,16,12),new THREE.MeshPhysicalMaterial({color:i%2?0x1e6872:0x7b2633,metalness:.3,roughness:.18}));jewel.position.set(Math.cos(a)*.5,.9,Math.sin(a)*.5);g.add(jewel);}
      }else if(kind==="sword"){
        const shape=new THREE.Shape();shape.moveTo(-.16,0);shape.lineTo(-.11,2.2);shape.lineTo(0,2.75);shape.lineTo(.11,2.2);shape.lineTo(.16,0);shape.closePath();
        const blade=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.07,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.025,bevelThickness:.025}),new THREE.MeshStandardMaterial({color:0xc6c9c7,metalness:.86,roughness:.2}));blade.position.y=.7;g.add(blade);
        const guard=addBox(g,1.05,.14,.22,materials.gold,0,.78,.02);guard.rotation.z=-.05;
        addCylinder(g,.11,.11,.75,materials.walnut,0,.3,0,18);
        const pommel=new THREE.Mesh(new THREE.SphereGeometry(.18,20,16),materials.gold);pommel.position.y=-.12;g.add(pommel);
      }else if(kind==="ankh"){
        const ring=new THREE.Mesh(new THREE.TorusGeometry(.43,.105,16,48),materials.gold);ring.position.y=1.55;g.add(ring);
        addBox(g,.2,1.45,.18,materials.gold,0,.72,0);
        addBox(g,1.02,.18,.2,materials.gold,0,.92,0);
        addBox(g,.45,.12,.23,materials.brass,0,.15,0);
      }else if(kind==="map"){
        addBox(g,1.75,.12,1.2,materials.walnut,0,.12,0);
        const paper=new THREE.Mesh(new THREE.PlaneGeometry(1.55,1.0),new THREE.MeshBasicMaterial({color:0xbba77c,side:THREE.DoubleSide}));paper.rotation.x=-Math.PI/2;paper.position.y=.2;g.add(paper);
        loadTexture("imagenes/artefactos/mapa-minas-salomon.jpg",tex=>{paper.material.map=tex;paper.material.color.set(0xffffff);paper.material.needsUpdate=true;});
        for(const x of [-.88,.88]){const rod=addCylinder(g,.06,.06,1.35,materials.brass,x,.24,0,16);rod.rotation.z=Math.PI/2;}
      }else if(kind==="key"){
        const bow=new THREE.Mesh(new THREE.TorusGeometry(.38,.09,14,40),materials.gold);bow.position.set(-.42,1.55,0);g.add(bow);
        const shaft=addCylinder(g,.07,.07,1.45,materials.brass,.35,1.55,0,20);shaft.rotation.z=Math.PI/2;
        addBox(g,.16,.34,.15,materials.gold,.95,1.1,0);addBox(g,.16,.28,.15,materials.gold,.68,1.08,0);
        const collar=new THREE.Mesh(new THREE.TorusGeometry(.13,.04,10,28),materials.gold);collar.position.set(.05,1.55,0);collar.rotation.y=Math.PI/2;g.add(collar);
      }else if(kind==="book"){
        addBox(g,1.22,1.72,.24,materials.walnut,0,.88,0);
        addBox(g,1.04,1.55,.08,materials.paper,0,.88,.15,false,false);
        addBox(g,.13,1.78,.28,materials.gold,-.55,.88,0,false,false);
        addBox(g,.78,.035,.025,materials.brass,0,1.28,.205,false,false);
        addBox(g,.62,.025,.025,materials.brass,0,1.12,.205,false,false);
      }else if(kind==="box"){
        addBox(g,1.25,.9,1.0,materials.walnut,0,.48,0);
        addBox(g,1.34,.16,1.1,materials.gold,0,.96,0);
        addBox(g,1.3,.09,1.06,materials.brass,0,.12,0);
        for(const x of [-.48,.48])addBox(g,.09,.92,.09,materials.gold,x,.5,0);
        for(const z of [-.4,.4])addBox(g,1.28,.92,.08,materials.gold,0,.5,z);
        const seal=new THREE.Mesh(new THREE.TorusKnotGeometry(.18,.045,64,10),materials.gold);seal.position.y=1.12;g.add(seal);
      }else if(kind==="staff"){
        const rod=addCylinder(g,.065,.09,2.65,materials.walnut,0,1.15,0,20);rod.rotation.z=-.08;
        const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.42,2),new THREE.MeshPhysicalMaterial({color:0x7f9ec4,metalness:.35,roughness:.12,transmission:.35,thickness:.6,emissive:0x203b70,emissiveIntensity:.4}));orb.position.set(0,2.62,0);g.add(orb);
        for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(.5+i*.08,.025,8,48),materials.gold);ring.position.y=2.62;ring.rotation.x=i*.65;g.add(ring);}
      }else if(kind==="stone"){
        const gem=new THREE.Mesh(new THREE.IcosahedronGeometry(.68,1),new THREE.MeshPhysicalMaterial({color:0x8e2632,metalness:.45,roughness:.16,clearcoat:1,emissive:0x30070a,emissiveIntensity:.28}));gem.position.y=.75;g.add(gem);
        const stand=new THREE.Mesh(new THREE.TorusGeometry(.55,.08,12,48),materials.gold);stand.position.y=.15;g.add(stand);
      }else if(kind==="spear"){
        addCylinder(g,.045,.065,2.7,materials.walnut,0,1.2,0,16);
        const tip=new THREE.Mesh(new THREE.ConeGeometry(.22,.85,4),materials.gold);tip.position.y=2.95;tip.rotation.y=Math.PI/4;g.add(tip);
        const collar=new THREE.Mesh(new THREE.TorusGeometry(.09,.035,8,24),materials.brass);collar.position.y=2.5;g.add(collar);
      }
      g.userData.kind="artifact";return g;
    };
    const makeArtifactDisplay=(parent,item,x,z,interactives)=>{
      const stand=new THREE.Group();stand.position.set(x,0,z);parent.add(stand);
      addBox(stand,2.2,.25,2.0,materials.oakLight,0,.28,0);
      addBox(stand,1.82,.12,1.62,materials.velvet,0,.47,0);
      addBox(stand,.82,.65,.82,materials.marble,0,.82,0);
      const object=modelArtifact(item.model,stand);object.position.set(0,1.2,0);
      addBox(stand,1.25,1.6,.08,materials.darkWood,0,2.85,-.68,false,false);
      const photo=new THREE.Mesh(new THREE.PlaneGeometry(1.08,1.42),new THREE.MeshBasicMaterial({color:0x8d7a5d}));photo.position.set(0,2.85,-.625);stand.add(photo);
      loadTexture(item.image,tex=>{photo.material.map=tex;photo.material.color.set(0xffffff);photo.material.needsUpdate=true;});
      const plaque=new THREE.Mesh(new THREE.PlaneGeometry(1.8,.34),makePlaque(item.name));plaque.position.set(0,.56,1.02);stand.add(plaque);
      object.userData.info=item;interactives.push(object);
    };
    const makeRoomFloor=(g,color=0x30271f)=>{
      const f=new THREE.Mesh(new THREE.PlaneGeometry(24,22),new THREE.MeshStandardMaterial({color,roughness:.72}));f.rotation.x=-Math.PI/2;f.position.y=.01;f.receiveShadow=true;g.add(f);
      addBox(g,24,6,.45,materials.darkWood,0,3,-10.8);
      addBox(g,.45,6,22,materials.darkWood,-11.8,3,0);
      addBox(g,.45,6,22,materials.darkWood,11.8,3,0);
    };
    const roomGroups=new Map(),roomInteractives=new Map(),roomDoors=new Map(),roomStack=[];
    let currentRoom="lectura",activeRoom=mainRoom,activeInteractive=[],currentDoors=[];
    const makeDoor=(parent,data,x,y,z,rotation=0,width=1.85,height=3.7)=>{
      const frame=new THREE.Group();frame.position.set(x,y,z);frame.rotation.y=rotation;parent.add(frame);
      addBox(frame,width+.38,height+.45,.32,materials.walnut,0,height/2,0);
      addBox(frame,width+.12,height+.12,.14,materials.darkWood,0,height/2,.19,false,false);
      addBox(frame,.12,height+.2,.4,materials.gold,-width/2-.06,height/2,.13,false,false);
      addBox(frame,.12,height+.2,.4,materials.gold,width/2+.06,height/2,.13,false,false);
      addBox(frame,width+.32,.14,.42,materials.brass,0,height+.19,.12,false,false);
      const pivot=new THREE.Group();pivot.position.set(-width/2,.08,.33);frame.add(pivot);
      const leaf=addBox(pivot,width,height,.17,materials.oak,width/2,height/2,0);
      leaf.userData.kind="door";
      const inset=addBox(pivot,width*.72,height*.68,.06,materials.darkWood,width/2,height*.52,.12,false,false);
      inset.userData.kind="door";
      for(const py of [.55,height-.65])addBox(pivot,width*.7,.08,.1,materials.brass,width/2,py,.17,false,false);
      const knob=new THREE.Mesh(new THREE.SphereGeometry(.075,16,12),materials.gold);knob.position.set(width-.22,height*.48,.18);pivot.add(knob);
      const plaque=new THREE.Mesh(new THREE.PlaneGeometry(width+.08,.36),makePlaque(data.name));plaque.position.set(0,height+.58,.23);frame.add(plaque);
      const ref={data,frame,pivot,leaf,opening:false,openAmount:0,opened:false,interactive:[leaf,inset]};
      leaf.userData.doorRef=ref;inset.userData.doorRef=ref;return ref;
    };
    const buildCorridor=()=>{
      if(roomGroups.has("corredor"))return roomGroups.get("corredor");
      const g=new THREE.Group();makeRoomFloor(g,0x28231e);
      addBox(g,24,8,.5,materials.stone,0,4,-10.8);addBox(g,24,8,.5,materials.stone,0,4,10.8);
      addBox(g,.5,8,22,materials.stone,-11.8,4,0);addBox(g,.5,8,22,materials.stone,11.8,4,0);
      addBox(g,24,.35,22,materials.darkWood,0,8,0,false,false);
      for(let i=0;i<9;i++){
        const z=-9+i*2.25;addBox(g,.22,7,.28,materials.brass,-10.8,3.5,z);addBox(g,.22,7,.28,materials.brass,10.8,3.5,z);
        addLight(g,0xffc879,4,-9.9,5.4,z,4);addLight(g,0xffc879,4,9.9,5.4,z,4);
      }
      const doors=[
        {id:"lectura",name:"Sala de Lectura"},{id:"antiguedades",name:"Sala de Antigüedades"},
        {id:"catalogo",name:"Catálogo de Fichas"},{id:"moderna",name:"Ala de Artefactos Modernos"},
        {id:"restringida",name:"Sección Restringida"},{id:"recuerdos",name:"Cámara de los Recuerdos"},
        {id:"catacumbas",name:"Catacumbas"},{id:"mazmorra",name:"Calabozo de la Biblioteca"},
        {id:"anexo",name:"Anexo de Portland"},{id:"magia",name:"Archivo de Fenómenos Mágicos"},
        {id:"lineas",name:"Cartografía de Líneas Ley"},{id:"cronicas",name:"Crónicas del Anexo"}
      ];
      const refs=[];
      doors.forEach((d,i)=>{
        const side=i%2===0?-1:1,row=Math.floor(i/2),z=-8.2+row*2.7;
        const door=makeDoor(g,{id:d.id,name:d.name},side*11.3,0,z,side<0?Math.PI/2:-Math.PI/2,1.7,3.6);
        door.to=d.id;refs.push(door);
      });
      roomGroups.set("corredor",g);roomDoors.set("corredor",refs);roomInteractives.set("corredor",refs.flatMap(d=>d.interactive));return g;
    };
    const buildRoom=(id)=>{
      if(roomGroups.has(id))return roomGroups.get(id);
      const g=new THREE.Group();makeRoomFloor(g,id==="catacumbas"?0x171719:0x30271f);
      const interactives=[];
      if(id==="antiguedades"){
        for(let i=0;i<4;i++)buildShelf(g,-9,0,-7+i*4.5,3.4,5,Math.PI/2);
        const positions=[[-7,-5],[-2,-5],[3,-5],[8,-5],[-7,3],[-2,3],[3,3],[8,3]];
        artifactInfo.forEach((item,i)=>{const p=positions[i];makeArtifactDisplay(g,item,p[0],p[1],interactives);});
        for(const x of [-8,-3,2,7])addLight(g,0xffd18c,12,x,4,-4,7);
      }else if(id==="lectura"){
        for(const x of [-9,-5,5,9])buildShelf(g,x,0,-8,3.4,5.5,0);
        buildDesk(g,-3,0,1,1);buildDesk(g,4,0,1,1);
      }else if(id==="catalogo"){
        for(let row=0;row<2;row++)for(let col=0;col<5;col++){
          const x=-8.5+col*4.2,z=-5+row*8;addBox(g,2.8,2.6,1.25,materials.walnut,x,1.4,z);
          for(let d=0;d<4;d++){addBox(g,2.48,.48,.08,materials.oakLight,x,.5+d*.62,z+.67);addBox(g,.12,.1,.07,materials.brass,x,.5+d*.62,z+.74,false,false);}
        }
        buildDesk(g,0,0,4,1.1);
      }else if(id==="moderna"){
        for(let i=0;i<5;i++){const x=-9+i*4.5;addBox(g,2.6,.22,2.2,materials.brass,x,.5,-2);addBox(g,2.15,2.2,1.8,materials.glass,x,1.7,-2);const screen=new THREE.Mesh(new THREE.PlaneGeometry(1.3,.9),new THREE.MeshBasicMaterial({color:0x1c6670}));screen.position.set(x,1.9,-1.05);g.add(screen);addLight(g,0x6ab8c7,5,x,3,-2,4);}
      }else if(id==="restringida"){
        for(let x=-9;x<=9;x+=3){buildShelf(g,x,0,-8,2.3,5.5,0);const bars=new THREE.Group();bars.position.set(x,0,-5.7);g.add(bars);for(let i=0;i<7;i++)addBox(bars,.06,5.4,.08,materials.brass,-1+i*.33,2.7,0);}
        addLight(g,0xa52f28,18,0,4,-4,12);
      }else if(id==="recuerdos"){
        for(let row=0;row<4;row++)for(let col=0;col<7;col++){const x=-9+col*3,z=-7+row*4;addBox(g,.8,.42,.8,materials.marble,x,.22,z);addCylinder(g,.07,.07,.9,materials.brass,x,.85,z,16);const flame=new THREE.Mesh(new THREE.SphereGeometry(.13,14,12),new THREE.MeshBasicMaterial({color:0xffc56c}));flame.position.set(x,1.4,z);g.add(flame);addLight(g,0xffb85e,1.4,x,1.5,z,2.4);}
      }else if(id==="catacumbas"||id==="mazmorra"){
        for(let i=0;i<8;i++){const x=-10+i*2.8;addBox(g,.7,6.5,.8,materials.stone,x,3.25,-7.5);addBox(g,.7,6.5,.8,materials.stone,x,3.25,7.5);addBox(g,2.8,.35,.8,materials.stone,x,6.4,0);}
        if(id==="catacumbas"){const crack=new THREE.Mesh(new THREE.TorusKnotGeometry(1.2,.09,100,10),new THREE.MeshBasicMaterial({color:0xb94c2b}));crack.position.set(0,.7,-1);g.add(crack);addLight(g,0xd65c2b,20,0,1,-1,12);}
        else for(const x of [-7,-2,3,8])for(let i=0;i<7;i++)addBox(g,.08,5,.08,materials.brass,x-1.2+i*.4,2.5,-6.5);
      }else if(id==="anexo"){
        const disc=new THREE.Mesh(new THREE.CircleGeometry(4.2,64),materials.walnut);disc.rotation.x=-Math.PI/2;disc.position.y=.06;g.add(disc);
        for(let i=0;i<8;i++){const a=i*Math.PI/4;const ray=addBox(g,.12,.025,3.6,materials.gold,Math.cos(a)*1.8,.08,Math.sin(a)*1.8);ray.rotation.y=a;}
        buildDesk(g,-5,0,-3,.8);buildDesk(g,5,0,-3,.8);buildDesk(g,0,0,4,.9);
        for(let x=-10;x<=10;x+=5)buildShelf(g,x,0,-8,3.5,5.5,0);
        for(let i=0;i<10;i++)addBox(g,3,.18,.2,materials.brass,11,1+i*.38,6-i*.9);
      }else if(id==="magia"||id==="lineas"){
        for(let i=0;i<7;i++){const x=-9+i*3;const ring=new THREE.Mesh(new THREE.TorusGeometry(.85,.055,12,48),materials.gold);ring.position.set(x,2.5,-2);ring.rotation.x=Math.PI/2;g.add(ring);const crystal=new THREE.Mesh(new THREE.OctahedronGeometry(.58,1),new THREE.MeshPhysicalMaterial({color:id==="magia"?0x7863a5:0x4e9a8b,metalness:.3,roughness:.12,transmission:.25,emissive:id==="magia"?0x24104a:0x092e28,emissiveIntensity:.4}));crystal.position.set(x,2.2,-2);g.add(crystal);addLight(g,id==="magia"?0x9c6ed2:0x4cb8a0,5,x,2.6,-2,5);}
      }
      const info=roomInfo[id];if(id!=="antiguedades"&&info&&info.image)addPhotoPanel(g,info.image,0,4.1,-10.48,8.5,4.6,0);
      roomGroups.set(id,g);roomInteractives.set(id,interactives);return g;
    };

    const mainPortal=makeDoor(mainRoom,{id:"corredor",name:"Corredor de las Puertas"},0,0,-14.9,0,3.0,5.2);
    mainPortal.to="corredor";
    const mainInteractive=[...mainPortal.interactive];
    for(let i=0;i<8;i++){const book=makeBook(mainRoom,-2.5+i*.72,1.58,2.2+(i%2)*.25,.02,bookColors[i%bookColors.length],.8);book.userData.kind="book";book.userData.info={name:"Volumen de la Biblioteca",description:"Un registro de consulta. Abre el Catálogo de Fichas para localizar su entrada.",image:"",category:"todos"};mainInteractive.push(book);}
    activeInteractive=mainInteractive;

    // Las puertas de entrada son dos hojas 3D con bisagras, no una animación dibujada en CSS.
    const entrance=new THREE.Group();scene.add(entrance);
    const entranceFrame=new THREE.Group();entrance.add(entranceFrame);
    addBox(entranceFrame,7.8,8.2,.65,materials.darkWood,0,4.1,12.2);
    addBox(entranceFrame,7.1,7.55,.18,materials.brass,0,4.0,12.0,false,false);
    const leftPivot=new THREE.Group();leftPivot.position.set(-3.42,.2,12.45);entranceFrame.add(leftPivot);
    const rightPivot=new THREE.Group();rightPivot.position.set(3.42,.2,12.45);entranceFrame.add(rightPivot);
    const makeEntryLeaf=(parent,side)=>{
      const leaf=new THREE.Group();parent.add(leaf);
      addBox(leaf,3.38,7.55,.34,materials.walnut,side*1.69,3.78,0);
      addBox(leaf,2.72,6.85,.13,materials.darkWood,side*1.69,3.78,.22,false,false);
      for(const y of [1.35,4.55])addBox(leaf,2.55,2.55,.11,materials.oak,side*1.69,y,.31,false,false);
      addBox(leaf,.11,7.45,.18,materials.brass,side*3.25,3.78,.25,false,false);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.22,.055,12,32),materials.gold);ring.position.set(side*2.75,3.75,.34);leaf.add(ring);
      return leaf;
    };
    makeEntryLeaf(leftPivot,1);makeEntryLeaf(rightPivot,-1);
    const entryFrom=new THREE.Vector3(0,4.2,22),entryTo=new THREE.Vector3(0,4.8,8.5);
    const targetFrom=new THREE.Vector3(0,4,12.8),targetTo=new THREE.Vector3(0,4,0);
    let entryStarted=false,entryProgress=0,controlsEnabled=false;
    let yaw=0,pitch=-.04,distance=11.5;
    const target=new THREE.Vector3(0,4,0);
    const updateCamera=()=>{
      const cp=Math.cos(pitch);
      camera.position.set(target.x+Math.sin(yaw)*distance*cp,target.y+Math.sin(pitch)*distance,target.z+Math.cos(yaw)*distance*cp);
      camera.lookAt(target);
    };
    camera.position.copy(entryFrom);camera.lookAt(targetFrom);
    const startEntry=()=>{
      if(entryStarted)return;entryStarted=true;
      if(reduced){leftPivot.rotation.y=-1.24;rightPivot.rotation.y=1.24;camera.position.copy(entryTo);target.copy(targetTo);yaw=0;pitch=-.04;distance=11.5;controlsEnabled=true;updateCamera();if(estado)estado.textContent="Sala de Lectura · la Biblioteca está abierta.";return;}
      if(estado)estado.textContent="Las puertas de la Biblioteca se abren…";
    };
    window.addEventListener("biblioteca:entrada",startEntry);
    const openDoor=(door)=>{if(!door||door.opening||door.opened)return;door.opening=true;door.openAmount=0;if(estado)estado.textContent="Abriendo "+door.data.name+"…";};

    const enterRoom=(id,push=true)=>{
      if(id==="cronicas"){const button=document.getElementById("portal-ir-cronicas");if(button)button.click();return;}
      if(push&&currentRoom!==id)roomStack.push(currentRoom);
      if(activeRoom)activeRoom.visible=false;
      if(id==="lectura"){
        mainRoom.visible=true;activeRoom=mainRoom;currentRoom="lectura";activeInteractive=mainInteractive;currentDoors=[];
        mainPortal.opened=false;mainPortal.opening=false;mainPortal.openAmount=0;mainPortal.pivot.rotation.y=0;
        if(roomPanel)roomPanel.hidden=true;
      }else{
        mainRoom.visible=false;
        const group=id==="corredor"?buildCorridor():buildRoom(id);
        group.visible=true;activeRoom=group;currentRoom=id;
        activeInteractive=roomInteractives.get(id)||[];
        currentDoors=roomDoors.get(id)||[];
        currentDoors.forEach(d=>{d.opened=false;d.opening=false;d.openAmount=0;d.pivot.rotation.y=0;});
        const info=roomInfo[id]||{title:id,text:"Dependencia de la Biblioteca.",category:"todos"};
        if(roomKicker)roomKicker.textContent=id==="anexo"?"ANEXO DE PORTLAND · PUNTO DE CONEXIÓN":"DEPENDENCIA DE THE LIBRARY";
        if(roomTitle)roomTitle.textContent=info.title;
        if(roomText)roomText.textContent=info.text;
        if(roomImage){if(info.image){roomImage.src=info.image;roomImage.alt=info.title;roomImage.hidden=false;}else roomImage.hidden=true;}
        if(roomSource){if(info.source){roomSource.href=info.source;roomSource.hidden=false;}else roomSource.hidden=true;}
        if(roomArchive)roomArchive.href="enciclopedia.html?categoria="+(info.category||"todos");
        if(roomBack)roomBack.hidden=false;
        if(roomPanel)roomPanel.hidden=false;
      }
      yaw=0;pitch=-.04;distance=id==="corredor"?17:15;target.set(0,3.6,-.4);updateCamera();
      if(estado)estado.textContent=(roomInfo[id]&&roomInfo[id].title||"Sala de Lectura")+" · explora la estancia y sus objetos.";
    };
    const returnRoom=()=>{if(roomPanel)roomPanel.hidden=true;const previous=roomStack.pop()||"lectura";enterRoom(previous,false);};
    if(roomBack)roomBack.addEventListener("click",returnRoom);
    if(roomClose)roomClose.addEventListener("click",()=>{if(roomPanel)roomPanel.hidden=true;});
    document.querySelectorAll("[data-room-target]").forEach(link=>link.addEventListener("click",event=>{event.preventDefault();enterRoom(link.dataset.roomTarget);}));
    const showArtifact=(info)=>{
      if(roomKicker)roomKicker.textContent="ARTEFACTO CATALOGADO · RECREACIÓN 3D";
      if(roomTitle)roomTitle.textContent=info.name;
      if(roomText)roomText.textContent=info.description;
      if(roomImage){roomImage.src=info.image;roomImage.alt=info.name;roomImage.hidden=false;}
      if(roomSource){if(info.source){roomSource.href=info.source;roomSource.hidden=false;}else roomSource.hidden=true;}
      if(roomArchive)roomArchive.href="enciclopedia.html?categoria=artefacto";
      if(roomBack)roomBack.hidden=true;
      if(roomPanel)roomPanel.hidden=false;
      if(estado)estado.textContent="Objeto seleccionado · modelo 3D de recreación.";
    };
    const showBook=(info)=>{
      if(roomKicker)roomKicker.textContent="VOLUMEN DE LA BIBLIOTECA";
      if(roomTitle)roomTitle.textContent=info.name;
      if(roomText)roomText.textContent=info.description;
      if(roomImage)roomImage.hidden=true;
      if(roomSource)roomSource.hidden=true;
      if(roomArchive)roomArchive.href="enciclopedia.html?categoria="+(info.category||"todos");
      if(roomBack)roomBack.hidden=true;
      if(roomPanel)roomPanel.hidden=false;
    };
    const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();
    let pointerDown=null,dragged=false;
    const onDown=e=>{if(!controlsEnabled)return;pointerDown={x:e.clientX,y:e.clientY};dragged=false;if(canvas.setPointerCapture)canvas.setPointerCapture(e.pointerId);};
    const onMove=e=>{
      if(!pointerDown||!controlsEnabled)return;
      const dx=e.clientX-pointerDown.x,dy=e.clientY-pointerDown.y;
      if(Math.abs(dx)+Math.abs(dy)>3)dragged=true;
      if(dragged){yaw-=dx*.004;pitch=Math.max(-.38,Math.min(.3,pitch+dy*.0028));pointerDown={x:e.clientX,y:e.clientY};updateCamera();}
    };
    const onUp=e=>{
      if(!pointerDown)return;
      if(!dragged&&controlsEnabled){
        const r=canvas.getBoundingClientRect();pointer.set(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
        raycaster.setFromCamera(pointer,camera);
        const hit=raycaster.intersectObjects(activeInteractive,true)[0];
        if(hit){
          let obj=hit.object;
          while(obj&&!obj.userData.doorRef&&!obj.userData.info)obj=obj.parent;
          if(obj&&obj.userData.doorRef)openDoor(obj.userData.doorRef);
          else if(obj&&obj.userData.info){const info=obj.userData.info;if(info.model)showArtifact(info);else showBook(info);}
        }
      }
      pointerDown=null;
    };
    canvas.addEventListener("pointerdown",onDown);canvas.addEventListener("pointermove",onMove);canvas.addEventListener("pointerup",onUp);
    canvas.addEventListener("pointercancel",()=>{pointerDown=null;});
    canvas.addEventListener("wheel",e=>{if(!controlsEnabled)return;e.preventDefault();distance=Math.max(7,Math.min(27,distance+e.deltaY*.012));updateCamera();},{passive:false});
    const keys=new Set();
    // Controles táctiles visibles: desplazamiento continuo y zoom sin depender de una rueda.
    const touchStyle=document.createElement("style");
    touchStyle.textContent=`
      .biblioteca-3d-movil{position:absolute;left:1rem;bottom:3.6rem;z-index:5;display:none;align-items:end;gap:.8rem;pointer-events:none}
      .biblioteca-3d-pad{display:grid;grid-template-columns:repeat(3,42px);grid-template-rows:repeat(2,42px);gap:4px;pointer-events:auto}
      .biblioteca-3d-pad button,.biblioteca-3d-zoom button{border:1px solid rgba(208,174,112,.7);border-radius:10px;background:rgba(12,13,14,.78);color:#f0dfbd;font:700 1rem Georgia;touch-action:none;user-select:none;box-shadow:0 3px 14px #0008}
      .biblioteca-3d-pad button:active,.biblioteca-3d-zoom button:active{background:rgba(150,105,53,.9);transform:scale(.96)}
      .biblioteca-3d-pad [data-move="w"]{grid-column:2}.biblioteca-3d-pad [data-move="a"]{grid-column:1;grid-row:2}.biblioteca-3d-pad [data-move="s"]{grid-column:2;grid-row:2}.biblioteca-3d-pad [data-move="d"]{grid-column:3;grid-row:2}
      .biblioteca-3d-zoom{display:flex;flex-direction:column;gap:6px;pointer-events:auto}
      .biblioteca-3d-zoom button{width:42px;height:42px;font-size:1.3rem}
      .biblioteca-3d-movil small{display:block;color:#e5d5b6;font:600 .55rem Georgia;letter-spacing:.08em;text-shadow:0 2px 6px #000}
      @media(pointer:coarse),(max-width:760px){.biblioteca-3d-movil{display:flex}.biblioteca-3d-controles{display:none!important}.biblioteca-3d-restablecer{bottom:auto;top:.7rem;right:.7rem;font-size:.55rem;padding:.55rem .65rem}}
      @media(max-width:420px){.biblioteca-3d-movil{left:.55rem;bottom:3.2rem;gap:.45rem}.biblioteca-3d-pad{grid-template-columns:repeat(3,36px);grid-template-rows:repeat(2,36px)}.biblioteca-3d-zoom button{width:36px;height:36px}}
    `;
    document.head.appendChild(touchStyle);
    const mobileControls=document.createElement("div");
    mobileControls.className="biblioteca-3d-movil";
    mobileControls.setAttribute("aria-label","Controles táctiles para explorar la Biblioteca");
    mobileControls.innerHTML=`
      <div><div class="biblioteca-3d-pad">
        <button type="button" data-move="w" aria-label="Avanzar">▲</button>
        <button type="button" data-move="a" aria-label="Mover a la izquierda">◀</button>
        <button type="button" data-move="s" aria-label="Retroceder">▼</button>
        <button type="button" data-move="d" aria-label="Mover a la derecha">▶</button>
      </div><small>MOVERSE</small></div>
      <div class="biblioteca-3d-zoom">
        <button type="button" data-zoom="in" aria-label="Acercar">+</button>
        <button type="button" data-zoom="out" aria-label="Alejar">−</button>
        <small>ZOOM</small>
      </div>`;
    mount.appendChild(mobileControls);
    mobileControls.querySelectorAll("[data-move]").forEach(button=>{
      const key=button.dataset.move;
      const release=()=>keys.delete(key);
      button.addEventListener("pointerdown",event=>{event.preventDefault();keys.add(key);button.setPointerCapture(event.pointerId);});
      button.addEventListener("pointerup",release);
      button.addEventListener("pointercancel",release);
      button.addEventListener("lostpointercapture",release);
      button.addEventListener("contextmenu",event=>event.preventDefault());
    });
    mobileControls.querySelectorAll("[data-zoom]").forEach(button=>button.addEventListener("click",()=>{
      distance=THREE.MathUtils.clamp(distance+(button.dataset.zoom==="in"?-2.2:2.2),5.5,29);
      updateCamera();
    }));
    window.addEventListener("keydown",e=>{const key=e.key.toLowerCase();if(["w","a","s","d","arrowup","arrowdown","arrowleft","arrowright"].includes(key)){if(controlsEnabled)e.preventDefault();keys.add(key);}});
    window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
    window.addEventListener("blur",()=>keys.clear());
    const resetButton=document.getElementById("biblioteca-3d-restablecer");
    if(resetButton)resetButton.addEventListener("click",()=>{yaw=0;pitch=-.04;distance=currentRoom==="corredor"?17:15;target.set(0,3.6,-.4);updateCamera();});
    const resize=()=>{const r=mount.getBoundingClientRect();if(!r.width||!r.height)return;renderer.setSize(r.width,r.height,false);camera.aspect=r.width/r.height;camera.updateProjectionMatrix();};
    const observer=new ResizeObserver(resize);observer.observe(mount);resize();
    const clock=new THREE.Clock();
    const renderLoop=()=>{
      const dt=Math.min(clock.getDelta(),.04);
      if(entryStarted&&!controlsEnabled){
        entryProgress=Math.min(1,entryProgress+dt/1.55);
        const t=THREE.MathUtils.smoothstep(entryProgress,0,1);
        leftPivot.rotation.y=-1.24*t;rightPivot.rotation.y=1.24*t;
        camera.position.lerpVectors(entryFrom,entryTo,t);target.lerpVectors(targetFrom,targetTo,t);camera.lookAt(target);
        if(entryProgress>=1){controlsEnabled=true;yaw=0;pitch=-.04;distance=11.5;target.copy(targetTo);updateCamera();if(estado)estado.textContent="Sala de Lectura · arrastra para mirar, usa WASD o los controles táctiles para moverte y selecciona las puertas para explorar.";}
      }
      if(controlsEnabled){
        const speed=dt*5.2,forward=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw)),right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
        if(keys.has("w")||keys.has("arrowup"))target.addScaledVector(forward,speed);
        if(keys.has("s")||keys.has("arrowdown"))target.addScaledVector(forward,-speed);
        if(keys.has("a")||keys.has("arrowleft"))target.addScaledVector(right,-speed);
        if(keys.has("d")||keys.has("arrowright"))target.addScaledVector(right,speed);
        const bounds=currentRoom==="lectura"?{x:17.2,z:14.2}:currentRoom==="corredor"?{x:10.1,z:9.6}:{x:10.5,z:9.5};
        target.x=THREE.MathUtils.clamp(target.x,-bounds.x,bounds.x);target.z=THREE.MathUtils.clamp(target.z,-bounds.z,bounds.z);
        if(keys.size)updateCamera();
      }
      currentDoors.forEach(door=>{
        if(!door.opening)return;
        const sign=door.frame.rotation.y>0?-1:1;
        door.openAmount=THREE.MathUtils.damp(door.openAmount,sign*1.25,reduced?100:4.8,dt);
        door.pivot.rotation.y=door.openAmount;
        if(Math.abs(door.openAmount-sign*1.25)<.035&&!door.opened){door.opened=true;door.opening=false;enterRoom(door.to);}
      });
      if(mainPortal.opening){
        mainPortal.openAmount=THREE.MathUtils.damp(mainPortal.openAmount,-1.25,reduced?100:4.8,dt);
        mainPortal.pivot.rotation.y=mainPortal.openAmount;
        if(Math.abs(mainPortal.openAmount+1.25)<.035&&!mainPortal.opened){mainPortal.opened=true;mainPortal.opening=false;enterRoom("corredor");}
      }
      renderer.render(scene,camera);
    };
    renderer.setAnimationLoop(renderLoop);
    document.addEventListener("visibilitychange",()=>renderer.setAnimationLoop(document.hidden?null:renderLoop));
    document.documentElement.classList.add("biblioteca-webgl-activa");
    if(estado)estado.textContent="Entrada preparada · tras abrirse las puertas podrás mirar arrastrando, moverte con WASD o los controles táctiles y acercar/alejar la vista.";
    canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();renderer.setAnimationLoop(null);document.documentElement.classList.remove("biblioteca-webgl-activa");if(estado)estado.textContent="WebGL no está disponible. Usa el índice de salas accesible.";});
  }catch(error){
    console.warn("No se pudo iniciar el entorno 3D de The Library:",error);
    document.documentElement.classList.remove("biblioteca-webgl-activa");
    if(estado)estado.textContent="No se ha podido cargar el entorno 3D. El índice textual permanece disponible.";
  }
})();