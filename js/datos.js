/**
 * THE LIBRARIANS: CRÓNICAS DEL ANEXO · Base narrativa y desafíos revisados.
 * Siete campañas con acertijos originales graduados por dificultad.
 */
const DATOS_JUEGO = {
  "version": "2.0.0-preliminar",
  "titulo": "The Librarians: Crónicas del Anexo",
  "personajes": {
    "flynn": {
      "id": "flynn",
      "epoca": "Películas y serie",
      "nombre": "Flynn Carsen",
      "rol": "El Bibliotecario Titular",
      "habilidades": [
        "magia",
        "arqueologia",
        "idiomas"
      ],
      "descripcion": "Titular de 22 doctorados. Impulsivo, brillante y capaz de descifrar lenguas muertas en segundos bajo fuego enemigo.",
      "imagen": "imagenes/personajes/flynn.jpg",
      "cita": "¡Es magia, no una ciencia exacta... bueno, en realidad es ambas cosas!"
    },
    "eve": {
      "id": "eve",
      "epoca": "Serie (desde 2014)",
      "nombre": "Eve Baird",
      "rol": "La Guardiana",
      "habilidades": [
        "combate",
        "tactica",
        "liderazgo"
      ],
      "descripcion": "Excomandante antiterrorista de la OTAN. Protege a los bibliotecarios con disciplina táctica y letal eficacia física.",
      "imagen": "imagenes/personajes/eve.jpg",
      "cita": "Mi trabajo es mantenerte con vida hasta que salves el mundo."
    },
    "jenkins": {
      "id": "jenkins",
      "epoca": "Serie (desde 2014)",
      "nombre": "Jenkins (Sir Galahad)",
      "rol": "El Cuidador del Anexo",
      "habilidades": [
        "alquimia",
        "historia",
        "magia"
      ],
      "descripcion": "Caballero inmortal de la Mesa Redonda. Maestro cervecero de pociones alquímicas y custodio enciclopédico de lo arcano.",
      "imagen": "imagenes/personajes/jenkins.jpg",
      "cita": "Lamento interrumpir su entusiasmo, pero ese grimorio podría pulverizar este hemisferio."
    },
    "cassandra": {
      "id": "cassandra",
      "epoca": "Serie (desde 2014)",
      "nombre": "Cassandra Cillian",
      "rol": "Bibliotecaria Investigadora",
      "habilidades": [
        "calculo",
        "geometria",
        "sinestesia"
      ],
      "descripcion": "Matemática genial afectada por sinestesia auditiva y espacial. Ve números, sonidos y patrones mágicos como colores flotantes.",
      "imagen": "imagenes/personajes/cassandra.jpg",
      "cita": "Los números no mienten: la trayectoria mágica converge exactamente aquí."
    },
    "stone": {
      "id": "stone",
      "epoca": "Serie (desde 2014)",
      "nombre": "Jacob Stone",
      "rol": "Bibliotecario Investigador",
      "habilidades": [
        "arte",
        "arquitectura",
        "historia"
      ],
      "descripcion": "Rudo obrero petrolero de Oklahoma con un coeficiente intelectual de 190 y doctorados ocultos en historia del arte e ingeniería estructural.",
      "imagen": "imagenes/personajes/stone.jpg",
      "cita": "Ese capitel corintio no pertenece a esta época... es una trampa de presión."
    },
    "ezekiel": {
      "id": "ezekiel",
      "epoca": "Serie (desde 2014)",
      "nombre": "Ezekiel Jones",
      "rol": "Bibliotecario Investigador",
      "habilidades": [
        "robo",
        "tecnologia",
        "infiltracion"
      ],
      "descripcion": "Ladrón de guante blanco de clase mundial, maestro hacker y escapista. Si algo está cerrado o protegido con láser, es un desafío personal.",
      "imagen": "imagenes/personajes/ezekiel.jpg",
      "cita": "La cerradura más segura del planeta me llevó cuarenta y tres segundos."
    },
    "nicole": {
      "id": "nicole",
      "epoca": "Película 1 (2004)",
      "nombre": "Nicole Noone",
      "rol": "La Primera Guardiana",
      "habilidades": [
        "combate",
        "supervivencia",
        "sigilo"
      ],
      "descripcion": "Intrépida, sarcástica y letal. La primera guardiana de Flynn que domina técnicas de combate cuerpo a cuerpo y supervivencia extrema.",
      "imagen": "imagenes/personajes/nicole.jpg",
      "cita": "Menos discursos académicos y más correr si quieres conservar la cabeza."
    },
    "judson": {
      "id": "judson",
      "epoca": "Películas y temporada 1",
      "nombre": "Judson",
      "rol": "El Primer Bibliotecario / Guía",
      "habilidades": [
        "sabiduria",
        "mentoria",
        "magia"
      ],
      "descripcion": "Figura legendaria de la Biblioteca original. Su sabiduría sigue guiando a los elegidos a través de los espejos y recortes del destino.",
      "imagen": "imagenes/personajes/judson.jpg",
      "cita": "La Biblioteca elige a quienes tienen el coraje de creer en lo imposible."
    },
    "charlene": {
      "id": "charlene",
      "epoca": "Películas y temporada 1",
      "nombre": "Charlene",
      "rol": "Administradora de la Biblioteca",
      "habilidades": [
        "gestion",
        "recursos",
        "tactica"
      ],
      "descripcion": "Guardián implacable del presupuesto y de los contratos milenarios. Firma con sangre y exige recibos firmados para cada artefacto.",
      "imagen": "imagenes/personajes/charlene.jpg",
      "cita": "Salva el mundo, pero no te olvides de traer los justificantes de gastos."
    },
    "emily": {
      "id": "emily",
      "epoca": "Película 2 (2006)",
      "nombre": "Emily Davenport",
      "rol": "Arqueóloga y Lingüista",
      "habilidades": [
        "idiomas",
        "antropologia",
        "historia"
      ],
      "descripcion": "Especialista en jeroglíficos predinásticos y dialectos cuneiformes de Mesopotamia. Aguda observadora de costumbres arcaicas.",
      "imagen": "imagenes/personajes/emily.jpg",
      "cita": "Este sello no es una bendición real; es una advertencia para los saqueadores."
    },
    "simone": {
      "id": "simone",
      "epoca": "Película 3 (2008)",
      "nombre": "Simone Renoir",
      "rol": "Cantante y Guardiana del Cáliz",
      "habilidades": [
        "musica",
        "ocultismo",
        "combate"
      ],
      "descripcion": "Vampiresa renegada de Nueva Orleans, cantante de jazz y custodia centenaria de la clave musical del Cáliz de Judas.",
      "imagen": "imagenes/personajes/simone.jpg",
      "cita": "La música conecta el mundo de los vivos con los secretos que la tierra intentó olvidar."
    }
  },
  "villanos": {
    "edward-wilde": {
      "id": "edward-wilde",
      "nombre": "Edward Wilde",
      "titulo": "Líder de la Hermandad de la Serpiente",
      "descripcion": "Exmiembro caído de la Biblioteca obsesionado con el poder absoluto de la Lanza del Destino.",
      "imagen": "imagenes/villanos/edward-wilde.jpg"
    },
    "general-samir": {
      "id": "general-samir",
      "nombre": "General Samir",
      "titulo": "Señor de la Guerra en África",
      "descripcion": "Comandante implacable decidido a apoderarse de los secretos y el oro místico de las Minas de Salomón.",
      "imagen": "imagenes/villanos/general-samir.jpg"
    },
    "profesor-lazlo": {
      "id": "profesor-lazlo",
      "nombre": "Profesor Lazlo",
      "titulo": "El Señor de la Noche",
      "descripcion": "Amable profesor de Nueva Orleans que en realidad es Vlad Drácula. Busca el Cáliz de Judas para recuperar todo su poder.",
      "imagen": "imagenes/villanos/profesor-lazlo.jpg"
    },
    "dulaque": {
      "id": "dulaque",
      "nombre": "Dulaque (Sir Lancelot)",
      "titulo": "Líder Inmortal de la Serpiente",
      "descripcion": "Antiguo caballero caído de Camelot que intenta desatar la magia pura para restaurar su gloria pérdida.",
      "imagen": "imagenes/villanos/dulaque.jpg"
    },
    "morgan-le-fay": {
      "id": "morgan-le-fay",
      "nombre": "Morgan le Fay",
      "titulo": "Hechicera de Camelot",
      "descripcion": "Tejedora de ilusiones y magia prohibida, enemiga eterna de Jenkins y de la Biblioteca.",
      "imagen": "imagenes/villanos/morgan-le-fay.jpg"
    },
    "prospero": {
      "id": "prospero",
      "nombre": "Próspero",
      "titulo": "El Mago de la Tempestad",
      "descripcion": "Personaje literario que cobró vida real. Busca recuperar su báculo y desencadenar un cataclismo elemental.",
      "imagen": "imagenes/villanos/prospero.jpg"
    },
    "moriarty": {
      "id": "moriarty",
      "nombre": "Profesor James Moriarty",
      "titulo": "El Napoleón del Crimen",
      "descripcion": "La mente criminal más brillante de la ficción, aliado maquiavélico de Próspero con planes propios.",
      "imagen": "imagenes/villanos/moriarty.jpg"
    },
    "apep": {
      "id": "apep",
      "nombre": "Apep",
      "titulo": "El Dios del Caos",
      "descripcion": "Deidad serpiente egipcia liberada para sembrar discordia, odio y el colapso de la civilización.",
      "imagen": "imagenes/villanos/apep.jpg"
    },
    "nicole-inmortal": {
      "id": "nicole-inmortal",
      "nombre": "Nicole Noone (Inmortal)",
      "titulo": "La Dama del Tiempo",
      "descripcion": "Arrojada 500 años al pasado por la explosión de la máquina del tiempo, corrompida por siglos de soledad y rencor.",
      "imagen": "imagenes/villanos/nicole-inmortal.jpg"
    }
    ,"uncle-jerry": {
      "id": "uncle-jerry",
      "nombre": "Uncle Jerry",
      "titulo": "El traidor de las Minas de Salomón",
      "descripcion": "Antiguo amigo de la familia Carsen que traiciona a Flynn para obtener el poder de la Llave de Salomón y alterar el tiempo."
    },
    "sergei-kubichek": {
      "id": "sergei-kubichek",
      "nombre": "Sergei Kubichek",
      "titulo": "Cabecilla de la expedición del Cáliz",
      "descripcion": "Exagente soviético que pretende resucitar a Vlad Drácula utilizando el Cáliz de Judas."
    }
  },
  "artefactos": {
    "lanza-del-destino": {
      "id": "lanza-del-destino",
      "nombre": "La Lanza del Destino",
      "origen": "Gólgota / Roma Antigua",
      "poder": "Otorga el control sobre el destino de los imperios y el mando de ejércitos invencibles.",
      "imagen": "imagenes/artefactos/lanza-del-destino.jpg"
    },
    "mapa-minas-salomon": {
      "id": "mapa-minas-salomon",
      "nombre": "Mapa de las Minas de Salomón",
      "origen": "Reino de Judá",
      "poder": "Papiro cifrado que revela pasajes secretos y tesoros ocultos en el corazón de África.",
      "imagen": "imagenes/artefactos/mapa-minas-salomon.jpg"
    },
    "caliz-de-judas": {
      "id": "caliz-de-judas",
      "nombre": "El Cáliz de Judas",
      "origen": "Forjado con las 30 monedas de plata",
      "poder": "Capaz de regenerar o destruir a cualquier criatura vampírica mediante sangre pura.",
      "imagen": "imagenes/artefactos/caliz-de-judas.jpg"
    },
    "arbol-del-conocimiento": {
      "id": "arbol-del-conocimiento",
      "nombre": "El Árbol del Conocimiento",
      "origen": "Jardín del Edén / Plano Mágico",
      "poder": "Fuente primaria del fluir de la magia en la Tierra y raíz de la Biblioteca original.",
      "imagen": "imagenes/artefactos/arbol-del-conocimiento.jpg"
    },
    "excalibur": {
      "id": "excalibur",
      "nombre": "Excalibur (Caliburn)",
      "origen": "Camelot / Dama del Lago",
      "poder": "Espada viva dotada de conciencia propia, gran amiga de Flynn y cortadora de magia oscura.",
      "imagen": "imagenes/artefactos/excalibur.jpg"
    },
    "baculo-de-prospero": {
      "id": "baculo-de-prospero",
      "nombre": "Báculo de Próspero",
      "origen": "La Tempestad de Shakespeare",
      "poder": "Canaliza y desata tormentas elementales masivas, controlando el viento y los mares.",
      "imagen": "imagenes/artefactos/baculo-de-prospero.jpg"
    },
    "caja-de-pandora": {
      "id": "caja-de-pandora",
      "nombre": "La Caja de Pandora",
      "origen": "Mitología Griega",
      "poder": "Contenedor de todos los males primordiales del universo y de la última chispa de Esperanza.",
      "imagen": "imagenes/artefactos/caja-de-pandora.jpg"
    },
    "vinculo": {
      "id": "vinculo",
      "nombre": "El Vínculo del Telar",
      "origen": "El Corazón de la Biblioteca",
      "poder": "Lazo cósmico que ancla la existencia de la Biblioteca, su Guardiana y sus Bibliotecarios al mundo real.",
      "imagen": "imagenes/artefactos/vinculo.jpg"
    },
    "libro-de-recortes": {
      "id": "libro-de-recortes",
      "nombre": "El Libro de Recortes (Clipping Book)",
      "origen": "El Anexo / Jenkins",
      "poder": "Manifiesta recortes de periódico mágicos en tiempo real indicando dónde irrumpe la magia.",
      "imagen": "imagenes/artefactos/libro-de-recortes.jpg"
    }
    ,"llave-de-salomon": {
      "id": "llave-de-salomon",
      "nombre": "La Llave de Salomón",
      "origen": "Minas del rey Salomón",
      "poder": "Libro arcano que permite a quien lo lee controlar el tiempo y el espacio.",
    },
    "piedra-filosofal": {
      "id": "piedra-filosofal",
      "nombre": "La Piedra Filosofal",
      "origen": "Tradición alquímica",
      "poder": "Sustancia legendaria capaz de transmutar aquello que toca en oro.",
    }
  },
  "origenesOC": {
    "normal": {
      "id": "normal",
      "titulo": "[Un chico normal|Una chica normal]",
      "resumen": "Nunca has visto magia. Hasta hoy.",
      "descripcion": "Llevas una vida corriente hasta que, en 2014, te cruzas con Flynn Carsen y Eve Baird en plena persecución. Flynn te da una tarjeta y Eve te mira como si fueras un problema. No tienes poderes ni títulos, pero no te rindes nunca.",
      "habilidades": [
        "supervivencia",
        "intuicion"
      ],
      "icono": "estrella",
      "conocen": [
        "flynn",
        "eve"
      ],
      "cercanos": [],
      "pensamiento": "No tienes poderes ni títulos. Solo te preguntas lo de siempre: ¿qué haría una persona decente?",
      "opcionDecision": {
        "texto": "Hacer lo que haría cualquier persona decente, aunque nadie te esté mirando",
        "efectos": {
          "vinculo": 1
        },
        "confianza": {
          "eve": 5,
          "flynn": 3
        }
      }
    },
    "hija-flynn-eve": {
      "id": "hija-flynn-eve",
      "titulo": "[Hijo adoptivo|Hija adoptiva] de Flynn y Eve",
      "resumen": "Te criaste entre los libros de Flynn.",
      "descripcion": "Flynn te adoptó de [pequeño|pequeña] y te crió entre estanterías, con la ayuda de su madre Margie. Tienes el pelo moreno y los ojos grises, y todos dicen que eres una mezcla de los dos aunque no compartáis sangre. Cuando Eve llegó a la vida de Flynn, llegó también a la tuya. Eres miedosa y no sabes luchar, pero lo sabes todo de libros.",
      "habilidades": [
        "idiomas",
        "intuicion"
      ],
      "icono": "corazon",
      "rasgos": "Pelo moreno, ojos grises, miedosa, no sabe luchar",
      "conocen": [
        "flynn",
        "eve",
        "jenkins",
        "judson",
        "charlene"
      ],
      "cercanos": [
        "flynn",
        "eve"
      ],
      "pensamiento": "Te tiemblan las manos. Papá siempre dice que el conocimiento protege más que una espada; Eve, que a nadie se le deja atrás. Ellos están aquí, a tu lado.",
      "opcionDecision": {
        "texto": "Mirar a Flynn y a Eve y decidirlo los tres juntos",
        "efectos": {
          "vinculo": 2
        },
        "confianza": {
          "flynn": 6,
          "eve": 6
        }
      }
    },
    "hermana-cassandra": {
      "id": "hermana-cassandra",
      "titulo": "[Hermano|Hermana] de Cassandra",
      "resumen": "Los números también te hablan a ti.",
      "descripcion": "Creciste junto a Cassandra resolviendo problemas imposibles en la mesa de la cocina. Tú también ves patrones donde los demás ven caos, y no piensas dejar que se enfrente sola a la magia.",
      "habilidades": [
        "calculo",
        "geometria"
      ],
      "icono": "sigma",
      "conocen": [
        "cassandra"
      ],
      "cercanos": [
        "cassandra"
      ],
      "pensamiento": "Cassandra calcula probabilidades. Tú calculas a quién le dolerá cada opción. [Juntos|Juntas] siempre dais con la respuesta.",
      "opcionDecision": {
        "texto": "Pedirle a Cassandra que calculéis [juntos|juntas] la opción que menos daño haga",
        "efectos": {
          "vinculo": 2
        },
        "confianza": {
          "cassandra": 8
        }
      }
    },
    "novia-ezekiel": {
      "id": "novia-ezekiel",
      "titulo": "[Novio|Novia] de Ezekiel",
      "resumen": "Ninguna cerradura se te resiste. Ni él.",
      "descripcion": "Conociste a Ezekiel Jones intentando robar lo mismo que él… y le ganaste. Desde entonces sois inseparables, aunque él jure que te dejó ganar. Tienes manos rápidas y un corazón aún más rápido.",
      "habilidades": [
        "robo",
        "tecnologia"
      ],
      "icono": "llave",
      "conocen": [
        "ezekiel"
      ],
      "cercanos": [
        "ezekiel"
      ],
      "pensamiento": "Ezekiel siempre tiene un plan de huida. Tú le enseñaste a tener también un plan para quedarse.",
      "opcionDecision": {
        "texto": "Convencer a Ezekiel de hacer lo correcto, aunque no sea lo más rentable",
        "efectos": {
          "vinculo": 2
        },
        "confianza": {
          "ezekiel": 8
        }
      }
    },
    "amiga-jacob": {
      "id": "amiga-jacob",
      "titulo": "[Amigo|Amiga] de Jacob Stone",
      "resumen": "De Oklahoma a la Biblioteca.",
      "descripcion": "Te criaste en Oklahoma con Jacob Stone, discutiendo de arte y arquitectura entre turnos en los pozos de petróleo. Él es el único que sabe lo mucho que sabes… y te ha traído al equipo.",
      "habilidades": [
        "arte",
        "arquitectura"
      ],
      "icono": "columna",
      "conocen": [
        "stone"
      ],
      "cercanos": [
        "stone"
      ],
      "pensamiento": "Jacob dice que todo edificio se sostiene sobre algo honesto. Le conoces desde Oklahoma y sabes que lo dice en serio.",
      "opcionDecision": {
        "texto": "Hacer lo que Jacob y tú os prometisteis en Oklahoma: no salir corriendo",
        "efectos": {
          "vinculo": 2
        },
        "confianza": {
          "stone": 8
        }
      }
    },
    "aspirante": {
      "id": "aspirante",
      "titulo": "Aspirante a [Bibliotecario|Bibliotecaria]",
      "resumen": "Tu nombre está en la lista de la Biblioteca.",
      "descripcion": "La Biblioteca te envía una invitación cuando busca nuevos candidatos. Nadie te conoce: tendrás que ganarte la confianza de todos desde cero. Hablas varias lenguas y devoras libros de historia.",
      "habilidades": [
        "idiomas",
        "historia"
      ],
      "icono": "pergamino",
      "conocen": [],
      "cercanos": [],
      "pensamiento": "Nadie te conoce todavía. Cada decisión es tu carta de presentación ante la Biblioteca.",
      "opcionDecision": {
        "texto": "Pedir consejo a Jenkins y aprender de lo que te diga",
        "efectos": {
          "vinculo": 1
        },
        "confianza": {
          "jenkins": 8
        }
      }
    }
  },
  "historiasOC": {
    "normal": {
      "1": "Una noche, en el Anexo, Flynn te cuenta cómo se convirtió en Bibliotecario. Tú solo escuchas. Esta historia la vivió él, mucho antes de conocerte.",
      "2": "Flynn sigue con sus historias. 'Las minas del rey Salomón', dice, 'y la mujer que me enseñó a no ir solo'. Tú tomas nota.",
      "3": "Jenkins se queja de que Flynn exagera. Flynn jura que Drácula existió. Tú decides creerle.",
      "4": "2014. La primera vez que les ves, Flynn y Eve corren por tu calle perseguidos por gente con tatuajes de serpiente. Flynn te da una tarjeta: 'Si ves algo raro, llama'. Esa misma noche, lo ves.",
      "5": "Ya tienes llave del Anexo. Jenkins te prepara té sin preguntar cómo lo tomas. Sabe que es su manera de decir que te acepta.",
      "6": "La general Rockwell no tiene ningún expediente tuyo. 'Eres nadie', te dice. Eve sonríe: 'Por eso es tan buena'.",
      "7": "Cuando las campanas suenan, Eve te pone la mano en el hombro. 'Pase lo que pase hoy, eres de los nuestros'."
    },
    "hija-flynn-eve": {
      "1": "Papá te ha contado esta historia mil veces, pero hoy la cuenta para que la vivas. 'Así conocí a la Biblioteca. Yo tenía miedo, igual que tú'.",
      "2": "'Emily Davenport', dice Flynn con una sonrisa triste. Tú ya sabes que es la historia que le enseñó a dejarse ayudar.",
      "3": "Te tapas los ojos en la parte de los vampiros. Flynn se ríe: '[Tranquilo|Tranquila], al final gano yo'.",
      "4": "2014. Papá llega a casa con una coronel de la OTAN que le mira como si fuera a explotar. 'Ella es Eve', te dice. Eve te mira los ojos grises, el pelo moreno, y frunce el ceño: '¿Seguro que no es tuya de verdad?'. Desde ese día, ya no estás sola en las misiones: tienes a los dos.",
      "5": "Eve intenta enseñarte a defenderte. Tú te escondes detrás de los libros. 'Vale', suspira ella, 'tú piensa, yo pego'. Funciona.",
      "6": "Cuando Apep amenaza a Flynn, Eve te coge de la mano sin decir nada. Tiemblas. Ella también, aunque no lo admita.",
      "7": "Las campanas suenan. Flynn y Eve se miran, y después te miran a ti. No hace falta que digan nada: pase lo que pase, os tenéis."
    },
    "hermana-cassandra": {
      "1": "Cassandra y tú escucháis a Flynn como cuando erais [pequeños|pequeñas] y vuestra madre os leía cuentos. Ella cuenta las palabras. Tú, las pausas.",
      "2": "Cassandra te susurra: 'Flynn tiene un patrón: siempre se mete en líos donde hay oro'. Os reís bajito.",
      "3": "Cassandra te aprieta la mano en la parte del cáliz. A [los|las] dos os dan miedo las cosas que no se pueden medir.",
      "4": "2014. Cuando Flynn aparece en el hospital, Cassandra te llama temblando: 'Dice que estoy en peligro'. Tú ya vas de camino. Si ella entra en la Biblioteca, tú también.",
      "5": "Cassandra ve colores en tus ecuaciones y tú los ves en las suyas. Jenkins dice que sois insoportables [juntos|juntas].",
      "6": "La profecía dice que alguien traicionará al equipo. Cassandra te mira, tú la miras: [vosotros|vosotras] no. Nunca.",
      "7": "Cassandra te abraza antes del ritual: 'Calcula conmigo. Hasta el final'."
    },
    "novia-ezekiel": {
      "1": "Ezekiel bosteza durante la historia de Flynn. 'Lanza del Destino, blablá'. Pero no se pierde ni una palabra. Lo sabes porque te coge la mano en las partes buenas.",
      "2": "'¿Oro? ¿Diamantes?', pregunta Ezekiel. Tú le das un codazo. Flynn hace como que no lo ha oído.",
      "3": "Ezekiel jura que él le habría robado el cáliz a Drácula en cinco minutos. Tú le dices que en cuatro.",
      "4": "2014. Ginebra. Estáis a medio robo cuando un asesino de la Hermandad entra en la cámara. Ezekiel te pone detrás de él sin pensarlo. Cuando Flynn le ofrece la Biblioteca, Ezekiel solo pregunta una cosa: '¿Puede venir?'. Sí puedes.",
      "5": "Ezekiel queda atrapado en un bucle donde todo se repite. En cada partida, lo primero que hace es buscarte.",
      "6": "Rockwell te pregunta por tus antecedentes. Ezekiel contesta por ti: 'Limpios. Somos muy buenos'.",
      "7": "Antes del ritual, Ezekiel te da algo que ha robado: una página de la Biblioteca con vuestros nombres juntos."
    },
    "amiga-jacob": {
      "1": "Stone corrige a Flynn cada dos frases: 'Eso no es gótico, es románico'. Tú te ríes: como en Oklahoma.",
      "2": "Stone y tú discutís si Salomón tenía buen gusto arquitectónico. Flynn os manda callar.",
      "3": "En la parte de Nueva Orleans, Stone te susurra el nombre de cada balcón del Barrio Francés.",
      "4": "2014. Estás con Jacob en el bar de Oklahoma cuando aparece Lamia. Él te empuja detrás de la barra y Eve empieza a repartir golpes. Cuando le ofrecen el puesto, Jacob dice que no. Tú le convences de que sí.",
      "5": "En la cueva aparecen dos Jacob. Tú sabes cuál es el de verdad: es el que se acuerda de tu cumpleaños.",
      "6": "Stone pierde los nervios con la D.O.S.A. Tú le recuerdas lo que le decía su padre, y lo odia, pero se calma.",
      "7": "Stone te da su sombrero antes del ritual: 'Guárdamelo. Por si acaso'."
    },
    "aspirante": {
      "1": "Flynn te cuenta su primera misión como si fuera una prueba. Quizá lo es. Nadie te conoce aún, así que escuchas y aprendes.",
      "2": "Charlene te mira de arriba abajo: 'Otro aspirante. Veremos cuánto duras'.",
      "3": "Jenkins te deja leer el expediente del cáliz. Es la primera vez que alguien confía en ti aquí.",
      "4": "2014. Tu nombre aparece en la lista de candidatos que alguien está eliminando. Flynn y Eve te encuentran a tiempo. Nadie te conoce: tendrás que demostrar quién eres.",
      "5": "Ya no te llaman aspirante. Bueno, Charlene sí, pero Charlene llama así a todo el mundo.",
      "6": "Rockwell busca tu nombre en sus archivos y no encuentra nada. Eso te convierte en el agente más difícil de vigilar.",
      "7": "Las campanas suenan. Aquí ya no eres la persona nueva. Te has ganado tu sitio."
    }
  },
  "finales": {
    "feliz": {
      "titulo": "La Biblioteca Sigue Abierta",
      "resumen": "Todo acaba bien y el equipo sigue resolviendo lo imposible.",
      "icono": "libro",
      "como": "Llega al final con mucho Vínculo en el equipo."
    },
    "nicole": {
      "titulo": "La Guardiana Perdida",
      "resumen": "Nicole Noone es redimida y vuelve a la Biblioteca.",
      "icono": "sello",
      "como": "Sé compasiva con Nicole y cuida el Vínculo."
    },
    "flynn": {
      "titulo": "El Último Bibliotecario",
      "resumen": "Flynn se sacrifica y la Biblioteca elige sucesor.",
      "icono": "vela",
      "como": "Deja que Flynn sostenga el Telar."
    },
    "oc": {
      "titulo": "Una Página que se Cierra",
      "resumen": "Tú no lo logras, pero salvas la Biblioteca.",
      "icono": "pluma",
      "como": "Ocupa el lugar de Flynn."
    },
    "despedida": {
      "titulo": "Más Allá de la Última Estantería",
      "resumen": "Alguien se despide para siempre de este mundo.",
      "icono": "puerta",
      "como": "Acepta el precio de la Biblioteca."
    },
    "caos": {
      "titulo": "El Caos Desatado",
      "resumen": "El Telar se rompe y la Biblioteca se pierde.",
      "icono": "serpiente",
      "como": "Acumula demasiado Caos a lo largo de la historia."
    }
  },
  "finalesOC": {
    "normal": "Nadie fuera de la Biblioteca sabrá nunca lo que hiciste. Dentro, nadie lo olvidará.",
    "hija-flynn-eve": "Flynn guarda tu foto en el bolsillo del chaleco, donde antes llevaba la tarjeta de la Biblioteca. Eve sigue entrenando cada mañana, por si algún día vuelves y necesitas que te defiendan.",
    "hermana-cassandra": "Cassandra resuelve cada noche la misma ecuación imposible: la que debería traerte de vuelta. Algún día le saldrá.",
    "novia-ezekiel": "Ezekiel deja de robar. Del todo. Cuando le preguntan por qué, solo dice que ya no hay nada en el mundo que quiera.",
    "amiga-jacob": "Jacob Stone vuelve a Oklahoma una vez, solo para grabar vuestras iniciales en el viejo pozo de petróleo.",
    "aspirante": "Tu nombre queda en el registro de los Bibliotecarios, justo debajo del de Flynn Carsen. Ya no eres aspirante. Nunca lo fuiste."
  },
  "ecos": {
    "caosAlto": [
      "Jenkins deja el té sin probarlo: 'La magia está inquieta. Cada atajo deja una grieta, y empiezo a ver demasiadas'.",
      "Eve te aparta un momento: 'Últimamente vamos a lo bruto. Así es como se pierde gente'.",
      "Judson habla desde un espejo, más serio que nunca: 'El Telar recuerda cada error. Ten cuidado'."
    ],
    "vinculoAlto": [
      "Flynn sonríe al veros entrar juntos: '¡Oh! Somos un equipo de verdad. Eso es más raro que cualquier artefacto'.",
      "Eve te da una palmada en el hombro: 'Empezamos a funcionar. Se nota'.",
      "Jenkins pone una taza más en la mesa sin que nadie se lo pida."
    ],
    "equilibrio": [
      "El Libro de los Recortes se abre solo. La Biblioteca no juzga: espera a ver qué haces.",
      "Charlene revisa tu expediente y levanta una ceja: 'Interesante. Sigue así… o mejor'."
    ]
  },
  "radio": {
    "flynn": {
      "nombre": "Flynn",
      "saludo": "¡Oh! ¡Hola! Sí, te oigo. A ver, a ver…",
      "estilo": [
        "¡Oh! ¡Oh! Mira esto:",
        "Vale, piensa como un Bibliotecario:",
        "A ver, pensemos como Bibliotecarios:"
      ]
    },
    "eve": {
      "nombre": "Eve",
      "saludo": "Aquí Baird. Respira. Te escucho.",
      "estilo": [
        "Concéntrate en lo esencial:",
        "Paso a paso, soldado:",
        "Escúchame bien:"
      ]
    },
    "jenkins": {
      "nombre": "Jenkins",
      "saludo": "Anexo al habla. Lamento la interrupción de mi té, pero adelante.",
      "estilo": [
        "Si me permite la observación:",
        "Con el debido respeto, es evidente que:",
        "Un caballero puede ayudarle a mirar el problema desde otro ángulo:"
      ]
    },
    "cassandra": {
      "nombre": "Cassandra",
      "saludo": "¡Hola! Estoy aquí. ¡Lo veo en colores!",
      "estilo": [
        "¡El patrón brilla en violeta!",
        "Mira, los números no mienten:",
        "Vale, respira, esto suena así:"
      ]
    },
    "stone": {
      "nombre": "Stone",
      "saludo": "Stone al aparato. ¿Qué tienes?",
      "estilo": [
        "Fíjate en los detalles:",
        "Esto es como leer un edificio:",
        "Te lo digo claro:"
      ]
    },
    "ezekiel": {
      "nombre": "Ezekiel",
      "saludo": "Ezekiel Jones. Sí, el mejor. ¿En qué lío estás?",
      "estilo": [
        "Fácil, mira:",
        "Esto lo abro con los ojos cerrados:",
        "Confía en mí. Casi siempre sé lo que hago:"
      ]
    },
    "judson": {
      "nombre": "Judson",
      "saludo": "La respuesta ya está en ti. Pero te acompaño.",
      "estilo": [
        "Recuerda:",
        "La Biblioteca susurra que:",
        "Mira con calma:"
      ]
    },
    "charlene": {
      "nombre": "Charlene",
      "saludo": "Charlene. Que sea rápido, tengo formularios.",
      "estilo": [
        "Sin rodeos:",
        "Para que no gastes recursos:",
        "Te lo resumo:"
      ]
    }
  },
  "archivoPeliculas": [
    {
        "id": "pelicula-1",
        "numero": 1,
        "titulo": "The Librarian: Quest for the Spear",
        "tituloEspanol": "En busca de la Lanza Perdida",
        "anio": 2004,
        "misionId": 1,
        "sinopsis": "Flynn Carsen, un académico brillante que apenas ha vivido fuera de los libros, descubre que su nuevo puesto en la Biblioteca Metropolitana consiste en proteger reliquias extraordinarias. Cuando la Hermandad de la Serpiente roba uno de los fragmentos de la Lanza del Destino, Flynn y su Guardiana, Nicole Noone, recorren distintos lugares del mundo para impedir que la reliquia sea reunida y utilizada para dominar el destino.",
        "personajesRelacionados": [
            "flynn",
            "nicole",
            "judson",
            "charlene"
        ],
        "antagonistasRelacionados": [
            "edward-wilde"
        ],
        "artefactosRelacionados": [
            "lanza-del-destino",
            "excalibur"
        ],
        "lugares": [
            "Biblioteca Metropolitana, Nueva York",
            "Cuenca del Amazonas",
            "Shangri-La, Himalaya",
            "Universidad y pirámide de la ceremonia final"
        ],
        "conexion": "Presenta el nombramiento de Flynn como Bibliotecario, la función de la Guardiana y la amenaza de la Hermandad de la Serpiente. Es el primer relato de la colección cinematográfica y corresponde a la campaña 1 del juego.",
        "estadoContenido": "catalogo"
    },
    {
        "id": "pelicula-2",
        "numero": 2,
        "titulo": "The Librarian: Return to King Solomon's Mines",
        "tituloEspanol": "El regreso a las Minas del Rey Salomón",
        "anio": 2006,
        "misionId": 2,
        "sinopsis": "Un año después de convertirse en Bibliotecario, Flynn recibe un mapa que conduce a las legendarias Minas del rey Salomón. Para descifrarlo necesita recuperar una pieza de la leyenda y unir las pistas con la ayuda de la arqueóloga Emily Davenport. La expedición atraviesa Marruecos y África oriental mientras el general Samir y el propio pasado familiar de Flynn amenazan con convertir el descubrimiento en una catástrofe.",
        "personajesRelacionados": [
            "flynn",
            "emily",
            "judson"
        ],
        "antagonistasRelacionados": [
            "general-samir",
            "uncle-jerry"
        ],
        "artefactosRelacionados": [
            "mapa-minas-salomon",
            "llave-de-salomon"
        ],
        "lugares": [
            "Volubilis, Marruecos",
            "Casablanca",
            "Serengeti y Gedi, África oriental",
            "Montaña de las Tres Brujas, cerca de Mombasa",
            "Minas del rey Salomón"
        ],
        "conexion": "Continúa la vida de Flynn después de su primera misión y profundiza en la historia de su familia. Corresponde a la campaña 2 del juego; la Llave de Salomón queda registrada como artefacto de esta película.",
        "estadoContenido": "catalogo"
    },
    {
        "id": "pelicula-3",
        "numero": 3,
        "titulo": "The Librarian: Curse of the Judas Chalice",
        "tituloEspanol": "La maldición del Cáliz de Judas",
        "anio": 2008,
        "misionId": 3,
        "sinopsis": "Mientras intenta recuperar una reliquia en Europa, Flynn termina siguiendo una serie de pistas hasta Nueva Orleans. Allí conoce a Simone Renoir, guardiana de un secreto ligado al Cáliz de Judas. Un grupo dirigido por Sergei Kubichek busca utilizar el cáliz para devolver la vida a Vlad Drácula, y Flynn debe descubrir la verdad antes de que la ceremonia llegue a completarse.",
        "personajesRelacionados": [
            "flynn",
            "simone",
            "judson",
            "charlene"
        ],
        "antagonistasRelacionados": [
            "profesor-lazlo",
            "sergei-kubichek"
        ],
        "artefactosRelacionados": [
            "caliz-de-judas",
            "piedra-filosofal"
        ],
        "lugares": [
            "Londres",
            "Bucarest, Rumanía",
            "Nueva Orleans",
            "Tumba de Marie Laveau",
            "Bayou de Luisiana y el pecio de Jean Lafitte"
        ],
        "conexion": "Cierra la trilogía cinematográfica de Flynn y amplía el archivo de reliquias de la Biblioteca. Corresponde a la campaña 3 del juego y enlaza con la historia de Simone Renoir.",
        "estadoContenido": "catalogo"
    }
],
  "misiones": [
    {
      "id": 1,
      "slug": "lanza-del-destino",
      "titulo": "Relato 1: La Lanza del Destino",
      "subtitulo": "El despertar de la Biblioteca Metropolitana",
      "villano": "edward-wilde",
      "artefacto": "lanza-del-destino",
      "dificultad": 1,
      "disponibles": [
        "nicole",
        "judson",
        "charlene"
      ],
      "equipoPorDefecto": [
        "nicole"
      ],
      "imagenFondo": "imagenes/escenarios/m1-biblioteca.jpg",
      "introduccion": "Flynn te lo cuenta en el Anexo, junto a la chimenea. Esta historia la vivió él: aquí juegas como Flynn. Un fragmento de la Lanza Sagrada ha sido robado del archivo secreto. Edward Wilde lidera la Hermandad de la Serpiente hacia el Amazonas y el Himalaya para reunir los tres fragmentos.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "titulo": "El Robo en la Biblioteca Metropolitana",
          "texto": "Las alarmas silenciosas de la Gran Sala parpadean en azul espectral. La vitrina sellada por el emperador Constantino está abierta. En el suelo hay un polvo fosforescente y una daga ritual de la Hermandad de la Serpiente.",
          "imagen": "imagenes/escenarios/m1-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Analizar el polvo químico y los rastros de la huida",
              "nec": "arqueologia",
              "ir": "rastreo_quimico",
              "gana": 3
            },
            {
              "texto": "Revisar con Charlene los registros de entradas y salidas de la Biblioteca",
              "nec": "recursos",
              "ir": "emboscada_salida",
              "gana": 3
            },
            {
              "texto": "Seguir en silencio el rastro de los ladrones por los túneles de servicio",
              "nec": "sigilo",
              "ir": "hackeo_seguridad",
              "gana": 3
            },
            {
              "texto": "Examinar el grabado de la vitrina sin habilidades especiales",
              "ir": "examen_basico",
              "coste": 1,
              "gana": 1
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "rastreo_quimico": {
          "id": "rastreo_quimico",
          "titulo": "Tierra Amazónica",
          "texto": "El polvo contiene esporas de una orquídea fósil que solo florece en la cuenca del Río de la Luna, en el Amazonas profundo. Wilde viaja hacia el templo inca donde descansa el segundo fragmento.",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "opciones": [
            {
              "texto": "Traducir las inscripciones del mapa que dejaron los ladrones",
              "nec": "idiomas",
              "ir": "templo_amazonas",
              "gana": 4
            },
            {
              "texto": "Seguir el rastro en lancha por el río a toda velocidad",
              "nec": "supervivencia",
              "ir": "templo_amazonas",
              "gana": 3
            },
            {
              "texto": "Internarse en la jungla a pie con brújula estándar",
              "ir": "templo_amazonas",
              "coste": 1,
              "gana": 1
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "emboscada_salida": {
          "id": "emboscada_salida",
          "titulo": "Interceptación Táctica",
          "texto": "Los registros de Charlene no fallan: los ladrones salieron por los muelles de carga. Allí encontráis un billete de avión olvidado con las coordenadas de un aeródromo clandestino rumbo a Sudamérica.",
          "imagen": "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          "opciones": [
            {
              "texto": "Tomar una avioneta directa hacia las coordenadas del Amazonas",
              "ir": "templo_amazonas",
              "gana": 3
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "hackeo_seguridad": {
          "id": "hackeo_seguridad",
          "titulo": "Tras la Pista de la Serpiente",
          "texto": "En los túneles escucháis a uno de los ladrones hablar por teléfono: los mercenarios de Wilde se dirigen a un templo sellado en la selva del Amazonas.",
          "imagen": "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          "opciones": [
            {
              "texto": "Seguirlos hasta el Amazonas",
              "ir": "templo_amazonas",
              "gana": 3
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "examen_basico": {
          "id": "examen_basico",
          "titulo": "Pista en el Pergamino",
          "texto": "La vitrina tiene una inscripción latina: 'Ubi luna osculat terram' (Donde la luna besa la tierra). Deduces que apunta al Río de la Luna en el Amazonas.",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "opciones": [
            {
              "texto": "Viajar al Amazonas de inmediato",
              "ir": "templo_amazonas",
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "templo_amazonas": {
          "id": "templo_amazonas",
          "titulo": "La Cripta del Templo Perdido",
          "texto": "Ante vosotros se alza una puerta monolítica con una cerradura rúnica incaica. Para abrirla sin activar la trampa de dardos con curare, debéis resolver el enigma del mecanismo.",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "opciones": [
            {
              "texto": "Descifrar el enigma solar de la puerta",
              "ir": "puzle_puerta"
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "puzle_puerta": {
          "id": "puzle_puerta",
          "titulo": "Enigma de la Puerta Sagrada",
          "texto": "En el dintel está escrito: 'No tengo voz y hablo; no tengo oídos y escucho. No tengo cuerpo, pero el viento me da vida. ¿Qué soy?'",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "La puerta no pregunta por un objeto, sino por un fenómeno. En el corredor hay tres señales: una pared lisa, una campana apagada y un pozo profundo. La inscripción añade: «Nace cuando el sonido encuentra un límite y muere cuando el espacio lo absorbe». ¿Qué fenómeno activa la cerradura?",
            "solucion": "ECO",
            "respuestasPosibles": [
              "eco",
              "el eco"
            ],
            "pista": "No es el sonido original: es su repetición causada por una superficie que lo refleja.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m1",
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "enfrentamiento_final": {
          "id": "enfrentamiento_final",
          "titulo": "Confrontación en el Tíbet",
          "texto": "Tras conseguir el segundo fragmento en el Amazonas, la pista os lleva a los monasterios de Shangri-La en el Himalaya. Wilde os espera con el tercer fragmento y la Lanza casi ensamblada sobre un altar de hielo ancestral.",
          "imagen": "imagenes/escenarios/m1-himalaya.jpg",
          "opciones": [
            {
              "texto": "Usar magia de resonancia para separar los fragmentos",
              "nec": "magia",
              "ir": "decision_lanza",
              "gana": 5
            },
            {
              "texto": "Desarmar a Wilde mediante una maniobra de combate cerrada",
              "nec": "combate",
              "ir": "decision_lanza",
              "gana": 5
            },
            {
              "texto": "Recordar el consejo de Judson y separar las piezas de la Lanza",
              "nec": "sabiduria",
              "ir": "decision_lanza",
              "gana": 5
            },
            {
              "texto": "Arremeter cuerpo a cuerpo a la desesperada",
              "ir": "decision_lanza",
              "coste": 2,
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "decision_lanza": {
          "id": "decision_lanza",
          "titulo": "La Lanza y el Ladrón",
          "texto": "Edward Wilde está atado y la Lanza del Destino, reunida, late en tus manos. Flynn y Eve te miran: queda una decisión antes de volver.",
          "imagen": "imagenes/escenarios/m1-final.jpg",
          "decisionMoral": true,
          "opciones": [
            {
              "texto": "Entregar la Lanza entera al Anexo y a Wilde a las autoridades. Como manda la Biblioteca.",
              "ir": "victoria",
              "efectos": {
                "vinculo": 2
              }
            },
            {
              "texto": "Guardarte en secreto una esquirla de la Lanza 'por si acaso'.",
              "ir": "victoria",
              "efectos": {
                "caos": 2
              }
            },
            {
              "texto": "Dejar escapar a Wilde a cambio de los nombres de la Hermandad de la Serpiente.",
              "ir": "victoria",
              "efectos": {
                "caos": 1,
                "vinculo": 1
              }
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "victoria": {
          "id": "victoria",
          "titulo": "La Lanza del Destino Custodiada",
          "texto": "Las tres piezas de la Lanza del Destino vuelven a la Biblioteca, guardadas por separado para que nadie pueda volver a unirlas. Wilde es derrotado y Judson sonríe: 'Bienvenido, Bibliotecario'.",
          "imagen": "imagenes/escenarios/m1-final.jpg",
          "fin": true,
          "artefactoObtenido": "lanza-del-destino",
          "capitulo": "Relato de Flynn"
        },
        "archivo_oculto_m1": {
          "id": "archivo_oculto_m1",
          "titulo": "La Cámara de los Astrónomos",
          "texto": "Tras la primera cerradura, el templo revela una cámara circular. Cuatro discos muestran fases de la Luna y constelaciones. La inscripción indica que el mecanismo sigue el orden en que un observador ve crecer la luz nocturna, no el orden en que aparecen los dibujos.",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "dificultad": 1,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "luna llena",
              "eclipse",
              "cuarto menguante",
              "luna nueva",
              "cuarto creciente",
              "solsticio"
            ],
            "patron": [
              "luna nueva",
              "cuarto creciente",
              "luna llena",
              "cuarto menguante"
            ],
            "ayuda": "La cámara describe el aumento de la parte iluminada: empieza sin disco visible, crece hasta la mitad, alcanza el disco completo y después decrece."
          },
          "opciones": [
            {
              "texto": "Alinear los discos según el ciclo lunar y abrir el compartimento interior",
              "ir": "prueba_final_m1",
              "gana": 4
            }
          ]
        },
        "prueba_final_m1": {
          "id": "prueba_final_m1",
          "titulo": "El Juramento de la Lanza",
          "texto": "En el pedestal hay tres inscripciones: «La guerra la reclama», «La paz la oculta» y «La ambición la despierta». Una última línea pregunta qué debe permanecer intacto para que la Lanza no domine a quien la empuña.",
          "imagen": "imagenes/escenarios/m1-amazonas.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El juramento de la Lanza se resume en una palabra: lo que un Bibliotecario nunca vende ni pierde.",
            "solucion": "HONOR",
            "respuestasPosibles": [
              "honor"
            ],
            "pista": "Piensa en la última frase de la escena: la respuesta aparece en ella con otras palabras.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Continuar al interior del templo tras abrir el portal",
              "ir": "observatorio_himalaya_m1",
              "gana": 5
            }
          ]
        },
        "observatorio_himalaya_m1": {
          "id": "observatorio_himalaya_m1",
          "titulo": "El Observatorio bajo la Nieve",
          "texto": "El segundo fragmento reacciona a las estrellas grabadas en el techo del templo. Flynn reconoce que Wilde no ha elegido el altar al azar: el hielo refleja una constelación que señala una entrada secundaria al santuario. El equipo debe decidir cómo acercarse antes de que los mercenarios cierren el paso.",
          "imagen": "imagenes/escenarios/m1-himalaya.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Seguir la alineación estelar por la cornisa oriental",
              "ir": "cornisa_estelar_m1",
              "gana": 4
            },
            {
              "texto": "Aprovechar las huellas recientes para localizar el puesto de vigilancia",
              "ir": "puesto_vigilancia_m1",
              "gana": 4
            }
          ]
        },
        "cornisa_estelar_m1": {
          "id": "cornisa_estelar_m1",
          "titulo": "La Cornisa de los Tres Picos",
          "texto": "La ruta astronómica conduce a una cornisa estrecha. Desde allí se ve el altar, pero también tres espejos de señalización instalados por la Hermandad. Si se orientan hacia el valle, podrían revelar la posición del equipo.",
          "imagen": "imagenes/escenarios/m1-himalaya.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Girar los espejos hacia la pared de hielo y avanzar al santuario",
              "ir": "umbral_hielo_m1",
              "gana": 4
            }
          ]
        },
        "puesto_vigilancia_m1": {
          "id": "puesto_vigilancia_m1",
          "titulo": "El Puesto de la Hermandad",
          "texto": "El puesto está abandonado, pero conserva un mapa de patrulla y una radio encendida. La conversación interceptada confirma que Wilde espera completar la Lanza durante el siguiente cambio de guardia.",
          "imagen": "imagenes/escenarios/m1-himalaya.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Usar el cambio de guardia para alcanzar el santuario",
              "ir": "umbral_hielo_m1",
              "gana": 4
            }
          ]
        },
        "umbral_hielo_m1": {
          "id": "umbral_hielo_m1",
          "titulo": "El Umbral de Hielo",
          "texto": "La entrada secundaria desemboca tras el altar. El fragmento de la Lanza vibra al otro lado de la cámara y la voz de Wilde resuena entre las columnas. Ya no hay una ruta discreta: toca entrar y detenerlo.",
          "imagen": "imagenes/escenarios/m1-himalaya.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Irrumpir en el santuario antes de que Wilde una los fragmentos",
              "ir": "enfrentamiento_final",
              "gana": 3
            }
          ]
        }
      },
      "relato": true,
      "protagonistaFijo": "flynn"
    },
    {
      "id": 2,
      "slug": "minas-rey-salomon",
      "titulo": "Relato 2: Las Minas del Rey Salomón",
      "subtitulo": "El secreto del Libro de la Ley y el Valle de las Sombras",
      "villano": "general-samir",
      "artefacto": "mapa-minas-salomon",
      "dificultad": 1,
      "disponibles": [
        "emily",
        "judson",
        "charlene"
      ],
      "equipoPorDefecto": [
        "emily"
      ],
      "imagenFondo": "imagenes/escenarios/m2-paquete.jpg",
      "introduccion": "Flynn te lo cuenta en el Anexo, junto a la chimenea. Esta historia la vivió él: aquí juegas como Flynn. Un paquete misterioso con el sello de Judson llega desde África. En su interior hay un papiro en clave que marca la ruta hacia las minas más ricas y peligrosas de la antigüedad.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "titulo": "El Paquete de Casablanca",
          "texto": "El pergamino está cifrado en alfabeto de sustitución ge'ez etíope. Una nota adjunta avisa: 'El General Samir ha contratado mercenarios para volar la cordillera de Simien'.",
          "imagen": "imagenes/escenarios/m2-paquete.jpg",
          "opciones": [
            {
              "texto": "Traducir los jeroglíficos y dialectos etíopes clásicos",
              "nec": "idiomas",
              "ir": "caravana_desierto",
              "gana": 3
            },
            {
              "texto": "Reconocer los símbolos de las antiguas tribus que aparecen en el papiro",
              "nec": "antropologia",
              "ir": "caravana_desierto",
              "gana": 3
            },
            {
              "texto": "Consultar mapas coloniales estándar en los archivos",
              "ir": "caravana_desierto",
              "coste": 1,
              "gana": 1
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "caravana_desierto": {
          "id": "caravana_desierto",
          "titulo": "Persecución en el Valle del Rift",
          "texto": "En todoterrenos a través del desierto de Danakil, los jeeps blindados de Samir abren fuego para arrebataros el mapa.",
          "imagen": "imagenes/escenarios/m2-persecucion.jpg",
          "opciones": [
            {
              "texto": "Tomar un atajo por un cauce seco que Emily conoce de sus excavaciones",
              "nec": "historia",
              "ir": "puerta_minas",
              "gana": 4
            },
            {
              "texto": "Seguir la ruta secreta que Judson dejó marcada en el mapa",
              "nec": "sabiduria",
              "ir": "puerta_minas",
              "gana": 4
            },
            {
              "texto": "Acelerar a fondo confiando en los reflejos del conductor",
              "ir": "puerta_minas",
              "coste": 1,
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "puerta_minas": {
          "id": "puerta_minas",
          "titulo": "El Muro de las Doce Tribus",
          "texto": "Llegáis a un cañón volcánico. La entrada a las minas está sellada con doce piedras preciosas que representan a las tribus de Israel. Se requiere ingresar la secuencia exacta de gemas.",
          "imagen": "imagenes/escenarios/m2-puerta.jpg",
          "opciones": [
            {
              "texto": "Resolver el puzle de alineación litúrgica",
              "ir": "puzle_secuencia"
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "puzle_secuencia": {
          "id": "puzle_secuencia",
          "titulo": "Secuencia del Pectoral de Aarón",
          "texto": "La inscripción dice: 'Abrid en el orden de las tribus: primero Rubí (Judá), luego Topacio (Simeón), después Esmeralda (Leví) y por último Zafiro (Dan)'. Pulsa las gemas en ese orden.",
          "imagen": "imagenes/escenarios/m2-puerta.jpg",
          "puzle": {
            "dificultad": 1,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "zafiro",
              "rubí",
              "amatista",
              "topacio",
              "esmeralda",
              "diamante"
            ],
            "patron": [
              "rubí",
              "topacio",
              "esmeralda",
              "zafiro"
            ],
            "ayuda": "El inventario marginal asigna las gemas a Judá, Simeón, Leví y Dan, en ese orden. No sigas el orden de valor ni de color."
          },
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m2",
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "camara_salomon": {
          "id": "camara_salomon",
          "titulo": "El Abismo de Diamantes",
          "texto": "Samir ha colocado dinamita alrededor de las columnas de soporte del tesoro. Si el techo cede, el mapa de Salomón y el conocimiento se perderán para siempre en el magma.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "opciones": [
            {
              "texto": "Desactivar los detonadores con la precisión de un arqueólogo",
              "nec": "arqueologia",
              "ir": "decision_salomon",
              "gana": 5
            },
            {
              "texto": "Leer las advertencias de Salomón grabadas en las columnas y encontrar la palanca de seguridad",
              "nec": "idiomas",
              "ir": "decision_salomon",
              "gana": 5
            },
            {
              "texto": "Neutralizar a Samir con una maniobra táctica antes de que apriete el gatillo",
              "nec": "tactica",
              "ir": "decision_salomon",
              "gana": 5
            },
            {
              "texto": "Cortar los cables al azar arriesgando una explosión parcial",
              "ir": "decision_salomon",
              "coste": 2,
              "gana": 1
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "decision_salomon": {
          "id": "decision_salomon",
          "titulo": "El Tesoro del Rey",
          "texto": "Las minas del rey Salomón brillan con oro suficiente para comprar un país. El Anexo solo necesita la llave. El resto… nadie lo contaría.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "decisionMoral": true,
          "opciones": [
            {
              "texto": "Sellar la mina con todo dentro. El tesoro pertenece a la leyenda.",
              "ir": "victoria_salomon",
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Coger un diamante 'para gastos del Anexo'. Jenkins nunca tiene presupuesto.",
              "ir": "victoria_salomon",
              "efectos": {
                "caos": 2
              }
            },
            {
              "texto": "Dejar que tu equipo decida en voz alta y acatar lo que diga.",
              "ir": "victoria_salomon",
              "efectos": {
                "vinculo": 2
              }
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "victoria_salomon": {
          "id": "victoria_salomon",
          "titulo": "El Saber de Salomón Resguardado",
          "texto": "Los detonadores caen inertes. Samir huye derrotado, las minas quedan selladas para que nadie abuse de su poder y el Mapa original de Salomón viaja intacto a la Biblioteca.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "fin": true,
          "artefactoObtenido": "mapa-minas-salomon",
          "capitulo": "Relato de Flynn"
        },
        "archivo_oculto_m2": {
          "id": "archivo_oculto_m2",
          "titulo": "El Registro de los Mineros",
          "texto": "En la galería inferior aparecen seis sellos de minerales. El diario de Salomón describe la veta desde la roca más blanda hasta la más dura. Solo cuatro sellos pertenecen a la secuencia de extracción; los demás son señuelos colocados por los saqueadores.",
          "imagen": "imagenes/escenarios/m2-puerta.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "dificultad": 1,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "cuarzo",
              "diamante",
              "yeso",
              "pirita",
              "corindón",
              "calcita"
            ],
            "patron": [
              "yeso",
              "calcita",
              "cuarzo",
              "corindón"
            ],
            "ayuda": "Usa la escala de Mohs: yeso 2, calcita 3, cuarzo 7 y corindón 9. Diamante sería 10, pero el registro dice que la veta se fracturó antes de llegar a él."
          },
          "opciones": [
            {
              "texto": "Ordenar los sellos por dureza y liberar el torno antiguo",
              "ir": "prueba_final_m2",
              "gana": 4
            }
          ]
        },
        "prueba_final_m2": {
          "id": "prueba_final_m2",
          "titulo": "La Cámara del Rey",
          "texto": "La última puerta no responde a una llave. Cuatro frases están grabadas en la piedra: «No se compra», «No se hereda», «Se demuestra cuando nadie observa» y «Un rey sin ella solo lleva una corona».",
          "imagen": "imagenes/escenarios/m2-puerta.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "dificultad": 1,
            "tipo": "test",
            "pregunta": "El mecanismo ofrece cuatro traducciones del juramento real. Solo una coincide con las pistas del diario: no se hereda, no se compra, se demuestra cuando nadie observa y obliga a renunciar a una ventaja injusta. ¿Qué virtud exige?",
            "opciones": [
              "Lealtad: obedecer siempre al soberano.",
              "Integridad: actuar correctamente incluso sin testigos.",
              "Valentía: no sentir miedo ante el peligro.",
              "Prudencia: evitar cualquier decisión arriesgada."
            ],
            "respuestaCorrecta": 1,
            "pista": "La clave no es obedecer a una persona, sino mantener el mismo criterio cuando nadie puede premiarte o castigarte.",
            "explicacion": "La integridad es la coherencia entre principios y conducta, también cuando no hay vigilancia."
          },
          "opciones": [
            {
              "texto": "Adentrarse en las galerías de oro y lava",
              "ir": "registro_minero_m2",
              "gana": 5
            }
          ]
        },
        "registro_minero_m2": {
          "id": "registro_minero_m2",
          "titulo": "El Archivo de los Capataces",
          "texto": "Antes de entrar en la cámara principal, Emily encuentra un registro de los capataces. Las anotaciones revelan que Samir ha cambiado los soportes de carga: la ruta más corta pasa ahora por una galería que se inunda con el agua termal.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Seguir el conducto de ventilación hasta el mecanismo de compuertas",
              "ir": "conducto_ventilacion_m2",
              "gana": 4
            },
            {
              "texto": "Cruzar la galería de agua y comprobar los soportes desde abajo",
              "ir": "galeria_agua_m2",
              "gana": 4
            }
          ]
        },
        "conducto_ventilacion_m2": {
          "id": "conducto_ventilacion_m2",
          "titulo": "El Conducto de Ventilación",
          "texto": "El conducto desemboca sobre una cámara de válvulas. El aire caliente transporta polvo de explosivo: Samir ha conectado los detonadores a la presión de la mina. Si se altera una compuerta sin descargar el vapor, la galería entera puede venirse abajo.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Abrir la compuerta de descarga y reunirse con el equipo",
              "ir": "camara_previa_m2",
              "gana": 4
            }
          ]
        },
        "galeria_agua_m2": {
          "id": "galeria_agua_m2",
          "titulo": "La Galería Sumergida",
          "texto": "El agua llega a la cintura y cubre las marcas de los explosivos. Emily localiza una inscripción de mantenimiento que señala qué pilares siguen soportando el techo. El mapa de Samir está incompleto: la mina es mucho más inestable de lo que parecía.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Marcar los pilares seguros y alcanzar la cámara principal",
              "ir": "camara_previa_m2",
              "gana": 4
            }
          ]
        },
        "camara_previa_m2": {
          "id": "camara_previa_m2",
          "titulo": "El Corazón de la Mina",
          "texto": "Las dos rutas convergen frente al mecanismo central. Los detonadores siguen activos, pero ahora conocéis el sistema de ventilación y los pilares que no deben tocarse. Samir aparece al fondo, junto al tesoro.",
          "imagen": "imagenes/escenarios/m2-minas.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Entrar en la cámara y detener a Samir",
              "ir": "camara_salomon",
              "gana": 3
            }
          ]
        }
      },
      "relato": true,
      "protagonistaFijo": "flynn"
    },
    {
      "id": 3,
      "slug": "caliz-de-judas",
      "titulo": "Relato 3: La Maldición del Cáliz de Judas",
      "subtitulo": "Sombras en el Barrio Francés y el Cáliz de las Treinta Monedas",
      "villano": "profesor-lazlo",
      "artefacto": "caliz-de-judas",
      "dificultad": 1,
      "disponibles": [
        "simone",
        "judson",
        "charlene"
      ],
      "equipoPorDefecto": [
        "simone"
      ],
      "imagenFondo": "imagenes/escenarios/m3-nueva-orleans.jpg",
      "introduccion": "Flynn te lo cuenta en el Anexo, junto a la chimenea. Esta historia la vivió él: aquí juegas como Flynn. En Nueva Orleans, una serie de ataques nocturnos apunta a alguien muy antiguo que busca la reliquia más oscura: el Cáliz forjado con la plata de Judas Iscariote, capaz de devolverle todo su poder.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "titulo": "Noche en el Cementerio de St. Louis",
          "texto": "La niebla cubre los mausoleos de piedra. Simone canta una melodía fúnebre mientras sombras con ojos carmesí rodean el panteón del pirata Jean Lafitte.",
          "imagen": "imagenes/escenarios/m3-nueva-orleans.jpg",
          "opciones": [
            {
              "texto": "Sintonizar la frecuencia musical de la cripta oculta",
              "nec": "musica",
              "ir": "cripta_lafitte",
              "gana": 4
            },
            {
              "texto": "Repeler a las criaturas con fuego y runas de plata bendita",
              "nec": "ocultismo",
              "ir": "cripta_lafitte",
              "gana": 4
            },
            {
              "texto": "Formar un perímetro defensivo con estacas improvisadas",
              "nec": "combate",
              "ir": "cripta_lafitte",
              "gana": 3
            },
            {
              "texto": "Correr hacia el laberinto de tumbas",
              "ir": "cripta_lafitte",
              "coste": 1,
              "gana": 1
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "cripta_lafitte": {
          "id": "cripta_lafitte",
          "titulo": "El Laboratorio del Profesor Lazlo",
          "texto": "Bajo las catacumbas, el Profesor Lazlo ha preparado una centrífuga de sangre arcana. En el centro descansa el Cáliz de Judas, emitiendo un fulgor cárdeno que debilita a los mortales.",
          "imagen": "imagenes/escenarios/m3-profesor.jpg",
          "opciones": [
            {
              "texto": "Descifrar el cifrado protector de la caja de contención",
              "ir": "puzle_cifrado"
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "puzle_cifrado": {
          "id": "puzle_cifrado",
          "titulo": "La Placa del Inquisidor",
          "texto": "Sobre la caja de contención hay una placa de plomo con una palabra medio borrada por el tiempo. Es el nombre de lo que guarda dentro: la copa forjada con las treinta monedas de plata.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "Completa la palabra escondida.",
            "solucion": "CALIZ",
            "respuestasPosibles": [
              "caliz"
            ],
            "pista": "Piensa en la última frase de la escena: la respuesta aparece en ella con otras palabras.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m3",
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "batalla_vlad": {
          "id": "batalla_vlad",
          "titulo": "El Despertar del Señor de las Sombras",
          "texto": "Lazlo bebe una gota del Cáliz revelando su verdadera naturaleza monstruosa. La velocidad del vampiro es sobrehumana; se abalanza directo al cuello de la Guardiana.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "opciones": [
            {
              "texto": "Recitar la antigua oración que Simone aprendió para debilitar a los vampiros",
              "nec": "ocultismo",
              "ir": "decision_caliz",
              "gana": 5
            },
            {
              "texto": "Clavar una estaca de roble directamente en el corazón de la bestia",
              "nec": "combate",
              "ir": "decision_caliz",
              "gana": 5
            },
            {
              "texto": "Recordar la leyenda y reflejar la primera luz del amanecer con los espejos de la cripta",
              "nec": "arqueologia",
              "ir": "decision_caliz",
              "gana": 4
            },
            {
              "texto": "Luchar a mano limpia con crucifijos comunes",
              "ir": "decision_caliz",
              "coste": 2,
              "gana": 2
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "decision_caliz": {
          "id": "decision_caliz",
          "titulo": "El Precio de Judas",
          "texto": "El Cáliz está a salvo en su caja. Dentro queda una gota oscura que promete inmortalidad a quien la pruebe. Simone, la cazadora, os observa agotada.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "decisionMoral": true,
          "opciones": [
            {
              "texto": "Ayudar a Simone a descansar por fin en paz.",
              "ir": "victoria_caliz",
              "efectos": {
                "vinculo": 2
              }
            },
            {
              "texto": "Probar la gota del Cáliz. Solo una.",
              "ir": "victoria_caliz",
              "efectos": {
                "caos": 3
              }
            },
            {
              "texto": "Vaciar la gota en la tierra consagrada y cerrar la caja.",
              "ir": "victoria_caliz",
              "efectos": {
                "vinculo": 1
              }
            }
          ],
          "capitulo": "Relato de Flynn"
        },
        "victoria_caliz": {
          "id": "victoria_caliz",
          "titulo": "El Cáliz de Judas Purificado",
          "texto": "Lazlo se disuelve en cenizas. Simone y Flynn sellan el Cáliz de Judas en plomo para que nunca más corrompa a nadie, y Simone se despide con un último tema de jazz.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "fin": true,
          "artefactoObtenido": "caliz-de-judas",
          "capitulo": "Relato de Flynn"
        },
        "archivo_oculto_m3": {
          "id": "archivo_oculto_m3",
          "titulo": "El Coro de la Cripta",
          "texto": "Las paredes contienen nombres de santos, fechas y notas musicales. El epitafio explica que el orden correcto no es cronológico: hay que seguir las cuatro estaciones del año, desde el primer deshielo hasta la noche más larga.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "dificultad": 1,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "invierno",
              "otoño",
              "eclipse",
              "primavera",
              "equinoccio",
              "verano"
            ],
            "patron": [
              "primavera",
              "verano",
              "otoño",
              "invierno"
            ],
            "ayuda": "El epitafio comienza con el deshielo y termina con la noche más larga. Ordena el ciclo anual, no las fechas de los nombres."
          },
          "opciones": [
            {
              "texto": "Reproducir el ciclo de las estaciones en el mecanismo coral",
              "ir": "prueba_final_m3",
              "gana": 4
            }
          ]
        },
        "prueba_final_m3": {
          "id": "prueba_final_m3",
          "titulo": "La Copa y la Sombra",
          "texto": "Una copa vacía proyecta dos sombras bajo una lámpara. El texto advierte: «Lo que buscas no está dentro del cáliz, sino en aquello que la luz no permite ver». La cripta espera una respuesta que no puede beberse.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "capitulo": "Relato de Flynn",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "La lámpara está fija y la copa no se mueve. Al girar el disco de la pared, la silueta cambia de tamaño, pero permanece unida al objeto que bloquea la luz. La inscripción dice: «No soy el objeto ni la luz; soy la ausencia que adopta su contorno». ¿Qué debes nombrar?",
            "solucion": "SOMBRA",
            "respuestasPosibles": [
              "sombra",
              "la sombra"
            ],
            "pista": "Piensa en lo que aparece en una pared cuando un cuerpo interrumpe un haz de luz.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Abrir la cámara de contención e intervenir",
              "ir": "salon_jazz_m3",
              "gana": 5
            }
          ]
        },
        "salon_jazz_m3": {
          "id": "salon_jazz_m3",
          "titulo": "La Última Sesión de Simone",
          "texto": "La melodía de Simone cambia cuando el Cáliz responde desde la cámara. Ella reconoce un compás que tocaba en Nueva Orleans antes de conocer a Lazlo. La música no es una llave: es un recuerdo que puede revelar cómo preparó el vampiro su defensa.",
          "imagen": "imagenes/escenarios/m3-profesor.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Seguir la partitura anotada en el reverso del atril",
              "ir": "archivo_sangre_m3",
              "gana": 4
            },
            {
              "texto": "Examinar los espejos de la sala para localizar el punto ciego",
              "ir": "galeria_espejos_m3",
              "gana": 4
            }
          ]
        },
        "archivo_sangre_m3": {
          "id": "archivo_sangre_m3",
          "titulo": "El Registro de las Treinta Monedas",
          "texto": "La partitura conduce a un libro de cuentas oculto. Cada moneda aparece asociada a una fecha y a una víctima, pero la última página está arrancada. Simone confirma que Lazlo ha preparado una reserva de sangre para resistir la luz del amanecer.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Llevar el registro a la cámara y advertir al equipo",
              "ir": "antecámara_m3",
              "gana": 4
            }
          ]
        },
        "galeria_espejos_m3": {
          "id": "galeria_espejos_m3",
          "titulo": "La Galería de los Espejos Negros",
          "texto": "Los espejos no reflejan a quienes llevan sangre humana. Uno de ellos muestra una silueta detrás de la pared: Lazlo ha abierto un pasadizo para escapar si el ritual falla. Eve bloquea la salida mientras Simone prepara el último acorde.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Cerrar el pasadizo y reunirse ante la cámara de contención",
              "ir": "antecámara_m3",
              "gana": 4
            }
          ]
        },
        "antecámara_m3": {
          "id": "antecámara_m3",
          "titulo": "La Antecámara del Alba",
          "texto": "El equipo se reúne frente a la cámara. Conocéis el escondite de sangre de Lazlo y habéis cerrado su vía de escape. La primera luz comienza a filtrarse por las rendijas del mausoleo: el enfrentamiento ya no puede aplazarse.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "capitulo": "Relato de Flynn",
          "opciones": [
            {
              "texto": "Entrar en la cámara y enfrentarse al Señor de las Sombras",
              "ir": "batalla_vlad",
              "gana": 3
            }
          ]
        }
      },
      "relato": true,
      "protagonistaFijo": "flynn"
    },
    {
      "id": 4,
      "slug": "corona-del-rey-arturo",
      "titulo": "Misión 4: La Corona del Rey Arturo",
      "subtitulo": "Los últimos candidatos, la Hermandad de la Serpiente y el Telar del Destino",
      "villano": "dulaque",
      "artefacto": "excalibur",
      "dificultad": 2,
      "disponibles": [
        "flynn",
        "eve",
        "cassandra",
        "stone",
        "ezekiel",
        "jenkins",
        "judson",
        "charlene"
      ],
      "equipoPorDefecto": [
        "flynn",
        "eve"
      ],
      "imagenFondo": "imagenes/escenarios/m1-biblioteca.jpg",
      "introduccion": "Diez años después de su primera aventura, Flynn sigue siendo el único Bibliotecario. Pero alguien está matando a los candidatos que no aceptaron el puesto. La OTAN le asigna una Guardiana, la coronel Eve Baird, y la Hermandad de la Serpiente quiere devolver la magia al mundo.",
      "artefactosExtra": [],
      "escenas": {
        "inicio": {
          "id": "inicio",
          "capitulo": "Capítulo 1 · Los que no aceptaron",
          "titulo": "Un asesinato en el vestíbulo",
          "texto": "Jonas Sheir, arqueólogo y antiguo candidato a Bibliotecario, muere apuñalado en el vestíbulo de la Biblioteca. Llevaba un cuadro envuelto en tela. Flynn lo mira en silencio: 'Era uno de los nuestros. Pudo haber sido yo'. Eve Baird, recién llegada de Berlín, ya está revisando la puerta.",
          "imagen": "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          "opciones": [
            {
              "texto": "Examinar el cuadro que llevaba Sheir",
              "ir": "cuadro_falso",
              "nec": "arte",
              "gana": 3,
              "confianza": {
                "stone": 5
              }
            },
            {
              "texto": "Revisar con Charlene el registro de candidatos invitados",
              "ir": "candidatos",
              "nec": "gestion",
              "gana": 3
            },
            {
              "texto": "Pedir a Eve que asegure el perímetro y pensar con calma",
              "ir": "candidatos",
              "confianza": {
                "eve": 5
              }
            }
          ]
        },
        "candidatos": {
          "id": "candidatos",
          "capitulo": "Capítulo 1 · Los que no aceptaron",
          "titulo": "Tres cartas sin respuesta",
          "texto": "Charlene despliega el archivo: casi todos los candidatos de hace diez años están muertos. Solo quedan tres que ignoraron su invitación: una limpiadora de hospital que ve los números en colores, un ladrón internacional y un trabajador del petróleo de Oklahoma.",
          "imagen": "imagenes/escenarios/m1-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Ir primero a por la del hospital: su cabeza vale oro",
              "ir": "cassandra_hospital",
              "gana": 2
            },
            {
              "texto": "Ir primero a Ginebra: el ladrón será el primero en huir",
              "ir": "ezekiel_ginebra",
              "gana": 2
            },
            {
              "texto": "Ir primero a Oklahoma: allí ya hay una serpiente cerca",
              "ir": "stone_bar",
              "gana": 2
            }
          ]
        },
        "cassandra_hospital": {
          "id": "cassandra_hospital",
          "capitulo": "Capítulo 2 · El reclutamiento",
          "titulo": "Cassandra Cillian",
          "texto": "En el hospital, Cassandra empuja un carrito de limpieza y corrige en voz baja un diagnóstico que los médicos han leído mal. Es un genio con sinestesia: oye los colores y saborea las matemáticas. También tiene un tumor en el lóbulo frontal que nadie puede operar.",
          "imagen": "imagenes/escenarios/m4-hospital.jpg",
          "opciones": [
            {
              "texto": "Ayudarla a demostrar a los médicos que tiene razón",
              "ir": "ezekiel_ginebra",
              "nec": "calculo",
              "gana": 3,
              "confianza": {
                "cassandra": 8
              }
            },
            {
              "texto": "Escucharla sin interrumpir y creerla",
              "ir": "ezekiel_ginebra",
              "confianza": {
                "cassandra": 6
              }
            },
            {
              "texto": "Decirle que está en peligro sin rodeos",
              "ir": "ezekiel_ginebra",
              "confianza": {
                "cassandra": -2,
                "eve": 3
              }
            }
          ]
        },
        "ezekiel_ginebra": {
          "id": "ezekiel_ginebra",
          "capitulo": "Capítulo 2 · El reclutamiento",
          "titulo": "Ezekiel Jones",
          "texto": "Ginebra. Ezekiel Jones se cuela en una cámara acorazada como quien entra en su cocina. Un asesino de la Hermandad le espera dentro. 'Soy el mejor ladrón del mundo', dice Ezekiel con una sonrisa, 'y esto no estaba en mi plan'.",
          "imagen": "imagenes/escenarios/m4-camara.jpg",
          "opciones": [
            {
              "texto": "Cubrirle mientras Eve neutraliza al asesino",
              "ir": "stone_bar",
              "nec": "combate",
              "gana": 3,
              "confianza": {
                "ezekiel": 5,
                "eve": 4
              }
            },
            {
              "texto": "Hackear las cámaras para guiarle a la salida",
              "ir": "stone_bar",
              "nec": "tecnologia",
              "gana": 3,
              "confianza": {
                "ezekiel": 6
              }
            },
            {
              "texto": "Ofrecerle la única cosa que no puede robar: respuestas",
              "ir": "stone_bar",
              "confianza": {
                "ezekiel": 3
              }
            }
          ]
        },
        "stone_bar": {
          "id": "stone_bar",
          "capitulo": "Capítulo 2 · El reclutamiento",
          "titulo": "Jacob Stone",
          "texto": "Un bar de Oklahoma. Jacob Stone, botas de trabajo y coeficiente de 190, discute de arquitectura barroca con una mujer de pelo oscuro y un tatuaje de serpiente. Es Lamia, la espada de la Hermandad. Cuando ella saca el cuchillo, Eve ya se está quitando la chaqueta.",
          "imagen": "imagenes/escenarios/m4-bar.jpg",
          "opciones": [
            {
              "texto": "Pelear junto a Eve contra los ninjas de la Hermandad",
              "ir": "cuadro_falso",
              "nec": "combate",
              "coste": 1,
              "gana": 3,
              "confianza": {
                "eve": 6
              }
            },
            {
              "texto": "Ver el patrón del ataque y gritar por dónde vienen",
              "ir": "cuadro_falso",
              "nec": "tactica",
              "gana": 3,
              "confianza": {
                "eve": 5,
                "stone": 3
              }
            },
            {
              "texto": "Esconderte tras la barra y lanzar todo lo que pilles",
              "ir": "cuadro_falso",
              "coste": 1,
              "gana": 1,
              "confianza": {
                "stone": 2
              }
            }
          ]
        },
        "cuadro_falso": {
          "id": "cuadro_falso",
          "capitulo": "Capítulo 3 · La pista de Merlín",
          "titulo": "Un cuadro que miente",
          "texto": "De vuelta en la Biblioteca, Stone se planta ante el cuadro de Sheir: 'Es falso. Y lo sé por el rojo'. El pigmento delata la fecha. El marco, fijado a la pared, esconde unos y ceros tallados en la madera.",
          "imagen": "imagenes/escenarios/m1-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Comprobar qué pigmento delata la falsificación",
              "ir": "puzle_pigmento"
            }
          ]
        },
        "puzle_pigmento": {
          "id": "puzle_pigmento",
          "capitulo": "Capítulo 3 · La pista de Merlín",
          "titulo": "El rojo imposible",
          "texto": "Stone te mira como un profesor que ya sabe la respuesta: '¿Qué rojo no existía en Europa en tiempos del rey Arturo?'",
          "imagen": "imagenes/escenarios/m1-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Descifrar el código binario del marco",
              "ir": "puzle_binario",
              "gana": 4
            }
          ],
          "puzle": {
            "dificultad": 1,
            "tipo": "test",
            "pregunta": "Stone compara dos muestras del retrato. El análisis detecta ácido carmínico y restos de cochinilla americana. ¿Qué conclusión cronológica es válida?",
            "opciones": [
              "El pigmento demuestra que el retrato es posterior al contacto europeo con América.",
              "El retrato es necesariamente romano porque el rojo era sagrado.",
              "La cochinilla se utilizaba en la Europa artúrica desde el siglo V.",
              "El pigmento prueba que el cuadro fue pintado en Egipto."
            ],
            "respuestaCorrecta": 0,
            "pista": "La pista no es el color rojo, sino el origen geográfico del insecto del que se obtiene el pigmento.",
            "explicacion": "La cochinilla americana llegó a Europa después de 1492; el pigmento constituye un anacronismo para un retrato medieval."
          }
        },
        "puzle_binario": {
          "id": "puzle_binario",
          "capitulo": "Capítulo 3 · La pista de Merlín",
          "titulo": "El alfabeto desplazado",
          "texto": "Cassandra pasa los dedos por el marco. Seis grupos de letras están grabados con la misma separación entre caracteres. En el borde, Stone encuentra una nota: «El ladrón adelantó cada letra tres lugares; el Bibliotecario debe desandar el camino». No son coordenadas, sino un cifrado César.",
          "imagen": "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          "opciones": [
            {
              "texto": "Seguir las coordenadas hasta el reloj de sol",
              "ir": "henge_selva",
              "gana": 5
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "Completa la palabra escondida.",
            "solucion": "CORONA",
            "respuestasPosibles": [
              "corona"
            ],
            "pista": "Piensa en la última frase de la escena: la respuesta aparece en ella con otras palabras.",
            "dificultad": 1
          }
        },
        "henge_selva": {
          "id": "henge_selva",
          "capitulo": "Capítulo 3 · La pista de Merlín",
          "titulo": "El círculo de piedras",
          "texto": "Un reloj de sol os lleva a un círculo de piedras celta escondido en la Selva Negra. La luz del atardecer cruza las piedras en ángulos que solo Cassandra entiende. Debajo, en algún punto, está la Corona del rey Arturo.",
          "imagen": "imagenes/escenarios/m4-circulo-piedras.jpg",
          "opciones": [
            {
              "texto": "Calcular con Cassandra el punto exacto",
              "ir": "puzle_henge"
            }
          ]
        },
        "puzle_henge": {
          "id": "puzle_henge",
          "capitulo": "Capítulo 3 · La pista de Merlín",
          "titulo": "Las sombras de las piedras",
          "texto": "Cassandra murmura colores mientras las sombras se mueven. 'Primero la piedra del norte, después la del este, luego la del sur y por último la del oeste. Como las agujas del reloj, como el sol.'",
          "imagen": "imagenes/escenarios/m4-circulo-piedras.jpg",
          "opciones": [
            {
              "texto": "Abrir el escondite de la piedra con la ayuda de Stone",
              "ir": "traicion_cassandra",
              "nec": "arquitectura",
              "gana": 4,
              "confianza": {
                "stone": 5
              }
            },
            {
              "texto": "Abrirlo entre todos a pico y pala",
              "ir": "traicion_cassandra",
              "gana": 2
            }
          ],
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "oeste",
              "norte",
              "centro",
              "sur",
              "este"
            ],
            "patron": [
              "norte",
              "este",
              "sur",
              "oeste"
            ],
            "ayuda": "La sombra del gnomon recorre los cuatro puntos cardinales en el orden horario indicado por la marca del amanecer. El centro es una trampa."
          }
        },
        "traicion_cassandra": {
          "id": "traicion_cassandra",
          "capitulo": "Capítulo 4 · La traición",
          "titulo": "La puerta abierta",
          "texto": "De vuelta en la Biblioteca, la Corona descansa en su atril. Entonces se abren las puertas. Lamia entra con la Hermandad. Cassandra baja la mirada: le prometieron que la magia curaría su tumor. 'Las serpientes mienten', le dice Flynn.",
          "imagen": "imagenes/escenarios/m1-biblioteca-secreta.jpg",
          "opciones": [
            {
              "texto": "Ponerte entre Cassandra y la Hermandad",
              "ir": "excalibur_herida",
              "confianza": {
                "cassandra": 10
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Gritarle a Cassandra lo que ha hecho",
              "ir": "excalibur_herida",
              "confianza": {
                "cassandra": -10,
                "eve": 2
              }
            },
            {
              "texto": "Proteger la Corona con tácticas de Eve",
              "ir": "excalibur_herida",
              "nec": "tactica",
              "gana": 3,
              "confianza": {
                "eve": 5
              }
            }
          ]
        },
        "excalibur_herida": {
          "id": "excalibur_herida",
          "capitulo": "Capítulo 4 · La traición",
          "titulo": "La herida que no se cierra",
          "texto": "Lamia se pone la Corona y Excalibur, la espada viva de Flynn, deja de obedecerle. Lamia la usa contra él. Las heridas de Excalibur no se curan nunca. Mientras Flynn se desangra, Charlene y el espíritu de Judson sellan la Biblioteca para que no caiga en manos de la Serpiente.",
          "imagen": "imagenes/escenarios/m1-final.jpg",
          "opciones": [
            {
              "texto": "Taponar la herida de Flynn mientras Eve os saca de allí",
              "ir": "torre_londres",
              "confianza": {
                "flynn": 10,
                "eve": 4
              }
            },
            {
              "texto": "Buscar en los estantes algo que detenga la hemorragia",
              "ir": "torre_londres",
              "nec": "alquimia",
              "gana": 3,
              "confianza": {
                "flynn": 6
              }
            },
            {
              "texto": "Recitar el conjuro de cierre con Judson",
              "ir": "torre_londres",
              "nec": "magia",
              "gana": 3,
              "confianza": {
                "flynn": 5
              }
            }
          ]
        },
        "torre_londres": {
          "id": "torre_londres",
          "capitulo": "Capítulo 5 · La espada en la piedra",
          "titulo": "La Torre de Londres",
          "texto": "Flynn sobrevive a duras penas: Excalibur era una llave, y la piedra de la que Arturo la sacó es su cerradura. Si la Hermandad llega antes, la magia volverá al mundo sin control. Para encontrarla necesitáis la Piedra de Marrakech, guardada en la Torre de Londres.",
          "imagen": "imagenes/escenarios/m4-torre-londres.jpg",
          "opciones": [
            {
              "texto": "Que Ezekiel haga lo que mejor sabe hacer",
              "ir": "puzle_magnetita",
              "nec": "robo",
              "gana": 4,
              "confianza": {
                "ezekiel": 8
              }
            },
            {
              "texto": "Colarte por los conductos de ventilación",
              "ir": "puzle_magnetita",
              "nec": "infiltracion",
              "gana": 4,
              "confianza": {
                "ezekiel": 4
              }
            },
            {
              "texto": "Distraer a los guardias haciéndote pasar por turista [perdido|pérdida]",
              "ir": "puzle_magnetita",
              "gana": 2,
              "confianza": {
                "ezekiel": 3
              }
            }
          ]
        },
        "puzle_magnetita": {
          "id": "puzle_magnetita",
          "capitulo": "Capítulo 5 · La espada en la piedra",
          "titulo": "La esmeralda que señala",
          "texto": "Cassandra convierte la esmeralda en una piedra imán. La aguja tiembla y apunta bajo el palacio de Buckingham, donde la familia real lleva siglos guardando algo. 'Es una línea ley', dice Flynn. '¿Cómo se llama a una piedra que atrae el hierro?'",
          "imagen": "imagenes/escenarios/m4-torre-londres.jpg",
          "opciones": [
            {
              "texto": "Seguir la línea ley bajo Londres",
              "ir": "bajo_buckingham",
              "gana": 5
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "La aguja no apunta al palacio: apunta a una veta bajo sus cimientos. El registro geológico dice que la piedra contiene hierro en estado naturalmente magnetizado y puede orientar una brújula. No es cualquier mineral de hierro. ¿Qué mineral es?",
            "solucion": "MAGNETITA",
            "respuestasPosibles": [
              "magnetita"
            ],
            "pista": "Su nombre está emparentado con el fenómeno que hace que dos polos se atraigan o se repelan.",
            "dificultad": 1
          }
        },
        "bajo_buckingham": {
          "id": "bajo_buckingham",
          "capitulo": "Capítulo 5 · La espada en la piedra",
          "titulo": "La piedra del rey",
          "texto": "Bajo el palacio, la Hermandad ha cavado sus propios túneles. La piedra del rey Arturo late sobre la línea ley. Excalibur está muriendo en manos de Flynn. Cassandra se acerca: la última magia de la espada podría curar su tumor… o curar la herida de Flynn.",
          "imagen": "imagenes/escenarios/m4-tunel.jpg",
          "opciones": [
            {
              "texto": "Decirle a Cassandra que la decisión es solo suya",
              "ir": "fin_espada",
              "confianza": {
                "cassandra": 10
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Pedirle que salve a Flynn",
              "ir": "fin_espada",
              "confianza": {
                "cassandra": -3,
                "flynn": 3
              }
            },
            {
              "texto": "Quedarte en silencio y cogerle la mano",
              "ir": "fin_espada",
              "confianza": {
                "cassandra": 6
              }
            }
          ]
        },
        "fin_espada": {
          "id": "fin_espada",
          "capitulo": "Capítulo 5 · La espada en la piedra",
          "titulo": "Adiós, Excalibur",
          "texto": "Cassandra pone la magia de la espada sobre la herida de Flynn. Él vive. Excalibur, agotada, vuelve a la piedra y desaparece en ella. Pero la Hermandad ha cumplido su objetivo: la magia regresa al mundo, y la Biblioteca se pliega sobre sí misma. Una puerta os escupe en un bosque de Oregón.",
          "imagen": "imagenes/escenarios/m4-arbol.jpg",
          "opciones": [
            {
              "texto": "Esperar junto a la carretera",
              "ir": "anexo_jenkins",
              "gana": 3
            }
          ]
        },
        "anexo_jenkins": {
          "id": "anexo_jenkins",
          "capitulo": "Capítulo 6 · El Anexo",
          "titulo": "El hombre del té",
          "texto": "Un coche se detiene. Un caballero de modales impecables os lleva hasta el Anexo, escondido en la base de un puente colgante. Es Jenkins. Tiene acceso a la información de la Biblioteca, no a sus artefactos, y un Libro de los Recortes que señala dónde despierta la magia.",
          "imagen": "imagenes/escenarios/m4-anexo.jpg",
          "opciones": [
            {
              "texto": "Abrir el Libro de los Recortes",
              "ir": "laberinto",
              "gana": 3
            },
            {
              "texto": "Ofrecer ayuda a Jenkins con el té",
              "ir": "laberinto",
              "confianza": {
                "jenkins": 8
              }
            },
            {
              "texto": "Preguntar a Jenkins quién es en realidad",
              "ir": "laberinto",
              "nec": "historia",
              "gana": 3,
              "confianza": {
                "jenkins": 3
              }
            }
          ]
        },
        "laberinto": {
          "id": "laberinto",
          "capitulo": "Capítulo 7 · El dilema de los cuernos",
          "titulo": "Un laberinto en un rascacielos",
          "texto": "El primer caso sin Flynn: los empleados de una corporación desaparecen en su propio rascacielos. Debajo hay un laberinto mágico, y en el centro, un minotauro. Eve se pierde en él. Sin la Guardiana, os toca a vosotros.",
          "imagen": "imagenes/escenarios/m4-laberinto.jpg",
          "opciones": [
            {
              "texto": "Leer la planta del edificio como un laberinto clásico",
              "ir": "puzle_laberinto",
              "nec": "arquitectura",
              "gana": 4,
              "confianza": {
                "stone": 5
              }
            },
            {
              "texto": "Seguir las paredes con la mano derecha y no soltarte",
              "ir": "puzle_laberinto",
              "gana": 2
            }
          ]
        },
        "puzle_laberinto": {
          "id": "puzle_laberinto",
          "capitulo": "Capítulo 7 · El dilema de los cuernos",
          "titulo": "El hilo de Ariadna",
          "texto": "En la pared hay un relieve de una princesa con un ovillo. Stone sonríe: 'Teseo no salió solo. Alguien le dio la forma de volver'.",
          "imagen": "imagenes/escenarios/m4-laberinto.jpg",
          "opciones": [
            {
              "texto": "Llegar hasta Eve siguiendo el hilo",
              "ir": "casa_encantada",
              "gana": 5,
              "confianza": {
                "eve": 8
              }
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "En el mosaico, Teseo aparece en el centro y la entrada está marcada con una nave. Tres rutas salen del centro: una termina en un muro, otra vuelve al centro y la tercera llega a la nave. La nota de Ariadna dice: «No te doy el camino; te doy aquello que te permite desandar cada giro». ¿Qué objeto mítico representa?",
            "solucion": "HILO",
            "respuestasPosibles": [
              "hilo",
              "el hilo",
              "ovillo",
              "hilo de ariadna"
            ],
            "pista": "No es un mapa ni una llave. Se desenrolla al avanzar y permite seguir el trayecto de vuelta.",
            "dificultad": 1
          }
        },
        "casa_encantada": {
          "id": "casa_encantada",
          "capitulo": "Capítulo 8 · El corazón de las tinieblas",
          "titulo": "La Casa de todas las casas",
          "texto": "El Libro de los Recortes señala una mansión: la Casa original, la que inspiró todas las leyendas de casas encantadas. Está viva, tiene hambre y separa a los que entran en ella. Una puerta se cierra detrás de ti.",
          "imagen": "imagenes/escenarios/m4-casa.jpg",
          "opciones": [
            {
              "texto": "Hablar en voz alta para que el equipo te oiga a través de las paredes",
              "ir": "telar",
              "confianza": {
                "cassandra": 3,
                "stone": 3,
                "ezekiel": 3
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Buscar el corazón de la Casa con conocimientos de ocultismo",
              "ir": "telar",
              "nec": "magia",
              "gana": 4
            },
            {
              "texto": "Romper la ventana más cercana y salir corriendo",
              "ir": "telar",
              "coste": 1,
              "gana": 1
            }
          ]
        },
        "telar": {
          "id": "telar",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "titulo": "La pirámide",
          "texto": "En una pirámide buscáis el sarcófago que, según Flynn, puede traer de vuelta la Biblioteca. Dulaque aparece con Lamia… y la apuñala por la espalda para abrir una puerta con su sangre. Cruza al Río del Tiempo. Flynn y Eve le siguen. Vosotros os quedáis guardando la puerta.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "opciones": [
            {
              "texto": "Atender a Lamia, aunque sea tu enemiga",
              "ir": "guardar_puerta",
              "confianza": {
                "cassandra": 4,
                "eve": 3
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Ignorarla y sellar la entrada",
              "ir": "guardar_puerta",
              "confianza": {
                "ezekiel": 2
              }
            }
          ]
        },
        "guardar_puerta": {
          "id": "guardar_puerta",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "titulo": "Guardianes de la puerta",
          "texto": "Mientras Flynn y Eve se enfrentan a Dulaque en el Río del Tiempo, la realidad tiembla: por momentos el Anexo no existe, Stone nunca os conoció, el cielo se tiñe de rojo. Necesitáis mantener la puerta abierta hasta que vuelvan.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "opciones": [
            {
              "texto": "Recordar en voz alta a cada uno quién es",
              "ir": "puzle_telar",
              "gana": 2,
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Calcular el ritmo de los temblores",
              "ir": "puzle_telar",
              "nec": "calculo",
              "gana": 4
            }
          ]
        },
        "puzle_telar": {
          "id": "puzle_telar",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "titulo": "Volver a tejer",
          "texto": "Flynn grita desde el otro lado: '¡No hay que coser el hilo, hay que trenzarlo como una cuerda!'. Para pasarle el ovillo del laberinto, tenéis que ordenar los hilos como él dice.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m4",
              "gana": 2
            }
          ],
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "hebra A",
              "hebra B",
              "hebra C",
              "hebra D",
              "hebra E"
            ],
            "patron": [
              "hebra A",
              "hebra C",
              "hebra B",
              "hebra D"
            ],
            "ayuda": "El esquema marca el trenzado alterno: toma una hebra exterior, cruza la interior opuesta, intercambia lados y cierra con la hebra restante. La E está cortada y no soporta tensión."
          }
        },
        "decision_arbol": {
          "id": "decision_arbol",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "titulo": "El precio de volver",
          "texto": "Flynn vuelve con el libro de cuentos que trae de regreso la Biblioteca. Eve ha caído: su corazón se ha parado. Jenkins aparece con una poción y una espada que no ha empuñado en siglos. Dulaque, que fue Lancelot, ha huido.",
          "imagen": "imagenes/escenarios/m4-anexo.jpg",
          "opciones": [
            {
              "texto": "Quedarte con Flynn mientras Jenkins devuelve a Eve a la vida",
              "ir": "victoria_arbol",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "flynn": 8,
                "eve": 8
              }
            },
            {
              "texto": "Perseguir a Dulaque tú [solo|sola], sin avisar a nadie",
              "ir": "victoria_arbol",
              "efectos": {
                "caos": 2
              },
              "confianza": {
                "eve": -8,
                "jenkins": -5
              }
            },
            {
              "texto": "Pedir a Jenkins que te cuente la verdad sobre Camelot",
              "ir": "victoria_arbol",
              "efectos": {
                "vinculo": 1
              },
              "confianza": {
                "jenkins": 10
              }
            }
          ],
          "decisionMoral": true
        },
        "victoria_arbol": {
          "id": "victoria_arbol",
          "capitulo": "Final de la temporada",
          "titulo": "La Biblioteca vuelve",
          "texto": "Eve abre los ojos. La Biblioteca regresa, y con ella el Árbol del Conocimiento que late en su corazón. Flynn os gradúa con un Libro de los Recortes para cada uno: 'Ya no sois candidatos. Sois Bibliotecarios'. Después, para sorpresa de todos, le pide a Eve una cita.",
          "imagen": "imagenes/escenarios/m4-anexo.jpg",
          "opciones": [],
          "fin": true,
          "artefactoObtenido": "excalibur",
          "artefactosExtra": [
            "libro-de-recortes",
            "arbol-del-conocimiento"
          ]
        },
        "archivo_oculto_m4": {
          "id": "archivo_oculto_m4",
          "titulo": "El Archivo de los Caballeros",
          "texto": "En el scriptorium de Camelot hay seis escudos. La crónica de Gawain enumera las virtudes del juramento en un orden preciso: primero la palabra dada, después el valor, luego la lealtad y finalmente la justicia. Dos escudos pertenecen a casas enemigas.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "valor",
              "cortesía",
              "lealtad",
              "honor",
              "traición",
              "cobardía"
            ],
            "patron": [
              "valor",
              "cortesía",
              "lealtad",
              "honor"
            ],
            "ayuda": "La crónica enumera cuatro virtudes en ese orden exacto: la acción valiente, el trato noble, la fidelidad al juramento y la rectitud que las sostiene."
          },
          "opciones": [
            {
              "texto": "Colocar los escudos del juramento y abrir el pasadizo",
              "ir": "prueba_final_m4",
              "gana": 5
            }
          ]
        },
        "prueba_final_m4": {
          "id": "prueba_final_m4",
          "titulo": "La Piedra que Recuerda",
          "texto": "Bajo el círculo de piedra, una inscripción habla de un guardián que no es rey, no lleva corona y sostiene el reino cuando el monarca cae. La respuesta debe nombrar su función, no a una persona.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "capitulo": "Capítulo 9 · El Telar del Destino",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "La piedra tiene cuatro caras: una conserva el nombre del rey, otra el de quienes lo desafiaron, otra el de quienes lo sucedieron y la última está vacía. La inscripción dice: «No soy corona ni trono. Sobrevivo al gobernante y doy refugio a quienes vendrán. Si me divides, el reino deja de ser reino». ¿Qué institución simboliza?",
            "solucion": "REINO",
            "respuestasPosibles": [
              "reino",
              "el reino",
              "comunidad",
              "el reino unido"
            ],
            "pista": "No es una persona ni un edificio. Es la comunidad política que permanece aunque cambien sus gobernantes.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Recibir a Flynn y Eve",
              "ir": "decision_arbol",
              "gana": 5
            }
          ]
        }
      }
    },
    {
      "id": 5,
      "slug": "tempestad-de-prospero",
      "titulo": "Misión 5: La Tempestad de Próspero",
      "subtitulo": "Personajes que escapan de los libros, el Libro Ahogado y el último telón",
      "villano": "prospero",
      "artefacto": "baculo-de-prospero",
      "dificultad": 2,
      "disponibles": [
        "flynn",
        "eve",
        "jenkins",
        "cassandra",
        "stone",
        "ezekiel"
      ],
      "equipoPorDefecto": [
        "eve",
        "cassandra"
      ],
      "imagenFondo": "imagenes/escenarios/m5-tormenta.jpg",
      "introduccion": "Con la magia de vuelta en el mundo, la Biblioteca pierde cosas. Algunos personajes de ficción salen de sus libros: Próspero, el mago de La tempestad de Shakespeare, y su ayudante el profesor Moriarty. Próspero quiere recuperar su Libro Ahogado y reescribir el mundo a su gusto.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "capitulo": "Capítulo 1 · El libro ahogado",
          "titulo": "Estanterías vacías",
          "texto": "Jenkins revisa el inventario con la nariz arrugada: 'Faltan cosas. Y no las ha robado nadie: se han marchado solas'. En una sala de la Biblioteca, un libro de Shakespeare tiene páginas en blanco donde antes había un mago.",
          "imagen": "imagenes/escenarios/m5-libros.jpg",
          "opciones": [
            {
              "texto": "Leer las páginas que quedan con Jenkins",
              "ir": "pista_moriarty",
              "nec": "historia",
              "gana": 3,
              "confianza": {
                "jenkins": 5
              }
            },
            {
              "texto": "Rastrear el hueco mágico que han dejado",
              "ir": "pista_moriarty",
              "nec": "magia",
              "gana": 3
            },
            {
              "texto": "Preguntar quién leyó el libro por última vez",
              "ir": "pista_moriarty",
              "gana": 2
            }
          ]
        },
        "pista_moriarty": {
          "id": "pista_moriarty",
          "capitulo": "Capítulo 1 · El libro ahogado",
          "titulo": "Un caballero victoriano",
          "texto": "En la puerta del Anexo hay una tarjeta de visita: 'Profesor James Moriarty. Con mis respetos a la coronel Baird'. Eve aprieta la mandíbula. El villano de Sherlock Holmes ha salido de su libro, y no viene solo.",
          "imagen": "imagenes/escenarios/m5-moriarty.jpg",
          "opciones": [
            {
              "texto": "Analizar la tarjeta como lo haría Holmes",
              "ir": "puzle_tempestad",
              "nec": "arte",
              "gana": 3
            },
            {
              "texto": "Hackear las cámaras de la calle",
              "ir": "puzle_tempestad",
              "nec": "tecnologia",
              "gana": 3,
              "confianza": {
                "ezekiel": 4
              }
            },
            {
              "texto": "Seguir a Eve, que ya ha salido detrás de él",
              "ir": "puzle_tempestad",
              "confianza": {
                "eve": 5
              }
            }
          ]
        },
        "puzle_tempestad": {
          "id": "puzle_tempestad",
          "capitulo": "Capítulo 1 · El libro ahogado",
          "titulo": "La obra del mago",
          "texto": "Moriarty os deja una adivinanza antes de desaparecer: 'Mi señor es el duque de Milán y vive en una isla. ¿En qué obra?'",
          "imagen": "imagenes/escenarios/m5-moriarty.jpg",
          "opciones": [
            {
              "texto": "Ir tras Próspero",
              "ir": "piedras",
              "gana": 5
            }
          ],
          "puzle": {
            "dificultad": 1,
            "tipo": "test",
            "pregunta": "El libro de Próspero tiene una página arrancada. En el margen se lee: «duque de Milán, isla, Ariel, Calibán». ¿A qué obra pertenecen conjuntamente estos personajes?",
            "opciones": [
              "Hamlet",
              "La tempestad",
              "Macbeth",
              "Sueño de una noche de verano"
            ],
            "respuestaCorrecta": 1,
            "pista": "La isla y el mago que controla la tormenta forman el centro de la obra.",
            "explicacion": "Próspero, Ariel y Calibán son personajes de La tempestad, de William Shakespeare."
          }
        },
        "piedras": {
          "id": "piedras",
          "capitulo": "Capítulo 2 · Lo que hay bajo las piedras",
          "titulo": "Un agujero en el cementerio",
          "texto": "Mientras tanto, el Libro de los Recortes marca un agujero misterioso en un cementerio nativo americano. Abajo hay una cueva cubierta de marcas y algo que cambia de forma: puede parecerse a cualquiera de vosotros.",
          "imagen": "imagenes/escenarios/m5-cueva.jpg",
          "opciones": [
            {
              "texto": "Interpretar las marcas de la cueva",
              "ir": "cambiaformas",
              "nec": "historia",
              "gana": 4,
              "confianza": {
                "stone": 5
              }
            },
            {
              "texto": "Bajar con cuerdas y linternas",
              "ir": "cambiaformas",
              "gana": 2
            }
          ]
        },
        "cambiaformas": {
          "id": "cambiaformas",
          "capitulo": "Capítulo 2 · Lo que hay bajo las piedras",
          "titulo": "¿Quién es quién?",
          "texto": "En la oscuridad aparecen dos Stone. Los dos dicen ser el de verdad. Los dos se enfadan igual. Necesitas una pregunta que solo el auténtico sepa responder.",
          "imagen": "imagenes/escenarios/m5-cueva.jpg",
          "opciones": [
            {
              "texto": "Preguntar por la cúpula de Brunelleschi",
              "ir": "puzle_cambiaformas",
              "nec": "arte",
              "gana": 3,
              "confianza": {
                "stone": 8
              }
            },
            {
              "texto": "Preguntar algo que solo te contó a ti",
              "ir": "puzle_cambiaformas",
              "confianza": {
                "stone": 6
              }
            }
          ]
        },
        "puzle_cambiaformas": {
          "id": "puzle_cambiaformas",
          "capitulo": "Capítulo 2 · Lo que hay bajo las piedras",
          "titulo": "La respuesta del verdadero",
          "texto": "El Stone de la derecha contesta al instante: 'Florencia, sin cimbra, ladrillo en espiga'. El otro titubea y se le deforma la sonrisa. ¿Qué es lo único que el monstruo no puede copiar?",
          "imagen": "imagenes/escenarios/m5-cueva.jpg",
          "opciones": [
            {
              "texto": "Volver al Anexo con el monstruo encerrado",
              "ir": "infierno",
              "gana": 5
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El impostor reproduce el rostro, la voz, los gestos y hasta el recuerdo de una conversación. Pero el equipo detecta una contradicción: ante la misma elección, siempre repite la respuesta que oyó, aunque las circunstancias hayan cambiado. ¿Qué rasgo humano no ha conseguido reproducir?",
            "solucion": "CRITERIO",
            "respuestasPosibles": [
              "criterio",
              "el criterio",
              "juicio",
              "juicio propio"
            ],
            "pista": "No es un recuerdo ni una emoción concreta. Es la capacidad de valorar una situación nueva y decidir por cuenta propia.",
            "dificultad": 1
          }
        },
        "infierno": {
          "id": "infierno",
          "capitulo": "Capítulo 3 · El contrato infernal",
          "titulo": "Una firma con fuego",
          "texto": "Un abogado demasiado sonriente ofrece contratos que cumplen cualquier deseo. La letra pequeña siempre se cobra lo mismo. Uno de esos contratos lleva una firma que conoces.",
          "imagen": "imagenes/escenarios/m5-contrato.jpg",
          "opciones": [
            {
              "texto": "Buscar el resquicio legal en la letra pequeña",
              "ir": "puzle_contrato",
              "nec": "idiomas",
              "gana": 4
            },
            {
              "texto": "Arrancarle el contrato de las manos",
              "ir": "puzle_contrato",
              "coste": 1,
              "gana": 1,
              "confianza": {
                "eve": -2
              }
            }
          ]
        },
        "puzle_contrato": {
          "id": "puzle_contrato",
          "capitulo": "Capítulo 3 · El contrato infernal",
          "titulo": "La cláusula",
          "texto": "Cassandra encuentra la trampa: el contrato solo vale si quien lo firma lo hace por voluntad propia. ¿Cómo se llama esa palabra que lo anula todo?",
          "imagen": "imagenes/escenarios/m5-contrato.jpg",
          "opciones": [
            {
              "texto": "Romper el contrato",
              "ir": "salvacion",
              "gana": 5
            }
          ],
          "puzle": {
            "dificultad": 2,
            "tipo": "test",
            "pregunta": "El contrato de Próspero contiene una firma auténtica, pero el testigo declara que la persona firmó bajo amenaza de muerte. ¿Qué elemento jurídico esencial está viciado?",
            "opciones": [
              "La capacidad de leer el documento.",
              "El consentimiento libre.",
              "La tinta empleada.",
              "La fecha del calendario."
            ],
            "respuestaCorrecta": 1,
            "pista": "Una firma no basta si la voluntad fue obtenida mediante coacción.",
            "explicacion": "La amenaza grave puede viciar el consentimiento; una firma material no convierte la coacción en acuerdo libre."
          }
        },
        "salvacion": {
          "id": "salvacion",
          "capitulo": "Capítulo 4 · El punto de salvación",
          "titulo": "Atrapados en un juego",
          "texto": "Ezekiel despierta dentro de una simulación: cada vez que alguien del equipo cae, todo vuelve a empezar. Solo él recuerda las partidas anteriores. Por primera vez, el mejor ladrón del mundo no sabe cómo salir.",
          "imagen": "imagenes/escenarios/m5-videojuego.jpg",
          "opciones": [
            {
              "texto": "Confiar en lo que Ezekiel recuerda y seguir su plan",
              "ir": "telón",
              "confianza": {
                "ezekiel": 10
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Desmontar el código del juego",
              "ir": "telón",
              "nec": "tecnologia",
              "gana": 4,
              "confianza": {
                "ezekiel": 5
              }
            },
            {
              "texto": "Hacerlo a tu manera, aunque falles",
              "ir": "telón",
              "coste": 1,
              "gana": 1,
              "confianza": {
                "ezekiel": -4
              }
            }
          ]
        },
        "telón": {
          "id": "telón",
          "capitulo": "Capítulo 5 · El último telón",
          "titulo": "Un bosque en mitad de la ciudad",
          "texto": "Próspero ya tiene su Libro Ahogado y su báculo. Está convirtiendo Portland en la isla de su obra: los árboles rompen el asfalto y la tecnología deja de funcionar. Flynn y Eve se han marchado tras otra pista. El resto del equipo, contigo, tiene que pararle aquí.",
          "imagen": "imagenes/escenarios/m5-tormenta.jpg",
          "opciones": [
            {
              "texto": "Plantarle cara con un plan de Eve que dejó por escrito",
              "ir": "moriarty_duda",
              "nec": "tactica",
              "gana": 4,
              "confianza": {
                "eve": 5
              }
            },
            {
              "texto": "Avanzar entre las raíces con un mapa de la ciudad",
              "ir": "moriarty_duda",
              "nec": "arquitectura",
              "gana": 4
            },
            {
              "texto": "Cruzar el bosque a ciegas",
              "ir": "moriarty_duda",
              "coste": 1,
              "gana": 1
            }
          ]
        },
        "moriarty_duda": {
          "id": "moriarty_duda",
          "capitulo": "Capítulo 5 · El último telón",
          "titulo": "El villano que quiere su final",
          "texto": "Moriarty os intercepta. No ataca. 'Próspero quiere un mundo de personajes sin autor. Yo prefiero tener una historia que termine bien.' Ofrece ayudaros, a su manera.",
          "imagen": "imagenes/escenarios/m5-moriarty.jpg",
          "opciones": [
            {
              "texto": "Aceptar su ayuda, pero sin quitarle el ojo",
              "ir": "puzle_epílogo",
              "confianza": {
                "eve": -2
              },
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Rechazarle: no se negocia con Moriarty",
              "ir": "puzle_epílogo",
              "confianza": {
                "eve": 3
              }
            }
          ]
        },
        "puzle_epílogo": {
          "id": "puzle_epílogo",
          "capitulo": "Capítulo 5 · El último telón",
          "titulo": "El epílogo de Próspero",
          "texto": "Stone recuerda que la obra termina con Próspero pidiendo al público que le libere con sus aplausos. Si completáis su epílogo, el personaje tendrá que volver al papel. Falta la última palabra.",
          "imagen": "imagenes/escenarios/m5-final.jpg",
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m5",
              "gana": 2
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "En el epílogo, Próspero no pide que el público lo admire ni que tema su magia. Pide una acción que permita al actor abandonar el escenario y al personaje dejar de controlar la historia. ¿Qué solicita?",
            "solucion": "APLAUSO",
            "respuestasPosibles": [
              "aplauso",
              "los aplausos",
              "aplausos"
            ],
            "pista": "Es la respuesta del público al terminar una representación.",
            "dificultad": 1
          }
        },
        "decision_prospero": {
          "id": "decision_prospero",
          "capitulo": "Capítulo 5 · El último telón",
          "titulo": "El Trato de Moriarty",
          "texto": "Próspero se deshace en tinta y vuelve a su libro. El báculo cae al suelo, partido. Moriarty, sin autor que le escriba, os ofrece un trato: información sobre cualquier enemigo a cambio de 'un favor futuro'.",
          "imagen": "imagenes/escenarios/m5-moriarty.jpg",
          "opciones": [
            {
              "texto": "Rechazar el trato. Con los villanos de ficción no se firma nada",
              "ir": "victoria_prospero",
              "efectos": {
                "vinculo": 1
              },
              "confianza": {
                "eve": 6,
                "jenkins": 4
              }
            },
            {
              "texto": "Aceptarlo. Un favor futuro no puede ser para tanto",
              "ir": "victoria_prospero",
              "efectos": {
                "caos": 2
              },
              "confianza": {
                "eve": -8,
                "jenkins": -6
              }
            },
            {
              "texto": "Devolverlo con cortesía a su libro",
              "ir": "victoria_prospero",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "jenkins": 8,
                "stone": 4
              }
            }
          ],
          "decisionMoral": true
        },
        "victoria_prospero": {
          "id": "victoria_prospero",
          "capitulo": "Final de la temporada",
          "titulo": "Fin de la función",
          "texto": "Portland vuelve a ser una ciudad. Flynn y Eve regresan agotados y os encuentran comiendo pizza entre raíces. Jenkins guarda el báculo partido en la sección de artefactos peligrosos y suspira: 'Shakespeare siempre me dio dolor de cabeza'.",
          "imagen": "imagenes/escenarios/m5-final.jpg",
          "opciones": [],
          "fin": true,
          "artefactoObtenido": "baculo-de-prospero"
        },
        "archivo_oculto_m5": {
          "id": "archivo_oculto_m5",
          "titulo": "El Camerino de Próspero",
          "texto": "Los libros de escena están dispuestos en seis atriles. Una nota de dirección indica el orden de una representación: primero se alza el telón, después llega la tormenta, luego aparece el naufragio y finalmente se revela la isla. Los otros títulos son distracciones.",
          "imagen": "imagenes/escenarios/m5-final.jpg",
          "capitulo": "Capítulo 5 · El último telón",
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "isla",
              "prólogo",
              "tormenta",
              "epílogo",
              "naufragio",
              "telón"
            ],
            "patron": [
              "telón",
              "tormenta",
              "naufragio",
              "isla"
            ],
            "ayuda": "La acotación describe la puesta en escena, no el orden de lectura del libro: se abre el telón, estalla la tempestad, ocurre el naufragio y los supervivientes llegan a la isla."
          },
          "opciones": [
            {
              "texto": "Recomponer la secuencia teatral y detener la ilusión",
              "ir": "prueba_final_m5",
              "gana": 5
            }
          ]
        },
        "prueba_final_m5": {
          "id": "prueba_final_m5",
          "titulo": "La Última Acotación",
          "texto": "Próspero dejó una frase incompleta: «La magia más peligrosa no es la que cambia el mundo, sino la que impide aceptar que el acto ha terminado». El mecanismo pide aquello que debe hacer el mago para liberar a los demás.",
          "imagen": "imagenes/escenarios/m5-final.jpg",
          "capitulo": "Capítulo 5 · El último telón",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "Próspero puede conservar el báculo y seguir imponiendo su voluntad, o romper el ciclo que lo mantiene como dueño de todos. La última acotación dice: «El poder solo deja de ser una prisión cuando su dueño acepta no volver a usarlo para gobernar». ¿Qué acción resume el acto que libera a los demás?",
            "solucion": "RENUNCIAR",
            "respuestasPosibles": [
              "renunciar",
              "abandonarlo",
              "renunciar al poder"
            ],
            "pista": "No consiste en esconder el báculo ni delegar su uso. Consiste en dejar de reclamar ese poder.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Leer el epílogo en voz alta",
              "ir": "decision_prospero",
              "gana": 5
            }
          ]
        }
      }
    },
    {
      "id": 6,
      "slug": "dios-del-caos",
      "titulo": "Misión 6: El Dios del Caos",
      "subtitulo": "Apep, la D.O.S.A., Charlene en peligro y la Caja de Pandora",
      "villano": "apep",
      "artefacto": "caja-de-pandora",
      "dificultad": 2,
      "disponibles": [
        "flynn",
        "eve",
        "jenkins",
        "cassandra",
        "stone",
        "ezekiel"
      ],
      "equipoPorDefecto": [
        "flynn",
        "eve"
      ],
      "imagenFondo": "imagenes/escenarios/m6-egipto.jpg",
      "introduccion": "Apep, el dios egipcio del caos, ha despertado y quiere liberar el Mal Puro. Para obligar a Flynn a buscar lo que necesita, secuestra a Charlene. Mientras tanto, una agencia del gobierno, la D.O.S.A., investiga la magia sin saber que la Biblioteca existe… y culpa a los Bibliotecarios de todo.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "capitulo": "Capítulo 1 · El ascenso del caos",
          "titulo": "Un dios en el desierto",
          "texto": "En una excavación de Egipto, los arqueólogos enloquecen uno tras otro. Algo antiguo se ha despertado bajo la arena. Flynn llega pálido: 'Es Apep. La serpiente que intentaba devorar el sol cada noche'.",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "opciones": [
            {
              "texto": "Traducir los jeroglíficos de la tumba",
              "ir": "dosa",
              "nec": "idiomas",
              "gana": 3,
              "confianza": {
                "flynn": 5
              }
            },
            {
              "texto": "Leer las inscripciones mágicas de protección",
              "ir": "dosa",
              "nec": "arqueologia",
              "gana": 3
            },
            {
              "texto": "Sacar a los arqueólogos de allí antes que nada",
              "ir": "dosa",
              "confianza": {
                "eve": 5
              },
              "efectos": {
                "vinculo": 1
              }
            }
          ]
        },
        "dosa": {
          "id": "dosa",
          "capitulo": "Capítulo 1 · El ascenso del caos",
          "titulo": "La agencia",
          "texto": "Unos agentes con trajes oscuros os rodean al salir. Son de la D.O.S.A., Departamento de Seguridad Ocultista de los Estados Unidos. Su directora, la general Rockwell, cree que vosotros sois la amenaza.",
          "imagen": "imagenes/escenarios/m6-agencia.jpg",
          "opciones": [
            {
              "texto": "Negociar con Rockwell de militar a militar",
              "ir": "charlene",
              "nec": "liderazgo",
              "gana": 4,
              "confianza": {
                "eve": 6
              }
            },
            {
              "texto": "Escapar sin que os sigan",
              "ir": "charlene",
              "nec": "infiltracion",
              "gana": 3,
              "confianza": {
                "ezekiel": 4
              }
            },
            {
              "texto": "Contarles parte de la verdad",
              "ir": "charlene",
              "efectos": {
                "vinculo": 1
              }
            }
          ]
        },
        "charlene": {
          "id": "charlene",
          "capitulo": "Capítulo 1 · El ascenso del caos",
          "titulo": "Charlene desaparece",
          "texto": "En el Anexo solo queda una taza de café aún caliente y la agenda de Charlene abierta. Apep se la ha llevado. Flynn se queda inmóvil: Charlene lleva con él desde el primer día.",
          "imagen": "imagenes/escenarios/m6-anexo.jpg",
          "opciones": [
            {
              "texto": "Poner la mano en el hombro de Flynn",
              "ir": "puzle_apep",
              "confianza": {
                "flynn": 10
              }
            },
            {
              "texto": "Ponerte a buscar pistas sin perder un segundo",
              "ir": "puzle_apep",
              "nec": "arqueologia",
              "gana": 3
            },
            {
              "texto": "Revisar con Jenkins los archivos sobre Apep",
              "ir": "puzle_apep",
              "nec": "historia",
              "gana": 3,
              "confianza": {
                "jenkins": 4
              }
            }
          ]
        },
        "puzle_apep": {
          "id": "puzle_apep",
          "capitulo": "Capítulo 1 · El ascenso del caos",
          "titulo": "La serpiente de la noche",
          "texto": "Jenkins abre un papiro: 'Cada noche, el dios del sol cruzaba el inframundo en su barca y Apep intentaba devorarlo. ¿Qué dios lo derrotaba una y otra vez?'",
          "imagen": "imagenes/escenarios/m6-egipto.jpg",
          "opciones": [
            {
              "texto": "Seguir el rastro de Apep",
              "ir": "colmillos",
              "gana": 5
            }
          ],
          "puzle": {
            "dificultad": 1,
            "tipo": "test",
            "pregunta": "El papiro muestra a Apep atacando la barca solar durante el viaje nocturno. ¿Qué dios conduce la barca y representa al sol?",
            "opciones": [
              "Ra",
              "Anubis",
              "Osiris",
              "Thot"
            ],
            "respuestaCorrecta": 0,
            "pista": "Su nombre se asocia al disco solar y aparece representado con frecuencia con cabeza de halcón.",
            "explicacion": "Ra atraviesa el inframundo en la barca solar y se enfrenta a Apep."
          }
        },
        "colmillos": {
          "id": "colmillos",
          "capitulo": "Capítulo 2 · Los colmillos de la muerte",
          "titulo": "Un viejo conocido",
          "texto": "Las cenizas de un vampiro que Flynn quemó hace años empiezan a moverse. El caos de Apep despierta lo que debería seguir dormido. Drácula vuelve a buscar a quien le venció.",
          "imagen": "imagenes/escenarios/m3-cripta.jpg",
          "opciones": [
            {
              "texto": "Preparar con Jenkins un remedio contra vampiros",
              "ir": "puzle_vampiro",
              "nec": "alquimia",
              "gana": 4,
              "confianza": {
                "jenkins": 5
              }
            },
            {
              "texto": "Cubrir a Flynn, que es su objetivo",
              "ir": "puzle_vampiro",
              "nec": "combate",
              "gana": 3,
              "confianza": {
                "flynn": 6
              }
            },
            {
              "texto": "Tapiar las ventanas y esperar al amanecer",
              "ir": "puzle_vampiro",
              "gana": 2
            }
          ]
        },
        "puzle_vampiro": {
          "id": "puzle_vampiro",
          "capitulo": "Capítulo 2 · Los colmillos de la muerte",
          "titulo": "Lo que temen",
          "texto": "Drácula se detiene en el umbral de la cripta. No puede pasar. Flynn sonríe con cansancio: '¿Qué necesitan los vampiros para entrar en una casa?'",
          "imagen": "imagenes/escenarios/m3-nueva-orleans.jpg",
          "opciones": [
            {
              "texto": "Cerrar la cripta para siempre",
              "ir": "profecia",
              "gana": 5
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El registro de la casa tiene tres entradas: una puerta abierta por su dueño, una ventana rota desde fuera y un umbral cruzado después de que la habitante pronunciara una invitación. Según la regla folclórica que protege el hogar, ¿qué condición permite al vampiro entrar sin romper el umbral?",
            "solucion": "INVITACION",
            "respuestasPosibles": [
              "invitacion",
              "invitación",
              "una invitacion",
              "una invitación",
              "permiso"
            ],
            "pista": "No es una llave física: debe concederla voluntariamente alguien que tenga derecho a recibirlo en la casa.",
            "dificultad": 1
          }
        },
        "profecia": {
          "id": "profecia",
          "capitulo": "Capítulo 3 · La profecía",
          "titulo": "Lo que dice el oráculo",
          "texto": "Una profecía circula entre los agentes de la D.O.S.A.: uno de los Bibliotecarios traicionará a los demás. Las miradas se cruzan. Apep se alimenta exactamente de esto.",
          "imagen": "imagenes/escenarios/m6-agencia.jpg",
          "opciones": [
            {
              "texto": "Decirlo en voz alta: 'No vamos a dejar que nos separe'",
              "ir": "triangulo",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "cassandra": 4,
                "stone": 4,
                "ezekiel": 4
              }
            },
            {
              "texto": "Vigilar en secreto a tus compañeros",
              "ir": "triangulo",
              "efectos": {
                "caos": 1
              },
              "confianza": {
                "cassandra": -5,
                "stone": -5,
                "ezekiel": -5
              }
            },
            {
              "texto": "Buscar el origen de la profecía",
              "ir": "triangulo",
              "nec": "intuicion",
              "gana": 3
            }
          ]
        },
        "triangulo": {
          "id": "triangulo",
          "capitulo": "Capítulo 4 · El juicio del triángulo",
          "titulo": "Mar adentro",
          "texto": "Barcos y aviones desaparecen en un triángulo de mar. La D.O.S.A. quiere respuestas y os obliga a ir con ellos. Allí, la brújula gira sin parar y el horizonte se dobla.",
          "imagen": "imagenes/escenarios/m6-mar.jpg",
          "opciones": [
            {
              "texto": "Medir la distorsión con Cassandra",
              "ir": "puzle_triangulo",
              "nec": "geometria",
              "gana": 4,
              "confianza": {
                "cassandra": 5
              }
            },
            {
              "texto": "Fijar el rumbo por las estrellas",
              "ir": "puzle_triangulo",
              "gana": 2
            }
          ]
        },
        "puzle_triangulo": {
          "id": "puzle_triangulo",
          "capitulo": "Capítulo 4 · El juicio del triángulo",
          "titulo": "Tres vértices",
          "texto": "Cassandra dibuja en el aire tres puntos de luz. 'Si cerramos el triángulo en el orden correcto, la puerta se cierra. Miami, Bermudas, Puerto Rico. Igual que en los mapas.'",
          "imagen": "imagenes/escenarios/m6-mar.jpg",
          "opciones": [
            {
              "texto": "Volver a tierra firme con la D.O.S.A.",
              "ir": "pandora",
              "gana": 5,
              "confianza": {
                "cassandra": 4
              }
            }
          ],
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "Cuba",
              "Puerto Rico",
              "Bermudas",
              "Miami",
              "Bahamas"
            ],
            "patron": [
              "Miami",
              "Bermudas",
              "Puerto Rico"
            ],
            "ayuda": "El mapa marca el vértice occidental en Florida, el septentrional en el archipiélago de las Bermudas y el oriental en Puerto Rico. Cuba y Bahamas no forman parte del triángulo señalado."
          }
        },
        "pandora": {
          "id": "pandora",
          "capitulo": "Capítulo 5 · La ira del caos",
          "titulo": "La caja",
          "texto": "Apep por fin muestra lo que quería: la Caja de Pandora, donde duerme el Mal Puro. Tiene a Charlene a su lado, atada con cadenas de sombra. Rockwell y sus agentes llegan a la vez que vosotros. Por primera vez, la D.O.S.A. ve la magia de verdad.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "opciones": [
            {
              "texto": "Pedir a Rockwell que trabaje con vosotros",
              "ir": "rescate",
              "nec": "liderazgo",
              "gana": 4,
              "efectos": {
                "vinculo": 1
              }
            },
            {
              "texto": "Ir directo a liberar a Charlene",
              "ir": "rescate",
              "nec": "robo",
              "gana": 4,
              "confianza": {
                "ezekiel": 5
              }
            },
            {
              "texto": "Lanzarte contra Apep sin plan",
              "ir": "rescate",
              "coste": 2,
              "gana": 1,
              "confianza": {
                "eve": -5
              }
            }
          ]
        },
        "rescate": {
          "id": "rescate",
          "capitulo": "Capítulo 5 · La ira del caos",
          "titulo": "Charlene",
          "texto": "Charlene está libre y furiosa: 'Treinta años en la Biblioteca y es la primera vez que me secuestran. Que conste en acta'. Pero Apep ya tiene las manos sobre la tapa de la caja.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "opciones": [
            {
              "texto": "Encerrarle con el conjuro del papiro",
              "ir": "puzle_caja",
              "gana": 3
            }
          ]
        },
        "puzle_caja": {
          "id": "puzle_caja",
          "capitulo": "Capítulo 5 · La ira del caos",
          "titulo": "Lo que queda en la caja",
          "texto": "Flynn recuerda el mito: cuando Pandora abrió la caja, todos los males escaparon, pero quedó una cosa dentro. Esa cosa es la que puede encerrar a Apep.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m6",
              "gana": 2
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El mecanismo representa el relato de Pandora, pero pregunta por una distinción: los males abandonan el recipiente; una fuerza permanece dentro para impedir que el mundo quede condenado únicamente a ellos. ¿Qué fuerza es?",
            "solucion": "ESPERANZA",
            "respuestasPosibles": [
              "esperanza",
              "la esperanza"
            ],
            "pista": "No es un mal ni un objeto: es la expectativa de que todavía puede ocurrir algo mejor.",
            "dificultad": 1
          }
        },
        "decision_apep": {
          "id": "decision_apep",
          "capitulo": "Capítulo 5 · La ira del caos",
          "titulo": "La Voz de la Caja",
          "texto": "La Caja de Pandora está casi cerrada. Desde dentro, Apep susurra tu nombre y promete enseñarte el futuro. Solo tienes que escuchar un segundo.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "opciones": [
            {
              "texto": "Cerrarla de golpe sin escuchar",
              "ir": "victoria_apep",
              "efectos": {
                "vinculo": 1
              },
              "confianza": {
                "flynn": 5
              }
            },
            {
              "texto": "Escuchar un segundo. Solo uno",
              "ir": "victoria_apep",
              "efectos": {
                "caos": 3
              },
              "confianza": {
                "flynn": -6,
                "eve": -6,
                "jenkins": -6
              }
            },
            {
              "texto": "Contárselo al equipo y cerrarla todos juntos",
              "ir": "victoria_apep",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "flynn": 6,
                "eve": 6,
                "cassandra": 6,
                "stone": 6,
                "ezekiel": 6
              }
            }
          ],
          "decisionMoral": true
        },
        "victoria_apep": {
          "id": "victoria_apep",
          "capitulo": "Final de la temporada",
          "titulo": "Una alianza incómoda",
          "texto": "La caja se cierra con un sonido de mil puertas. Apep ha desaparecido. Rockwell os mira largo rato y luego guarda su pistola: 'Supongo que tendremos que hablar más a menudo'. La D.O.S.A. ya no es vuestra enemiga. Del todo.",
          "imagen": "imagenes/escenarios/m6-anexo.jpg",
          "opciones": [],
          "fin": true,
          "artefactoObtenido": "caja-de-pandora"
        },
        "archivo_oculto_m6": {
          "id": "archivo_oculto_m6",
          "titulo": "La Balanza del Inframundo",
          "texto": "Cuatro discos representan el viaje nocturno de Ra. El texto del templo describe el recorrido: ocaso, descenso, combate en la oscuridad y amanecer. Los discos de mediodía y eclipse no pertenecen a este ciclo.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "capitulo": "Capítulo 5 · La ira del caos",
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "amanecer",
              "combate",
              "mediodía",
              "ocaso",
              "eclipse",
              "descenso"
            ],
            "patron": [
              "ocaso",
              "descenso",
              "combate",
              "amanecer"
            ],
            "ayuda": "Reconstruye el viaje nocturno de la barca: desaparece el sol, entra en el inframundo, se enfrenta a la serpiente y emerge de nuevo al alba."
          },
          "opciones": [
            {
              "texto": "Ajustar el ciclo solar y sellar la cámara",
              "ir": "prueba_final_m6",
              "gana": 5
            }
          ]
        },
        "prueba_final_m6": {
          "id": "prueba_final_m6",
          "titulo": "El Nombre que Apep No Puede Devorar",
          "texto": "En la cámara final, el muro muestra una serpiente rodeando un disco solar. La inscripción dice: «No vence quien destruye la oscuridad, sino quien consigue que la luz vuelva a levantarse».",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "capitulo": "Capítulo 5 · La ira del caos",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "¿Qué llega cada mañana cuando Ra vence a Apep y la barca del sol sale del inframundo?",
            "solucion": "AMANECER",
            "respuestasPosibles": [
              "amanecer"
            ],
            "pista": "Piensa en la última frase de la escena: la respuesta aparece en ella con otras palabras.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Cerrar la caja con Apep dentro",
              "ir": "decision_apep",
              "gana": 5
            }
          ]
        }
      }
    },
    {
      "id": 7,
      "slug": "el-vinculo",
      "titulo": "Misión 7: El Vínculo",
      "subtitulo": "Las piedras de Alejandría, el juicio del uno y Nicole Noone",
      "villano": "nicole-inmortal",
      "artefacto": "vinculo",
      "dificultad": 2,
      "disponibles": [
        "flynn",
        "eve",
        "jenkins",
        "cassandra",
        "stone",
        "ezekiel"
      ],
      "equipoPorDefecto": [
        "flynn",
        "eve"
      ],
      "imagenFondo": "imagenes/escenarios/m7-biblioteca.jpg",
      "introduccion": "La Biblioteca necesita atarse para siempre a la realidad: una Guardiana y un Bibliotecario deben unirse a ella y volverse inmortales. Nicole Noone, la primera Guardiana de Flynn, lleva cinco siglos viva y tiene su propio plan.",
      "escenas": {
        "inicio": {
          "id": "inicio",
          "capitulo": "Capítulo 1 · El oscuro secreto",
          "titulo": "Las cuatro piedras angulares",
          "texto": "Aparece un mapa con las cuatro piedras angulares de la Biblioteca de Alejandría. Quien las reúna podrá destruir la Biblioteca. Y alguien más las busca. Jenkins palidece: 'La Biblioteca necesita atarse a la realidad, o un día dejará de existir'.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Descifrar el mapa de Alejandría",
              "ir": "puzle_alejandria",
              "nec": "arqueologia",
              "gana": 3,
              "confianza": {
                "flynn": 4
              }
            },
            {
              "texto": "Leer la geometría de las piedras",
              "ir": "puzle_alejandria",
              "nec": "geometria",
              "gana": 3,
              "confianza": {
                "cassandra": 4
              }
            },
            {
              "texto": "Pedirle a Jenkins toda la verdad",
              "ir": "puzle_alejandria",
              "confianza": {
                "jenkins": 6
              }
            }
          ]
        },
        "puzle_alejandria": {
          "id": "puzle_alejandria",
          "capitulo": "Capítulo 1 · El oscuro secreto",
          "titulo": "El faro",
          "texto": "Las piedras forman un dibujo que Stone reconoce: 'Es la silueta de una de las siete maravillas, la que guiaba los barcos hasta Alejandría'.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Recuperar las piedras antes que nadie",
              "ir": "fortuna",
              "gana": 5
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "La silueta tiene una torre cuadrada, una torre octogonal y una linterna circular. Su fuego no guiaba a los viajeros por tierra, sino a los barcos que buscaban el puerto de la ciudad fundada por Alejandro. ¿Qué monumento es?",
            "solucion": "FARO",
            "respuestasPosibles": [
              "faro",
              "faro de alejandria",
              "el faro de alejandria"
            ],
            "pista": "Es la gran estructura luminosa levantada en la isla de Faros.",
            "dificultad": 1
          }
        },
        "fortuna": {
          "id": "fortuna",
          "capitulo": "Capítulo 2 · El robo de la fortuna",
          "titulo": "La suerte de los demás",
          "texto": "En un casino, la gente gana sin parar mientras en la calle todo el mundo sufre accidentes absurdos. El dueño tiene un artefacto que roba la suerte. Ezekiel se frota las manos: 'Por fin un caso a mi nivel'.",
          "imagen": "imagenes/escenarios/m7-casino.jpg",
          "opciones": [
            {
              "texto": "Que Ezekiel haga trampas a quien hace trampas",
              "ir": "pantalla",
              "nec": "robo",
              "gana": 4,
              "confianza": {
                "ezekiel": 8
              }
            },
            {
              "texto": "Calcular las probabilidades imposibles",
              "ir": "pantalla",
              "nec": "calculo",
              "gana": 4
            },
            {
              "texto": "Apostar todo a una carta y rezar",
              "ir": "pantalla",
              "coste": 1,
              "gana": 1
            }
          ]
        },
        "pantalla": {
          "id": "pantalla",
          "capitulo": "Capítulo 3 · La pantalla de plata",
          "titulo": "En blanco y negro",
          "texto": "Flynn y Eve quedan atrapados dentro de una película de cine negro, la favorita de Eve. Desde fuera, veis la pantalla parpadear y la película cambiar de guion.",
          "imagen": "imagenes/escenarios/m7-cine.jpg",
          "opciones": [
            {
              "texto": "Reparar el proyector para sacarles",
              "ir": "puzle_noir",
              "nec": "tecnologia",
              "gana": 4
            },
            {
              "texto": "Seguir la trama para ver dónde se ha roto",
              "ir": "puzle_noir",
              "gana": 2
            }
          ]
        },
        "puzle_noir": {
          "id": "puzle_noir",
          "capitulo": "Capítulo 3 · La pantalla de plata",
          "titulo": "El final de la película",
          "texto": "La película solo terminará si llega a su última palabra. En el cine clásico, siempre aparece en grande al acabar.",
          "imagen": "imagenes/escenarios/m7-cine.jpg",
          "opciones": [
            {
              "texto": "Recibir a Flynn y Eve de vuelta",
              "ir": "tumbas",
              "gana": 5,
              "confianza": {
                "eve": 4
              }
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "Completa la palabra escondida.",
            "solucion": "END",
            "respuestasPosibles": [
              "end"
            ],
            "pista": "Piensa en la última frase de la escena: la respuesta aparece en ella con otras palabras.",
            "dificultad": 1
          }
        },
        "tumbas": {
          "id": "tumbas",
          "capitulo": "Capítulo 4 · Las tumbas del tiempo",
          "titulo": "Nicole Noone",
          "texto": "Eve va tras Nicole Noone, la primera Guardiana de Flynn. Nicole lleva cinco siglos viva y odia a la Biblioteca por haberla dejado atrás. Juntas recuperan un artefacto peligroso antes que unos ladrones de tumbas rusos. Eve vuelve preocupada: 'No está loca. Está herida'.",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "opciones": [
            {
              "texto": "Escuchar a Eve sin juzgar a Nicole",
              "ir": "bosque",
              "confianza": {
                "eve": 8
              },
              "efectos": {
                "compasion": true
              }
            },
            {
              "texto": "Recordarle a Eve que Nicole es peligrosa",
              "ir": "bosque",
              "confianza": {
                "eve": -3
              },
              "efectos": {
                "firmeza": true
              }
            }
          ]
        },
        "bosque": {
          "id": "bosque",
          "capitulo": "Capítulo 5 · El bosque desencantado",
          "titulo": "Campamento de equipo",
          "texto": "El equipo está roto: discusiones, puertas que se cierran, nadie se escucha. Eve os lleva a un campamento de convivencia al borde de un bosque donde la gente desaparece. El bosque se alimenta de las peleas.",
          "imagen": "imagenes/escenarios/m4-arbol.jpg",
          "opciones": [
            {
              "texto": "Pedir perdón primero, aunque no tengas la culpa",
              "ir": "puzle_bosque",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "cassandra": 5,
                "stone": 5,
                "ezekiel": 5
              }
            },
            {
              "texto": "Organizar a todos con un plan claro",
              "ir": "puzle_bosque",
              "nec": "liderazgo",
              "gana": 3,
              "confianza": {
                "eve": 5
              }
            },
            {
              "texto": "Irte por tu cuenta a explorar",
              "ir": "puzle_bosque",
              "coste": 1,
              "efectos": {
                "caos": 1
              }
            }
          ]
        },
        "puzle_bosque": {
          "id": "puzle_bosque",
          "capitulo": "Capítulo 5 · El bosque desencantado",
          "titulo": "Lo que el bosque no soporta",
          "texto": "En un claro, un tronco tiene grabada una pregunta: '¿Qué es lo que más pesa y menos ocupa?'",
          "imagen": "imagenes/escenarios/m4-arbol.jpg",
          "opciones": [
            {
              "texto": "Volver juntos al Anexo",
              "ir": "campanas",
              "gana": 5,
              "efectos": {
                "vinculo": 1
              }
            }
          ],
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El tronco tiene cuatro marcas: una boca cerrada, un oído, una llave y una balanza. El texto dice: «Puedo destruir una alianza si me revelas, pero mientras me guardas no peso nada en tus manos. Cuanto más me compartes, menos soy». ¿Qué concepto representa?",
            "solucion": "SECRETO",
            "respuestasPosibles": [
              "secreto",
              "un secreto",
              "los secretos"
            ],
            "pista": "Es una información que se mantiene fuera del conocimiento de los demás.",
            "dificultad": 1
          }
        },
        "campanas": {
          "id": "campanas",
          "capitulo": "Capítulo 6 · El juicio del uno",
          "titulo": "Las campanas de la Biblioteca",
          "texto": "Las campanas de la Biblioteca suenan sin parar: la ceremonia de anclaje debe hacerse ya, o la Biblioteca se soltará de la realidad. Solo una Guardiana y un Bibliotecario pueden unirse a ella. Para siempre.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "opciones": [
            {
              "texto": "Leer con Cassandra el Ritual del Uno",
              "ir": "juicio_uno",
              "nec": "sinestesia",
              "gana": 3
            },
            {
              "texto": "Preguntar qué significa 'para siempre'",
              "ir": "juicio_uno",
              "confianza": {
                "jenkins": 5
              }
            }
          ]
        },
        "juicio_uno": {
          "id": "juicio_uno",
          "capitulo": "Capítulo 6 · El juicio del uno",
          "titulo": "Uno solo",
          "texto": "La Biblioteca decreta un combate: solo quedará un Bibliotecario. Tiene a Jenkins prisionero. Cassandra, Stone y Ezekiel olvidan quiénes son y se ven como enemigos. Eve grita sus nombres en vano. Tú les conoces bien.",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "opciones": [
            {
              "texto": "Decirle a cada uno lo que significa para ti",
              "ir": "eco_memoria",
              "efectos": {
                "vinculo": 2
              },
              "confianza": {
                "cassandra": 8,
                "stone": 8,
                "ezekiel": 8
              }
            },
            {
              "texto": "Quitarles las armas antes de que se hagan daño",
              "ir": "eco_memoria",
              "nec": "combate",
              "gana": 3,
              "confianza": {
                "eve": 5
              }
            },
            {
              "texto": "Pulsar tú el botón dorado para acabar con esto",
              "ir": "eco_memoria",
              "efectos": {
                "caos": 2
              },
              "confianza": {
                "cassandra": -6,
                "stone": -6,
                "ezekiel": -6
              }
            }
          ]
        },
        "eco_memoria": {
          "id": "eco_memoria",
          "capitulo": "Capítulo 7 · Los ecos de la memoria",
          "titulo": "Un mundo sin Biblioteca",
          "texto": "Los Bibliotecarios dimiten indignados. La Biblioteca se desvanece y el mundo cambia: nadie recuerda la magia, nadie os recuerda. Solo Eve, y tú, sabéis lo que falta. Nicole lo tenía todo planeado.",
          "imagen": "imagenes/escenarios/m7-anexo.jpg",
          "opciones": [
            {
              "texto": "Buscar a cada Bibliotecario y recordarle quién es",
              "ir": "encuentro_nicole",
              "efectos": {
                "vinculo": 1
              },
              "confianza": {
                "eve": 6
              }
            },
            {
              "texto": "Ir directamente a por Nicole",
              "ir": "encuentro_nicole",
              "confianza": {
                "eve": 2
              }
            }
          ]
        },
        "encuentro_nicole": {
          "id": "encuentro_nicole",
          "titulo": "El Juicio de Nicole Noone",
          "texto": "Nicole aparece entre la niebla del tiempo. No es una villana vulgar: está herida por cinco siglos de olvido. 'Yo también protegí al Bibliotecario. Yo también lo di todo. Y la Biblioteca me dejó atrás.' Os mira uno a uno, esperando una respuesta.",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "opciones": [
            {
              "texto": "Escuchar su historia y reconocer su dolor: 'Nadie debería quedarse sola tanto tiempo'",
              "ir": "puzle_juicio",
              "efectos": {
                "compasion": true,
                "vinculo": 1
              }
            },
            {
              "texto": "Plantarle cara: 'Tu dolor no te da derecho a destruir la Biblioteca'",
              "ir": "puzle_juicio",
              "efectos": {
                "firmeza": true
              }
            }
          ],
          "capitulo": "La última crónica"
        },
        "puzle_juicio": {
          "id": "puzle_juicio",
          "titulo": "El Juramento de la Biblioteca",
          "texto": "Nicole alza la mano y los hilos del Telar se detienen. 'Demostradme que sabéis lo que sois. ¿Para qué existe la Biblioteca?'",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "puzle": {
            "dificultad": 2,
            "tipo": "test",
            "pregunta": "El Telar proyecta cuatro posibles juramentos. El correcto debe proteger a las personas del daño de la magia, pero también impedir que el miedo humano destruya todo lo mágico. ¿Cuál expresa el equilibrio de la Biblioteca?",
            "opciones": [
              "Proteger al mundo de la magia y proteger a la magia del mundo.",
              "Eliminar toda magia para evitar cualquier riesgo.",
              "Guardar todos los artefactos para que nadie pueda usarlos.",
              "Permitir que cada Bibliotecario decida qué mundo merece sobrevivir."
            ],
            "respuestaCorrecta": 0,
            "pista": "La frase tiene dos mitades simétricas: mundo frente a magia, y magia frente al mundo.",
            "explicacion": "La misión de la Biblioteca es proteger al mundo de la magia y proteger a la magia del mundo."
          },
          "opciones": [
            {
              "texto": "La cámara revela un segundo nivel de seguridad. Examinar las inscripciones antes de continuar.",
              "ir": "archivo_oculto_m7",
              "gana": 2
            }
          ],
          "capitulo": "La última crónica"
        },
        "ceremonia_vinculo": {
          "id": "ceremonia_vinculo",
          "titulo": "El Último Hilo",
          "texto": "En el corazón del Telar, los hilos de luz se deshacen uno a uno. Flynn y Eve unen sus manos sobre el pedestal, pero el Vínculo no se cierra: la Biblioteca pide algo más. Nicole observa en silencio. Todo lo que habéis hecho hasta aquí pesa ahora en la balanza.",
          "imagen": "imagenes/escenarios/m7-anexo.jpg",
          "cuentaAtras": {
            "segundos": 120,
            "ir": "final_flynn",
            "aviso": "El Telar se deshace. Tienes dos minutos para decidir. Si nadie elige, Flynn lo sostendrá él solo."
          },
          "caosMaximo": 8,
          "escenaCaos": "final_caos",
          "opciones": [
            {
              "texto": "Unir a todo el equipo en el Vínculo, como la familia que sois",
              "req": {
                "vinculo": 7
              },
              "ir": "final_feliz"
            },
            {
              "texto": "Tender la mano a Nicole y ofrecerle un lugar en la Biblioteca",
              "req": {
                "compasion": true,
                "vinculo": 5
              },
              "ir": "final_nicole"
            },
            {
              "texto": "Dejar que Flynn sostenga el Telar él solo",
              "ir": "final_flynn"
            },
            {
              "texto": "Ocupar tú el lugar de Flynn en el corazón del Telar",
              "ir": "final_oc"
            },
            {
              "texto": "Aceptar el precio de la Biblioteca: alguien debe despedirse",
              "ir": "final_despedida"
            }
          ],
          "capitulo": "La última crónica"
        },
        "final_feliz": {
          "id": "final_feliz",
          "titulo": "La Biblioteca Sigue Abierta",
          "texto": "Una mano tras otra se posan sobre el pedestal: Flynn, Eve, Jenkins, Cassandra, Stone, Ezekiel y tú. El Vínculo no pide un sacrificio, pide un equipo, y lo encuentra. Las puertas de la Biblioteca y del Anexo se sincronizan para siempre. A la mañana siguiente, el Libro de los Recortes se abre solo con una nueva noticia imposible. Jenkins suspira, Flynn grita '¡Oh! ¡Oh! ¡Esto es increíble!' y vosotros ya estáis cogiendo las chaquetas. El trabajo nunca termina. Y es perfecto.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "feliz",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "final_nicole": {
          "id": "final_nicole",
          "titulo": "La Guardiana Perdida",
          "texto": "Le tiendes la mano a Nicole. Durante un segundo eterno no se mueve. Después, con cinco siglos de cansancio, la coge. El Telar brilla como nunca: la Biblioteca no pedía un sacrificio, pedía que nadie más se quedara atrás. Nicole llora por primera vez en quinientos años. Flynn la abraza sin decir nada. Desde ese día, el Anexo tiene dos Guardianas, y Eve finge que le molesta.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "nicole",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "final_flynn": {
          "id": "final_flynn",
          "titulo": "El Último Bibliotecario",
          "texto": "Flynn te mira, sonríe como el primer día en la Biblioteca y suelta tu mano. 'Te quiero más que al aprendizaje en sí… y eso, para mí, es decirlo todo', le susurra a Eve. Sostiene el Telar él solo hasta que la luz se lo lleva. El Vínculo se cierra. La Biblioteca queda en silencio y, por primera vez en siglos, necesita un nuevo Bibliotecario. Sobre el pedestal aparece una carta en blanco esperando un nombre.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "opciones": [
            {
              "texto": "La Biblioteca elige a Cassandra",
              "ir": "sucesor_cassandra"
            },
            {
              "texto": "La Biblioteca elige a Jacob Stone",
              "ir": "sucesor_stone"
            },
            {
              "texto": "La Biblioteca elige a Ezekiel Jones",
              "ir": "sucesor_ezekiel"
            },
            {
              "texto": "La Biblioteca te elige a ti, {nombre}",
              "ir": "sucesor_oc"
            }
          ],
          "capitulo": "La última crónica"
        },
        "sucesor_cassandra": {
          "id": "sucesor_cassandra",
          "titulo": "La Bibliotecaria de los Números",
          "texto": "La carta se llena de colores que solo Cassandra puede ver. Acepta el puesto con lágrimas y una ecuación en la cabeza: la de cómo seguir sin Flynn. Eve se queda a su lado como Guardiana. Cada noche, Cassandra deja un libro abierto en el escritorio de Flynn, por si acaso.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "fin": true,
          "final": "flynn",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "sucesor_stone": {
          "id": "sucesor_stone",
          "titulo": "El Bibliotecario de Oklahoma",
          "texto": "Jacob Stone mira la carta mucho tiempo antes de firmarla. 'Él lo habría hecho mejor', dice. Eve le contesta que por eso mismo tiene que hacerlo bien. Stone cuelga el sombrero de Flynn en la entrada de la Biblioteca y nunca deja que nadie lo toque.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "fin": true,
          "final": "flynn",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "sucesor_ezekiel": {
          "id": "sucesor_ezekiel",
          "titulo": "El Bibliotecario Ladrón",
          "texto": "Ezekiel Jones, que juró que nunca le pasaba nada, firma la carta con la mano temblando. Por primera vez no presume. Esa noche roba la única cosa que se permite llevarse de la Biblioteca: las gafas de Flynn. Las lleva siempre en el bolsillo de la chaqueta.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "fin": true,
          "final": "flynn",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "sucesor_oc": {
          "id": "sucesor_oc",
          "titulo": "[El Nuevo Bibliotecario|La Nueva Bibliotecaria]",
          "texto": "Tu nombre, {nombre}, aparece escrito en la carta con la letra apresurada de Flynn, como si lo hubiera dejado preparado. Judson te habla desde un espejo: 'Él sabía que estarías aquí'. Aceptas. La Biblioteca se ilumina de nuevo, y tú sigues adelante con su historia, como él habría querido.",
          "imagen": "imagenes/escenarios/m7-biblioteca.jpg",
          "fin": true,
          "final": "flynn",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "final_oc": {
          "id": "final_oc",
          "titulo": "Una Página que se Cierra",
          "texto": "Te colocas en el corazón del Telar antes de que Flynn pueda impedirlo. La luz te atraviesa y lo sientes todo: cada misión, cada acertijo, cada risa en el Anexo. El Vínculo se cierra y la Biblioteca se salva. Tú no vuelves. Jenkins escribe tu nombre en el registro de los Bibliotecarios con su mejor caligrafía, y Flynn se niega a que nadie más ocupe tu silla.",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "fin": true,
          "final": "oc",
          "capitulo": "Final"
        },
        "final_despedida": {
          "id": "final_despedida",
          "titulo": "El Precio de la Biblioteca",
          "texto": "La voz de la Biblioteca suena por primera vez, como un eco entre estanterías infinitas: 'Para que la magia permanezca en este mundo, alguien debe dejarlo. No morirá: vivirá en otro mundo, lejos de vosotros, para siempre'. Todos se miran. Nadie quiere elegir.",
          "imagen": "imagenes/escenarios/m7-anexo.jpg",
          "opciones": [
            {
              "texto": "Ofrecerte tú: te despides de este mundo",
              "ir": "despedida_oc"
            },
            {
              "texto": "Cassandra da un paso al frente",
              "ir": "despedida_cassandra"
            },
            {
              "texto": "Jacob Stone da un paso al frente",
              "ir": "despedida_stone"
            },
            {
              "texto": "Ezekiel Jones da un paso al frente",
              "ir": "despedida_ezekiel"
            },
            {
              "texto": "Jenkins da un paso al frente",
              "ir": "despedida_jenkins"
            }
          ],
          "capitulo": "La última crónica"
        },
        "despedida_oc": {
          "id": "despedida_oc",
          "titulo": "Más Allá de la Última Estantería",
          "texto": "Abrazas a cada uno. Flynn no encuentra palabras, por una vez. Cruzas la última puerta de la Biblioteca hacia un mundo donde la magia es el aire que se respira. A veces, en el Anexo, el Libro de los Recortes muestra una noticia imposible firmada con tu inicial. Es tu forma de decir que sigues ahí.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "despedida",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "despedida_cassandra": {
          "id": "despedida_cassandra",
          "titulo": "Más Allá de la Última Estantería",
          "texto": "Cassandra sonríe: 'Siempre quise ver un mundo donde los números cantan de verdad'. Se despide de todos con un abrazo largo y cruza la puerta. Desde entonces, cuando Stone resuelve un problema imposible, jura que oye una risa entre los números.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "despedida",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "despedida_stone": {
          "id": "despedida_stone",
          "titulo": "Más Allá de la Última Estantería",
          "texto": "Jacob Stone se ajusta la chaqueta: 'Siempre quise ver arquitectura que nadie ha dibujado'. Da la mano a Flynn, abraza a Eve y cruza. El Anexo se queda más callado sin sus discusiones sobre el gótico, y nadie se atreve a sentarse en su sillón.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "despedida",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "despedida_ezekiel": {
          "id": "despedida_ezekiel",
          "titulo": "Más Allá de la Última Estantería",
          "texto": "Ezekiel Jones guiña un ojo: 'Un mundo entero sin cerraduras que no pueda abrir. Me ofende, pero acepto'. Se va como hace las cosas: sin despedirse del todo. A la mañana siguiente, cada uno encuentra en su bolsillo algo que creía perdido.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "despedida",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "despedida_jenkins": {
          "id": "despedida_jenkins",
          "titulo": "Más Allá de la Última Estantería",
          "texto": "Jenkins deja la tetera sobre la mesa por última vez. 'Llevo mil quinientos años cuidando de otros. Creo que me he ganado un mundo nuevo'. Sir Galahad cruza la puerta con la espalda recta. El té del Anexo nunca vuelve a saber igual.",
          "imagen": "imagenes/escenarios/m7-final.jpg",
          "fin": true,
          "final": "despedida",
          "artefactoObtenido": "vinculo",
          "capitulo": "Final"
        },
        "final_caos": {
          "id": "final_caos",
          "titulo": "El Caos Desatado",
          "texto": "Cada atajo, cada golpe a ciegas y cada trampa activada dejaron una grieta en el Telar. Ahora todas se abren a la vez. Los hilos se rompen antes de que nadie pueda elegir. La Biblioteca se desvanece entre las estrellas y la magia salvaje inunda el mundo. Flynn, Eve y el equipo despiertan en un Anexo vacío y silencioso. 'La recuperaremos', dice Flynn. 'Como siempre.' Pero esta vez nadie sabe cómo.",
          "imagen": "imagenes/escenarios/m6-final.jpg",
          "fin": true,
          "final": "caos",
          "capitulo": "Final"
        },
        "archivo_oculto_m7": {
          "id": "archivo_oculto_m7",
          "titulo": "El Índice de las Vidas",
          "texto": "El Telar proyecta seis recuerdos fuera de orden. Una anotación de Jenkins explica que no deben organizarse por fecha, sino por el vínculo que permite que una vida continúe: origen, elección, pérdida y memoria. Dos recuerdos son futuros que nunca llegaron a existir.",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "capitulo": "La última crónica",
          "puzle": {
            "dificultad": 2,
            "tipo": "secuencia",
            "opcionesDisponibles": [
              "memoria",
              "olvido",
              "origen",
              "destino",
              "elección",
              "pérdida"
            ],
            "patron": [
              "origen",
              "elección",
              "pérdida",
              "memoria"
            ],
            "ayuda": "La nota de Jenkins define una vida en cuatro etapas narrativas: de dónde vienes, qué decides, qué te cambia y qué permanece en el recuerdo. Olvido y destino son señuelos."
          },
          "opciones": [
            {
              "texto": "Ordenar los recuerdos verdaderos y estabilizar el Telar",
              "ir": "prueba_final_m7",
              "gana": 6
            }
          ]
        },
        "prueba_final_m7": {
          "id": "prueba_final_m7",
          "titulo": "La Pregunta del Telar",
          "texto": "La última página no contiene una profecía. Contiene una pregunta escrita con la letra de cada miembro del equipo: «Si el destino pudiera escribirse de nuevo, ¿qué impediría que todo volviera a repetirse?»",
          "imagen": "imagenes/escenarios/m7-recuerdos.jpg",
          "capitulo": "La última crónica",
          "puzle": {
            "tipo": "palabra",
            "pregunta": "El Telar ofrece tres futuros idénticos salvo por una variable: en uno, la decisión está impuesta; en otro, se elige sin conocer sus consecuencias; en el tercero, la persona puede aceptar o rechazar el camino incluso después de conocer el precio. La inscripción pregunta qué hace posible que el futuro no sea una repetición escrita por otro. ¿Qué principio es?",
            "solucion": "LIBERTAD",
            "respuestasPosibles": [
              "libertad",
              "la libertad"
            ],
            "pista": "No es ausencia de consecuencias. Es poder elegir de forma consciente, incluso cuando la elección cuesta algo.",
            "dificultad": 1
          },
          "opciones": [
            {
              "texto": "Bajar al corazón del Telar",
              "ir": "ceremonia_vinculo",
              "gana": 5
            }
          ]
        }
      }
    }
  ],
  "episodiosSerie": [
    {
        "id": "s1e01",
        "temporada": 1,
        "episodio": 1,
        "misionId": 4,
        "tituloOriginal": "And the Crown of King Arthur",
        "fechaEmision": "2014-12-07",
        "sinopsis": "Flynn y Eve deben proteger a los candidatos a Bibliotecario cuando una amenaza empieza a eliminarlos. La búsqueda conduce a la Corona de Arturo y a una conspiración que pone en peligro el futuro de la Biblioteca.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e02",
        "temporada": 1,
        "episodio": 2,
        "misionId": 4,
        "tituloOriginal": "And the Sword in the Stone",
        "fechaEmision": "2014-12-07",
        "sinopsis": "La Hermandad de la Serpiente intenta devolver la magia al mundo. Flynn, Eve y los nuevos Bibliotecarios deben impedir que sus planes culminen alrededor de la espada legendaria.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e03",
        "temporada": 1,
        "episodio": 3,
        "misionId": 4,
        "tituloOriginal": "And the Horns of a Dilemma",
        "fechaEmision": "2014-12-14",
        "sinopsis": "En su primera misión sin Flynn, el equipo queda atrapado en un laberinto sobrenatural oculto bajo un rascacielos. Eve debe encontrar la forma de reunirlos y guiarlos a salvo.",
        "personajesRelacionados": [
            "eve",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e04",
        "temporada": 1,
        "episodio": 4,
        "misionId": 4,
        "tituloOriginal": "And Santa's Midnight Run",
        "fechaEmision": "2014-12-21",
        "sinopsis": "La Hermandad de la Serpiente amenaza a Santa Claus. Los Bibliotecarios emprenden una carrera para rescatarlo y permitir que cumpla el verdadero propósito mágico de la Navidad.",
        "personajesRelacionados": [
            "eve",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e05",
        "temporada": 1,
        "episodio": 5,
        "misionId": 4,
        "tituloOriginal": "And the Apple of Discord",
        "fechaEmision": "2014-12-28",
        "sinopsis": "El despertar de dragones enterrados amenaza con provocar una catástrofe. Flynn regresa para ayudar al equipo a localizar el tesoro que puede estar relacionado con la antigua amenaza.",
        "personajesRelacionados": [
            "flynn",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e06",
        "temporada": 1,
        "episodio": 6,
        "misionId": 4,
        "tituloOriginal": "And the Fables of Doom",
        "fechaEmision": "2015-01-04",
        "sinopsis": "En un pueblo, los cuentos de hadas dejan de ser relatos inofensivos y empiezan a cobrar vida. El equipo debe descubrir cómo detener las historias antes de que sus criaturas destruyan la localidad.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e07",
        "temporada": 1,
        "episodio": 7,
        "misionId": 4,
        "tituloOriginal": "And the Rule of Three",
        "fechaEmision": "2015-01-11",
        "sinopsis": "Un grupo de estudiantes utiliza la brujería para sabotearse entre sí. Los Bibliotecarios investigan el origen de la rivalidad mágica antes de que la competición termine en desastre.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e08",
        "temporada": 1,
        "episodio": 8,
        "misionId": 4,
        "tituloOriginal": "And the Heart of Darkness",
        "fechaEmision": "2015-01-11",
        "sinopsis": "El equipo se enfrenta a la casa que se encuentra detrás de las leyendas sobre casas encantadas. Para detener la amenaza, tendrá que descubrir la naturaleza de ese lugar y cómo destruirlo.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e09",
        "temporada": 1,
        "episodio": 9,
        "misionId": 4,
        "tituloOriginal": "And the City of Light",
        "fechaEmision": "2015-01-18",
        "sinopsis": "Una investigación por desapariciones en una pequeña localidad rural conduce a una explicación que parece apuntar a una invasión extraterrestre. Los Bibliotecarios deben separar las apariencias de la verdadera amenaza.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s1e10",
        "temporada": 1,
        "episodio": 10,
        "misionId": 4,
        "tituloOriginal": "And the Loom of Fate",
        "fechaEmision": "2015-01-18",
        "sinopsis": "Dulaque altera el curso del destino y Eve comienza a atravesar líneas temporales alternativas. Cada realidad muestra un futuro distinto para los Bibliotecarios y un peligro que parece aguardarla.",
        "personajesRelacionados": [
            "eve",
            "flynn"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e01",
        "temporada": 2,
        "episodio": 1,
        "misionId": 5,
        "tituloOriginal": "And the Drowned Book",
        "fechaEmision": "2015-11-01",
        "sinopsis": "Tras el regreso de la Biblioteca del Vacío, Jenkins detecta que algo no funciona como debería. Una enorme tormenta sobre Manhattan reúne de nuevo al equipo para investigar la anomalía.",
        "personajesRelacionados": [
            "jenkins",
            "flynn",
            "eve",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e02",
        "temporada": 2,
        "episodio": 2,
        "misionId": 5,
        "tituloOriginal": "And the Broken Staff",
        "fechaEmision": "2015-11-01",
        "sinopsis": "Próspero convoca personajes ficticios para recuperar las partes de su báculo. Los Bibliotecarios se enfrentan a criaturas literarias y a Moriarty mientras Flynn y Eve discrepan sobre cómo detenerlo.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e03",
        "temporada": 2,
        "episodio": 3,
        "misionId": 5,
        "tituloOriginal": "And What Lies Beneath the Stones",
        "fechaEmision": "2015-11-08",
        "sinopsis": "Stone, Cassandra y Ezekiel investigan un derrumbe en una explotación petrolífera que ha liberado a Hokolonote, una entidad que cambia de forma y se fortalece con cada mentira. Para vencerla deberán afrontar sus propios conflictos.",
        "personajesRelacionados": [
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e04",
        "temporada": 2,
        "episodio": 4,
        "misionId": 5,
        "tituloOriginal": "And the Cost of Education",
        "fechaEmision": "2015-11-15",
        "sinopsis": "La desaparición de estudiantes en Wexler College lleva al equipo a una institución vinculada a las teorías de un historiador y arquitecto obsesionado con otras dimensiones. Cassandra recibe además una propuesta difícil de rechazar.",
        "personajesRelacionados": [
            "cassandra"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e05",
        "temporada": 2,
        "episodio": 5,
        "misionId": 5,
        "tituloOriginal": "And the Hollow Men",
        "fechaEmision": "2015-11-22",
        "sinopsis": "Mientras Flynn busca artefactos desaparecidos, un desconocido que sufre amnesia lo secuestra y aparece relacionado con las reliquias perdidas. La carrera por el Báculo de Zaratustra se complica con los planes de Próspero.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e06",
        "temporada": 2,
        "episodio": 6,
        "misionId": 5,
        "tituloOriginal": "And the Infernal Contract",
        "fechaEmision": "2015-11-29",
        "sinopsis": "Un antiguo amigo de Eve, candidato a alcalde, queda envuelto en un escándalo relacionado con una persona desaparecida y un contrato literal con el Diablo. Eve acaba luchando por su alma y por las del equipo.",
        "personajesRelacionados": [
            "eve"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e07",
        "temporada": 2,
        "episodio": 7,
        "misionId": 5,
        "tituloOriginal": "And the Image of Image",
        "fechaEmision": "2015-12-06",
        "sinopsis": "Varias personas sufren las consecuencias de accidentes y actos que no cometieron. La investigación conduce a Dorian Gray y a una versión de su magia vinculada a los autorretratos digitales.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e08",
        "temporada": 2,
        "episodio": 8,
        "misionId": 5,
        "tituloOriginal": "And the Point of Salvation",
        "fechaEmision": "2015-12-13",
        "sinopsis": "El Libro de Recortes envía al equipo a un centro de investigación cuyos trabajadores han sido transformados por una fuente de energía extraña. Al desconectarla, los Bibliotecarios quedan atrapados en un bucle temporal.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e09",
        "temporada": 2,
        "episodio": 9,
        "misionId": 5,
        "tituloOriginal": "And the Happily Ever Afters",
        "fechaEmision": "2015-12-20",
        "sinopsis": "Los miembros del equipo aparecen viviendo versiones ideales de sus vidas y han olvidado quiénes son. Una nueva amenaza relacionada con Ariel los obliga a decidir si renuncian a sus finales perfectos para volver a estar juntos.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s2e10",
        "temporada": 2,
        "episodio": 10,
        "misionId": 5,
        "tituloOriginal": "And the Final Curtain",
        "fechaEmision": "2015-12-27",
        "sinopsis": "La magia renovada de Próspero altera la tecnología y transforma el mundo en una utopía forestal impuesta. Flynn y Eve viajan a 1611 mientras sus compañeros combaten en el presente; solo coordinándose podrán vencerlo.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e01",
        "temporada": 3,
        "episodio": 1,
        "misionId": 6,
        "tituloOriginal": "And the Rise of Chaos",
        "fechaEmision": "2016-11-20",
        "sinopsis": "Apep ocupa un cuerpo humano e intenta liberar el Mal Puro. Para detenerlo, los Bibliotecarios descifran pistas en un museo científico, donde incluso las figuras de exposición parecen tener advertencias que revelar.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e02",
        "temporada": 3,
        "episodio": 2,
        "misionId": 6,
        "tituloOriginal": "And the Fangs of Death",
        "fechaEmision": "2016-11-27",
        "sinopsis": "Flynn dirige una misión para rescatar a Charlene, pero el equipo cae en una trampa subterránea poblada por hombres lobo egipcios. Apep está detrás de la emboscada y pretende acabar con los Bibliotecarios.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e03",
        "temporada": 3,
        "episodio": 3,
        "misionId": 6,
        "tituloOriginal": "And the Reunion of Evil",
        "fechaEmision": "2016-12-04",
        "sinopsis": "Un artefacto se adhiere a Cassandra durante una recuperación rutinaria. Mientras tanto, Stone y ella buscan refugio de una tormenta en un hotel que celebra una convención de demonios interesados en la reliquia.",
        "personajesRelacionados": [
            "cassandra",
            "stone"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e04",
        "temporada": 3,
        "episodio": 4,
        "misionId": 6,
        "tituloOriginal": "And the Self-Fulfilling Prophecy",
        "fechaEmision": "2016-12-11",
        "sinopsis": "Una visión anuncia que un asesino sobrenatural matará a Eve. La Guardiana intenta cambiar el curso de la profecía, pero cada decisión puede acercarla al destino que quiere evitar.",
        "personajesRelacionados": [
            "eve"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e05",
        "temporada": 3,
        "episodio": 5,
        "misionId": 6,
        "tituloOriginal": "And the Tears of a Clown",
        "fechaEmision": "2016-12-18",
        "sinopsis": "La investigación de un carnaval ambulante revela a un mago cuyo uso de magia auténtica ha terminado corrompiéndolo. El equipo debe descubrir qué se oculta tras el espectáculo.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e06",
        "temporada": 3,
        "episodio": 6,
        "misionId": 6,
        "tituloOriginal": "And the Trial of the Triangle",
        "fechaEmision": "2016-12-25",
        "sinopsis": "Para frenar la expansión del Mal Puro, los Bibliotecarios buscan el Ojo de Ra y estudian el misterio del Triángulo de las Bermudas. Flynn afronta una serie de pruebas que revelan aspectos de sí mismo.",
        "personajesRelacionados": [
            "flynn"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e07",
        "temporada": 3,
        "episodio": 7,
        "misionId": 6,
        "tituloOriginal": "And the Curse of Cindy",
        "fechaEmision": "2017-01-01",
        "sinopsis": "Cindy Kroger se vuelve repentinamente popular gracias a una poción de amor. Los Bibliotecarios deben detenerla antes de que lance un hechizo capaz de convertir al mundo entero en sus admiradores.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e08",
        "temporada": 3,
        "episodio": 8,
        "misionId": 6,
        "tituloOriginal": "And the Eternal Question",
        "fechaEmision": "2017-01-08",
        "sinopsis": "Una serie de combustiones espontáneas conduce al equipo a un centro de bienestar dirigido por vampiros. Allí se investiga el secreto que les permite caminar bajo la luz del sol.",
        "personajesRelacionados": [],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e09",
        "temporada": 3,
        "episodio": 9,
        "misionId": 6,
        "tituloOriginal": "And the Fatal Separation",
        "fechaEmision": "2017-01-15",
        "sinopsis": "Shangri-La, el hogar sagrado del Rey Mono, cae en manos de un despiadado coleccionista de artefactos mágicos. Los Bibliotecarios se reúnen para salvar el lugar, aunque el precio podría ser terrible.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s3e10",
        "temporada": 3,
        "episodio": 10,
        "misionId": 6,
        "tituloOriginal": "And the Wrath of Chaos",
        "fechaEmision": "2017-01-22",
        "sinopsis": "La batalla contra el Caos alcanza el Anexo: DOSA y Apep atacan al mismo tiempo. Flynn, Eve, Stone, Cassandra, Ezekiel y Jenkins deben dejar a un lado sus diferencias para salvar la Biblioteca y el mundo.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e01",
        "temporada": 4,
        "episodio": 1,
        "misionId": 7,
        "tituloOriginal": "And the Dark Secret",
        "fechaEmision": "2017-12-13",
        "sinopsis": "Una secta secreta vinculada al Vaticano descubre un mapa con la ubicación de las cuatro piedras angulares de la Biblioteca de Alejandría. Flynn y el equipo buscan impedir que se utilicen para destruir la Biblioteca.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e02",
        "temporada": 4,
        "episodio": 2,
        "misionId": 7,
        "tituloOriginal": "And the Steal of Fortune",
        "fechaEmision": "2017-12-13",
        "sinopsis": "Una oleada de accidentes provocados por la mala suerte conduce a los Bibliotecarios hasta un casino. Su propietario parece utilizar un artefacto capaz de robar la fortuna de otras personas.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e03",
        "temporada": 4,
        "episodio": 3,
        "misionId": 7,
        "tituloOriginal": "And the Christmas Thief",
        "fechaEmision": "2017-12-20",
        "sinopsis": "Santa se lleva a Flynn, Eve y Jenkins de vacaciones y deja su trineo al cuidado del equipo. Cuando la madre de Ezekiel roba la puerta mágica, los Bibliotecarios deben salvarla y proteger la Navidad del patrón de los ladrones.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e04",
        "temporada": 4,
        "episodio": 4,
        "misionId": 7,
        "tituloOriginal": "And the Silver Screen",
        "fechaEmision": "2017-12-20",
        "sinopsis": "Flynn y Eve quedan atrapados dentro de una película clásica de cine negro. El resto del equipo entra también en ese mundo cinematográfico y debe dominar sus reglas para encontrar la salida.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e05",
        "temporada": 4,
        "episodio": 5,
        "misionId": 7,
        "tituloOriginal": "And the Bleeding Crown",
        "fechaEmision": "2017-12-27",
        "sinopsis": "Un Bibliotecario de otra época se une al equipo para enfrentarse a un enemigo antiguo. Flynn conoce a su héroe, Darrington Dare, pero una advertencia sobre la existencia de un único Bibliotecario amenaza con dividirlos.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e06",
        "temporada": 4,
        "episodio": 6,
        "misionId": 7,
        "tituloOriginal": "And the Graves of Time",
        "fechaEmision": "2017-12-27",
        "sinopsis": "Eve intenta reparar la relación de Nicole Noone con la Biblioteca y termina acompañándola en la recuperación de un artefacto peligroso. La misión también obliga a ambas a enfrentarse a lo que significa ser Guardiana.",
        "personajesRelacionados": [
            "eve",
            "nicole"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e07",
        "temporada": 4,
        "episodio": 7,
        "misionId": 7,
        "tituloOriginal": "And the Disenchanted Forest",
        "fechaEmision": "2018-01-03",
        "sinopsis": "Las tensiones internas llevan a Eve a organizar una actividad de equipo en un campamento junto a un bosque. Las desapariciones y una posible criatura oculta convierten la convivencia en una investigación sobrenatural.",
        "personajesRelacionados": [
            "eve",
            "flynn",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e08",
        "temporada": 4,
        "episodio": 8,
        "misionId": 7,
        "tituloOriginal": "And the Hidden Sanctuary",
        "fechaEmision": "2018-01-10",
        "sinopsis": "Después de quedarse paralizada durante una misión, Cassandra busca descanso en Havenport, una localidad que presume de ser la más segura del país. Pronto descubre que esa tranquilidad puede esconder un precio.",
        "personajesRelacionados": [
            "cassandra"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e09",
        "temporada": 4,
        "episodio": 9,
        "misionId": 7,
        "tituloOriginal": "And a Town Called Feud",
        "fechaEmision": "2018-01-17",
        "sinopsis": "Una recreación de la Guerra Civil en el pueblo de Feud se ve perturbada por fantasmas. Los Bibliotecarios investigan qué ocurrió realmente allí más de un siglo atrás.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e10",
        "temporada": 4,
        "episodio": 10,
        "misionId": 7,
        "tituloOriginal": "And Some Dude Named Jeff",
        "fechaEmision": "2018-01-24",
        "sinopsis": "Jenkins intercambia cuerpos accidentalmente con Jeff, un joven de 28 años. Para regresar al Anexo y corregir el error, necesita la ayuda de los amigos aficionados a los juegos de rol de Jeff.",
        "personajesRelacionados": [
            "jenkins"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e11",
        "temporada": 4,
        "episodio": 11,
        "misionId": 7,
        "tituloOriginal": "And the Trial of the One",
        "fechaEmision": "2018-01-31",
        "sinopsis": "La Biblioteca decide quién debe quedar vinculado a Eve y somete al equipo a una prueba extrema. Los Bibliotecarios quedan atrapados en un paisaje formado por sus peores pesadillas.",
        "personajesRelacionados": [
            "flynn",
            "eve",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    },
    {
        "id": "s4e12",
        "temporada": 4,
        "episodio": 12,
        "misionId": 7,
        "tituloOriginal": "And the Echoes of Memory",
        "fechaEmision": "2018-02-07",
        "sinopsis": "El mundo se transforma en una realidad donde la Biblioteca nunca existió. Eve debe reunir de nuevo a los Bibliotecarios antes de que ese mundo sin conocimiento se convierta en permanente.",
        "personajesRelacionados": [
            "eve",
            "flynn",
            "jenkins",
            "cassandra",
            "stone",
            "ezekiel"
        ],
        "estadoContenido": "catalogo"
    }
],
  "protagonistas": [
    "flynn",
    "eve",
    "jenkins",
    "cassandra",
    "stone",
    "ezekiel"
  ]
};
if (typeof module !== 'undefined' && module.exports) module.exports = DATOS_JUEGO;
