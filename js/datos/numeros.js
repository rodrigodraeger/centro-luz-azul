(function (raiz) {
  const D = (raiz.Datos = raiz.Datos || {});

  D.MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

  D.anioUniversal = {
    titulo: '2027, un año universal 11',
    texto: '2 + 0 + 2 + 7 suma 11, un número maestro. Para todo el mundo es un año que pide escuchar la intuición, cuidar los nervios y animarse a decir lo que se piensa con respeto. Sobre ese fondo, cada persona vive su propio año.'
  };

  D.enfoques = {
    general: { nombre: 'General', para: 'empezar cosas y concretarlas', numeros: [1, 8] },
    amor: { nombre: 'Amor y vínculos', para: 'el amor y los vínculos', numeros: [2, 6] },
    dinero: { nombre: 'Dinero', para: 'el dinero', numeros: [4, 8] },
    trabajo: { nombre: 'Trabajo y proyectos', para: 'el trabajo y los proyectos', numeros: [1, 3] },
    salud: { nombre: 'Bienestar', para: 'el bienestar', numeros: [6, 7] },
    espiritual: { nombre: 'Camino espiritual', para: 'el camino espiritual', numeros: [7, 9] }
  };

  D.anios = {
    1: {
      titulo: 'El año de los comienzos',
      texto: 'Arranca un ciclo de nueve años. Lo que empieces en 2027 marca el rumbo de lo que sigue, así que conviene elegir bien dónde ponés la energía. Es un año para decidir por tu cuenta y dar el primer paso, aunque falte resolver cosas.',
      oportunidades: ['Empezar el proyecto que venís postergando.', 'Cambiar una costumbre que ya no te sirve.', 'Mostrar lo que hacés con tu nombre.'],
      cuidados: ['Querer hacer todo a la vez.', 'Decidir en caliente, por ansiedad.', 'Aislarte por no pedir ayuda.'],
      consejos: ['Elegí una sola meta grande para el año.', 'Anotá en enero qué querés tener en diciembre.', 'Empezá chico y sostenelo.'],
      color: 'Rojo', cristal: 'Cornalina', palabra: 'Inicio',
      practica: 'Diez minutos cada mañana para escribir qué vas a hacer ese día.'
    },
    2: {
      titulo: 'El año de la paciencia y los vínculos',
      texto: 'Lo que sembraste el año pasado necesita tiempo. 2027 te pide esperar, escuchar y trabajar con otras personas. Los avances llegan por acuerdos y por compañía. Las relaciones cercanas ocupan el centro: pareja, amistades, sociedades.',
      oportunidades: ['Afianzar una relación o empezar una con calma.', 'Sumarte a un equipo o asociarte con alguien.', 'Aprender a pedir y a recibir.'],
      cuidados: ['Tomarte todo a pecho.', 'Callar lo que te molesta para evitar el conflicto.', 'Apurar resultados que todavía están madurando.'],
      consejos: ['Antes de contestar, esperá un día.', 'Decí lo que necesitás con palabras simples.', 'Cuidá el sueño: este año la sensibilidad está alta.'],
      color: 'Naranja', cristal: 'Piedra luna', palabra: 'Paciencia',
      practica: 'Una charla a fondo por semana con alguien que querés.'
    },
    3: {
      titulo: 'El año de la expresión',
      texto: 'Después de la espera, 2027 trae movimiento social, ganas de crear y de pasarla bien. Lo que venías gestando empieza a verse. Es un buen año para hablar en público, escribir, estudiar algo artístico y ampliar tu círculo.',
      oportunidades: ['Mostrar tu trabajo en redes o frente a gente.', 'Retomar una actividad creativa.', 'Conocer personas nuevas que abren puertas.'],
      cuidados: ['Dispersarte en diez cosas y no terminar ninguna.', 'Gastar de más en salidas y gustos.', 'Hablar de más cuando hay enojo.'],
      consejos: ['Elegí dos proyectos y dejá el resto para después.', 'Guardá un porcentaje fijo de lo que entra.', 'Decí que sí a las invitaciones que te dan alegría.'],
      color: 'Amarillo', cristal: 'Citrino', palabra: 'Alegría',
      practica: 'Media hora por semana para algo creativo sin otro fin que disfrutarlo.'
    },
    4: {
      titulo: 'El año del orden y el trabajo',
      texto: '2027 te pide poner los pies en la tierra. Es un año de esfuerzo sostenido, papeles, casa, salud y rutina. Lo que construyas ahora queda firme por mucho tiempo. Avanza quien se organiza y cumple, aunque el ritmo sea lento.',
      oportunidades: ['Ordenar cuentas, deudas y trámites pendientes.', 'Arreglar la casa o resolver un tema de vivienda.', 'Armar una rutina de cuidado del cuerpo.'],
      cuidados: ['Cargarte de obligaciones hasta el agotamiento.', 'Ponerte inflexible con vos y con el resto.', 'Dejar los chequeos médicos para más adelante.'],
      consejos: ['Hacé una lista corta por semana y cumplila.', 'Reservá un día fijo de descanso.', 'Pedí presupuesto antes de decidir cualquier gasto grande.'],
      color: 'Verde', cristal: 'Jaspe rojo', palabra: 'Constancia',
      practica: 'Ordenar un cajón, una carpeta o un rincón por semana.'
    },
    5: {
      titulo: 'El año de los cambios',
      texto: 'A mitad del ciclo llega el movimiento. 2027 trae imprevistos, viajes, gente nueva y ganas de libertad. Lo que estaba quieto se mueve: trabajo, casa, vínculos. Conviene tener el bolso a mano y la agenda flexible.',
      oportunidades: ['Cambiar de trabajo, de rubro o de ciudad.', 'Viajar o estudiar algo distinto.', 'Probar otra forma de vender lo que hacés.'],
      cuidados: ['Soltar algo valioso por puro aburrimiento.', 'Los excesos: comida, pantallas, gastos.', 'Firmar apurando los tiempos.'],
      consejos: ['Antes de un cambio grande, hacé una prueba chica.', 'Mové el cuerpo todos los días.', 'Dejá un fondo para imprevistos.'],
      color: 'Turquesa', cristal: 'Aguamarina', palabra: 'Libertad',
      practica: 'Hacer cada semana algo que nunca hiciste, aunque sea un camino distinto a casa.'
    },
    6: {
      titulo: 'El año del hogar y los afectos',
      texto: '2027 pone en primer lugar a la familia, la casa y las responsabilidades con quienes querés. Pueden llegar compromisos, mudanzas, nacimientos o el cuidado de alguien mayor. También es un año para embellecer tu lugar y sanar vínculos.',
      oportunidades: ['Formalizar una pareja o reconciliarte con alguien.', 'Mejorar tu casa o tu espacio de trabajo.', 'Ofrecer un servicio de cuidado, enseñanza o estética.'],
      cuidados: ['Hacerte cargo de problemas que no son tuyos.', 'Postergarte por atender a todo el mundo.', 'Opinar sobre la vida ajena sin que te lo pidan.'],
      consejos: ['Preguntá antes de ayudar.', 'Guardá una tarde por semana solo para vos.', 'Repartí las tareas de la casa por escrito.'],
      color: 'Azul', cristal: 'Cuarzo rosa', palabra: 'Cuidado',
      practica: 'Una comida por semana con la mesa bien puesta y sin teléfono.'
    },
    7: {
      titulo: 'El año de mirar hacia adentro',
      texto: '2027 baja el ritmo de afuera y sube el de adentro. Es un año para estudiar, descansar, hacer terapia y revisar en qué creés. Los resultados materiales pueden tardar. Lo que entiendas de vos este año vale para todo lo que viene.',
      oportunidades: ['Estudiar algo en profundidad.', 'Empezar meditación, reiki o una práctica espiritual.', 'Cerrar una etapa interna que venía abierta.'],
      cuidados: ['Encerrarte y cortar el contacto con la gente.', 'Darle vueltas a todo sin decidir.', 'Desconfiar de más.'],
      consejos: ['Buscá tiempo a solas sin sentir culpa.', 'Escribí lo que soñás y lo que pensás.', 'Pasá tiempo al aire libre: campo, laguna, monte.'],
      color: 'Violeta', cristal: 'Amatista', palabra: 'Silencio',
      practica: 'Quince minutos de silencio por día, sin pantallas.'
    },
    8: {
      titulo: 'El año de la cosecha',
      texto: '2027 trae resultados concretos del trabajo de los últimos años. Dinero, puestos, reconocimiento y decisiones de peso. Se cobra lo que se sembró, para bien y para revisar. Es un año para hacerte cargo de tu poder y administrarlo bien.',
      oportunidades: ['Pedir un aumento o subir tus precios.', 'Comprar, vender o invertir con asesoramiento.', 'Asumir un lugar de conducción.'],
      cuidados: ['Vivir solo para trabajar.', 'Querer controlar todo y a todo el mundo.', 'Descuidar la presión, la espalda y el descanso.'],
      consejos: ['Poné tus números por escrito: cuánto entra y cuánto sale.', 'Delegá una tarea por mes.', 'Compartí parte de lo que ganes.'],
      color: 'Dorado', cristal: 'Pirita', palabra: 'Logro',
      practica: 'Revisar tus cuentas el primer día de cada mes.'
    },
    9: {
      titulo: 'El año de los cierres',
      texto: 'Termina un ciclo de nueve años. 2027 te pide soltar lo que ya cumplió su tiempo: lugares, objetos, vínculos, formas de trabajar. Hay despedidas y también alivio. Lo que dejes ir hace lugar para lo que empieza en 2028.',
      oportunidades: ['Terminar lo que quedó a medias.', 'Perdonar y cerrar una historia vieja.', 'Donar, regalar y vaciar espacios.'],
      cuidados: ['Aferrarte por miedo al vacío.', 'Empezar algo grande: conviene esperar al año que viene.', 'La nostalgia y el cansancio emocional.'],
      consejos: ['Hacé una lista de lo que querés dejar en 2027.', 'Agradecé antes de despedirte.', 'Descansá más de lo habitual.'],
      color: 'Blanco', cristal: 'Cuarzo ahumado', palabra: 'Soltar',
      practica: 'Sacar de tu casa una cosa por día durante un mes.'
    }
  };

  D.mesesPersonales = {
    1: { palabra: 'Iniciar', texto: 'Mes para empezar algo y tomar la iniciativa.' },
    2: { palabra: 'Acompañar', texto: 'Mes para escuchar, estar cerca y esperar una respuesta.' },
    3: { palabra: 'Expresar', texto: 'Mes para hablar, salir, crear y juntarte con gente.' },
    4: { palabra: 'Organizar', texto: 'Mes para ordenar papeles, cuentas, casa y rutina.' },
    5: { palabra: 'Cambiar', texto: 'Mes de movimiento, imprevistos y ganas de aire nuevo.' },
    6: { palabra: 'Cuidar', texto: 'Mes de familia, hogar y compromisos afectivos.' },
    7: { palabra: 'Reflexionar', texto: 'Mes para descansar, estudiar y pasar tiempo a solas.' },
    8: { palabra: 'Concretar', texto: 'Mes para cobrar, negociar y cerrar temas de dinero.' },
    9: { palabra: 'Soltar', texto: 'Mes para terminar, perdonar y despedir lo que ya cumplió.' }
  };

  D.numeros = {
    1: {
      palabra: 'Liderazgo',
      camino: 'Viniste a abrir caminos. Tu aprendizaje es confiar en tus ideas y animarte a ir primero, sin esperar permiso.',
      alma: 'En el fondo deseás independencia: decidir por tu cuenta y que se reconozca lo que lográs.',
      expresion: 'Tu talento es arrancar. Tenés iniciativa, ideas propias y empuje para poner en marcha lo que otras personas solo piensan.',
      personalidad: 'Te ven como una persona segura, directa y con carácter.',
      don: 'Naciste con el don de la decisión: resolvés rápido cuando hay que elegir.',
      amor: 'Ama con entrega, pero necesita su espacio y que respeten sus tiempos.'
    },
    2: {
      palabra: 'Cooperación',
      camino: 'Viniste a aprender a estar con otras personas. Tu camino pasa por la paciencia, la escucha y los acuerdos.',
      alma: 'En el fondo deseás compañía, paz y un vínculo donde sentir cuidado mutuo.',
      expresion: 'Tu talento es mediar. Percibís lo que siente el resto y sabés acercar posiciones.',
      personalidad: 'Te ven como una persona amable, tranquila y fácil de tratar.',
      don: 'Naciste con el don de la sensibilidad: te das cuenta de lo que pasa sin que te lo digan.',
      amor: 'Ama con ternura y atención a los detalles. Necesita sentir seguridad y palabras claras.'
    },
    3: {
      palabra: 'Expresión',
      camino: 'Viniste a comunicar y a crear. Tu aprendizaje es decir lo que sentís y sostener tus proyectos hasta terminarlos.',
      alma: 'En el fondo deseás disfrutar, expresarte y que te escuchen.',
      expresion: 'Tu talento es la palabra. Tenés gracia para contar, enseñar, vender y animar un grupo.',
      personalidad: 'Te ven como una persona simpática, conversadora y con buen humor.',
      don: 'Naciste con el don de la creatividad: encontrás la forma linda de hacer las cosas.',
      amor: 'Ama con alegría y necesita conversación, salidas y risas compartidas.'
    },
    4: {
      palabra: 'Constancia',
      camino: 'Viniste a construir. Tu camino pasa por el trabajo ordenado, la paciencia y el cumplimiento de la palabra.',
      alma: 'En el fondo deseás estabilidad: una casa firme, un trabajo seguro y gente en la que confiar.',
      expresion: 'Tu talento es organizar. Tenés método, resistencia y sabés convertir una idea en algo concreto.',
      personalidad: 'Te ven como una persona seria, responsable y confiable.',
      don: 'Naciste con el don de la disciplina: lo que empezás, lo terminás.',
      amor: 'Ama con hechos más que con palabras. Necesita lealtad y planes concretos.'
    },
    5: {
      palabra: 'Libertad',
      camino: 'Viniste a experimentar. Tu aprendizaje es usar bien tu libertad y adaptarte a los cambios sin perderte.',
      alma: 'En el fondo deseás aventura, variedad y que nada te ate.',
      expresion: 'Tu talento es la adaptación. Aprendés rápido, convencés con facilidad y te movés bien entre gente distinta.',
      personalidad: 'Te ven como una persona inquieta, curiosa y atractiva.',
      don: 'Naciste con el don de la versatilidad: podés hacer muchas cosas bien.',
      amor: 'Ama con pasión y necesita novedad. La rutina y los celos le apagan el interés.'
    },
    6: {
      palabra: 'Cuidado',
      camino: 'Viniste a cuidar y a armonizar. Tu camino pasa por la familia, el servicio y la responsabilidad afectiva.',
      alma: 'En el fondo deseás un hogar en paz y sentir que tu presencia le hace bien a alguien.',
      expresion: 'Tu talento es acompañar. Tenés mano para enseñar, sanar, aconsejar y embellecer los lugares.',
      personalidad: 'Te ven como una persona cálida, protectora y de confianza.',
      don: 'Naciste con el don del consejo: la gente te busca cuando necesita apoyo.',
      amor: 'Ama con compromiso y dedicación. Necesita sentir que el cuidado va y vuelve.'
    },
    7: {
      palabra: 'Sabiduría',
      camino: 'Viniste a buscar respuestas. Tu aprendizaje es confiar en lo que sabés y abrirte a compartirlo.',
      alma: 'En el fondo deseás entender: tiempo a solas, silencio y conversaciones profundas.',
      expresion: 'Tu talento es analizar. Investigás, observás y llegás al fondo de los temas.',
      personalidad: 'Te ven como una persona reservada, observadora y difícil de leer.',
      don: 'Naciste con el don de la intuición: percibís lo que hay detrás de las apariencias.',
      amor: 'Ama con profundidad y pocas palabras. Necesita confianza y respeto por su silencio.'
    },
    8: {
      palabra: 'Poder',
      camino: 'Viniste a aprender sobre el poder y el dinero. Tu camino pasa por lograr, administrar y repartir con justicia lo que tenés.',
      alma: 'En el fondo deseás lograr cosas grandes y que tu esfuerzo se vea.',
      expresion: 'Tu talento es dirigir. Tenés visión para los negocios, capacidad de mando y aguante.',
      personalidad: 'Te ven como una persona fuerte, ambiciosa y con autoridad.',
      don: 'Naciste con el don de la gestión: sabés hacer rendir los recursos.',
      amor: 'Ama protegiendo y proveyendo. Necesita admiración mutua y proyectos en común.'
    },
    9: {
      palabra: 'Entrega',
      camino: 'Viniste a cerrar ciclos y a dar. Tu aprendizaje es soltar, perdonar y pensar en el bien común.',
      alma: 'En el fondo deseás ayudar y sentir que tu vida tiene un sentido que va más allá de vos.',
      expresion: 'Tu talento es la comprensión. Entendés a gente muy distinta y tenés sensibilidad artística.',
      personalidad: 'Te ven como una persona generosa, idealista y con mucho mundo.',
      don: 'Naciste con el don de la compasión: a tu lado nadie siente que lo juzgan.',
      amor: 'Ama con generosidad e idealismo. Necesita un vínculo con valores compartidos.'
    },
    11: {
      palabra: 'Inspiración',
      camino: 'Tenés un número maestro. Viniste a inspirar: tu camino pasa por confiar en tu intuición y bajarla a tierra para compartirla.',
      alma: 'En el fondo deseás una vida con sentido espiritual y vínculos de mucha conexión.',
      expresion: 'Tu talento es percibir e iluminar. Tus palabras llegan hondo y movilizan a quienes te escuchan.',
      personalidad: 'Te ven como una persona sensible, magnética y distinta al resto.',
      don: 'Naciste con el don de la intuición afinada: sentís antes de saber.',
      amor: 'Ama con intensidad y mucha sensibilidad. Necesita calma y un vínculo sin gritos.'
    },
    22: {
      palabra: 'Construcción',
      camino: 'Tenés un número maestro. Viniste a construir en grande: obras, equipos o proyectos que le sirvan a mucha gente.',
      alma: 'En el fondo deseás dejar algo hecho que dure más que vos.',
      expresion: 'Tu talento es llevar un sueño a la práctica. Unís visión amplia con capacidad de trabajo.',
      personalidad: 'Te ven como una persona sólida, capaz y de palabra.',
      don: 'Naciste con el don de la organización a gran escala.',
      amor: 'Ama con lealtad y planes a largo plazo. Necesita una pareja que acompañe sus proyectos.'
    },
    33: {
      palabra: 'Servicio',
      camino: 'Tenés un número maestro. Viniste a cuidar y a enseñar con amor, empezando por tu propia vida.',
      alma: 'En el fondo deseás aliviar el dolor ajeno y ver bien a quienes querés.',
      expresion: 'Tu talento es sanar con la presencia y con la palabra.',
      personalidad: 'Te ven como una persona entregada, cálida y protectora.',
      don: 'Naciste con el don de la contención.',
      amor: 'Ama con devoción. Necesita aprender a recibir tanto como da.'
    }
  };

  D.nivelesAfinidad = [
    {
      desde: 85, nombre: 'Afinidad alta',
      texto: 'Sus números se entienden sin esfuerzo. Hay facilidad para acompañarse y ganas de ir para el mismo lado.',
      consejos: ['No den por sentado lo que funciona: díganlo.', 'Busquen un proyecto nuevo para hacer en pareja este año.', 'Cuiden que la comodidad no reemplace las conversaciones.']
    },
    {
      desde: 70, nombre: 'Afinidad media',
      texto: 'Tienen puntos en común y diferencias que se pueden conversar. El vínculo crece cuando cada cual explica qué necesita.',
      consejos: ['Acuerden cómo quieren discutir antes de la próxima discusión.', 'Respeten los tiempos distintos para decidir.', 'Reserven un momento fijo por semana para estar a solas.']
    },
    {
      desde: 0, nombre: 'Afinidad que pide trabajo',
      texto: 'Sus números miran la vida desde lugares distintos. Eso trae roces y también mucho aprendizaje si hay voluntad de las dos partes.',
      consejos: ['Pregunten antes de suponer.', 'Busquen una actividad que disfruten por igual.', 'Acepten que hay temas en los que van a pensar distinto.']
    }
  ];
})(this);
