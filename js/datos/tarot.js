(function (raiz) {
  const D = (raiz.Datos = raiz.Datos || {});

  // Los 22 arcanos mayores con el nombre del tarot egipcio y su equivalente de Marsella.
  D.arcanos = {
    1: {
      egipcio: 'El Mago', marsella: 'El Mago', clave: 'Voluntad',
      general: 'Tenés en la mano todo lo necesario para empezar. Esta carta habla de iniciativa, habilidad y de pasar de la idea al hecho.',
      amor: 'Alguien da el primer paso. Si hay pareja, se renuevan las ganas.',
      trabajo: 'Buen momento para ofrecer lo que sabés hacer y abrir una actividad propia.',
      consejo: 'Empezá con lo que tenés hoy.'
    },
    2: {
      egipcio: 'La Sacerdotisa', marsella: 'La Papisa', clave: 'Intuición',
      general: 'La respuesta ya está adentro tuyo. Es tiempo de escuchar, observar y guardar silencio antes de actuar.',
      amor: 'Hay sentimientos que todavía no se dicen. Conviene esperar a que se muestren.',
      trabajo: 'Estudiá, preparate y no cuentes tus planes antes de tiempo.',
      consejo: 'Prestale atención a tus sueños y a las corazonadas.'
    },
    3: {
      egipcio: 'La Emperatriz', marsella: 'La Emperatriz', clave: 'Abundancia',
      general: 'Lo que sembraste da fruto. Carta de creatividad, fertilidad, crecimiento y disfrute de lo que hay.',
      amor: 'Vínculo que crece con cariño y cuidado. Puede anunciar un embarazo o un proyecto de a dos.',
      trabajo: 'Las ideas rinden. Buen momento para producir, vender y mostrar.',
      consejo: 'Cuidá lo que está creciendo y disfrutalo.'
    },
    4: {
      egipcio: 'El Emperador', marsella: 'El Emperador', clave: 'Estructura',
      general: 'Hace falta orden y autoridad. Esta carta pide poner límites, tomar decisiones firmes y hacerse cargo.',
      amor: 'Relación estable, con compromiso. Cuidado con querer mandar en todo.',
      trabajo: 'Consolidación. Aparece una figura con poder o te toca ocupar ese lugar.',
      consejo: 'Decidí y sostené lo decidido.'
    },
    5: {
      egipcio: 'El Jerarca', marsella: 'El Papa', clave: 'Enseñanza',
      general: 'Buscá consejo de alguien con experiencia. Carta de aprendizaje, tradición, acuerdos formales y fe.',
      amor: 'Compromiso formal, bendición familiar o necesidad de hablar con sinceridad.',
      trabajo: 'Estudios, títulos, contratos y alguien que enseña.',
      consejo: 'Preguntale a quien ya recorrió ese camino.'
    },
    6: {
      egipcio: 'La Indecisión', marsella: 'Los Enamorados', clave: 'Elección',
      general: 'Hay dos caminos y hay que elegir uno. Esta carta habla de decisiones del corazón y de ser fiel a lo que sentís.',
      amor: 'Atracción fuerte o duda entre dos opciones. Elegir también es dejar algo.',
      trabajo: 'Dos propuestas o dos rumbos. Elegí el que coincide con tus valores.',
      consejo: 'Preguntate qué elegirías si nadie opinara.'
    },
    7: {
      egipcio: 'El Triunfo', marsella: 'El Carro', clave: 'Avance',
      general: 'Vas hacia adelante con decisión. Carta de victoria, viajes, movimiento y dominio de las propias fuerzas.',
      amor: 'La relación avanza. Puede haber un viaje o una mudanza de por medio.',
      trabajo: 'Logro por esfuerzo propio. Los obstáculos se superan si mantenés el rumbo.',
      consejo: 'Tomá las riendas y no aflojes a mitad de camino.'
    },
    8: {
      egipcio: 'La Justicia', marsella: 'La Justicia', clave: 'Equilibrio',
      general: 'Cada cosa recibe lo que le corresponde. Carta de verdad, papeles, decisiones pensadas y consecuencias.',
      amor: 'Vínculo que necesita igualdad: dar y recibir en la misma medida.',
      trabajo: 'Trámites, contratos y temas legales se resuelven con lo justo.',
      consejo: 'Pesá los hechos antes de decidir.'
    },
    9: {
      egipcio: 'El Eremita', marsella: 'El Ermitaño', clave: 'Búsqueda interior',
      general: 'Necesitás apartarte un poco para ver claro. Carta de prudencia, experiencia, silencio y tiempos lentos.',
      amor: 'Tiempo a solas o relación madura que avanza despacio.',
      trabajo: 'Trabajo paciente y en soledad. Los resultados llegan más adelante.',
      consejo: 'Bajá el ritmo y escuchate.'
    },
    10: {
      egipcio: 'La Retribución', marsella: 'La Rueda de la Fortuna', clave: 'Cambio de ciclo',
      general: 'La rueda gira. Lo que estaba abajo sube y lo que estaba quieto se mueve. Vuelve lo que diste.',
      amor: 'Encuentro inesperado o giro en la relación. Lo que tiene que ser, llega.',
      trabajo: 'Oportunidad que aparece de golpe. Conviene aprovecharla cuando pasa.',
      consejo: 'Aceptá el cambio y movete con él.'
    },
    11: {
      egipcio: 'La Persuasión', marsella: 'La Fuerza', clave: 'Fuerza interior',
      general: 'La fuerza que hace falta es suave. Carta de coraje, dominio propio y firmeza sin violencia.',
      amor: 'Pasión bien llevada. Se doma el enojo con paciencia y cariño.',
      trabajo: 'Podés con esto. Convencé con calma en lugar de imponerte.',
      consejo: 'Respirá antes de responder.'
    },
    12: {
      egipcio: 'El Apostolado', marsella: 'El Colgado', clave: 'Pausa',
      general: 'Momento de espera y de mirar las cosas desde otro lado. Algo se entrega para que otra cosa pueda llegar.',
      amor: 'Relación en suspenso o entrega que no vuelve en la misma medida. Revisá qué estás esperando.',
      trabajo: 'Demoras. Sirve para replantear, sin forzar.',
      consejo: 'Cambiá el punto de vista antes de cambiar de lugar.'
    },
    13: {
      egipcio: 'La Inmortalidad', marsella: 'El Arcano sin nombre', clave: 'Final y renacimiento',
      general: 'Una etapa termina para que empiece otra. Pide cortar con lo que ya no tiene vida. Muy rara vez se refiere a una muerte física.',
      amor: 'Cierre de una forma de vincularse. La relación cambia a fondo o termina.',
      trabajo: 'Fin de un trabajo o de una manera de trabajar. Queda lugar para algo nuevo.',
      consejo: 'Dejá ir lo que ya terminó.'
    },
    14: {
      egipcio: 'La Temperancia', marsella: 'La Templanza', clave: 'Armonía',
      general: 'Las aguas se mezclan y se calman. Carta de sanación, paciencia, moderación y buena compañía.',
      amor: 'Vínculo tranquilo, de respeto y cuidado. Reconciliación posible.',
      trabajo: 'Buen clima de equipo. Los acuerdos se logran conversando.',
      consejo: 'Buscá la medida justa.'
    },
    15: {
      egipcio: 'La Pasión', marsella: 'El Diablo', clave: 'Deseo y ataduras',
      general: 'Algo te tiene agarrado: un deseo, una costumbre, un miedo. La carta lo muestra para que puedas elegir.',
      amor: 'Atracción intensa. Revisá si hay celos, dependencia o juegos de poder.',
      trabajo: 'Dinero y ambición en juego. Leé la letra chica antes de firmar.',
      consejo: 'Preguntate qué te ata y si querés seguir ahí.'
    },
    16: {
      egipcio: 'La Fragilidad', marsella: 'La Torre', clave: 'Sacudida',
      general: 'Se cae algo que estaba mal apoyado. Es un golpe que despeja y permite construir sobre base firme.',
      amor: 'Crisis o verdad que sale a la luz. Lo que es firme, queda en pie.',
      trabajo: 'Cambio brusco de planes. Conviene no aferrarse a lo que se cayó.',
      consejo: 'Soltá lo que se rompió y mirá qué quedó en pie.'
    },
    17: {
      egipcio: 'La Esperanza', marsella: 'La Estrella', clave: 'Confianza',
      general: 'Después de la tormenta aparece la calma. Carta de fe, inspiración, salud que mejora y deseos que se cumplen.',
      amor: 'Amor sincero y sin máscaras. Sanación de heridas viejas.',
      trabajo: 'Proyecto con buena estrella. Ayuda que llega de donde no esperabas.',
      consejo: 'Confiá: vas por buen camino.'
    },
    18: {
      egipcio: 'El Crepúsculo', marsella: 'La Luna', clave: 'Lo que no se ve',
      general: 'Hay cosas que todavía no están claras. Carta de sueños, miedos, intuición y emociones que suben.',
      amor: 'Confusión o cosas sin decir. Esperá a ver con más luz antes de decidir.',
      trabajo: 'No firmes ni cierres nada hasta tener toda la información.',
      consejo: 'No decidas de noche lo que podés mirar de día.'
    },
    19: {
      egipcio: 'La Inspiración', marsella: 'El Sol', clave: 'Claridad',
      general: 'Todo se ve con luz. Carta de alegría, éxito, vitalidad, niñez y vínculos sinceros.',
      amor: 'Felicidad compartida. Buen momento para una pareja o para la llegada de un bebé.',
      trabajo: 'Reconocimiento y buenos resultados. Lo que hacés brilla.',
      consejo: 'Mostrate tal cual sos.'
    },
    20: {
      egipcio: 'La Resurrección', marsella: 'El Juicio', clave: 'Despertar',
      general: 'Llega un llamado. Algo del pasado vuelve para ser resuelto y se abre una etapa nueva.',
      amor: 'Reencuentro, noticia o segunda oportunidad.',
      trabajo: 'Vocación que se aclara. Una propuesta te saca de la quietud.',
      consejo: 'Escuchá el llamado y respondé.'
    },
    21: {
      egipcio: 'La Transmutación', marsella: 'El Mundo', clave: 'Realización',
      general: 'Se completa un ciclo con éxito. Carta de logro, viajes largos, reconocimiento y plenitud.',
      amor: 'Relación plena. Lo buscado se concreta.',
      trabajo: 'Meta cumplida. Puertas que se abren lejos de casa.',
      consejo: 'Celebrá lo logrado antes de ir por lo próximo.'
    },
    22: {
      egipcio: 'El Regreso', marsella: 'El Loco', clave: 'Salto',
      general: 'Empieza un camino sin mapa. Carta de libertad, espontaneidad y confianza en la vida. Pide cuidar dónde se pisa.',
      amor: 'Vínculo libre o comienzo impulsivo. Disfrutalo sin prometer de más.',
      trabajo: 'Cambio de rumbo, viaje o proyecto fuera de lo común.',
      consejo: 'Animate, con los ojos abiertos.'
    }
  };

  D.tiradas = {
    tiempo: {
      nombre: 'Pasado, presente y futuro',
      posiciones: [
        { nombre: 'Pasado', guia: 'Lo que te trajo hasta esta pregunta.' },
        { nombre: 'Presente', guia: 'Lo que hoy rodea tu pregunta.' },
        { nombre: 'Futuro', guia: 'Hacia dónde va si seguís por este camino.' }
      ]
    },
    consejo: {
      nombre: 'Situación, obstáculo y consejo',
      posiciones: [
        { nombre: 'Situación', guia: 'Cómo está el tema hoy.' },
        { nombre: 'Obstáculo', guia: 'Lo que frena o complica.' },
        { nombre: 'Consejo', guia: 'Lo que las cartas sugieren hacer.' }
      ]
    },
    vinculo: {
      nombre: 'Vos, la otra persona y el vínculo',
      posiciones: [
        { nombre: 'Vos', guia: 'Cómo estás en esta relación.' },
        { nombre: 'La otra persona', guia: 'Cómo está la otra parte.' },
        { nombre: 'El vínculo', guia: 'Lo que hay entre ustedes.' }
      ]
    },
    ser: {
      nombre: 'Mente, cuerpo y espíritu',
      posiciones: [
        { nombre: 'Mente', guia: 'Lo que ocupa tus pensamientos.' },
        { nombre: 'Cuerpo', guia: 'Lo que pide tu cuerpo y tu vida diaria.' },
        { nombre: 'Espíritu', guia: 'Lo que pide tu mundo interior.' }
      ]
    }
  };

  // Cada runa se dibuja con trazos rectos en una caja de 20 x 30.
  D.runas = [
    { nombre: 'Fehu', palabra: 'Abundancia', trazos: 'M7 3V27M7 16L15 9M7 10L15 3',
      mensaje: 'Runa del ganado y de los bienes. Habla de dinero que llega, de recursos y de lo que supiste ganar.',
      consejo: 'Cuidá lo que tenés y hacelo circular.' },
    { nombre: 'Uruz', palabra: 'Fuerza', trazos: 'M5 27V3L15 10V27',
      mensaje: 'Runa del toro salvaje. Trae vitalidad, salud y energía para enfrentar un desafío.',
      consejo: 'Usá tu fuerza con decisión.' },
    { nombre: 'Thurisaz', palabra: 'Protección', trazos: 'M6 3V27M6 9L14 15L6 21',
      mensaje: 'Runa de la espina. Marca un límite y pide pensar antes de cruzar una puerta.',
      consejo: 'Esperá y defendé tu lugar sin atacar.' },
    { nombre: 'Ansuz', palabra: 'Mensaje', trazos: 'M6 3V27M6 3L14 10M6 10L14 17',
      mensaje: 'Runa de la palabra. Llega un consejo, una noticia o una conversación que aclara.',
      consejo: 'Escuchá con atención lo que te dicen.' },
    { nombre: 'Raidho', palabra: 'Camino', trazos: 'M6 3V27M6 3L14 9L6 15L14 27',
      mensaje: 'Runa de la rueda y del viaje. Hay movimiento, traslados y decisiones que ponen en marcha.',
      consejo: 'Avanzá paso a paso y con rumbo.' },
    { nombre: 'Kenaz', palabra: 'Claridad', trazos: 'M14 7L6 15L14 23',
      mensaje: 'Runa de la antorcha. Se enciende una luz sobre algo que estaba oscuro: entendimiento y creatividad.',
      consejo: 'Seguí lo que te entusiasma.' },
    { nombre: 'Gebo', palabra: 'Regalo', trazos: 'M5 5L15 25M15 5L5 25',
      mensaje: 'Runa del don y de las alianzas. Habla de dar y recibir en equilibrio, de pareja y de sociedades.',
      consejo: 'Dá sin perder lo tuyo y aceptá lo que te ofrecen.' },
    { nombre: 'Wunjo', palabra: 'Alegría', trazos: 'M6 3V27M6 3L14 9L6 15',
      mensaje: 'Runa de la dicha. Lo que costó empieza a dar satisfacción. Bienestar y buena compañía.',
      consejo: 'Permitite disfrutar.' },
    { nombre: 'Hagalaz', palabra: 'Sacudida', trazos: 'M5 3V27M15 3V27M5 11L15 19',
      mensaje: 'Runa del granizo. Un hecho que no depende de vos rompe planes y limpia el terreno.',
      consejo: 'No pelees contra lo que no controlás.' },
    { nombre: 'Nauthiz', palabra: 'Necesidad', trazos: 'M10 3V27M5 11L15 19',
      mensaje: 'Runa de la carencia. Muestra una falta o una limitación que enseña paciencia.',
      consejo: 'Reconocé qué necesitás de verdad.' },
    { nombre: 'Isa', palabra: 'Quietud', trazos: 'M10 3V27',
      mensaje: 'Runa del hielo. Todo está detenido por ahora. Es una pausa.',
      consejo: 'Esperá sin forzar.' },
    { nombre: 'Jera', palabra: 'Cosecha', trazos: 'M11 6L5 12L11 18M9 12L15 18L9 24',
      mensaje: 'Runa del año y de la cosecha. Lo sembrado da fruto en su tiempo justo.',
      consejo: 'Tené paciencia: el resultado viene.' },
    { nombre: 'Eihwaz', palabra: 'Resistencia', trazos: 'M10 3V27M10 3L15 8M10 27L5 22',
      mensaje: 'Runa del tejo. Habla de aguante, protección y de atravesar un cambio profundo sin quebrarse.',
      consejo: 'Mantenete firme y flexible.' },
    { nombre: 'Perthro', palabra: 'Misterio', trazos: 'M5 3V27M5 3L10 8L15 3M5 27L10 22L15 27',
      mensaje: 'Runa del cubilete. Algo oculto sale a la luz: secretos, suerte, sorpresas.',
      consejo: 'Dejá que la vida te sorprenda.' },
    { nombre: 'Algiz', palabra: 'Amparo', trazos: 'M10 3V27M10 14L4 4M10 14L16 4',
      mensaje: 'Runa del alce. Tenés protección. Buenas influencias y guía en un momento de cuidado.',
      consejo: 'Confiá en tu instinto para cuidarte.' },
    { nombre: 'Sowilo', palabra: 'Éxito', trazos: 'M14 3L6 11L14 19L6 27',
      mensaje: 'Runa del sol. Trae energía, salud y victoria. Lo que emprendés tiene luz.',
      consejo: 'Andá con confianza.' },
    { nombre: 'Tiwaz', palabra: 'Coraje', trazos: 'M10 3V27M10 3L4 10M10 3L16 10',
      mensaje: 'Runa del guerrero justo. Pide valentía, honestidad y sacrificio por algo que vale la pena.',
      consejo: 'Peleá limpio por lo que querés.' },
    { nombre: 'Berkano', palabra: 'Nacimiento', trazos: 'M6 3V27M6 3L14 9L6 15L14 21L6 27',
      mensaje: 'Runa del abedul. Habla de comienzos, familia, maternidad y crecimiento suave.',
      consejo: 'Cuidá con ternura lo que nace.' },
    { nombre: 'Ehwaz', palabra: 'Avance', trazos: 'M5 27V3L10 10L15 3V27',
      mensaje: 'Runa del caballo. Hay progreso constante, cambios para mejor y trabajo en yunta.',
      consejo: 'Avanzá en compañía de quien confiás.' },
    { nombre: 'Mannaz', palabra: 'Humanidad', trazos: 'M5 27V3L15 13M15 27V3L5 13',
      mensaje: 'Runa de la persona. Habla de vos en relación con tu gente: ayuda mutua y conocerse.',
      consejo: 'Pedí ayuda y ofrecela.' },
    { nombre: 'Laguz', palabra: 'Fluir', trazos: 'M7 3V27M7 3L14 10',
      mensaje: 'Runa del agua. Emociones, intuición y sueños guían este momento.',
      consejo: 'Seguí la corriente de lo que sentís.' },
    { nombre: 'Ingwaz', palabra: 'Gestación', trazos: 'M10 7L16 15L10 23L4 15Z',
      mensaje: 'Runa de la semilla. Algo se completa por dentro y está listo para salir.',
      consejo: 'Terminá lo pendiente y descansá.' },
    { nombre: 'Dagaz', palabra: 'Amanecer', trazos: 'M4 6V24L16 6V24Z',
      mensaje: 'Runa del día. Llega un cambio para bien, claridad después de una etapa oscura.',
      consejo: 'Abrite a lo nuevo.' },
    { nombre: 'Othala', palabra: 'Herencia', trazos: 'M10 3L16 10L10 17L4 10ZM10 17L4 24M10 17L16 24',
      mensaje: 'Runa de la casa y de quienes vinieron antes. Habla de familia, raíces, bienes y de lo que heredaste.',
      consejo: 'Honrá de dónde venís.' }
  ];

  D.nornas = [
    { nombre: 'Urd', guia: 'Lo que fue: la raíz del tema.' },
    { nombre: 'Verdandi', guia: 'Lo que es: dónde estás hoy.' },
    { nombre: 'Skuld', guia: 'Lo que puede ser: hacia dónde va.' }
  ];
})(this);
