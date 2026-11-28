/**
 * THE LIBRARIANS: CRÓNICAS DEL ANEXO
 * Base de datos narrativa, personajes, villanos, artefactos y misiones.
 */

const DATOS_JUEGO = {
  version: "1.0.0",
  titulo: "The Librarians: Crónicas del Anexo",
  
  personajes: {
    "flynn": {
      id: "flynn",
      epoca: "Películas y serie",
      nombre: "Flynn Carsen",
      rol: "El Bibliotecario Titular",
      habilidades: ["magia", "arqueologia", "idiomas"],
      descripcion: "Titular de 22 doctorados. Impulsivo, brillante y capaz de descifrar lenguas muertas en segundos bajo fuego enemigo.",
      imagen: "imagenes/personajes/flynn.jpg",
      cita: "¡Es magia, no una ciencia exacta... bueno, en realidad es ambas cosas!"
    },
    "eve": {
      id: "eve",
      epoca: "Serie (desde 2014)",
      nombre: "Eve Baird",
      rol: "La Guardiana",
      habilidades: ["combate", "tactica", "liderazgo"],
      descripcion: "Excomandante antiterrorista de la OTAN. Protege a los bibliotecarios con disciplina táctica y letal eficacia física.",
      imagen: "imagenes/personajes/eve.jpg",
      cita: "Mi trabajo es mantenerte con vida hasta que salves el mundo."
    },
    "jenkins": {
      id: "jenkins",
      epoca: "Serie (desde 2014)",
      nombre: "Jenkins (Sir Galahad)",
      rol: "El Cuidador del Anexo",
      habilidades: ["alquimia", "historia", "magia"],
      descripcion: "Caballero inmortal de la Mesa Redonda. Maestro cervecero de pociones alquímicas y custodio enciclopédico de lo arcano.",
      imagen: "imagenes/personajes/jenkins.jpg",
      cita: "Lamento interrumpir su entusiasmo, pero ese grimorio podría pulverizar este hemisferio."
    },
    "cassandra": {
      id: "cassandra",
      epoca: "Serie (desde 2014)",
      nombre: "Cassandra Cillian",
      rol: "Bibliotecaria Investigadora",
      habilidades: ["calculo", "geometria", "sinestesia"],
      descripcion: "Matemática genial afectada por sinestesia auditiva y espacial. Ve números, sonidos y patrones mágicos como colores flotantes.",
      imagen: "imagenes/personajes/cassandra.jpg",
      cita: "Los números no mienten: la trayectoria mágica converge exactamente aquí."
    },
    "stone": {
      id: "stone",
      epoca: "Serie (desde 2014)",
      nombre: "Jacob Stone",
      rol: "Bibliotecario Investigador",
      habilidades: ["arte", "arquitectura", "historia"],
      descripcion: "Rudo obrero petrolero de Oklahoma con un coeficiente intelectual de 190 y doctorados ocultos en historia del arte e ingeniería estructural.",
      imagen: "imagenes/personajes/stone.jpg",
      cita: "Ese capitel corintio no pertenece a esta época... es una trampa de presión."
    },
    "ezekiel": {
      id: "ezekiel",
      epoca: "Serie (desde 2014)",
      nombre: "Ezekiel Jones",
      rol: "Bibliotecario Investigador",
      habilidades: ["robo", "tecnologia", "infiltracion"],
      descripcion: "Ladrón de guante blanco de clase mundial, maestro hacker y escapista. Si algo está cerrado o protegido con láser, es un desafío personal.",
      imagen: "imagenes/personajes/ezekiel.jpg",
      cita: "La cerradura más segura del planeta me llevó cuarenta y tres segundos."
    },
    "nicole": {
      id: "nicole",
      epoca: "Película 1 (2004)",
      nombre: "Nicole Noone",
      rol: "La Primera Guardiana",
      habilidades: ["combate", "supervivencia", "sigilo"],
      descripcion: "Intrépida, sarcástica y letal. La primera guardiana de Flynn que domina técnicas de combate cuerpo a cuerpo y supervivencia extrema.",
      imagen: "imagenes/personajes/nicole.jpg",
      cita: "Menos discursos académicos y más correr si quieres conservar la cabeza."
    },
    "judson": {
      id: "judson",
      epoca: "Películas y temporada 1",
      nombre: "Judson",
      rol: "El Primer Bibliotecario / Guía",
      habilidades: ["sabiduria", "mentoria", "magia"],
      descripcion: "Figura legendaria de la Biblioteca original. Su sabiduría sigue guiando a los elegidos a través de los espejos y recortes del destino.",
      imagen: "imagenes/personajes/judson.jpg",
      cita: "La Biblioteca elige a quienes tienen el coraje de creer en lo imposible."
    },
    "charlene": {
      id: "charlene",
      epoca: "Películas y temporada 1",
      nombre: "Charlene",
      rol: "Administradora de la Biblioteca",
      habilidades: ["gestion", "recursos", "tactica"],
      descripcion: "Guardián implacable del presupuesto y de los contratos milenarios. Firma con sangre y exige recibos firmados para cada artefacto.",
      imagen: "imagenes/personajes/charlene.jpg",
      cita: "Salva el mundo, pero no te olvides de traer los justificantes de gastos."
    },
    "emily": {
      id: "emily",
      epoca: "Película 2 (2006)",
      nombre: "Emily Davenport",
      rol: "Arqueóloga y Lingüista",
      habilidades: ["idiomas", "antropologia", "historia"],
      descripcion: "Especialista en jeroglíficos predinásticos y dialectos cuneiformes de Mesopotamia. Aguda observadora de costumbres arcaicas.",
      imagen: "imagenes/personajes/emily.jpg",
      cita: "Este sello no es una bendición real; es una advertencia para los saqueadores."
    },
    "simone": {
      id: "simone",
      epoca: "Película 3 (2008)",
      nombre: "Simone Renoir",
      rol: "Cantante y Guardiana del Cáliz",
      habilidades: ["musica", "ocultismo", "combate"],
      descripcion: "Vampiresa renegada de Nueva Orleans, cantante de jazz y custodia centenaria de la clave musical del Cáliz de Judas.",
      imagen: "imagenes/personajes/simone.jpg",
      cita: "La música conecta el mundo de los vivos con los secretos que la tierra intentó olvidar."
    }
  },

  villanos: {
    "edward-wilde": {
      id: "edward-wilde",
      nombre: "Edward Wilde",
      titulo: "Líder de la Hermandad de la Serpiente",
      descripcion: "Exmiembro caído de la Biblioteca obsesionado con el poder absoluto de la Lanza del Destino.",
      imagen: "imagenes/villanos/edward-wilde.jpg"
    },
    "general-samir": {
      id: "general-samir",
      nombre: "General Samir",
      titulo: "Señor de la Guerra en África",
      descripcion: "Comandante implacable decidido a apoderarse de los secretos y el oro místico de las Minas de Salomón.",
      imagen: "imagenes/villanos/general-samir.jpg"
    },
    "profesor-lazlo": {
      id: "profesor-lazlo",
      nombre: "Profesor Lazlo",
      titulo: "El Señor de la Noche",
      descripcion: "Amable profesor de Nueva Orleans que en realidad es Vlad Drácula. Busca el Cáliz de Judas para recuperar todo su poder.",
      imagen: "imagenes/villanos/profesor-lazlo.jpg"
    },
    "dulaque": {
      id: "dulaque",
      nombre: "Dulaque (Sir Lancelot)",
      titulo: "Líder Inmortal de la Serpiente",
      descripcion: "Antiguo caballero caído de Camelot que intenta desatar la magia pura para restaurar su gloria perdida.",
      imagen: "imagenes/villanos/dulaque.jpg"
    },
    "morgan-le-fay": {
      id: "morgan-le-fay",
      nombre: "Morgan le Fay",
      titulo: "Hechicera de Camelot",
      descripcion: "Tejedora de ilusiones y magia prohibida, enemiga eterna de Jenkins y de la Biblioteca.",
      imagen: "imagenes/villanos/morgan-le-fay.jpg"
    },
    "prospero": {
      id: "prospero",
      nombre: "Próspero",
      titulo: "El Mago de la Tempestad",
      descripcion: "Personaje literario que cobró vida real. Busca recuperar su báculo y desencadenar un cataclismo elemental.",
      imagen: "imagenes/villanos/prospero.jpg"
    },
    "moriarty": {
      id: "moriarty",
      nombre: "Profesor James Moriarty",
      titulo: "El Napoleón del Crimen",
      descripcion: "La mente criminal más brillante de la ficción, aliado maquiavélico de Próspero con planes propios.",
      imagen: "imagenes/villanos/moriarty.jpg"
    },
    "apep": {
      id: "apep",
      nombre: "Apep",
      titulo: "El Dios del Caos",
      descripcion: "Deidad serpiente egipcia liberada para sembrar discordia, odio y el colapso de la civilización.",
      imagen: "imagenes/villanos/apep.jpg"
    },
    "nicole-inmortal": {
      id: "nicole-inmortal",
      nombre: "Nicole Noone (Inmortal)",
      titulo: "La Dama del Tiempo",
      descripcion: "Arrojada 500 años al pasado por la explosión de la máquina del tiempo, corrompida por siglos de soledad y rencor.",
      imagen: "imagenes/villanos/nicole-inmortal.jpg"
    }
  },

  artefactos: {
    "lanza-del-destino": {
      id: "lanza-del-destino",
      nombre: "La Lanza del Destino",
      origen: "Gólgota / Roma Antigua",
      poder: "Otorga el control sobre el destino de los imperios y el mando de ejércitos invencibles.",
      imagen: "imagenes/artefactos/lanza-del-destino.jpg"
    },
    "mapa-minas-salomon": {
      id: "mapa-minas-salomon",
      nombre: "Mapa de las Minas de Salomón",
      origen: "Reino de Judá",
      poder: "Papiro cifrado que revela pasajes secretos y tesoros ocultos en el corazón de África.",
      imagen: "imagenes/artefactos/mapa-minas-salomon.jpg"
    },
    "caliz-de-judas": {
      id: "caliz-de-judas",
      nombre: "El Cáliz de Judas",
      origen: "Forjado con las 30 monedas de plata",
      poder: "Capaz de regenerar o destruir a cualquier criatura vampírica mediante sangre pura.",
      imagen: "imagenes/artefactos/caliz-de-judas.jpg"
    },
    "arbol-del-conocimiento": {
      id: "arbol-del-conocimiento",
      nombre: "El Árbol del Conocimiento",
      origen: "Jardín del Edén / Plano Mágico",
      poder: "Fuente primaria del fluir de la magia en la Tierra y raíz de la Biblioteca original.",
      imagen: "imagenes/artefactos/arbol-del-conocimiento.jpg"
    },
    "excalibur": {
      id: "excalibur",
      nombre: "Excalibur (Caliburn)",
      origen: "Camelot / Dama del Lago",
      poder: "Espada viva dotada de conciencia propia, gran amiga de Flynn y cortadora de magia oscura.",
      imagen: "imagenes/artefactos/excalibur.jpg"
    },
    "baculo-de-prospero": {
      id: "baculo-de-prospero",
      nombre: "Báculo de Próspero",
      origen: "La Tempestad de Shakespeare",
      poder: "Canaliza y desata tormentas elementales masivas, controlando el viento y los mares.",
      imagen: "imagenes/artefactos/baculo-de-prospero.jpg"
    },
    "caja-de-pandora": {
      id: "caja-de-pandora",
      nombre: "La Caja de Pandora",
      origen: "Mitología Griega",
      poder: "Contenedor de todos los males primordiales del universo y de la última chispa de Esperanza.",
      imagen: "imagenes/artefactos/caja-de-pandora.jpg"
    },
    "vinculo": {
      id: "vinculo",
      nombre: "El Vínculo del Telar",
      origen: "El Corazón de la Biblioteca",
      poder: "Lazo cósmico que ancla la existencia de la Biblioteca, su Guardiana y sus Bibliotecarios al mundo real.",
      imagen: "imagenes/artefactos/vinculo.jpg"
    },
    "libro-de-recortes": {
      id: "libro-de-recortes",
      nombre: "El Libro de Recortes (Clipping Book)",
      origen: "El Anexo / Jenkins",
      poder: "Manifiesta recortes de periódico mágicos en tiempo real indicando dónde irrumpe la magia.",
      imagen: "imagenes/artefactos/libro-de-recortes.jpg"
    }
  },

  // =========================================================
  // TU PERSONAJE (OC)
  // En los textos: [masculino|femenino] se elige según tu personaje
  // y {nombre} se cambia por tu nombre.
  // La Biblioteca te envía por la Puerta de Traslación a los momentos
  // clave de su historia: por eso puedes estar con Flynn en 2004.
  // =========================================================
  origenesOC: {
    "normal": {
      id: "normal",
      titulo: "[Un chico normal|Una chica normal]",
      resumen: "Nunca has visto magia. Hasta hoy.",
      descripcion: "Trabajas, estudias y llevas una vida corriente… hasta que una carta sin remitente te cita en la Biblioteca. No tienes poderes ni títulos, pero sí algo que la Biblioteca valora mucho: no te rindes nunca.",
      habilidades: ["supervivencia", "intuicion"],
      icono: "estrella"
    },
    "hija-flynn-eve": {
      id: "hija-flynn-eve",
      titulo: "[Hijo|Hija] de Flynn y Baird",
      resumen: "Vienes del futuro. Ellos aún no lo saben.",
      descripcion: "Naciste años después de todo esto, entre libros y entrenamientos de combate. La Biblioteca te ha traído al pasado para proteger su historia… y a tus propios padres, que todavía no saben que existes.",
      habilidades: ["magia", "combate"],
      icono: "espada"
    },
    "hermana-cassandra": {
      id: "hermana-cassandra",
      titulo: "[Hermano|Hermana] de Cassandra",
      resumen: "Los números también te hablan a ti.",
      descripcion: "Creciste junto a Cassandra resolviendo problemas imposibles en la mesa de la cocina. Tú también ves patrones donde los demás ven caos, y no piensas dejar que se enfrente sola a la magia.",
      habilidades: ["calculo", "geometria"],
      icono: "sigma"
    },
    "novia-ezekiel": {
      id: "novia-ezekiel",
      titulo: "[Novio|Novia] de Ezekiel",
      resumen: "Ninguna cerradura se te resiste. Ni él.",
      descripcion: "Conociste a Ezekiel Jones intentando robar lo mismo que él… y le ganaste. Desde entonces sois inseparables, aunque él jure que te dejó ganar. Tienes manos rápidas y un corazón aún más rápido.",
      habilidades: ["robo", "tecnologia"],
      icono: "llave"
    },
    "amiga-jacob": {
      id: "amiga-jacob",
      titulo: "[Amigo|Amiga] de Jacob Stone",
      resumen: "De Oklahoma a la Biblioteca.",
      descripcion: "Te criaste en Oklahoma con Jacob Stone, discutiendo de arte y arquitectura entre turnos en los pozos de petróleo. Él es el único que sabe lo mucho que sabes… y te ha traído al equipo.",
      habilidades: ["arte", "arquitectura"],
      icono: "columna"
    },
    "aspirante": {
      id: "aspirante",
      titulo: "Aspirante a [Bibliotecario|Bibliotecaria]",
      resumen: "Tu nombre está en la lista de la Biblioteca.",
      descripcion: "Recibiste la misma invitación que Flynn, Cassandra, Stone y Ezekiel. Hablas varias lenguas, devoras libros de historia y quieres demostrar que mereces tu sitio entre los Bibliotecarios.",
      habilidades: ["idiomas", "historia"],
      icono: "pergamino"
    }
  },

  // Lo que vive tu personaje en cada misión, según su origen
  historiasOC: {
    "normal": {
      1: "La Puerta de Traslación te deja en 2004, en mitad de la Biblioteca Metropolitana. Un chico nervioso con demasiados títulos, Flynn Carsen, te mira con la boca abierta: '¿Tú también has recibido la carta?'. No sabes nada de magia, pero acabas de ver brillar una lanza.",
      2: "Flynn ya te saluda como a una vieja amistad. Charlene, en cambio, te mira de arriba abajo y te tiende un formulario de gastos de viaje. Rumbo a África.",
      3: "Nueva Orleans huele a jazz y a peligro. Empiezas a darte cuenta de que la gente normal también puede ser valiente: solo hay que dar el primer paso.",
      4: "La Biblioteca te lleva a 2014. Hay caras nuevas: una coronel, una matemática, un trabajador del petróleo y un ladrón. Flynn te presenta con orgullo: '[Este es|Esta es] {nombre}. Me ha salvado la vida más veces que yo a [él|ella]'.",
      5: "Jenkins te sirve té sin que lo pidas. Es su forma de decir que ya eres parte de la familia del Anexo.",
      6: "Apep susurra que no eres nadie especial. Por primera vez, te da igual: aquí nadie es especial solo, sino juntos.",
      7: "Nicole te mira y se reconoce en ti: alguien corriente a quien la Biblioteca eligió. Ahora sabes por qué te trajo aquí: para demostrar que cualquiera puede proteger la magia."
    },
    "hija-flynn-eve": {
      1: "La Puerta de Traslación te deja en 2004. Ves a un Flynn Carsen joven y torpe, mucho antes de conocer a tu madre. Tienes que morderte la lengua: si le cuentas quién eres, podrías borrar tu propio futuro.",
      2: "Flynn te cuenta que nunca ha querido tener familia porque la Biblioteca es su vida. Sonríes en silencio. Si él supiera…",
      3: "Simone te pregunta por qué miras a Flynn con tanto cariño. Le dices que te recuerda a alguien muy importante. No mientes.",
      4: "2014. Por fin la ves: Eve Baird, la coronel, tu madre, más joven que en tus recuerdos. Cuando os presentan, te estrecha la mano con fuerza y frunce el ceño: 'Qué raro… siento que te conozco'.",
      5: "Eve te enseña un movimiento de combate que ya conoces de memoria: te lo enseñó ella misma, años en el futuro. Ella se queda impresionada. Tú, al borde de las lágrimas.",
      6: "Apep intenta usar tu secreto contra ti: si Flynn y Eve se separan, tú dejarás de existir. Tienes que mantenerlos unidos… y salvar el mundo de paso.",
      7: "Durante el ritual, el Telar del Destino muestra tu rostro a todos. Flynn y Eve se miran, después te miran a ti, y lo entienden. Eve te abraza sin decir nada. Flynn solo consigue balbucear: '¿Eso… eso son mis gafas?'."
    },
    "hermana-cassandra": {
      1: "La Puerta de Traslación te deja en 2004, años antes de que Cassandra entre en la Biblioteca. Flynn te ve calcular una trayectoria en segundos y te pregunta si eres de la familia de algún matemático famoso.",
      2: "En las minas, las ecuaciones de las paredes te hablan en colores. Ahora entiendes un poco mejor lo que Cassandra siente todos los días.",
      3: "Escribes en tu cuaderno todo lo que aprendes. Algún día se lo contarás a Cassandra, cuando ella también esté aquí.",
      4: "2014. Cassandra te ve en el Anexo y casi se le cae el café: '¿{nombre}? ¿Qué haces tú aquí?'. Después de la sorpresa llega el abrazo más largo del mundo. Por fin estáis [juntos|juntas] en esto.",
      5: "Cassandra y tú resolvéis a la vez el mismo patrón y gritáis el resultado al unísono. Stone pone los ojos en blanco: 'Genial, ahora hay dos'.",
      6: "Cassandra está asustada por lo que se avecina y tú le coges la mano, como cuando erais [pequeños|pequeñas] y había tormenta. 'Lo resolvemos [juntos|juntas]'.",
      7: "En el ritual, Cassandra y tú calculáis la geometría del Vínculo sin necesidad de hablar. La Biblioteca os acoge [a los dos|a las dos] como lo que siempre habéis sido: un equipo."
    },
    "novia-ezekiel": {
      1: "La Puerta de Traslación te deja en 2004, cuando Ezekiel todavía es un ladrón adolescente en algún lugar del mundo. Flynn te pilla mirando una vitrina con demasiado interés: 'Eso no se toca'. 'Solo miraba', mientes.",
      2: "Abres un candado de las minas en cuatro segundos. Ezekiel tardaría tres y medio y no pararía de presumir. Lo echas de menos.",
      3: "En Nueva Orleans robas, por pura costumbre, la llave de la cripta del bolsillo de Lazlo. Simone se ríe: 'Me caes bien'.",
      4: "2014. Ezekiel entra en el Anexo, te ve y se le borra la sonrisa chulesca: '¿Me has seguido hasta una biblioteca mágica?'. 'Te he seguido hasta el fin del mundo, Jones'. Stone finge que vomita.",
      5: "Ezekiel y tú os retáis a ver quién roba antes el báculo de Próspero. Gana el equipo, que es lo importante… aunque fuiste tú.",
      6: "Apep le susurra a Ezekiel que lo abandonarás como todo el mundo. Tú le coges la cara con las manos: 'Yo no me voy a ningún sitio'.",
      7: "Durante el ritual, Ezekiel se pone serio por una vez en su vida: 'Eres lo único que nunca robaría, porque ya es mío… bueno, tú me entiendes'. Te ríes. La Biblioteca también."
    },
    "amiga-jacob": {
      1: "La Puerta de Traslación te deja en 2004. Flynn se queda alucinando cuando identificas el estilo de la vitrina de Constantino a la primera: 'Eres como un Bibliotecario, pero con botas'.",
      2: "Las columnas de las minas te recuerdan a los libros de arquitectura que Jacob y tú leíais a escondidas en el pozo de Oklahoma.",
      3: "En el Barrio Francés señalas cada balcón de hierro forjado y su época. Simone te escucha encantada: nadie le había contado la historia de su propia ciudad.",
      4: "2014. Jacob Stone entra en el Anexo, te ve y se le ilumina la cara: '¡{nombre}! Te dije que esto era real'. Te da el abrazo de oso de siempre y te presenta a todos como su mejor [amigo|amiga] de la infancia.",
      5: "Jacob y tú discutís durante diez minutos sobre si una torre es gótica o neogótica. Mientras tanto, Eve ya ha derrotado a los enemigos.",
      6: "Apep le susurra a Jacob que vuelva a Oklahoma y olvide la Biblioteca. Tú le recuerdas por qué os fuisteis: porque merecíais mucho más.",
      7: "En el ritual, Jacob te mira con orgullo: 'Dos chavales de Oklahoma salvando la magia del mundo. Quién nos lo iba a decir'."
    },
    "aspirante": {
      1: "La Puerta de Traslación te deja en 2004, el mismo día en que Flynn hace su entrevista. Charlene os mira a los dos: 'Solo hay un puesto'. Judson sonríe: 'La Biblioteca decidirá'.",
      2: "Traduces un texto antiguo antes que Flynn y él se pica. Emily se ríe: 'Por fin alguien le gana'.",
      3: "Judson te deja un libro en la mano sin explicarte nada. Al abrirlo, encuentras subrayada una frase: 'Ser [Bibliotecario|Bibliotecaria] no es un título. Es una elección'.",
      4: "2014. Recibes la segunda invitación de la Biblioteca, igual que Cassandra, Stone y Ezekiel. Esta vez sí acudes. Flynn te reconoce: 'Sabía que volverías'.",
      5: "Jenkins te examina con una prueba de idiomas muertos. La pasas. Él suspira: 'Otro más. Pondré otra taza'.",
      6: "Apep te susurra que nunca serás [un Bibliotecario|una Bibliotecaria] de verdad. Por primera vez sabes con seguridad que se equivoca.",
      7: "Durante el ritual, la Biblioteca escribe tu nombre en el registro de Bibliotecarios, justo debajo del de Flynn Carsen. Ya no eres aspirante."
    }
  },

  // =========================================================
  // LOS 6 FINALES (galería del Anexo)
  // =========================================================
  finales: {
    feliz:     { titulo: "La Biblioteca Sigue Abierta", resumen: "Todo acaba bien y el equipo sigue resolviendo lo imposible.", icono: "libro", como: "Llega al final con mucho Vínculo en el equipo." },
    nicole:    { titulo: "La Guardiana Perdida", resumen: "Nicole Noone es redimida y vuelve a la Biblioteca.", icono: "sello", como: "Sé compasiva con Nicole y cuida el Vínculo." },
    flynn:     { titulo: "El Último Bibliotecario", resumen: "Flynn se sacrifica y la Biblioteca elige sucesor.", icono: "vela", como: "Deja que Flynn sostenga el Telar." },
    oc:        { titulo: "Una Página que se Cierra", resumen: "Tú no lo logras, pero salvas la Biblioteca.", icono: "pluma", como: "Ocupa el lugar de Flynn." },
    despedida: { titulo: "Más Allá de la Última Estantería", resumen: "Alguien se despide para siempre de este mundo.", icono: "puerta", como: "Acepta el precio de la Biblioteca." },
    caos:      { titulo: "El Caos Desatado", resumen: "El Telar se rompe y la Biblioteca se pierde.", icono: "serpiente", como: "Acumula demasiado Caos a lo largo de la historia." }
  },

  // Lo que tu personaje vive si es quien no lo logra (final "oc"), según su origen
  finalesOC: {
    "normal": "Nadie fuera de la Biblioteca sabrá nunca lo que hiciste. Dentro, nadie lo olvidará.",
    "hija-flynn-eve": "Años después, en el futuro que salvaste, Flynn y Eve tienen [un hijo|una hija]. Le ponen tu nombre sin saber muy bien por qué. Tú sí lo sabes.",
    "hermana-cassandra": "Cassandra resuelve cada noche la misma ecuación imposible: la que debería traerte de vuelta. Algún día le saldrá.",
    "novia-ezekiel": "Ezekiel deja de robar. Del todo. Cuando le preguntan por qué, solo dice que ya no hay nada en el mundo que quiera.",
    "amiga-jacob": "Jacob Stone vuelve a Oklahoma una vez, solo para grabar vuestras iniciales en el viejo pozo de petróleo.",
    "aspirante": "Tu nombre queda en el registro de los Bibliotecarios, justo debajo del de Flynn Carsen. Ya no eres aspirante. Nunca lo fuiste."
  },

  // Cómo reacciona el equipo a tus decisiones (aparece al empezar las misiones 2 a 7)
  ecos: {
    caosAlto: [
      "Jenkins deja el té sin probarlo: 'La magia está inquieta. Cada atajo deja una grieta, y empiezo a ver demasiadas'.",
      "Eve te aparta un momento: 'Últimamente vamos a lo bruto. Así es como se pierde gente'.",
      "Judson habla desde un espejo, más serio que nunca: 'El Telar recuerda cada error. Ten cuidado'."
    ],
    vinculoAlto: [
      "Flynn sonríe al veros entrar juntos: '¡Oh! Somos un equipo de verdad. Eso es más raro que cualquier artefacto'.",
      "Eve te da una palmada en el hombro: 'Empezamos a funcionar. Se nota'.",
      "Jenkins pone una taza más en la mesa sin que nadie se lo pida."
    ],
    equilibrio: [
      "El Libro de los Recortes se abre solo. La Biblioteca no juzga: espera a ver qué haces.",
      "Charlene revisa tu expediente y levanta una ceja: 'Interesante. Sigue así… o mejor'."
    ]
  },

  // =========================================================
  // LA RADIO DEL ANEXO: cada voz ayuda a su manera
  // =========================================================
  radio: {
    flynn:     { nombre: "Flynn",     saludo: "¡Oh! ¡Hola! Sí, te oigo. A ver, a ver…", estilo: ["¡Oh! ¡Oh! Mira esto:", "Vale, piensa como un Bibliotecario:", "Te doy una pista, pero no se lo digas a Jenkins:"] },
    eve:       { nombre: "Eve",       saludo: "Aquí Baird. Respira. Te escucho.", estilo: ["Concéntrate en lo esencial:", "Paso a paso, soldado:", "Escúchame bien:"] },
    jenkins:   { nombre: "Jenkins",   saludo: "Anexo al habla. Lamento la interrupción de mi té, pero adelante.", estilo: ["Si me permite la observación:", "Con el debido respeto, es evidente que:", "Un caballero no hace trampas, pero sí da pistas:"] },
    cassandra: { nombre: "Cassandra", saludo: "¡Hola! Estoy aquí. ¡Lo veo en colores!", estilo: ["¡El patrón brilla en violeta!", "Mira, los números no mienten:", "Vale, respira, esto suena así:"] },
    stone:     { nombre: "Stone",     saludo: "Stone al aparato. ¿Qué tienes?", estilo: ["Fíjate en los detalles:", "Esto es como leer un edificio:", "Te lo digo claro:"] },
    ezekiel:   { nombre: "Ezekiel",   saludo: "Ezekiel Jones. Sí, el mejor. ¿En qué lío estás?", estilo: ["Fácil, mira:", "Esto lo abro con los ojos cerrados:", "Confía en mí, que nunca fallo:"] },
    judson:    { nombre: "Judson",    saludo: "La respuesta ya está en ti. Pero te acompaño.", estilo: ["Recuerda:", "La Biblioteca susurra que:", "Mira con calma:"] },
    charlene:  { nombre: "Charlene",  saludo: "Charlene. Que sea rápido, tengo formularios.", estilo: ["Sin rodeos:", "Para que no gastes recursos:", "Te lo resumo:"] }
  },

  misiones: [
    {
      id: 1,
      slug: "lanza-del-destino",
      titulo: "Misión 1: La Lanza del Destino",
      subtitulo: "El despertar de la Biblioteca Metropolitana",
      peliculaSerie: "Película 1: En busca de la lanza perdida",
      villano: "edward-wilde",
      artefacto: "lanza-del-destino",
      dificultad: 1,
      disponibles: ["flynn", "nicole", "judson", "charlene"],
      equipoPorDefecto: ["flynn", "nicole"],
      imagenFondo: "imagenes/escenarios/m1-biblioteca.jpg",
      introduccion: "Un fragmento de la Lanza Sagrada ha sido robado del archivo secreto. Edward Wilde lidera la Hermandad de la Serpiente hacia el Amazonas y el Himalaya para reunir los tres fragmentos.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "El Robo en la Biblioteca Metropolitana",
          texto: "Las alarmas silenciosas de la Gran Sala parpadean en azul espectral. La vitrina sellada por el emperador Constantino está abierta. En el suelo hay un polvo fosforescente y una daga ritual de la Hermandad de la Serpiente.",
          imagen: "imagenes/escenarios/m1-biblioteca.jpg",
          opciones: [
            {
              texto: "Analizar el polvo químico y los rastros de la huida",
              nec: "arqueologia",
              ir: "rastreo_quimico",
              gana: 3
            },
            {
              texto: "Revisar con Charlene los registros de entradas y salidas de la Biblioteca",
              nec: "recursos",
              ir: "emboscada_salida",
              gana: 3
            },
            {
              texto: "Seguir en silencio el rastro de los ladrones por los túneles de servicio",
              nec: "sigilo",
              ir: "hackeo_seguridad",
              gana: 3
            },
            {
              texto: "Examinar el grabado de la vitrina sin habilidades especiales",
              ir: "examen_basico",
              coste: 1,
              gana: 1
            }
          ]
        },
        "rastreo_quimico": {
          id: "rastreo_quimico",
          titulo: "Tierra Amazónica",
          texto: "El polvo contiene esporas de una orquídea fósil que solo florece en la cuenca del Río de la Luna, en el Amazonas profundo. Wilde viaja hacia el templo inca donde descansa el segundo fragmento.",
          imagen: "imagenes/escenarios/m1-amazonas.jpg",
          opciones: [
            {
              texto: "Traducir las inscripciones del mapa que dejaron los ladrones",
              nec: "idiomas",
              ir: "templo_amazonas",
              gana: 4
            },
            {
              texto: "Seguir el rastro en lancha por el río a toda velocidad",
              nec: "supervivencia",
              ir: "templo_amazonas",
              gana: 3
            },
            {
              texto: "Internarse en la jungla a pie con brújula estándar",
              ir: "templo_amazonas",
              coste: 1,
              gana: 1
            }
          ]
        },
        "emboscada_salida": {
          id: "emboscada_salida",
          titulo: "Interceptación Táctica",
          texto: "Los registros de Charlene no fallan: los ladrones salieron por los muelles de carga. Allí encontráis un billete de avión olvidado con las coordenadas de un aeródromo clandestino rumbo a Sudamérica.",
          imagen: "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          opciones: [
            {
              texto: "Tomar una avioneta directa hacia las coordenadas del Amazonas",
              ir: "templo_amazonas",
              gana: 3
            }
          ]
        },
        "hackeo_seguridad": {
          id: "hackeo_seguridad",
          titulo: "Tras la Pista de la Serpiente",
          texto: "En los túneles escucháis a uno de los ladrones hablar por teléfono: los mercenarios de Wilde se dirigen a un templo sellado en la selva del Amazonas.",
          imagen: "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          opciones: [
            {
              texto: "Seguirlos hasta el Amazonas",
              ir: "templo_amazonas",
              gana: 3
            }
          ]
        },
        "examen_basico": {
          id: "examen_basico",
          titulo: "Pista en el Pergamino",
          texto: "La vitrina tiene una inscripción latina: 'Ubi luna osculat terram' (Donde la luna besa la tierra). Deduces que apunta al Río de la Luna en el Amazonas.",
          imagen: "imagenes/escenarios/m1-amazonas.jpg",
          opciones: [
            {
              texto: "Viajar al Amazonas de inmediato",
              ir: "templo_amazonas",
              gana: 2
            }
          ]
        },
        "templo_amazonas": {
          id: "templo_amazonas",
          titulo: "La Cripta del Templo Perdido",
          texto: "Ante vosotros se alza una puerta monolítica con una cerradura rúnica incaica. Para abrirla sin activar la trampa de dardos con curare, debéis resolver el enigma del mecanismo.",
          imagen: "imagenes/escenarios/m1-amazonas.jpg",
          opciones: [
            {
              texto: "Descifrar el enigma solar de la puerta",
              ir: "puzle_puerta"
            }
          ]
        },
        "puzle_puerta": {
          id: "puzle_puerta",
          titulo: "Enigma de la Puerta Sagrada",
          texto: "En el dintel está escrito: 'No tengo voz y hablo; no tengo oídos y escucho. No tengo cuerpo, pero el viento me da vida. ¿Qué soy?'",
          imagen: "imagenes/escenarios/m1-amazonas.jpg",
          puzle: {
            tipo: "palabra",
            pregunta: "¿Qué soy?",
            solucion: "ECO",
            respuestasPosibles: ["eco", "el eco", "un eco"],
            pista: "Vuelve a ti cuando lanzas tu propia voz hacia el abismo."
          },
          opciones: [
            {
              texto: "Continuar al interior del templo tras abrir el portal",
              ir: "enfrentamiento_final",
              gana: 5
            }
          ]
        },
        "enfrentamiento_final": {
          id: "enfrentamiento_final",
          titulo: "Confrontación en el Tíbet",
          texto: "Tras conseguir el segundo fragmento en el Amazonas, la pista os lleva a los monasterios de Shangri-La en el Himalaya. Wilde os espera con el tercer fragmento y la Lanza casi ensamblada sobre un altar de hielo ancestral.",
          imagen: "imagenes/escenarios/m1-himalaya.jpg",
          opciones: [
            {
              texto: "Usar magia de resonancia para separar los fragmentos",
              nec: "magia",
              ir: "decision_lanza",
              gana: 5
            },
            {
              texto: "Desarmar a Wilde mediante una maniobra de combate cerrada",
              nec: "combate",
              ir: "decision_lanza",
              gana: 5
            },
            {
              texto: "Recordar el consejo de Judson y separar las piezas de la Lanza",
              nec: "sabiduria",
              ir: "decision_lanza",
              gana: 5
            },
            {
              texto: "Arremeter cuerpo a cuerpo a la desesperada",
              ir: "decision_lanza",
              coste: 2,
              gana: 2
            }
          ]
        },
        "decision_lanza": {
          id: "decision_lanza",
          titulo: "La Lanza y el Ladrón",
          texto: "Edward Wilde está atado y la Lanza del Destino, reunida, late en tus manos. Flynn y Eve te miran: queda una decisión antes de volver.",
          imagen: "imagenes/escenarios/m1-final.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Entregar la Lanza entera al Anexo y a Wilde a las autoridades. Como manda la Biblioteca.", ir: "victoria", efectos: {"vinculo": 2} },
            { texto: "Guardarte en secreto una esquirla de la Lanza 'por si acaso'.", ir: "victoria", efectos: {"caos": 2} },
            { texto: "Dejar escapar a Wilde a cambio de los nombres de la Hermandad de la Serpiente.", ir: "victoria", efectos: {"caos": 1, "vinculo": 1} }
          ]
        },
        "victoria": {
          id: "victoria",
          titulo: "La Lanza del Destino Custodiada",
          texto: "Las tres piezas de la Lanza del Destino vuelven a la Biblioteca, guardadas por separado para que nadie pueda volver a unirlas. Wilde es derrotado y Judson sonríe: 'Bienvenido, Bibliotecario'.",
          imagen: "imagenes/escenarios/m1-final.jpg",
          fin: true,
          artefactoObtenido: "lanza-del-destino"
        }
      }
    },
    {
      id: 2,
      slug: "minas-rey-salomon",
      titulo: "Misión 2: Las Minas del Rey Salomón",
      subtitulo: "El secreto del Libro de la Ley y el Valle de las Sombras",
      peliculaSerie: "Película 2: El regreso a las minas del rey Salomón",
      villano: "general-samir",
      artefacto: "mapa-minas-salomon",
      dificultad: 1,
      disponibles: ["flynn", "emily", "judson", "charlene"],
      equipoPorDefecto: ["flynn", "emily"],
      imagenFondo: "imagenes/escenarios/m2-paquete.jpg",
      introduccion: "Un paquete misterioso con el sello de Judson llega desde África. En su interior hay un papiro en clave que marca la ruta hacia las minas más ricas y peligrosas de la antigüedad.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "El Paquete de Casablanca",
          texto: "El pergamino está cifrado en alfabeto de sustitución ge'ez etíope. Una nota adjunta avisa: 'El General Samir ha contratado mercenarios para volar la cordillera de Simien'.",
          imagen: "imagenes/escenarios/m2-paquete.jpg",
          opciones: [
            {
              texto: "Traducir los jeroglíficos y dialectos etíopes clásicos",
              nec: "idiomas",
              ir: "caravana_desierto",
              gana: 3
            },
            {
              texto: "Reconocer los símbolos de las antiguas tribus que aparecen en el papiro",
              nec: "antropologia",
              ir: "caravana_desierto",
              gana: 3
            },
            {
              texto: "Consultar mapas coloniales estándar en los archivos",
              ir: "caravana_desierto",
              coste: 1,
              gana: 1
            }
          ]
        },
        "caravana_desierto": {
          id: "caravana_desierto",
          titulo: "Persecución en el Valle del Rift",
          texto: "En todoterrenos a través del desierto de Danakil, los jeeps blindados de Samir abren fuego para arrebataros el mapa.",
          imagen: "imagenes/escenarios/m2-persecucion.jpg",
          opciones: [
            {
              texto: "Tomar un atajo por un cauce seco que Emily conoce de sus excavaciones",
              nec: "historia",
              ir: "puerta_minas",
              gana: 4
            },
            {
              texto: "Seguir la ruta secreta que Judson dejó marcada en el mapa",
              nec: "sabiduria",
              ir: "puerta_minas",
              gana: 4
            },
            {
              texto: "Acelerar a fondo confiando en los reflejos del conductor",
              ir: "puerta_minas",
              coste: 1,
              gana: 2
            }
          ]
        },
        "puerta_minas": {
          id: "puerta_minas",
          titulo: "El Muro de las Doce Tribus",
          texto: "Llegáis a un cañón volcánico. La entrada a las minas está sellada con doce piedras preciosas que representan a las tribus de Israel. Se requiere ingresar la secuencia exacta de gemas.",
          imagen: "imagenes/escenarios/m2-puerta.jpg",
          opciones: [
            {
              texto: "Resolver el puzle de alineación litúrgica",
              ir: "puzle_secuencia"
            }
          ]
        },
        "puzle_secuencia": {
          id: "puzle_secuencia",
          titulo: "Secuencia del Pectoral de Aarón",
          texto: "La inscripción dice: 'Abrid en el orden de las tribus: primero Rubí (Judá), luego Topacio (Simeón), después Esmeralda (Leví) y por último Zafiro (Dan)'. Pulsa las gemas en ese orden.",
          imagen: "imagenes/escenarios/m2-puerta.jpg",
          puzle: {
            tipo: "secuencia",
            patron: ["rubi", "topacio", "esmeralda", "zafiro"],
            opcionesDisponibles: ["rubi", "zafiro", "esmeralda", "topacio", "amatista", "diamante"],
            ayuda: "Rubí → Topacio → Esmeralda → Zafiro, tal como dice la inscripción.",
            ayudaSiempre: true
          },
          opciones: [
            {
              texto: "Adentrarse en las galerías de oro y lava",
              ir: "camara_salomon",
              gana: 5
            }
          ]
        },
        "camara_salomon": {
          id: "camara_salomon",
          titulo: "El Abismo de Diamantes",
          texto: "Samir ha colocado dinamita alrededor de las columnas de soporte del tesoro. Si el techo cede, el mapa de Salomón y el conocimiento se perderán para siempre en el magma.",
          imagen: "imagenes/escenarios/m2-minas.jpg",
          opciones: [
            {
              texto: "Desactivar los detonadores con la precisión de un arqueólogo",
              nec: "arqueologia",
              ir: "decision_salomon",
              gana: 5
            },
            {
              texto: "Leer las advertencias de Salomón grabadas en las columnas y encontrar la palanca de seguridad",
              nec: "idiomas",
              ir: "decision_salomon",
              gana: 5
            },
            {
              texto: "Neutralizar a Samir en combate directo antes de que apriete el gatillo",
              nec: "combate",
              ir: "decision_salomon",
              gana: 5
            },
            {
              texto: "Cortar los cables al azar arriesgando una explosión parcial",
              ir: "decision_salomon",
              coste: 2,
              gana: 1
            }
          ]
        },
        "decision_salomon": {
          id: "decision_salomon",
          titulo: "El Tesoro del Rey",
          texto: "Las minas del rey Salomón brillan con oro suficiente para comprar un país. El Anexo solo necesita la llave. El resto… nadie lo contaría.",
          imagen: "imagenes/escenarios/m2-minas.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Sellar la mina con todo dentro. El tesoro pertenece a la leyenda.", ir: "victoria_salomon", efectos: {"vinculo": 1} },
            { texto: "Coger un diamante 'para gastos del Anexo'. Jenkins nunca tiene presupuesto.", ir: "victoria_salomon", efectos: {"caos": 2} },
            { texto: "Dejar que tu equipo decida en voz alta y acatar lo que diga.", ir: "victoria_salomon", efectos: {"vinculo": 2} }
          ]
        },
        "victoria_salomon": {
          id: "victoria_salomon",
          titulo: "El Saber de Salomón Resguardado",
          texto: "Los detonadores caen inertes. Samir huye derrotado, las minas quedan selladas para que nadie abuse de su poder y el Mapa original de Salomón viaja intacto a la Biblioteca.",
          imagen: "imagenes/escenarios/m2-minas.jpg",
          fin: true,
          artefactoObtenido: "mapa-minas-salomon"
        }
      }
    },
    {
      id: 3,
      slug: "caliz-de-judas",
      titulo: "Misión 3: La Maldición del Cáliz de Judas",
      subtitulo: "Sombras en el Barrio Francés y el Cáliz de las Treinta Monedas",
      peliculaSerie: "Película 3: La maldición del cáliz de Judas",
      villano: "profesor-lazlo",
      artefacto: "caliz-de-judas",
      dificultad: 2,
      disponibles: ["flynn", "simone", "judson", "charlene"],
      equipoPorDefecto: ["flynn", "simone"],
      imagenFondo: "imagenes/escenarios/m3-nueva-orleans.jpg",
      introduccion: "En Nueva Orleans, una serie de ataques nocturnos apunta a alguien muy antiguo que busca la reliquia más oscura: el Cáliz forjado con la plata de Judas Iscariote, capaz de devolverle todo su poder.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "Noche en el Cementerio de St. Louis",
          texto: "La niebla cubre los mausoleos de piedra. Simone canta una melodía fúnebre mientras sombras con ojos carmesí rodean el panteón del pirata Jean Lafitte.",
          imagen: "imagenes/escenarios/m3-nueva-orleans.jpg",
          opciones: [
            {
              texto: "Sintonizar la frecuencia musical de la cripta oculta",
              nec: "musica",
              ir: "cripta_lafitte",
              gana: 4
            },
            {
              texto: "Repeler a las criaturas con fuego y runas de plata bendita",
              nec: "ocultismo",
              ir: "cripta_lafitte",
              gana: 4
            },
            {
              texto: "Formar un perímetro defensivo con estacas improvisadas",
              nec: "combate",
              ir: "cripta_lafitte",
              gana: 3
            },
            {
              texto: "Correr hacia el laberinto de tumbas",
              ir: "cripta_lafitte",
              coste: 1,
              gana: 1
            }
          ]
        },
        "cripta_lafitte": {
          id: "cripta_lafitte",
          titulo: "El Laboratorio del Profesor Lazlo",
          texto: "Bajo las catacumbas, el Profesor Lazlo ha preparado una centrífuga de sangre arcana. En el centro descansa el Cáliz de Judas, emitiendo un fulgor cárdeno que debilita a los mortales.",
          imagen: "imagenes/escenarios/m3-profesor.jpg",
          opciones: [
            {
              texto: "Descifrar el cifrado protector de la caja de contención",
              ir: "puzle_cifrado"
            }
          ]
        },
        "puzle_cifrado": {
          id: "puzle_cifrado",
          titulo: "La Placa del Inquisidor",
          texto: "Sobre la caja de contención hay una placa de plomo con una palabra medio borrada por el tiempo. Es el nombre de lo que guarda dentro: la copa forjada con las treinta monedas de plata.",
          imagen: "imagenes/escenarios/m3-cripta.jpg",
          puzle: {
            tipo: "palabra",
            pregunta: "Completa la palabra de la placa:",
            solucion: "CÁLIZ",
            respuestasPosibles: ["caliz", "cáliz", "el caliz", "el cáliz"],
            pista: "Es la copa forjada con la plata de Judas."
          },
          opciones: [
            {
              texto: "Abrir la cámara de contención e intervenir",
              ir: "batalla_vlad",
              gana: 5
            }
          ]
        },
        "batalla_vlad": {
          id: "batalla_vlad",
          titulo: "El Despertar del Señor de las Sombras",
          texto: "Lazlo bebe una gota del Cáliz revelando su verdadera naturaleza monstruosa. La velocidad del vampiro es sobrehumana; se abalanza directo al cuello de la Guardiana.",
          imagen: "imagenes/escenarios/m3-cripta.jpg",
          opciones: [
            {
              texto: "Recitar la antigua oración que Simone aprendió para debilitar a los vampiros",
              nec: "ocultismo",
              ir: "decision_caliz",
              gana: 5
            },
            {
              texto: "Clavar una estaca de roble directamente en el corazón de la bestia",
              nec: "combate",
              ir: "decision_caliz",
              gana: 5
            },
            {
              texto: "Recordar la leyenda y reflejar la primera luz del amanecer con los espejos de la cripta",
              nec: "arqueologia",
              ir: "decision_caliz",
              gana: 4
            },
            {
              texto: "Luchar a mano limpia con crucifijos comunes",
              ir: "decision_caliz",
              coste: 2,
              gana: 2
            }
          ]
        },
        "decision_caliz": {
          id: "decision_caliz",
          titulo: "El Precio de Judas",
          texto: "El Cáliz está a salvo en su caja. Dentro queda una gota oscura que promete inmortalidad a quien la pruebe. Simone, la cazadora, os observa agotada.",
          imagen: "imagenes/escenarios/m3-cripta.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Ayudar a Simone a descansar por fin en paz.", ir: "victoria_caliz", efectos: {"vinculo": 2} },
            { texto: "Probar la gota del Cáliz. Solo una.", ir: "victoria_caliz", efectos: {"caos": 3} },
            { texto: "Vaciar la gota en la tierra consagrada y cerrar la caja.", ir: "victoria_caliz", efectos: {"vinculo": 1} }
          ]
        },
        "victoria_caliz": {
          id: "victoria_caliz",
          titulo: "El Cáliz de Judas Purificado",
          texto: "Lazlo se disuelve en cenizas. Simone y Flynn sellan el Cáliz de Judas en plomo para que nunca más corrompa a nadie, y Simone se despide con un último tema de jazz.",
          imagen: "imagenes/escenarios/m3-cripta.jpg",
          fin: true,
          artefactoObtenido: "caliz-de-judas"
        }
      }
    },
    {
      id: 4,
      slug: "arbol-del-conocimiento",
      titulo: "Misión 4: El Árbol del Conocimiento",
      subtitulo: "La caída de la Biblioteca original y el nacimiento del Anexo",
      peliculaSerie: "Serie: Temporada 1",
      villano: "dulaque",
      artefacto: "arbol-del-conocimiento",
      dificultad: 2,
      disponibles: ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel", "judson", "charlene"],
      equipoPorDefecto: ["eve", "flynn"],
      imagenFondo: "imagenes/escenarios/m4-anexo.jpg",
      introduccion: "La Hermandad de la Serpiente ataca el corazón de la Biblioteca. Judson y Charlene envían la Biblioteca al vacío interdimensional para protegerla. Flynn recluta a los nuevos Bibliotecarios (Cassandra, Stone y Ezekiel) y a la coronel Eve Baird.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "Reunión de los Elegidos en el Museo",
          texto: "Dulaque ha irrumpido en el Museo Metropolitano buscando la savia del Árbol del Conocimiento. Eve Baird comanda el perímetro mientras Flynn examina los candidatos que recibieron cartas de invitación.",
          imagen: "imagenes/escenarios/m4-museo.jpg",
          opciones: [
            {
              texto: "Descubrir la frecuencia dimensional de la trampa mágica",
              nec: "sinestesia",
              ir: "bosque_mitico",
              gana: 4
            },
            {
              texto: "Hackear el sistema de extinción por gas para aturdir a los cultistas",
              nec: "tecnologia",
              ir: "bosque_mitico",
              gana: 4
            },
            {
              texto: "Identificar los mosaicos celtas que Dulaque usa como conducto",
              nec: "historia",
              ir: "bosque_mitico",
              gana: 4
            },
            {
              texto: "Avanzar por el pasillo central disparando bengalas",
              ir: "bosque_mitico",
              coste: 1,
              gana: 1
            }
          ]
        },
        "bosque_mitico": {
          id: "bosque_mitico",
          titulo: "El Árbol Primordial",
          texto: "En el claro donde la magia fluye como agua cristalina, el Árbol del Conocimiento extiende ramas de oro puro. Dulaque empuña un hacha encantada para desangrar el maná de la Tierra.",
          imagen: "imagenes/escenarios/m4-arbol.jpg",
          opciones: [
            {
              texto: "Resolver el puzle botánico-mitológico de las Tres Raíces",
              ir: "puzle_arbol"
            }
          ]
        },
        "puzle_arbol": {
          id: "puzle_arbol",
          titulo: "El Test de la Biblioteca Primigenia",
          texto: "¿Cuál de las siguientes afirmaciones sobre el mito del árbol cósmico Yggdrasil o el Árbol del Edén es correcta?",
          imagen: "imagenes/escenarios/m4-arbol.jpg",
          puzle: {
            tipo: "test",
            pregunta: "¿Qué animal roe eternamente las raíces del gran árbol de la mitología nórdica?",
            opciones: ["El dragón Níðhöggr", "El lobo Fenrir", "La serpiente Jörmungandr", "El cuervo Munin"],
            respuestaCorrecta: 0,
            explicacion: "Níðhöggr es el dragón que roe las raíces de Yggdrasil."
          },
          opciones: [
            {
              texto: "Canalizar la savia hacia el núcleo del Anexo",
              ir: "duelo_dulaque",
              gana: 5
            }
          ]
        },
        "duelo_dulaque": {
          id: "duelo_dulaque",
          titulo: "Duelo de Caballería Inmortal",
          texto: "Dulaque desenvaina su hoja maldita revelando su armadura de la Mesa Redonda. Jenkins interviene empuñando su antigua espada de Galahad.",
          imagen: "imagenes/escenarios/m4-hermandad.jpg",
          opciones: [
            {
              texto: "Apoyar a Jenkins con fórmulas alquímicas que rompan la invulnerabilidad de Dulaque",
              nec: "alquimia",
              ir: "decision_arbol",
              gana: 5
            },
            {
              texto: "Desarmar a Dulaque con una combinación de esgrima y derribo militar",
              nec: "liderazgo",
              ir: "decision_arbol",
              gana: 5
            },
            {
              texto: "Calcular la parábola de rebote para hacerle caer una columna dórica encima",
              nec: "calculo",
              ir: "decision_arbol",
              gana: 5
            },
            {
              texto: "Distraer a Dulaque gritando y arrojando libros",
              ir: "decision_arbol",
              coste: 2,
              gana: 1
            }
          ]
        },
        "decision_arbol": {
          id: "decision_arbol",
          titulo: "La Despedida de Excalibur",
          texto: "El Árbol del Conocimiento vuelve a dormir. Excalibur, herida, se apaga en el suelo y Flynn se arrodilla a su lado. Dulaque huye entre las sombras.",
          imagen: "imagenes/escenarios/m4-anexo.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Quedarte junto a Flynn mientras se despide de su espada.", ir: "victoria_arbol", efectos: {"vinculo": 2} },
            { texto: "Perseguir a Dulaque tú [solo|sola], sin avisar a nadie.", ir: "victoria_arbol", efectos: {"caos": 2} },
            { texto: "Pedir a Jenkins que cuide de Flynn y asegurar la zona con el equipo.", ir: "victoria_arbol", efectos: {"vinculo": 1} }
          ]
        },
        "victoria_arbol": {
          id: "victoria_arbol",
          titulo: "El Retoño en el Anexo",
          texto: "Dulaque se retira malherido. Excalibur, la espada viva y gran amiga de Flynn, ha luchado hasta el final a su lado. La Biblioteca original sigue flotando en el limbo, pero un retoño del Árbol del Conocimiento queda plantado en el Anexo de Jenkins, junto al Libro de los Recortes que guiará a los nuevos Bibliotecarios.",
          imagen: "imagenes/escenarios/m4-anexo.jpg",
          fin: true,
          artefactoObtenido: "arbol-del-conocimiento",
          artefactosExtra: ["excalibur", "libro-de-recortes"]
        }
      }
    },
    {
      id: 5,
      slug: "tempestad-prospero",
      titulo: "Misión 5: La Tempestad de Próspero",
      subtitulo: "Ficción encarnada y la conspiración de Moriarty",
      peliculaSerie: "Serie: Temporada 2",
      villano: "prospero",
      artefacto: "baculo-de-prospero",
      dificultad: 2,
      disponibles: ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"],
      equipoPorDefecto: ["eve", "jenkins"],
      imagenFondo: "imagenes/escenarios/m5-libros.jpg",
      introduccion: "Personajes literarios han escapado de sus tomos. Próspero y Moriarty se han aliado para reconstruir el báculo original del mago y sumergir el mundo en una tormenta sin fin.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "Tinta que Cobra Vida",
          texto: "Los libros del Anexo tiemblan. Figuras de tinta sólida patrullan la sala de lectura mientras relámpagos literarios caen sobre el tejado. Próspero ha tomado la torre de transmisiones.",
          imagen: "imagenes/escenarios/m5-libros.jpg",
          opciones: [
            {
              texto: "Anticipar la deducción de Moriarty mediante lógica inversa",
              nec: "tecnologia",
              ir: "confrontacion_moriarty",
              gana: 4
            },
            {
              texto: "Reparar las defensas rúnicas del Anexo con sellos artísticos",
              nec: "arte",
              ir: "confrontacion_moriarty",
              gana: 4
            },
            {
              texto: "Consultar a Jenkins sobre los contrahechizos de Shakespeare",
              nec: "magia",
              ir: "confrontacion_moriarty",
              gana: 4
            },
            {
              texto: "Avanzar a ciegas bajo la lluvia ácida",
              ir: "confrontacion_moriarty",
              coste: 1,
              gana: 1
            }
          ]
        },
        "confrontacion_moriarty": {
          id: "confrontacion_moriarty",
          titulo: "La Partida de Ajedrez con Moriarty",
          texto: "El Profesor James Moriarty os aguarda con una sonrisa calculadora: 'Próspero es un bruto impulsivo, Bibliotecarios. Pero yo aprecio una mente capaz de rivalizar conmigo. Si resolvéis mi acertijo, os entregaré el mapa del báculo'.",
          imagen: "imagenes/escenarios/m5-moriarty.jpg",
          opciones: [
            {
              texto: "Aceptar el reto de ingenio deductivo de Moriarty",
              ir: "puzle_moriarty"
            }
          ]
        },
        "puzle_moriarty": {
          id: "puzle_moriarty",
          titulo: "La Paradoja de Moriarty",
          texto: "'Siempre estoy hambriento, debo ser alimentado constantemente; el dedo que toco pronto se volverá rojo o negro. Si me das agua muero, si me das leña vivo. ¿Qué soy?'",
          imagen: "imagenes/escenarios/m5-moriarty.jpg",
          puzle: {
            tipo: "palabra",
            pregunta: "¿Qué soy?",
            solucion: "FUEGO",
            respuestasPosibles: ["fuego", "el fuego"],
            pista: "Devora bosques enteros y le teme a la lluvia."
          },
          opciones: [
            {
              texto: "Obligar a Moriarty a cumplir su palabra",
              ir: "ojo_tormenta",
              gana: 5
            }
          ]
        },
        "ojo_tormenta": {
          id: "ojo_tormenta",
          titulo: "En el Vórtice del Huracán",
          texto: "En lo alto de la torre, Próspero alza su báculo de fresno y relámpago. Los cielos se desgarran mientras huracanes de nivel 5 amenazan con borrar las ciudades costeras.",
          imagen: "imagenes/escenarios/m5-tormenta.jpg",
          opciones: [
            {
              texto: "Robar el orbe de cristal del báculo en pleno vuelo",
              nec: "robo",
              ir: "decision_prospero",
              gana: 5
            },
            {
              texto: "Calcular el vector de disipación de la masa de aire",
              nec: "geometria",
              ir: "decision_prospero",
              gana: 5
            },
            {
              texto: "Neutralizar el báculo con una descarga de artillería dirigida",
              nec: "tactica",
              ir: "decision_prospero",
              gana: 4
            },
            {
              texto: "Intentar sujetar a Próspero por la espalda",
              ir: "decision_prospero",
              coste: 2,
              gana: 1
            }
          ]
        },
        "decision_prospero": {
          id: "decision_prospero",
          titulo: "El Trato de Moriarty",
          texto: "Próspero ha vuelto a su libro. Moriarty, libre por fin de su autor, te ofrece un trato: información sobre cualquier enemigo a cambio de 'un favor futuro'.",
          imagen: "imagenes/escenarios/m5-moriarty.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Rechazar el trato. Con los villanos de ficción no se firma nada.", ir: "victoria_prospero", efectos: {"vinculo": 1} },
            { texto: "Aceptarlo. Un favor futuro no puede ser para tanto.", ir: "victoria_prospero", efectos: {"caos": 2} },
            { texto: "Devolverlo con cortesía a su libro antes de que lo pida otra vez.", ir: "victoria_prospero", efectos: {"vinculo": 2} }
          ]
        },
        "victoria_prospero": {
          id: "victoria_prospero",
          titulo: "La Tempestad Calma",
          texto: "El Báculo de Próspero se quiebra en sus puntos focales. Las palabras vuelven a sus páginas encuadernadas y la calma regresa a los mares. El báculo queda bajo llave en el Anexo.",
          imagen: "imagenes/escenarios/m5-final.jpg",
          fin: true,
          artefactoObtenido: "baculo-de-prospero"
        }
      }
    },
    {
      id: 6,
      slug: "dios-del-caos",
      titulo: "Misión 6: El Dios del Caos",
      subtitulo: "La plaga de Apep y la prueba de la D.O.S.A.",
      peliculaSerie: "Serie: Temporada 3",
      villano: "apep",
      artefacto: "caja-de-pandora",
      dificultad: 3,
      disponibles: ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"],
      equipoPorDefecto: ["eve", "flynn"],
      imagenFondo: "imagenes/escenarios/m6-egipto.jpg",
      introduccion: "Apep, la deidad egipcia del caos primordial, ha despertado propagando un miasma de locura y furia que corrompe a militares y civiles. La organización secreta D.O.S.A. persigue a los Bibliotecarios creyendo que son los causantes.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "El Miasma en las Instalaciones de D.O.S.A.",
          texto: "Los soldados del gobierno están poseídos por los ojos de reptil de Apep. Disparan sin control mientras la energía caótica derrite los generadores principales.",
          imagen: "imagenes/escenarios/m6-agencia.jpg",
          opciones: [
            {
              texto: "Calmar a los soldados usando protocolo de mando y desescalada",
              nec: "liderazgo",
              ir: "camara_apep",
              gana: 4
            },
            {
              texto: "Traducir los rezos de Ra en las paredes para repeler la posesión",
              nec: "idiomas",
              ir: "camara_apep",
              gana: 4
            },
            {
              texto: "Infiltrarse por los ductos de ventilación evitando a los infectados",
              nec: "infiltracion",
              ir: "camara_apep",
              gana: 4
            },
            {
              texto: "Abrirse paso a empujones por el pasillo contaminado",
              ir: "camara_apep",
              coste: 1,
              gana: 1
            }
          ]
        },
        "camara_apep": {
          id: "camara_apep",
          titulo: "El Sello de la Caja de Pandora",
          texto: "Para contener el miasma de Apep antes de la luna nueva, debéis activar el mecanismo griego de la Caja de Pandora, sellada con una secuencia de cuatro virtudes cardinales.",
          imagen: "imagenes/escenarios/m6-anexo.jpg",
          opciones: [
            {
              texto: "Resolver la secuencia de confinamiento de Pandora",
              ir: "puzle_pandora"
            }
          ]
        },
        "puzle_pandora": {
          id: "puzle_pandora",
          titulo: "Secuencia de Contención",
          texto: "El bajorrelieve muestra las cuatro virtudes de Platón y dos trampas del caos. Jenkins recuerda el orden de 'La República': primero la sabiduría de la Prudencia, después la Justicia, luego la Fortaleza y al final la Templanza.",
          imagen: "imagenes/escenarios/m6-anexo.jpg",
          puzle: {
            tipo: "secuencia",
            patron: ["prudencia", "justicia", "fortaleza", "templanza"],
            opcionesDisponibles: ["prudencia", "ira", "justicia", "fortaleza", "templanza", "caos"],
            ayuda: "Prudencia → Justicia → Fortaleza → Templanza. ¡Cuidado con Ira y Caos!"
          },
          opciones: [
            {
              texto: "Abrir la tapa espectral y atrapar a Apep",
              ir: "batalla_apep",
              gana: 5
            }
          ]
        },
        "batalla_apep": {
          id: "batalla_apep",
          titulo: "El Combate en el Obelisco",
          texto: "Apep adopta su forma de serpiente colosal de sombra pura, proyectando pesadillas de desconfianza sobre el equipo. Flynn y Baird deben mantenerse unidos para evitar que el grupo se desintegre.",
          imagen: "imagenes/escenarios/m6-final.jpg",
          opciones: [
            {
              texto: "Pronunciar el conjuro solar de Ra que disuelve la oscuridad",
              nec: "magia",
              ir: "decision_apep",
              gana: 5
            },
            {
              texto: "Concentrar la luz del amanecer con el prisma sagrado de Jenkins",
              nec: "alquimia",
              ir: "decision_apep",
              gana: 5
            },
            {
              texto: "Ejecutar la maniobra combinada de distracción y captura",
              nec: "combate",
              ir: "decision_apep",
              gana: 5
            },
            {
              texto: "Gritarle a la serpiente para llamar su atención",
              ir: "decision_apep",
              coste: 2,
              gana: 1
            }
          ]
        },
        "decision_apep": {
          id: "decision_apep",
          titulo: "La Voz de la Caja",
          texto: "La Caja de Pandora está casi cerrada. Desde dentro, Apep susurra tu nombre y promete enseñarte el futuro. Solo tienes que escuchar un segundo.",
          imagen: "imagenes/escenarios/m6-final.jpg",
          decisionMoral: true,
          opciones: [
            { texto: "Cerrarla de golpe sin escuchar.", ir: "victoria_apep", efectos: {"vinculo": 1} },
            { texto: "Escuchar un segundo. Solo uno.", ir: "victoria_apep", efectos: {"caos": 3} },
            { texto: "Contárselo al equipo y cerrarla todos juntos.", ir: "victoria_apep", efectos: {"vinculo": 2} }
          ]
        },
        "victoria_apep": {
          id: "victoria_apep",
          titulo: "El Caos Encadenado",
          texto: "Apep es absorbido al interior de la Caja de Pandora, sellada con cera solar inquebrantable. D.O.S.A. reconoce la valía de los Bibliotecarios y la paz se restaura en el Anexo.",
          imagen: "imagenes/escenarios/m6-final.jpg",
          fin: true,
          artefactoObtenido: "caja-de-pandora"
        }
      }
    },
    {
      id: 7,
      slug: "el-vinculo",
      titulo: "Misión 7: El Vínculo",
      subtitulo: "La ceremonia inmortal, Nicole Noone y el destino del Anexo",
      peliculaSerie: "Serie: Temporada 4",
      villano: "nicole-inmortal",
      artefacto: "vinculo",
      dificultad: 3,
      disponibles: ["flynn", "eve", "jenkins", "cassandra", "stone", "ezekiel"],
      equipoPorDefecto: ["flynn", "eve"],
      imagenFondo: "imagenes/escenarios/m7-biblioteca.jpg",
      introduccion: "Solo puede haber un Bibliotecario y una Guardiana para atar la Biblioteca al tejido de la realidad. Nicole Noone, viva tras 500 años de exilio temporal, regresa para destruir el Vínculo y liberar la magia en una era sin reglas.",
      escenas: {
        "inicio": {
          id: "inicio",
          titulo: "El Telar del Destino",
          texto: "Hilos luminosos de luz dorada cruzan el salón del Anexo. La piedra angular se desvanece; si el ritual de anclaje no se completa antes del eclipse, la Biblioteca desaparecerá de la memoria de la humanidad.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          opciones: [
            {
              texto: "Armonizar los hilos mágicos con un elixir de Jenkins",
              nec: "alquimia",
              ir: "encuentro_nicole",
              gana: 4
            },
            {
              texto: "Reparar la estructura del telar usando leyes de ingeniería sagrada",
              nec: "arquitectura",
              ir: "encuentro_nicole",
              gana: 4
            },
            {
              texto: "Desentrañar los patrones de deformación espacio-temporal",
              nec: "sinestesia",
              ir: "encuentro_nicole",
              gana: 4
            },
            {
              texto: "Sostener los hilos de luz con las manos desnudas",
              ir: "encuentro_nicole",
              coste: 1,
              gana: 1
            }
          ]
        },
        "encuentro_nicole": {
          id: "encuentro_nicole",
          titulo: "El Juicio de Nicole Noone",
          texto: "Nicole aparece entre la niebla del tiempo. No es una villana vulgar: está herida por cinco siglos de olvido. 'Yo también protegí al Bibliotecario. Yo también lo di todo. Y la Biblioteca me dejó atrás.' Os mira uno a uno, esperando una respuesta.",
          imagen: "imagenes/escenarios/m7-recuerdos.jpg",
          opciones: [
            {
              texto: "Escuchar su historia y reconocer su dolor: 'Nadie debería quedarse sola tanto tiempo'",
              ir: "puzle_juicio",
              efectos: { compasion: true, vinculo: 1 }
            },
            {
              texto: "Plantarle cara: 'Tu dolor no te da derecho a destruir la Biblioteca'",
              ir: "puzle_juicio",
              efectos: { firmeza: true }
            }
          ]
        },
        "puzle_juicio": {
          id: "puzle_juicio",
          titulo: "El Juramento de la Biblioteca",
          texto: "Nicole alza la mano y los hilos del Telar se detienen. 'Demostradme que sabéis lo que sois. ¿Para qué existe la Biblioteca?'",
          imagen: "imagenes/escenarios/m7-recuerdos.jpg",
          puzle: {
            tipo: "test",
            pregunta: "¿Cuál es la misión de los Bibliotecarios?",
            opciones: [
              "Proteger al mundo de la magia… y proteger a la magia del mundo.",
              "Acumular todos los tesoros para dominar a las naciones.",
              "Destruir cualquier rastro de misterio para imponer la ciencia.",
              "Vender los artefactos mágicos al mejor postor."
            ],
            respuestaCorrecta: 0,
            pista: "Es el lema que Judson le enseñó a Flynn: protege en las dos direcciones.",
            explicacion: "El lema es: 'Proteger al mundo de la magia y proteger a la magia del mundo'."
          },
          opciones: [
            {
              texto: "Bajar al corazón del Telar",
              ir: "ceremonia_vinculo",
              gana: 5
            }
          ]
        },
        "ceremonia_vinculo": {
          id: "ceremonia_vinculo",
          titulo: "El Último Hilo",
          texto: "En el corazón del Telar, los hilos de luz se deshacen uno a uno. Flynn y Eve unen sus manos sobre el pedestal, pero el Vínculo no se cierra: la Biblioteca pide algo más. Nicole observa en silencio. Todo lo que habéis hecho hasta aquí pesa ahora en la balanza.",
          imagen: "imagenes/escenarios/m7-anexo.jpg",
          cuentaAtras: { segundos: 120, ir: "final_flynn", aviso: "El Telar se deshace. Tienes dos minutos para decidir. Si nadie elige, Flynn lo sostendrá él solo." },
          caosMaximo: 8,
          escenaCaos: "final_caos",
          opciones: [
            {
              texto: "Unir a todo el equipo en el Vínculo, como la familia que sois",
              req: { vinculo: 7 },
              ir: "final_feliz"
            },
            {
              texto: "Tender la mano a Nicole y ofrecerle un lugar en la Biblioteca",
              req: { compasion: true, vinculo: 5 },
              ir: "final_nicole"
            },
            {
              texto: "Dejar que Flynn sostenga el Telar él solo",
              ir: "final_flynn"
            },
            {
              texto: "Ocupar tú el lugar de Flynn en el corazón del Telar",
              ir: "final_oc"
            },
            {
              texto: "Aceptar el precio de la Biblioteca: alguien debe despedirse",
              ir: "final_despedida"
            }
          ]
        },

        // ---------- FINAL 4: todo acaba bien ----------
        "final_feliz": {
          id: "final_feliz",
          titulo: "La Biblioteca Sigue Abierta",
          texto: "Una mano tras otra se posan sobre el pedestal: Flynn, Eve, Jenkins, Cassandra, Stone, Ezekiel y tú. El Vínculo no pide un sacrificio, pide un equipo, y lo encuentra. Las puertas de la Biblioteca y del Anexo se sincronizan para siempre. A la mañana siguiente, el Libro de los Recortes se abre solo con una nueva noticia imposible. Jenkins suspira, Flynn grita '¡Oh! ¡Oh! ¡Esto es increíble!' y vosotros ya estáis cogiendo las chaquetas. El trabajo nunca termina. Y es perfecto.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true,
          final: "feliz",
          artefactoObtenido: "vinculo"
        },

        // ---------- FINAL 5: la Guardiana perdida vuelve ----------
        "final_nicole": {
          id: "final_nicole",
          titulo: "La Guardiana Perdida",
          texto: "Le tiendes la mano a Nicole. Durante un segundo eterno no se mueve. Después, con cinco siglos de cansancio, la coge. El Telar brilla como nunca: la Biblioteca no pedía un sacrificio, pedía que nadie más se quedara atrás. Nicole llora por primera vez en quinientos años. Flynn la abraza sin decir nada. Desde ese día, el Anexo tiene dos Guardianas, y Eve finge que le molesta.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true,
          final: "nicole",
          artefactoObtenido: "vinculo"
        },

        // ---------- FINAL 1: Flynn muere y la Biblioteca elige ----------
        "final_flynn": {
          id: "final_flynn",
          titulo: "El Último Bibliotecario",
          texto: "Flynn te mira, sonríe como el primer día en la Biblioteca y suelta tu mano. 'Te quiero más que al aprendizaje en sí… y eso, para mí, es decirlo todo', le susurra a Eve. Sostiene el Telar él solo hasta que la luz se lo lleva. El Vínculo se cierra. La Biblioteca queda en silencio y, por primera vez en siglos, necesita un nuevo Bibliotecario. Sobre el pedestal aparece una carta en blanco esperando un nombre.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          opciones: [
            { texto: "La Biblioteca elige a Cassandra", ir: "sucesor_cassandra" },
            { texto: "La Biblioteca elige a Jacob Stone", ir: "sucesor_stone" },
            { texto: "La Biblioteca elige a Ezekiel Jones", ir: "sucesor_ezekiel" },
            { texto: "La Biblioteca te elige a ti, {nombre}", ir: "sucesor_oc" }
          ]
        },
        "sucesor_cassandra": {
          id: "sucesor_cassandra",
          titulo: "La Bibliotecaria de los Números",
          texto: "La carta se llena de colores que solo Cassandra puede ver. Acepta el puesto con lágrimas y una ecuación en la cabeza: la de cómo seguir sin Flynn. Eve se queda a su lado como Guardiana. Cada noche, Cassandra deja un libro abierto en el escritorio de Flynn, por si acaso.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          fin: true, final: "flynn", artefactoObtenido: "vinculo"
        },
        "sucesor_stone": {
          id: "sucesor_stone",
          titulo: "El Bibliotecario de Oklahoma",
          texto: "Jacob Stone mira la carta mucho tiempo antes de firmarla. 'Él lo habría hecho mejor', dice. Eve le contesta que por eso mismo tiene que hacerlo bien. Stone cuelga el sombrero de Flynn en la entrada de la Biblioteca y nunca deja que nadie lo toque.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          fin: true, final: "flynn", artefactoObtenido: "vinculo"
        },
        "sucesor_ezekiel": {
          id: "sucesor_ezekiel",
          titulo: "El Bibliotecario Ladrón",
          texto: "Ezekiel Jones, que juró que nunca le pasaba nada, firma la carta con la mano temblando. Por primera vez no presume. Esa noche roba la única cosa que se permite llevarse de la Biblioteca: las gafas de Flynn. Las lleva siempre en el bolsillo de la chaqueta.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          fin: true, final: "flynn", artefactoObtenido: "vinculo"
        },
        "sucesor_oc": {
          id: "sucesor_oc",
          titulo: "[El Nuevo Bibliotecario|La Nueva Bibliotecaria]",
          texto: "Tu nombre, {nombre}, aparece escrito en la carta con la letra apresurada de Flynn, como si lo hubiera dejado preparado. Judson te habla desde un espejo: 'Él sabía que estarías aquí'. Aceptas. La Biblioteca se ilumina de nuevo, y tú sigues adelante con su historia, como él habría querido.",
          imagen: "imagenes/escenarios/m7-biblioteca.jpg",
          fin: true, final: "flynn", artefactoObtenido: "vinculo"
        },

        // ---------- FINAL 2: tú no lo logras ----------
        "final_oc": {
          id: "final_oc",
          titulo: "Una Página que se Cierra",
          texto: "Te colocas en el corazón del Telar antes de que Flynn pueda impedirlo. La luz te atraviesa y lo sientes todo: cada misión, cada acertijo, cada risa en el Anexo. El Vínculo se cierra y la Biblioteca se salva. Tú no vuelves. Jenkins escribe tu nombre en el registro de los Bibliotecarios con su mejor caligrafía, y Flynn se niega a que nadie más ocupe tu silla.",
          imagen: "imagenes/escenarios/m7-recuerdos.jpg",
          fin: true,
          final: "oc"
        },

        // ---------- FINAL 3: la despedida ----------
        "final_despedida": {
          id: "final_despedida",
          titulo: "El Precio de la Biblioteca",
          texto: "La voz de la Biblioteca suena por primera vez, como un eco entre estanterías infinitas: 'Para que la magia permanezca en este mundo, alguien debe dejarlo. No morirá: vivirá en otro mundo, lejos de vosotros, para siempre'. Todos se miran. Nadie quiere elegir.",
          imagen: "imagenes/escenarios/m7-anexo.jpg",
          opciones: [
            { texto: "Ofrecerte tú: te despides de este mundo", ir: "despedida_oc" },
            { texto: "Cassandra da un paso al frente", ir: "despedida_cassandra" },
            { texto: "Jacob Stone da un paso al frente", ir: "despedida_stone" },
            { texto: "Ezekiel Jones da un paso al frente", ir: "despedida_ezekiel" },
            { texto: "Jenkins da un paso al frente", ir: "despedida_jenkins" }
          ]
        },
        "despedida_oc": {
          id: "despedida_oc",
          titulo: "Más Allá de la Última Estantería",
          texto: "Abrazas a cada uno. Flynn no encuentra palabras, por una vez. Cruzas la última puerta de la Biblioteca hacia un mundo donde la magia es el aire que se respira. A veces, en el Anexo, el Libro de los Recortes muestra una noticia imposible firmada con tu inicial. Es tu forma de decir que sigues ahí.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true, final: "despedida", artefactoObtenido: "vinculo"
        },
        "despedida_cassandra": {
          id: "despedida_cassandra",
          titulo: "Más Allá de la Última Estantería",
          texto: "Cassandra sonríe: 'Siempre quise ver un mundo donde los números cantan de verdad'. Se despide de todos con un abrazo largo y cruza la puerta. Desde entonces, cuando Stone resuelve un problema imposible, jura que oye una risa entre los números.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true, final: "despedida", artefactoObtenido: "vinculo"
        },
        "despedida_stone": {
          id: "despedida_stone",
          titulo: "Más Allá de la Última Estantería",
          texto: "Jacob Stone se ajusta la chaqueta: 'Siempre quise ver arquitectura que nadie ha dibujado'. Da la mano a Flynn, abraza a Eve y cruza. El Anexo se queda más callado sin sus discusiones sobre el gótico, y nadie se atreve a sentarse en su sillón.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true, final: "despedida", artefactoObtenido: "vinculo"
        },
        "despedida_ezekiel": {
          id: "despedida_ezekiel",
          titulo: "Más Allá de la Última Estantería",
          texto: "Ezekiel Jones guiña un ojo: 'Un mundo entero sin cerraduras que no pueda abrir. Me ofende, pero acepto'. Se va como hace las cosas: sin despedirse del todo. A la mañana siguiente, cada uno encuentra en su bolsillo algo que creía perdido.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true, final: "despedida", artefactoObtenido: "vinculo"
        },
        "despedida_jenkins": {
          id: "despedida_jenkins",
          titulo: "Más Allá de la Última Estantería",
          texto: "Jenkins deja la tetera sobre la mesa por última vez. 'Llevo mil quinientos años cuidando de otros. Creo que me he ganado un mundo nuevo'. Sir Galahad cruza la puerta con la espalda recta. El té del Anexo nunca vuelve a saber igual.",
          imagen: "imagenes/escenarios/m7-final.jpg",
          fin: true, final: "despedida", artefactoObtenido: "vinculo"
        },

        // ---------- FINAL 6: el Caos desatado (forzado si el Caos es demasiado alto) ----------
        "final_caos": {
          id: "final_caos",
          titulo: "El Caos Desatado",
          texto: "Cada atajo, cada golpe a ciegas y cada trampa activada dejaron una grieta en el Telar. Ahora todas se abren a la vez. Los hilos se rompen antes de que nadie pueda elegir. La Biblioteca se desvanece entre las estrellas y la magia salvaje inunda el mundo. Flynn, Eve y el equipo despiertan en un Anexo vacío y silencioso. 'La recuperaremos', dice Flynn. 'Como siempre.' Pero esta vez nadie sabe cómo.",
          imagen: "imagenes/escenarios/m6-final.jpg",
          fin: true,
          final: "caos"
        }
      }
    }
  ]
};

// Exportación para entornos Node.js / navegadores
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DATOS_JUEGO;
}
