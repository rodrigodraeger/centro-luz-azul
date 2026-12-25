(function (raiz) {
  const D = (raiz.Datos = raiz.Datos || {});

  D.cielo2027 = {
    titulo: 'El cielo de 2027',
    texto: 'Saturno y Neptuno recorren Aries todo el año. Urano sigue en Géminis y Plutón en Acuario. Júpiter está en Leo hasta fines de julio y después pasa a Virgo. Hay eclipse de Sol el 6 de febrero en Acuario y el 2 de agosto en Leo.'
  };

  D.signos = [
    {
      nombre: 'Aries', elemento: 'Fuego', regente: 'Marte', desde: '21 de marzo', hasta: '19 de abril',
      sol: 'Tu esencia es de arranque. Necesitás acción, desafíos y sentir que vas al frente. Te enojás rápido y se te pasa rápido.',
      luna: 'Sentís de golpe y necesitás reaccionar en el momento. Te calma moverte y resolver.',
      asc: 'Entrás a los lugares con energía y sin vueltas. La gente te percibe como alguien que decide y va.',
      clima: 'Saturno y Neptuno están en tu signo. Es un año para definir quién sos y qué querés sostener, con más responsabilidad sobre tu cuerpo y tus decisiones.',
      amor: 'Júpiter en Leo hasta fines de julio favorece el romance, la diversión y los proyectos creativos.',
      dinero: 'Desde agosto el foco pasa al trabajo diario: ordená tareas y horarios, ahí está el crecimiento.',
      bienestar: 'El cuerpo pide disciplina. Chequeos al día y descanso real.',
      fechas: ['Febrero: el eclipse del 6 mueve amistades y proyectos de grupo.', 'Agosto: el eclipse del 2 trae novedades en el amor o con hijas e hijos.']
    },
    {
      nombre: 'Tauro', elemento: 'Tierra', regente: 'Venus', desde: '20 de abril', hasta: '20 de mayo',
      sol: 'Tu esencia es de calma y constancia. Necesitás seguridad, disfrute y tiempo para hacer las cosas a tu ritmo.',
      luna: 'Sentís despacio y para siempre. Te calma la comida rica, el contacto y la rutina conocida.',
      asc: 'Te mostrás con calma y presencia firme. La gente te percibe confiable y paciente.',
      clima: 'Saturno y Neptuno pasan por tu zona de descanso y cierre. Es un año para terminar etapas por dentro y soltar cargas viejas.',
      amor: 'Júpiter en Leo agranda la vida de hogar: familia, mudanza o arreglos en la casa. Desde agosto llega el turno del romance.',
      dinero: 'Urano en Géminis mueve tus ingresos: aparecen formas nuevas de ganar y conviene tener un ahorro.',
      bienestar: 'Dormir bien y pasar tiempo a solas te ordena.',
      fechas: ['Febrero: el eclipse del 6 toca tu profesión y tu lugar público.', 'Agosto: el eclipse del 2 mueve casa y familia.']
    },
    {
      nombre: 'Géminis', elemento: 'Aire', regente: 'Mercurio', desde: '21 de mayo', hasta: '20 de junio',
      sol: 'Tu esencia es curiosa. Necesitás aprender, conversar y cambiar de tema. Te aburre lo fijo.',
      luna: 'Sentís con la cabeza: necesitás poner en palabras lo que te pasa. Te calma hablar con alguien.',
      asc: 'Te mostrás sociable y con rapidez mental. La gente te percibe joven y con mucha información.',
      clima: 'Urano está en tu signo. Es un año de cambios personales, ganas de libertad y decisiones que sorprenden.',
      amor: 'Saturno en Aries selecciona amistades y grupos: queda la gente con la que compartís un proyecto.',
      dinero: 'Júpiter en Leo favorece estudios, ventas, escritura y trámites. Desde agosto crece lo relacionado con casa y familia.',
      bienestar: 'Cuidá el sistema nervioso: menos pantalla y más aire libre.',
      fechas: ['Febrero: el eclipse del 6 abre un viaje, un estudio o una mirada nueva.', 'Agosto: el eclipse del 2 trae noticias, firmas o movimiento con hermanas y hermanos.']
    },
    {
      nombre: 'Cáncer', elemento: 'Agua', regente: 'Luna', desde: '21 de junio', hasta: '22 de julio',
      sol: 'Tu esencia es protectora. Necesitás pertenecer, cuidar y tener un refugio. La memoria y la familia pesan mucho en vos.',
      luna: 'Sentís todo y lo guardás. Te calma tu casa, tu gente y la comida de siempre.',
      asc: 'Te mostrás con cautela hasta que confiás. La gente te percibe sensible y maternal.',
      clima: 'Saturno y Neptuno cruzan tu zona profesional. Es un año de más responsabilidad en el trabajo y de definir tu vocación.',
      amor: 'Plutón en Acuario profundiza la intimidad: se habla de lo que antes se callaba.',
      dinero: 'Júpiter en Leo hasta fines de julio trae más ingresos y mejor valoración de lo que hacés.',
      bienestar: 'Urano pide descanso y tiempo de silencio. Los sueños traen información.',
      fechas: ['Febrero: el eclipse del 6 toca dinero compartido, deudas o herencias.', 'Agosto: el eclipse del 2 abre una entrada nueva de dinero.']
    },
    {
      nombre: 'Leo', elemento: 'Fuego', regente: 'Sol', desde: '23 de julio', hasta: '22 de agosto',
      sol: 'Tu esencia es generosa y expresiva. Necesitás brillar, crear y que reconozcan lo que das.',
      luna: 'Sentís con intensidad y orgullo. Te calma que te mimen y te presten atención.',
      asc: 'Entrás y se nota. La gente te percibe con calidez, seguridad y presencia.',
      clima: 'Júpiter está en tu signo hasta fines de julio. Es tu año de expansión: más confianza, más visibilidad y oportunidades que llegan por mostrarte.',
      amor: 'Plutón en Acuario cambia a fondo la pareja y las sociedades. Los vínculos se sinceran.',
      dinero: 'Desde agosto Júpiter pasa a tu zona de ingresos y lo sembrado en la primera mitad empieza a rendir.',
      bienestar: 'Saturno en Aries invita a estudiar o viajar con un plan. Cuidá el corazón y la espalda.',
      fechas: ['Febrero: el eclipse del 6 mueve pareja o sociedades.', 'Agosto: el eclipse del 2 cae en tu signo y marca un comienzo personal.']
    },
    {
      nombre: 'Virgo', elemento: 'Tierra', regente: 'Mercurio', desde: '23 de agosto', hasta: '22 de septiembre',
      sol: 'Tu esencia es de servicio y detalle. Necesitás orden, ser útil y mejorar lo que tocás.',
      luna: 'Sentís y enseguida analizás. Te calma ordenar, limpiar y tener una rutina.',
      asc: 'Te mostrás con prolijidad y discreción. La gente te percibe como una persona eficiente y observadora.',
      clima: 'Júpiter entra en tu signo a fines de julio y empieza un año de crecimiento personal. La primera mitad prepara el terreno desde adentro.',
      amor: 'Saturno y Neptuno piden sinceridad en la intimidad y orden en lo compartido.',
      dinero: 'Urano en Géminis sacude la profesión: cambios de rumbo, de jefatura o de forma de trabajar.',
      bienestar: 'Plutón en Acuario transforma tus hábitos. Lo que cambies en la rutina se nota en el cuerpo.',
      fechas: ['Febrero: el eclipse del 6 reorganiza trabajo diario y salud.', 'Agosto: el eclipse del 2 cierra una etapa interna antes del crecimiento.']
    },
    {
      nombre: 'Libra', elemento: 'Aire', regente: 'Venus', desde: '23 de septiembre', hasta: '22 de octubre',
      sol: 'Tu esencia busca equilibrio. Necesitás compañía, belleza y acuerdos. Te cuesta decidir sin consultar.',
      luna: 'Sentís en relación con otra persona. Te calma la armonía y que nadie esté enojado.',
      asc: 'Te mostrás amable y con buen gusto. La gente te percibe como una persona diplomática y agradable.',
      clima: 'Saturno y Neptuno están en tu zona de pareja y sociedades. Los vínculos se ponen a prueba: los firmes se comprometen más y los flojos se terminan.',
      amor: 'Año de definiciones. Se formaliza lo que tiene base real.',
      dinero: 'Júpiter en Leo trae contactos, grupos y gente que te abre puertas.',
      bienestar: 'Desde agosto conviene bajar el ritmo y descansar más.',
      fechas: ['Febrero: el eclipse del 6 mueve el romance y la creatividad.', 'Agosto: el eclipse del 2 renueva amistades y proyectos de grupo.']
    },
    {
      nombre: 'Escorpio', elemento: 'Agua', regente: 'Plutón y Marte', desde: '23 de octubre', hasta: '21 de noviembre',
      sol: 'Tu esencia es intensa. Necesitás ir al fondo, confiar del todo o nada, y cambiar de piel cada tanto.',
      luna: 'Sentís con profundidad y no olvidás. Te calma la intimidad y saber la verdad.',
      asc: 'Te mostrás con reserva y mirada firme. La gente te percibe como una persona magnética y difícil de engañar.',
      clima: 'Saturno y Neptuno ordenan tu trabajo diario y tu salud. Es un año de rutinas nuevas y de hacerte cargo del cuerpo.',
      amor: 'Urano en Géminis trae sorpresas en la intimidad y en lo que se comparte de a dos.',
      dinero: 'Júpiter en Leo hasta fines de julio favorece la profesión: reconocimiento, ascenso o más clientela.',
      bienestar: 'Plutón en Acuario remueve temas de familia y de casa. Sanar ahí te alivia.',
      fechas: ['Febrero: el eclipse del 6 toca hogar y familia.', 'Agosto: el eclipse del 2 marca un cambio profesional.']
    },
    {
      nombre: 'Sagitario', elemento: 'Fuego', regente: 'Júpiter', desde: '22 de noviembre', hasta: '21 de diciembre',
      sol: 'Tu esencia es exploradora. Necesitás horizonte, sentido y decir la verdad como la ves.',
      luna: 'Sentís con optimismo y necesitás espacio. Te calma viajar, reírte y aprender algo.',
      asc: 'Te mostrás con entusiasmo y franqueza. La gente te percibe como una persona alegre y directa.',
      clima: 'Júpiter, tu regente, recorre Leo y te da ganas de viajar, estudiar y ampliar tu mundo. Desde agosto empuja tu profesión.',
      amor: 'Urano en Géminis trae imprevistos en la pareja. Saturno pide compromiso con lo que te da alegría.',
      dinero: 'La segunda mitad del año favorece ascensos y reconocimiento.',
      bienestar: 'Disciplina con lo que disfrutás: deporte, arte, juego.',
      fechas: ['Febrero: el eclipse del 6 trae noticias, firmas o un estudio nuevo.', 'Agosto: el eclipse del 2 abre un viaje o un cambio de creencias.']
    },
    {
      nombre: 'Capricornio', elemento: 'Tierra', regente: 'Saturno', desde: '22 de diciembre', hasta: '19 de enero',
      sol: 'Tu esencia es de responsabilidad. Necesitás metas, estructura y ver resultados con el tiempo.',
      luna: 'Sentís con contención y te cuesta mostrarlo. Te calma tener todo bajo control y cumplir.',
      asc: 'Te mostrás con seriedad y medida. La gente te percibe como una persona madura y confiable.',
      clima: 'Saturno, tu regente, está en tu zona de hogar junto con Neptuno. Es un año para ordenar la casa, la familia y las raíces.',
      amor: 'Júpiter en Leo profundiza la intimidad y los acuerdos de a dos.',
      dinero: 'Plutón en Acuario cambia tu relación con el dinero. Urano renueva tu forma de trabajar.',
      bienestar: 'Desde agosto, un viaje o un estudio te renuevan.',
      fechas: ['Febrero: el eclipse del 6 mueve tus ingresos.', 'Agosto: el eclipse del 2 toca dinero compartido, deudas o herencias.']
    },
    {
      nombre: 'Acuario', elemento: 'Aire', regente: 'Urano y Saturno', desde: '20 de enero', hasta: '18 de febrero',
      sol: 'Tu esencia es libre y original. Necesitás independencia, amistades y una causa en la que creer.',
      luna: 'Sentís con distancia y necesitás aire. Te calma tu grupo y que no te invadan.',
      asc: 'Te mostrás con un estilo distinto y con ideas propias. La gente te percibe como una persona amistosa e impredecible.',
      clima: 'Plutón está en tu signo y te cambia a fondo. El eclipse de febrero cae en Acuario y marca un comienzo personal.',
      amor: 'Júpiter en Leo hasta fines de julio favorece la pareja y las sociedades: encuentros, compromisos y acuerdos.',
      dinero: 'Desde agosto se mueven recursos compartidos: créditos, inversiones, herencias.',
      bienestar: 'Saturno en Aries ordena tu cabeza: estudiar y escribir te hace bien.',
      fechas: ['Febrero: el eclipse del 6 cae en tu signo.', 'Agosto: el eclipse del 2 define un tema de pareja o de sociedad.']
    },
    {
      nombre: 'Piscis', elemento: 'Agua', regente: 'Neptuno y Júpiter', desde: '19 de febrero', hasta: '20 de marzo',
      sol: 'Tu esencia es sensible y compasiva. Necesitás soñar, crear y sentirte en conexión con algo más grande.',
      luna: 'Sentís lo propio y lo ajeno. Te calma la música, el agua y estar un rato en soledad.',
      asc: 'Te mostrás con suavidad y algo de misterio. La gente te percibe como una persona empática y soñadora.',
      clima: 'Saturno y Neptuno ordenan tu economía y tus valores. Es un año para ponerle precio justo a lo que hacés.',
      amor: 'Desde fines de julio Júpiter entra en tu zona de pareja: encuentros y compromisos.',
      dinero: 'Hasta julio el crecimiento está en el trabajo diario. Urano mueve casa y familia.',
      bienestar: 'Buen año para mejorar hábitos y revisar la salud.',
      fechas: ['Febrero: el eclipse del 6 cierra una etapa interna.', 'Agosto: el eclipse del 2 reorganiza trabajo y rutina.']
    }
  ];

  // America/Argentina/Salta es la zona horaria que la base internacional le asigna a La Pampa.
  D.zonas = [
    { nombre: 'La Pampa, Río Negro, Neuquén, Salta', id: 'America/Argentina/Salta' },
    { nombre: 'Buenos Aires y Ciudad de Buenos Aires', id: 'America/Argentina/Buenos_Aires' },
    { nombre: 'Córdoba, Santa Fe, Entre Ríos, Corrientes, Misiones, Chaco, Formosa, Santiago del Estero', id: 'America/Argentina/Cordoba' },
    { nombre: 'Mendoza', id: 'America/Argentina/Mendoza' },
    { nombre: 'San Luis', id: 'America/Argentina/San_Luis' },
    { nombre: 'San Juan', id: 'America/Argentina/San_Juan' },
    { nombre: 'La Rioja', id: 'America/Argentina/La_Rioja' },
    { nombre: 'Catamarca y Chubut', id: 'America/Argentina/Catamarca' },
    { nombre: 'Tucumán', id: 'America/Argentina/Tucuman' },
    { nombre: 'Jujuy', id: 'America/Argentina/Jujuy' },
    { nombre: 'Santa Cruz', id: 'America/Argentina/Rio_Gallegos' },
    { nombre: 'Tierra del Fuego', id: 'America/Argentina/Ushuaia' },
    { nombre: 'Uruguay', id: 'America/Montevideo' },
    { nombre: 'Chile', id: 'America/Santiago' }
  ];

  D.lugares = [
    { nombre: 'Toay', lat: -36.67, lon: -64.38, zona: 'America/Argentina/Salta' },
    { nombre: 'Santa Rosa', lat: -36.62, lon: -64.29, zona: 'America/Argentina/Salta' },
    { nombre: 'General Pico', lat: -35.66, lon: -63.76, zona: 'America/Argentina/Salta' },
    { nombre: 'General Acha', lat: -37.38, lon: -64.6, zona: 'America/Argentina/Salta' },
    { nombre: 'Eduardo Castex', lat: -35.92, lon: -64.29, zona: 'America/Argentina/Salta' },
    { nombre: 'Realicó', lat: -35.04, lon: -64.25, zona: 'America/Argentina/Salta' },
    { nombre: 'Victorica', lat: -36.22, lon: -65.44, zona: 'America/Argentina/Salta' },
    { nombre: 'Macachín', lat: -37.14, lon: -63.67, zona: 'America/Argentina/Salta' },
    { nombre: 'Guatraché', lat: -37.67, lon: -63.53, zona: 'America/Argentina/Salta' },
    { nombre: 'Intendente Alvear', lat: -35.24, lon: -63.59, zona: 'America/Argentina/Salta' },
    { nombre: '25 de Mayo', lat: -37.77, lon: -67.72, zona: 'America/Argentina/Salta' },
    { nombre: 'Ciudad de Buenos Aires', lat: -34.61, lon: -58.38, zona: 'America/Argentina/Buenos_Aires' },
    { nombre: 'Córdoba', lat: -31.42, lon: -64.18, zona: 'America/Argentina/Cordoba' },
    { nombre: 'Bahía Blanca', lat: -38.72, lon: -62.27, zona: 'America/Argentina/Buenos_Aires' }
  ];
})(this);
