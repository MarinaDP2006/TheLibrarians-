/**
 * Conversaciones del equipo: lo que te dicen los personajes según quién eres,
 * cuánto confían en ti y lo que está pasando en la escena.
 * {nombre} = tu nombre · [masc|fem] = concordancia con tu personaje.
 */
const DIALOGOS = {
  // Frases por personaje y situación (cuando no hay relación especial)
  personajes: {
    flynn: {
      inicio: ["¿Habéis notado ese olor? Es historia. Y algo de moho. Pero sobre todo historia.", "Vale, {nombre}, regla número uno: no toques nada que brille. Regla número dos: si brilla, avísame.", "Esto es como un examen de doctorado, pero con más trampas mortales."],
      puzle: ["Mira los detalles, {nombre}. Los antiguos nunca decoraban nada por decorar.", "Todo enigma es una conversación con alguien que murió hace siglos. Escucha lo que quiere decirte.", "Ah, me encanta esta parte. Tú lee, yo hago como que no estoy nervioso."],
      peligro: ["Si salimos de esta, prometo no volver a decir 'qué puede salir mal'.", "Correr es una estrategia perfectamente válida. Lo dice la historia.", "No es que tenga miedo, es que mi cuerpo está muy bien informado."],
      decision: ["No hay respuesta correcta en los libros para esto. Solo la que puedas sostener mañana.", "Lo que decidas, {nombre}, lo cargamos juntos."],
      general: ["¿Sabías que esta piedra tiene más años que el alfabeto? Perdona, me emociono.", "La Biblioteca nunca se equivoca eligiendo. Bueno, casi nunca."],
      alta: ["Contigo cerca me preocupo menos. Bastante menos.", "{nombre}, tienes buen instinto. No lo pierdas."],
      baja: ["Mmm. Vale. Pero esta vez sígueme a mí, ¿sí?", "No te lo tomes a mal, pero aún no sé cómo piensas."],
      animo: ["Yo también me equivoqué cientos de veces. Literalmente: Jenkins lleva la cuenta.", "Respira. Lo difícil no es saberlo todo, es seguir buscando.", "Eres más [listo|lista] de lo que crees, {nombre}. Y créeme, sé reconocer a alguien [listo|lista]."]
    },
    eve: {
      inicio: ["Perímetro primero, preguntas después. ¿Entendido, {nombre}?", "Quedaos donde pueda veros. Lo digo en serio.", "Bien, equipo. Entramos, lo encontramos y salimos. Sin heroicidades."],
      puzle: ["Yo no leo jeroglíficos, pero sé leer a la gente. Y ese mecanismo quiere que te precipites.", "Tómate tu tiempo. Yo vigilo la puerta.", "Si necesitas que alguien empuje algo pesado, aquí estoy."],
      peligro: ["Detrás de mí. Ahora.", "Cuando diga 'ya', corréis sin mirar atrás.", "He estado en sitios peores. Pocos, pero he estado."],
      decision: ["Mi trabajo es protegeros. El tuyo es decidir bien. Confío en ti.", "Piensa en quién sale herido con cada opción. Siempre hay alguien."],
      general: ["Esto en la OTAN no venía en el manual.", "Bebe agua. Las aventuras deshidratan."],
      alta: ["Te cubro la espalda, {nombre}. Siempre.", "Buen trabajo. No suelo decirlo, así que disfrútalo."],
      baja: ["Te estoy vigilando, {nombre}. No es personal.", "Demuéstrame que puedo fiarme de ti."],
      animo: ["Caerse es parte del entrenamiento. Levantarse, también.", "No tienes que ser [valiente|valiente] todo el rato. Solo un segundo más que el miedo.", "Respira por la nariz, suelta por la boca. Ya está. Sigue."]
    },
    jenkins: {
      inicio: ["Les recuerdo que la Biblioteca no cubre daños por imprudencia.", "Intenten volver con todas las extremidades. Rellenar formularios me agota.", "He preparado té. Por si sobreviven."],
      puzle: ["Este tipo de cerradura era muy popular en el siglo XII. Yo lo encontraba vulgar.", "Paciencia. Los enigmas antiguos se resuelven con lógica, no con prisa.", "Hmm. Le daría una pista, pero sería hacer trampa. Bueno, una pequeña."],
      peligro: ["He visto caer imperios con menos ruido.", "Si muere, ¿puedo quedarme su escritorio?", "No se alarmen. Bueno, sí. Un poco."],
      decision: ["Llevo siglos viendo a gente tomar esta clase de decisiones. Pocas lo hacen bien a la primera.", "Lo correcto rara vez es cómodo."],
      general: ["Galahad. Así me llamaban. Pero Jenkins está bien.", "Hay cosas en esta Biblioteca que ni yo me atrevo a catalogar."],
      alta: ["Debo admitir que su compañía resulta… tolerable. Muy tolerable.", "Usted tiene madera de Bibliotecario. No se lo diga a nadie."],
      baja: ["Le observo con cierto escepticismo profesional.", "Veremos si dura más que el último aspirante."],
      animo: ["Hasta Camelot tuvo días malos. Muchos, de hecho.", "Un caballero no se mide por sus caídas, sino por cómo se sacude el polvo.", "Le prepararé un té. El té lo arregla casi todo."]
    },
    cassandra: {
      inicio: ["¡Oh! Huele a azul. El azul siempre es buena señal. Casi siempre.", "Estoy calculando las salidas. Hay tres. Bueno, dos y media.", "Qué ilusión, {nombre}. ¡Una aventura con matemáticas!"],
      puzle: ["Lo veo en colores: hay un patrón. ¿Tú lo ves?", "Cuenta las letras. Los números nunca mienten.", "Si lo ordenamos, se canta solo. Como una canción."],
      peligro: ["La probabilidad de que esto salga bien es… mejor no te lo digo.", "Vale, vale, vale. Respira. Yo también respiro.", "¡Agáchate! Bueno, ya no hace falta."],
      decision: ["Cada opción tiene un precio. Yo intento calcular cuál duele menos.", "No hace falta que lo sepas todo. Solo lo suficiente para elegir."],
      general: ["Mi cerebro hace cosas raras con los números. Es divertido. A veces.", "¿Sabías que el número de oro está en las conchas, en las flores y en tu cara?"],
      alta: ["Me gusta cómo piensas, {nombre}. Tiene un color bonito.", "Contigo es fácil concentrarse."],
      baja: ["Aún no he calculado cómo eres. Es raro, normalmente lo veo rápido.", "Me cuesta leerte. No es malo, solo… diferente."],
      animo: ["El error es solo un dato más. Y los datos nos acercan a la respuesta.", "Una vez me equivoqué de decimal y casi inundo un laboratorio. Sobreviví.", "Vas bien, {nombre}. Lo veo en verde."]
    },
    stone: {
      inicio: ["Esta arquitectura es una maravilla. Y alguien la ha usado para algo malo. Típico.", "Botas atadas, linterna cargada. Vamos allá.", "Mira esas columnas, {nombre}. Te cuentan quién construyó esto y por qué."],
      puzle: ["Las piedras no mienten. Fíjate en cómo encajan.", "Esto lo diseñó alguien con prisa. Se nota. Busca el error.", "Piensa en quién lo hizo, no en lo que es."],
      peligro: ["Cúbrete. Yo me encargo del grandullón.", "En Oklahoma esto lo llamaríamos martes.", "Ni se te ocurra correr hacia el peligro sin mí."],
      decision: ["Mi padre decía que un hombre vale lo que su palabra. Elige algo que puedas cumplir.", "Haz lo correcto aunque nadie lo vea. Sobre todo si nadie lo ve."],
      general: ["Tengo un CI de 190 y aun así no entiendo cómo funciona el Anexo.", "Un buen edificio, como una buena persona, se sostiene sobre cimientos honestos."],
      alta: ["Eres de fiar, {nombre}. Eso en mi tierra vale oro.", "Me alegro de tenerte en el equipo."],
      baja: ["No te conozco lo suficiente aún. Dame tiempo.", "Ya veremos de qué pasta estás [hecho|hecha]."],
      animo: ["Las catedrales tardaron siglos en construirse. Tú vas bien de tiempo.", "Todos tropezamos. Lo importante es dónde pones el siguiente pie.", "Venga, levanta. Yo te ayudo."]
    },
    ezekiel: {
      inicio: ["¿Hay algo de valor aquí? Pregunto por curiosidad académica.", "Tranquilos, soy el mejor ladrón del mundo. Lo tengo todo controlado. Más o menos.", "Ya he visto tres salidas y dos cosas que quiero robar."],
      puzle: ["Las cerraduras y los enigmas son lo mismo: alguien quiere que no entres. Y tú quieres entrar.", "Si esto fuera una caja fuerte ya estaría dentro. Pero vale, hazlo a tu manera.", "Psst, {nombre}. Mira lo que nadie mira."],
      peligro: ["Este es el momento en que yo normalmente ya me he ido.", "¡Ezekiel Jones no muere aplastado por una roca! Qué indigno.", "Distraigo yo. Se me da genial."],
      decision: ["Yo elegiría lo más rentable. Pero tú no eres yo, por suerte.", "Hacer lo correcto está sobrevalorado. Pero… vale, hazlo."],
      general: ["¿Os he contado cuando robé un Picasso para devolverlo? Fue un malentendido.", "Soy encantador. Es un hecho científico."],
      alta: ["Me caes bien, {nombre}. Y yo no digo eso a cualquiera.", "Contigo no tengo que fingir que lo sé todo. Solo casi todo."],
      baja: ["Te tengo vigilado, {nombre}. Los ladrones reconocemos a otros.", "Aún no sé si eres de fiar. Yo no lo soy, así que sé de qué hablo."],
      animo: ["Fallar es parte del plan. Del plan B. O del C.", "Nadie es perfecto. Excepto yo. Pero tú vas bien.", "Venga, que hasta yo me equivoco. Una vez. En 2009."]
    }
,
    judson: {
      inicio: ["La Biblioteca rara vez reúne a las personas por casualidad. Escucho, adelante.", "Te oigo. Y sospecho que la pregunta es más importante que la respuesta."],
      puzle: ["No busques únicamente lo que el símbolo representa. Pregúntate por qué está aquí.", "Una pista no es una respuesta, sino una puerta. Observa qué conocimiento te falta."],
      peligro: ["La prudencia también es una forma de valentía. No confundas avanzar con precipitarse.", "Mantén la calma. La Biblioteca ha sobrevivido a amenazas peores, y tú no estás sola."],
      decision: ["El conocimiento no decide por nosotros. Solo nos permite comprender el peso de la elección.", "Piensa en aquello que deseas proteger, no solo en aquello que deseas conseguir."],
      general: ["He visto generaciones de Bibliotecarios llegar con preguntas distintas y la misma curiosidad.", "Hay respuestas que conviene dejar reposar antes de abrir el siguiente libro."],
      alta: ["Has aprendido a escuchar antes de actuar. Es una cualidad poco común.", "La Biblioteca confía en ti. Yo también."],
      baja: ["Todavía confundes la urgencia con la intuición. Tómate un instante.", "No necesito que estés de acuerdo conmigo; necesito que pienses por ti misma."],
      animo: ["No tienes que conocer todas las respuestas para merecer estar aquí.", "Incluso los mejores Bibliotecarios dudan. La diferencia está en lo que hacen después."]
    },
    charlene: {
      inicio: ["Charlene al habla. Espero que sea importante; los formularios no se rellenan solos.", "Te escucho. Y sí, ya he anotado que has vuelto a meterte en problemas."],
      puzle: ["Lee el expediente completo antes de improvisar. Está para algo.", "Comprueba los datos, las fechas y las fuentes. La intuición no sustituye al trabajo."],
      peligro: ["No hagas nada heroico sin avisar. La documentación posterior es insoportable.", "Sal de ahí entera. No pienso redactar otro informe de desaparición."],
      decision: ["Registra las consecuencias antes de elegir. Luego nadie recuerda quién tomó la decisión.", "No confundas una opción llamativa con una opción sensata."],
      general: ["La Biblioteca está en orden. Más o menos. No preguntes por el ala oeste.", "He archivado tu último informe. Necesita correcciones, pero he visto cosas peores."],
      alta: ["Has mejorado. No esperes que lo convierta en un discurso.", "Confío en tu criterio. Eso no significa que vaya a dejar de revisar tus informes."],
      baja: ["Necesito hechos, no improvisaciones. Dame motivos para cambiar de opinión.", "Todavía no me has demostrado que sepas seguir un procedimiento."],
      animo: ["Respira, revisa los datos y vuelve a intentarlo. Un error no es el fin del expediente.", "No tienes que hacerlo perfecto. Solo tienes que hacerlo con cabeza."]
    }  },

  // Los tuyos, según tu historia
  familia: {
    "hija-flynn-eve": {
      flynn: {
        inicio: ["Quédate cerca de mí, cariño. Y si algo da miedo, me lo dices.", "Como cuando eras pequeña: tú lees los carteles, yo abro las puertas.".replace("pequeña", "[pequeño|pequeña]"), "Tu madre me matará si te pasa algo. Bueno, Eve. Ya sabes."],
        puzle: ["Tú siempre fuiste mejor que yo con las palabras, {nombre}. Venga.", "¿Te acuerdas de los acertijos que te escondía en los libros? Esto es igual, pero con más polvo."],
        peligro: ["¡Detrás de mí! No discutas con tu padre.", "Tranquila, no te dejo sola. Nunca.".replace("Tranquila", "[Tranquilo|Tranquila]").replace("sola", "[solo|sola]")],
        decision: ["Sea lo que sea, estoy orgulloso de ti. Siempre."],
        general: ["Eres lo mejor que me ha dado la Biblioteca. No se lo digas a Excalibur."],
        animo: ["Ey, mírame. Tener miedo no te hace menos [valiente|valiente]. Yo tiemblo cada día.", "Te enseñé a leer entre estanterías. Esto es solo otra estantería."]
      },
      eve: {
        inicio: ["Casco mental puesto, peque. No te separes de mí.", "Ya sé que no te gusta pelear. Para eso estoy yo."],
        puzle: ["Tu cabeza es tu arma. Usa la de tu padre, que la tienes igual."],
        peligro: ["¡Al suelo, {nombre}! Yo me encargo.", "Nadie toca a mi [chico|chica]. Nadie."],
        decision: ["Decidas lo que decidas, te cubro. Para eso están las madres. Y las Guardianas."],
        general: ["Flynn te mira como mira los libros raros. Con cara de tonto. Es bonito."],
        animo: ["Respira conmigo. Uno, dos. Ya está. Eres más fuerte de lo que crees.", "El miedo es un aviso, no una orden. Tú decides qué haces con él."]
      }
    },
    "hermana-cassandra": {
      cassandra: {
        inicio: ["¡Hermanita! Bueno, {nombre}. Huele a aventura, ¿lo notas?".replace("Hermanita", "[Hermanito|Hermanita]"), "Como cuando jugábamos a detectives en casa de mamá."],
        puzle: ["Tú pones la intuición y yo los números. Siempre ha funcionado.", "Cuéntame lo que ves y yo te digo de qué color es."],
        peligro: ["¡No te separes de mí! Prometí cuidarte.", "Agárrame la mano, como de pequeñas.".replace("pequeñas", "[pequeños|pequeñas]")],
        decision: ["Pase lo que pase, tú y yo juntas. Ya lo sabes.".replace("juntas", "[juntos|juntas]")],
        general: ["Me alegro tanto de que estés aquí conmigo…"],
        animo: ["Eres lo único que nunca he tenido que calcular. Simplemente sé que puedes.", "Te quiero, ¿vale? Y eso es una constante."]
      }
    },
    "novia-ezekiel": {
      ezekiel: {
        inicio: ["Tú y yo, cariño: el mejor equipo de ladrones del mundo. Bueno, ahora de Bibliotecarios.", "Si encuentras algo bonito, es para ti. Lo robaré con mucho cariño."],
        puzle: ["Venga, piensa como yo. Pero un poco más honrado.", "Te he visto abrir cosas imposibles. Esto es fácil para ti."],
        peligro: ["¡Ni se te ocurra! Detrás de mí. Por una vez seré [el|la] [valiente|valiente]… bueno, el valiente.", "Si te pasa algo me muero. Y no quiero morirme, soy demasiado guapo."],
        decision: ["Tú siempre me haces elegir lo correcto. Es molestísimo. Y me encanta."],
        general: ["¿Te he dicho hoy que eres lo mejor que he robado? Bueno, que me robaste tú a mí."],
        animo: ["Eh, eh. Mírame. Eres increíble. Lo dice el mejor del mundo en todo.", "Si me lo pides, nos vamos a una playa. Pero sé que no me lo vas a pedir."]
      }
    },
    "amiga-jacob": {
      stone: {
        inicio: ["Como en Oklahoma, ¿eh? Pero con menos vacas y más maldiciones.", "Ya sabes cómo va esto: yo miro las piedras, tú me miras a mí para que no me caiga."],
        puzle: ["Tú siempre ves lo que se me escapa. Venga, que lo tienes.", "¿Te acuerdas de cuando dibujábamos catedrales en las servilletas del bar?"],
        peligro: ["¡Ponte detrás de mí, como en el bar de Oklahoma!", "Nadie toca a mi mejor [amigo|amiga]."],
        decision: ["Tú me convenciste de entrar en esto. Ahora te toca convencerte a ti."],
        general: ["Sin ti, seguiría en una plataforma petrolífera fingiendo que no leía."],
        animo: ["Venga, Oklahoma. Que tú eres más dura que una viga de acero.".replace("dura", "[duro|dura]"), "Te conozco desde siempre. Puedes con esto."]
      }
    }
  },

  // Cuando juegas como alguien del equipo
  parejas: {
    flynn: {
      eve: ["Eve, antes de que digas nada: sí, ya he pensado en el plan B.", "Coronel, ¿te he dicho alguna vez que me encanta cómo frunces el ceño?"],
      cassandra: ["Cassandra, tu cerebro es la cosa más bonita de esta Biblioteca. Bueno, después de los incunables."],
      stone: ["Stone, no discutamos de arquitectura ahora. Bueno, un poco."],
      ezekiel: ["Jones, devuelve lo que te acabas de meter en el bolsillo."],
      jenkins: ["Jenkins, sé que me estás juzgando. Lo noto."]
    },
    eve: {
      flynn: ["Flynn, si vuelves a correr hacia la trampa, te ato a una estantería.", "Librarian. Sí, tú. Quédate detrás de mí. Por favor."],
      cassandra: ["Cassandra, cuéntame lo que ves. Yo me encargo del resto."],
      stone: ["Stone, conmigo en vanguardia."],
      ezekiel: ["Jones, ojos en la sala, no en las joyas."],
      jenkins: ["Jenkins, gracias por el té. Lo digo en serio."]
    },
    jenkins: {
      flynn: ["Señor Carsen, intente no prender fuego a nada valioso. Otra vez."],
      eve: ["Coronel Baird, su disciplina es un bálsamo en este caos."],
      cassandra: ["Señorita Cillian, su mente me recuerda a Merlín. Sin la barba."],
      stone: ["Señor Stone, admito que su conocimiento del gótico es admirable."],
      ezekiel: ["Señor Jones, su reloj está en mi bolsillo. Lo he recuperado."]
    },
    cassandra: {
      flynn: ["Flynn, ¿tú también oyes los números? ¿No? Qué pena."],
      eve: ["Eve, contigo me siento segura. Es un color muy tranquilo."],
      stone: ["Jake, tu forma de mirar las piedras me parece preciosa."],
      ezekiel: ["Ezekiel, si tocas eso, explota. Seguro al 94 %."],
      jenkins: ["Jenkins, ¿me explicas luego lo del Santo Grial?"]
    },
    stone: {
      flynn: ["Carsen, por una vez, déjame hablar a mí del edificio."],
      eve: ["Baird, cuento contigo para la parte de los puñetazos."],
      cassandra: ["Cassandra, tú calculas, yo te cubro."],
      ezekiel: ["Jones, como robes algo te lo devuelvo yo de una colleja."],
      jenkins: ["Jenkins, ¿esto tiene mil años o dos mil?"]
    },
    ezekiel: {
      flynn: ["Carsen, tu chaleco necesita un estilista. Puedo robar uno."],
      eve: ["Baird, sé que me quieres aunque me mires así."],
      cassandra: ["Cassandra, eres la única que me gana a algo. Que no se sepa."],
      stone: ["Stone, eres como un armario con doctorado."],
      jenkins: ["Jenkins, ¿esa espada es auténtica? Pregunto por nada."]
    }
  }
};

if (typeof module !== "undefined" && module.exports) module.exports = DIALOGOS;
