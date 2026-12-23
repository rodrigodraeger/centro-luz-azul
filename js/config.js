(function (raiz) {
  // Todo lo que cambia sin tocar el resto del código está acá.
  raiz.Config = {
    marca: 'Centro Luz Azul',
    terapeuta: 'Silvia Dal Santo',
    rol: 'Terapeuta holística',
    lugar: 'Toay, La Pampa',
    instagram: 'centroluzazul',
    whatsapp: '542954529371',
    whatsappVisible: '2954-529371',
    anio: 2027,
    // Dirección donde queda publicada la carpeta, terminada en barra. Vacía = los enlaces usan la dirección desde la que se abre la herramienta.
    urlPublica: 'https://rodrigodraeger.github.io/centro-luz-azul/',
    // Valores en pesos. Mientras estén vacíos, la página dice "Consultá el valor por WhatsApp".
    precios: {
      reiki: '',
      tarot: '',
      akashicos: '',
      biodescodificacion: '',
      carta: '',
      grupos: '',
      lectura2027: ''
    }
  };

  raiz.Datos = raiz.Datos || {};

  raiz.Datos.regalos = [
    {
      nombre: 'Vale por una sesión',
      texto: 'Elegís la sesión y quien lo recibe coordina el día con Silvia.',
      pedido: 'Quiero regalar un vale por una sesión.'
    },
    {
      nombre: 'Su 2027 por escrito',
      texto: 'La lectura del año de esa persona, mes a mes. Hacen falta su nombre y su cumpleaños.',
      pedido: 'Quiero regalar la lectura escrita del 2027.'
    },
    {
      nombre: 'Las cartas de su año',
      texto: 'Tarot del año: la carta de su 2027 y una carta para cada mes.',
      pedido: 'Quiero regalar el tarot del año.'
    },
    {
      nombre: 'La mesa de fin de año',
      texto: 'Una carta para cada persona de la mesa, para leer en el brindis. Hace falta la lista de nombres.',
      pedido: 'Quiero las cartas para la mesa de fin de año.'
    },
    {
      nombre: 'Para una pareja',
      texto: 'La compatibilidad de dos personas por numerología. Hacen falta los dos nombres y las dos fechas de nacimiento.',
      pedido: 'Quiero regalar la compatibilidad de pareja.'
    }
  ];

  raiz.Datos.servicios = [
    {
      id: 'tarot', nombre: 'Tarot egipcio y runas',
      bajada: 'Mapa y consejo ancestral',
      texto: 'Traés una pregunta o una decisión. Las cartas del tarot egipcio muestran cómo está el tema y las runas dan el consejo. Sirve cuando necesitás ordenar opciones.',
      modalidad: ''
    },
    {
      id: 'akashicos', nombre: 'Registros akáshicos',
      bajada: 'Lectura con tu nombre completo y tu fecha de nacimiento',
      texto: 'Traés una pregunta o un tema que te viene dando vueltas y Silvia te cuenta lo que aparece, tal cual llega y con palabras simples. Podés consultar por una relación, el trabajo, una decisión o algo que se repite en tu familia.',
      modalidad: 'Presencial'
    },
    {
      id: 'reiki', nombre: 'Reiki y sanación',
      bajada: 'Para bajar el ritmo',
      texto: 'Sesión de imposición de manos. Se usa para relajar, descansar mejor y acompañar momentos de mucho estrés.',
      modalidad: ''
    },
    {
      id: 'biodescodificacion', nombre: 'Biodescodificación',
      bajada: 'Lo que el cuerpo viene diciendo',
      texto: 'Conversación guiada para buscar qué emoción o qué historia familiar acompaña a un síntoma o a un tema que se repite. Suma una mirada y no reemplaza el tratamiento médico.',
      modalidad: ''
    },
    {
      id: 'carta', nombre: 'Carta natal',
      bajada: 'Tu manual de instrucciones personal',
      texto: 'Con tu fecha, hora y lugar de nacimiento, Silvia arma tu carta y te explica tu Sol, tu Luna, tu Ascendente y en qué áreas de tu vida se mueve cada cosa.',
      modalidad: ''
    },
    {
      id: 'grupos', nombre: 'Tarot para grupos',
      bajada: 'Cumpleaños, juntadas y reuniones',
      texto: 'Una tirada para compartir: cada persona de la reunión se lleva su carta y su mensaje. El día, el lugar y la cantidad de gente se coordinan por WhatsApp.',
      modalidad: ''
    },
    {
      id: 'lectura2027', nombre: 'Tu 2027 por escrito',
      bajada: 'Lectura personalizada que llega por WhatsApp',
      texto: 'Tu año personal, mes a mes, con tus días de más fuerza, la carta del tarot que te acompaña y el cielo de tu signo. Silvia la prepara con tu nombre y tu fecha y te la manda para leer en el celular o imprimir.',
      modalidad: 'A distancia'
    }
  ];

  // Orientador "¿Qué sesión te conviene?": cada respuesta lleva a un servicio.
  raiz.Datos.orientador = [
    { texto: 'Tengo que tomar una decisión y no sé para dónde ir', servicio: 'tarot' },
    { texto: 'Hay algo que se repite en mi vida o en mi familia', servicio: 'akashicos' },
    { texto: 'Estoy con mucho cansancio o estrés y necesito parar', servicio: 'reiki' },
    { texto: 'Tengo un síntoma o un malestar que quiero entender', servicio: 'biodescodificacion' },
    { texto: 'Quiero conocerme mejor', servicio: 'carta' },
    { texto: 'Quiero saber cómo viene mi 2027', servicio: 'lectura2027' },
    { texto: 'Es para una reunión con amistades o un cumpleaños', servicio: 'grupos' }
  ];

  raiz.Datos.preguntas = [
    {
      p: '¿Las sesiones son presenciales u online?',
      r: 'Las dos. Los turnos presenciales tienen prioridad y se hacen en Toay. Los registros akáshicos son presenciales. Para el resto, preguntá por WhatsApp qué sesiones se hacen por videollamada.'
    },
    {
      p: '¿Cómo saco un turno?',
      r: 'Por WhatsApp al 2954-529371. Contás qué sesión querés o qué te está pasando y se coordina día y horario.'
    },
    {
      p: 'No sé qué sesión elegir.',
      r: 'Usá el orientador de esta página o escribí por WhatsApp contando qué estás atravesando. Silvia te orienta sin compromiso.'
    },
    {
      p: '¿Qué necesito para una lectura de registros akáshicos?',
      r: 'Tu nombre completo, tu fecha de nacimiento y la pregunta o el tema que querés mirar. Si no sabés cómo armar la pregunta, Silvia te ayuda.'
    },
    {
      p: '¿Qué necesito para la carta natal?',
      r: 'Fecha, hora y lugar de nacimiento. La hora figura en la partida de nacimiento. Sin la hora se puede ver el Sol y la Luna, pero no el Ascendente.'
    },
    {
      p: '¿Puedo regalar una sesión?',
      r: 'Sí. Hay vales para regalar cualquier sesión. Llegan por WhatsApp con el nombre de quien lo recibe y de quien lo regala.'
    },
    {
      p: '¿Esto reemplaza al médico o a la psicóloga?',
      r: 'No. Las terapias holísticas acompañan. Ante un problema de salud, la consulta médica o psicológica va primero y el tratamiento indicado se mantiene.'
    }
  ];
})(this);
