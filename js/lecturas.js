(function (raiz) {
  const D = raiz.Datos;
  const C = raiz.Config;

  const TIPOS = [
    { id: 'anual', nombre: 'Tu 2027 mes a mes', bajada: 'Año personal, los doce meses y los días de más fuerza.' },
    { id: 'numerologica', nombre: 'Carta numerológica', bajada: 'Camino de vida, alma, expresión y personalidad.' },
    { id: 'pareja', nombre: 'Compatibilidad de pareja', bajada: 'La afinidad de dos personas por sus números.' },
    { id: 'tarotAnual', nombre: 'Tarot del año', bajada: 'La carta de su 2027 y una carta para cada mes.' },
    { id: 'tres', nombre: 'Tirada de tres cartas', bajada: 'Cuatro tiradas a elegir y la carta de síntesis.' },
    { id: 'runas', nombre: 'Runas', bajada: 'Una runa de consejo o la tirada de las tres Nornas.' },
    { id: 'natal', nombre: 'Sol, Luna y Ascendente', bajada: 'Los tres puntos de la carta natal, calculados.' },
    { id: 'horoscopo', nombre: 'Horóscopo 2027', bajada: 'El año de su signo con el cielo real de 2027.' },
    { id: 'grupo', nombre: 'Tarot para grupos', bajada: 'Una carta por persona y la carta del encuentro.' },
    { id: 'sesion', nombre: 'Devolución de sesión', bajada: 'Lo que apareció en la sesión, escrito por vos.' },
    { id: 'regalo', nombre: 'Vale de regalo', bajada: 'Para regalar una sesión con nombre y dedicatoria.' }
  ];

  const PLANTILLAS = {
    akashicos: { nombre: 'Registros akáshicos', secciones: ['Tu pregunta', 'Lo que apareció', 'Para llevarte'] },
    tarot: { nombre: 'Tarot egipcio y runas', secciones: ['Tu pregunta', 'Lo que mostraron las cartas y las runas', 'El consejo'] },
    reiki: { nombre: 'Reiki', secciones: ['Cómo llegaste', 'Lo que trabajamos', 'Cuidados para estos días'] },
    biodescodificacion: { nombre: 'Biodescodificación', secciones: ['El tema que trajiste', 'Lo que miramos', 'Para seguir en casa'] },
    carta: { nombre: 'Carta natal', secciones: ['Tu Sol, tu Luna y tu Ascendente', 'Lo que se mueve este año', 'Para tener presente'] }
  };

  function codificar(datos) {
    const bytes = new TextEncoder().encode(JSON.stringify(datos));
    let binario = '';
    for (const b of bytes) binario += String.fromCharCode(b);
    return btoa(binario).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodificar(texto) {
    const binario = atob(texto.replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(binario, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  // Sin prototipo: la clave llega en el enlace y tiene que existir acá.
  const OCASIONES = {
    __proto__: null,
    navidad: 'Para esta Navidad',
    anio: 'Para recibir el año nuevo',
    reyes: 'Para Reyes',
    cumple: 'Por tu cumpleaños'
  };

  function sacar(total, cantidad) {
    const mazo = Array.from({ length: total }, (_, i) => i);
    const azar = new Uint32Array(total);
    crypto.getRandomValues(azar);
    for (let i = total - 1; i > 0; i--) {
      const j = azar[i] % (i + 1);
      [mazo[i], mazo[j]] = [mazo[j], mazo[i]];
    }
    return mazo.slice(0, cantidad);
  }
  const sacarArcanos = (cantidad) => sacar(22, cantidad).map((i) => i + 1);

  // p: { f: {dia, mes, anio}, hora: 'HH:MM' o '', lugar: {lat, lon} o null, zona }
  function datosNatal(p) {
    const A = raiz.Astro;
    const f = p.f;
    if (!p.hora) {
      const c = A.cartaSinHora(f.anio, f.mes, f.dia, A.desfaseLocal(f.anio, f.mes, f.dia, 12, 0, p.zona));
      return { so: c.sol, lu: c.luna, as: null };
    }
    const [hora, minuto] = p.hora.split(':').map(Number);
    const desfaseMin = A.desfaseLocal(f.anio, f.mes, f.dia, hora, minuto, p.zona);
    const lugar = p.lugar || { lat: 0, lon: 0 };
    const c = A.carta({ anio: f.anio, mes: f.mes, dia: f.dia, hora, minuto, desfaseMin, latitud: lugar.lat, longitud: lugar.lon });
    return { so: [A.signo(c.sol)], lu: [A.signo(c.luna)], as: p.lugar ? A.signo(c.ascendente) : null };
  }

  // Todas las lecturas que salen solas de un nombre completo y una fecha. Con pregunta suma la tirada de tres cartas y las tres runas.
  function prearmar(p) {
    const N = raiz.Numerologia;
    const f = p.f;
    const cv = N.caminoDeVida(f.dia, f.mes, f.anio);
    const ex = N.expresion(p.nombre);
    const natal = datosNatal(p);
    const partes = [
      { t: 'anual', ap: N.anioPersonal(f.dia, f.mes, C.anio), enf: p.enf || 'general' },
      { t: 'numerologica', cv, al: N.alma(p.nombre), ex, pe: N.personalidad(p.nombre), di: N.diaDeNacimiento(f.dia), ma: N.madurez(cv, ex) },
      { t: 'tarotAnual', mazo: p.mazo, c: N.cartaDelAnio(f.dia, f.mes, C.anio), ms: sacarArcanos(12) },
      { t: 'natal', ...natal },
      // Sin la hora, a quien nació el día en que el Sol cambia de signo le tocan los dos.
      ...natal.so.map((sg) => ({ t: 'horoscopo', sg }))
    ];
    if (p.q) {
      partes.push({ t: 'tres', q: p.q, ti: 'tiempo', mazo: p.mazo, cs: sacarArcanos(3) });
      partes.push({ t: 'runas', q: p.q, rs: sacar(24, 3) });
    } else {
      partes.push({ t: 'runas', q: '', rs: sacar(24, 1) });
    }
    return partes;
  }

  function carta(numero, mazo) {
    const a = D.arcanos[numero];
    const egipcio = mazo !== 'marsella';
    return {
      numero,
      nombre: egipcio ? a.egipcio : a.marsella,
      alterno: egipcio ? a.marsella : a.egipcio,
      clave: a.clave,
      datos: a
    };
  }

  // "Tu hija Caro" y "El equipo" se cargan con mayúscula: en la frase quedan "de tu hija Caro" y "del equipo".
  const enMedio = (nombre) => nombre.replace(/^(Tus?|Tod[oa]s?|El|L[ao]s?) /, (m) => m.toLowerCase());
  const deQuien = (de) => `de ${enMedio(de)}`.replace(/^de el /, 'del ');

  function nombreNumero(n) {
    return `${n} (${D.numeros[n].palabra})`;
  }

  const ARMADORES = {
    __proto__: null,
    anual(d, tx) {
      const anio = D.anios[d.ap];
      const enfoque = D.enfoques[d.enf || 'general'];
      const meses = D.MESES.map((mes, i) => {
        const numero = raiz.Numerologia.mesPersonal(d.ap, i + 1);
        return {
          rotulo: mes, numero,
          palabra: D.mesesPersonales[numero].palabra,
          texto: D.mesesPersonales[numero].texto,
          fuerte: enfoque.numeros.includes(numero),
          dias: raiz.Numerologia.diasDePoder(d.ap, i + 1, C.anio)
        };
      });
      return {
        titulo: `El ${C.anio} de ${d.n}`,
        bajada: `Lectura numerológica del año. Enfoque: ${enfoque.nombre.toLowerCase()}.`,
        destacados: [
          `Año personal ${d.ap}`,
          anio.titulo,
          `Palabra del año: ${anio.palabra}`,
          `Meses fuertes: ${meses.filter((m) => m.fuerte).map((m) => m.rotulo).join(', ')}`
        ],
        bloques: [
          { id: 'universal', tipo: 'parrafo', titulo: D.anioUniversal.titulo, texto: tx('universal', D.anioUniversal.texto) },
          { id: 'anio', tipo: 'parrafo', titulo: `Tu año personal es ${d.ap}. ${anio.titulo}`, texto: tx('anio', anio.texto) },
          {
            id: 'meses', tipo: 'meses', titulo: 'Tus doce meses',
            nota: `Cada mes tiene su número. Los que dicen "mes fuerte" son los mejores para ${enfoque.para}. Los días de más fuerza repiten el número de tu año.`,
            meses
          },
          { id: 'op', tipo: 'lista', titulo: 'Tres oportunidades', items: anio.oportunidades },
          { id: 'cu', tipo: 'lista', titulo: 'Tres cuidados', items: anio.cuidados },
          { id: 'co', tipo: 'lista', titulo: 'Tres consejos', items: anio.consejos },
          {
            id: 'ficha', tipo: 'ficha', titulo: 'Para acompañar tu año',
            pares: [['Color', anio.color], ['Cristal', anio.cristal], ['Palabra', anio.palabra], ['Práctica', anio.practica]]
          }
        ]
      };
    },

    numerologica(d, tx) {
      const filas = [
        ['cv', 'Camino de vida', 'camino'],
        ['al', 'Número del alma', 'alma'],
        ['ex', 'Número de expresión', 'expresion'],
        ['pe', 'Número de personalidad', 'personalidad'],
        ['di', 'Don del día de nacimiento', 'don']
      ];
      const bloques = filas.map(([clave, rotulo, campo]) => ({
        id: clave, tipo: 'parrafo',
        titulo: `${rotulo}: ${nombreNumero(d[clave])}`,
        texto: tx(clave, D.numeros[d[clave]][campo])
      }));
      bloques.push({
        id: 'ma', tipo: 'parrafo',
        titulo: `Número de madurez: ${nombreNumero(d.ma)}`,
        texto: tx('ma', `Suma tu camino de vida y tu expresión. Marca hacia dónde madura tu vida después de los cuarenta: ${D.numeros[d.ma].palabra.toLowerCase()}. ${D.numeros[d.ma].alma}`)
      });
      return {
        titulo: `La carta numerológica de ${d.n}`,
        bajada: 'Hecha con el nombre completo y la fecha de nacimiento.',
        destacados: [
          `Camino de vida ${nombreNumero(d.cv)}`,
          `Alma ${nombreNumero(d.al)}`,
          `Expresión ${nombreNumero(d.ex)}`,
          `Personalidad ${nombreNumero(d.pe)}`
        ],
        bloques
      };
    },

    pareja(d, tx) {
      const pct = raiz.Numerologia.afinidadPareja(d.cv, d.cv2, d.al, d.al2);
      const nivel = D.nivelesAfinidad.find((n) => pct >= n.desde);
      return {
        titulo: `${d.n} y ${d.n2}`,
        bajada: 'Compatibilidad de pareja por numerología.',
        destacados: [`Afinidad: ${pct} %`, nivel.nombre, `${d.n}: camino ${d.cv}`, `${d.n2}: camino ${d.cv2}`],
        bloques: [
          { id: 'af', tipo: 'parrafo', titulo: `Afinidad: ${pct} %. ${nivel.nombre}`, texto: tx('af', nivel.texto) },
          { id: 'p1', tipo: 'parrafo', titulo: `Cómo ama ${d.n}. Camino de vida ${nombreNumero(d.cv)}`, texto: tx('p1', D.numeros[d.cv].amor + ' ' + D.numeros[d.al].alma) },
          { id: 'p2', tipo: 'parrafo', titulo: `Cómo ama ${d.n2}. Camino de vida ${nombreNumero(d.cv2)}`, texto: tx('p2', D.numeros[d.cv2].amor + ' ' + D.numeros[d.al2].alma) },
          { id: 'co', tipo: 'lista', titulo: 'Tres consejos para la pareja', items: nivel.consejos },
          { id: 'nota', tipo: 'parrafo', titulo: 'Cómo se calcula', texto: tx('nota', 'El porcentaje combina el camino de vida de cada persona, que sale de la fecha de nacimiento, con el número del alma, que sale de las vocales del nombre. Es una orientación. La pareja la hacen dos personas que se eligen.') }
        ]
      };
    },

    tarotAnual(d, tx) {
      const anual = carta(d.c, d.mazo);
      return {
        titulo: `${d.n}, estas son tus cartas`,
        bajada: `Tarot del año ${C.anio}: tu carta del año y una carta para cada mes.`,
        destacados: [`Carta del año: ${anual.nombre}`, anual.clave, anual.datos.consejo],
        bloques: [
          {
            id: 'anual', tipo: 'cartas', titulo: 'La carta de tu año',
            nota: 'Sale de sumar tu día y tu mes de nacimiento con el año.',
            cartas: [{
              ...anual, id: 'anual', posicion: `Tu ${C.anio}`,
              texto: tx('anual', `${anual.datos.general} En el amor: ${anual.datos.amor} En el trabajo y el dinero: ${anual.datos.trabajo} Consejo: ${anual.datos.consejo}`)
            }]
          },
          {
            id: 'meses', tipo: 'cartas', titulo: 'Una carta para cada mes', compacto: true,
            cartas: d.ms.map((numero, i) => {
              const c = carta(numero, d.mazo);
              return { ...c, id: 'm' + i, posicion: D.MESES[i], texto: tx('m' + i, `${c.clave}. ${c.datos.consejo}`) };
            })
          }
        ]
      };
    },

    tres(d, tx) {
      const tirada = D.tiradas[d.ti];
      const cartas = d.cs.map((numero, i) => {
        const c = carta(numero, d.mazo);
        return { ...c, id: 'c' + i, posicion: tirada.posiciones[i].nombre, texto: tx('c' + i, `${tirada.posiciones[i].guia} ${c.datos.general} Consejo: ${c.datos.consejo}`) };
      });
      const sintesis = carta(raiz.Numerologia.quintaesencia(d.cs), d.mazo);
      const bloques = [];
      if (d.q) bloques.push({ id: 'q', tipo: 'cita', titulo: 'Tu pregunta', texto: d.q });
      bloques.push({ id: 'cartas', tipo: 'cartas', titulo: tirada.nombre, cartas });
      bloques.push({
        id: 'sintesis', tipo: 'cartas', titulo: 'La carta de síntesis',
        nota: 'Sale de sumar los números de las tres cartas.',
        cartas: [{ ...sintesis, id: 'sintesis', posicion: 'Síntesis', texto: tx('sintesis', `${sintesis.datos.general} Consejo: ${sintesis.datos.consejo}`) }]
      });
      return {
        titulo: `La lectura de ${d.n}`,
        bajada: `Tirada de tres cartas: ${tirada.nombre.toLowerCase()}.`,
        destacados: cartas.map((c) => `${c.posicion}: ${c.nombre}`).concat(`Síntesis: ${sintesis.nombre}`),
        bloques
      };
    },

    runas(d, tx) {
      const una = d.rs.length === 1;
      const runas = d.rs.map((indice, i) => {
        const r = D.runas[indice];
        const posicion = una ? 'Consejo' : D.nornas[i].nombre;
        const guia = una ? '' : D.nornas[i].guia + ' ';
        return { ...r, id: 'r' + i, posicion, texto: tx('r' + i, `${guia}${r.mensaje} Consejo: ${r.consejo}`) };
      });
      const bloques = [];
      if (d.q) bloques.push({ id: 'q', tipo: 'cita', titulo: 'Tu pregunta', texto: d.q });
      bloques.push({
        id: 'runas', tipo: 'runas', titulo: una ? 'La runa de consejo' : 'Las tres Nornas',
        nota: una ? '' : 'Urd, Verdandi y Skuld tejen lo que fue, lo que es y lo que puede ser.',
        runas
      });
      return {
        titulo: `Las runas de ${d.n}`,
        bajada: una ? (d.q ? 'Una runa para el tema que trajiste.' : 'Una runa de consejo.') : 'Tirada de tres runas.',
        destacados: runas.map((r) => `${r.posicion}: ${r.nombre}, ${r.palabra.toLowerCase()}`),
        bloques
      };
    },

    natal(d, tx) {
      const nombres = (lista) => lista.map((i) => D.signos[i].nombre).join(' o ');
      const textos = (lista, campo) => lista.map((i) => (lista.length > 1 ? `Si es ${D.signos[i].nombre}: ` : '') + D.signos[i][campo]).join(' ');
      const duda = ' Ese día el astro cambió de signo: con la hora de nacimiento se define cuál es.';
      const bloques = [
        { id: 'so', tipo: 'parrafo', titulo: `Sol en ${nombres(d.so)}`, texto: tx('so', textos(d.so, 'sol') + (d.so.length > 1 ? duda : '')) },
        { id: 'lu', tipo: 'parrafo', titulo: `Luna en ${nombres(d.lu)}`, texto: tx('lu', textos(d.lu, 'luna') + (d.lu.length > 1 ? duda : '')) }
      ];
      if (d.as !== null && d.as !== undefined) {
        bloques.push({ id: 'as', tipo: 'parrafo', titulo: `Ascendente en ${D.signos[d.as].nombre}`, texto: tx('as', D.signos[d.as].asc) });
      } else {
        bloques.push({ id: 'as', tipo: 'parrafo', titulo: 'Ascendente', texto: tx('as', 'Para calcular el Ascendente hacen falta la hora y el lugar de nacimiento. La hora figura en la partida.') });
      }
      bloques.push({ id: 'cierre', tipo: 'parrafo', titulo: 'Lo que sigue', texto: tx('cierre', 'El Sol es tu esencia, la Luna es tu mundo emocional y el Ascendente es tu forma de salir al mundo. La carta natal completa suma los demás planetas y las doce casas, y se mira en sesión.') });
      const destacados = [`Sol en ${nombres(d.so)}`, `Luna en ${nombres(d.lu)}`];
      if (d.as !== null && d.as !== undefined) destacados.push(`Ascendente en ${D.signos[d.as].nombre}`);
      return {
        titulo: `El cielo de ${d.n}`,
        bajada: 'Sol, Luna y Ascendente de tu carta natal.',
        destacados,
        bloques
      };
    },

    horoscopo(d, tx) {
      const s = D.signos[d.sg];
      return {
        titulo: `${s.nombre} en ${C.anio}`,
        bajada: `Horóscopo del año para ${d.n}.`,
        destacados: [`${s.nombre}, signo de ${s.elemento.toLowerCase()}`, `Regente: ${s.regente}`].concat(s.fechas),
        bloques: [
          { id: 'cielo', tipo: 'parrafo', titulo: D.cielo2027.titulo, texto: tx('cielo', D.cielo2027.texto) },
          { id: 'clima', tipo: 'parrafo', titulo: `El año de ${s.nombre}`, texto: tx('clima', s.clima) },
          { id: 'amor', tipo: 'parrafo', titulo: 'Amor y vínculos', texto: tx('amor', s.amor) },
          { id: 'dinero', tipo: 'parrafo', titulo: 'Trabajo y dinero', texto: tx('dinero', s.dinero) },
          { id: 'bienestar', tipo: 'parrafo', titulo: 'Bienestar', texto: tx('bienestar', s.bienestar) },
          { id: 'fechas', tipo: 'lista', titulo: 'Dos momentos para anotar', items: s.fechas }
        ]
      };
    },

    grupo(d, tx) {
      const delGrupo = carta(d.cg, d.mazo);
      return {
        titulo: d.n,
        bajada: 'Tarot para grupos: una carta para cada persona.',
        destacados: d.ps.map((p, i) => `${p}: ${carta(d.cs[i], d.mazo).nombre}`).slice(0, 6),
        bloques: [
          {
            id: 'grupo', tipo: 'cartas', titulo: 'La carta del encuentro',
            cartas: [{ ...delGrupo, id: 'grupo', posicion: 'Para el grupo', texto: tx('grupo', `${delGrupo.datos.general} Consejo: ${delGrupo.datos.consejo}`) }]
          },
          {
            id: 'personas', tipo: 'cartas', titulo: 'La carta de cada persona', compacto: true,
            cartas: d.ps.map((persona, i) => {
              const c = carta(d.cs[i], d.mazo);
              return { ...c, id: 'p' + i, posicion: persona, texto: tx('p' + i, `${c.datos.general} Consejo: ${c.datos.consejo}`) };
            })
          }
        ]
      };
    },

    sesion(d, tx) {
      const plantilla = PLANTILLAS[d.sv];
      return {
        titulo: `${plantilla.nombre}: la sesión de ${d.n}`,
        bajada: d.fecha ? `Sesión del ${d.fecha}.` : 'Lo que apareció en tu sesión.',
        destacados: [plantilla.nombre].concat(plantilla.secciones),
        bloques: plantilla.secciones
          .map((titulo, i) => ({ id: 's' + i, tipo: 'parrafo', titulo, texto: tx('s' + i, d.ss[i] || '') }))
          .filter((b) => b.texto)
      };
    },

    libre(d) {
      return { titulo: d.ti, bajada: '', destacados: [], bloques: [{ id: 'tx', tipo: 'texto', texto: d.tx }] };
    },

    // ps: lecturas de una misma persona, en el orden en que se leen. Cada una hereda el nombre.
    conjunto(d) {
      const partes = d.ps.map((p) => {
        if (p.t === 'conjunto') throw new Error('Una lectura completa no puede llevar otra adentro');
        return armar({ n: d.n, ...p });
      });
      const bloques = partes.flatMap((m) => [{ tipo: 'capitulo', titulo: m.titulo, bajada: m.bajada }].concat(m.bloques));
      if (d.au) {
        bloques.push({
          tipo: 'parrafo', titulo: 'Cómo se armó esta lectura',
          texto: `La página la armó sola con el nombre y la fecha de nacimiento. Las cartas de cada mes y la runa salieron al azar en ese momento. Si querés que ${C.terapeuta.split(' ')[0]} la mire con vos, o tenés una pregunta puntual, escribile por WhatsApp.`
        });
      }
      return {
        titulo: d.ti || `La lectura completa de ${d.n}`,
        bajada: partes.length > 1 ? `Tiene ${partes.length} partes, para leer con tiempo.` : partes.map((m) => m.bajada).join(''),
        destacados: partes.map((m) => m.destacados[0]).filter(Boolean),
        bloques
      };
    },

    regalo(d) {
      return {
        titulo: 'Vale de regalo',
        bajada: `Para ${d.n}.`,
        destacados: [d.sv, `De parte ${deQuien(d.de)}`].concat(d.vence ? [`Válido hasta el ${d.vence}`] : []),
        bloques: [{
          id: 'vale', tipo: 'vale', para: d.n, de: deQuien(d.de), sesion: d.sv, mensaje: d.msj || '', vence: d.vence || '',
          ocasion: OCASIONES[d.oc] || ''
        }]
      };
    }
  };

  function armar(d) {
    const armador = ARMADORES[d.t];
    if (!armador) throw new Error('Tipo de lectura desconocido');
    const tx = (id, porDefecto) => (d.x && d.x[id] !== undefined ? d.x[id] : porDefecto);
    const modelo = armador(d, tx);
    modelo.tipo = d.t;
    modelo.para = d.n;
    if (d.nota) modelo.bloques.push({ id: 'nota_silvia', tipo: 'cita', titulo: `Unas palabras de ${C.terapeuta.split(' ')[0]}`, texto: d.nota });
    if (d.rg) {
      modelo.regaloDe = deQuien(d.rg.de);
      modelo.bloques.unshift({
        tipo: 'dedicatoria', para: d.n, de: modelo.regaloDe, mensaje: d.rg.msj || '',
        ocasion: OCASIONES[d.rg.oc] || ''
      });
    }
    return modelo;
  }

  const SALUDOS = {
    anual: (d) => `Hola ${d.n}. Te preparé tu lectura del ${C.anio}: tu año personal, mes a mes, con tus días de más fuerza.`,
    numerologica: (d) => `Hola ${d.n}. Ya está tu carta numerológica, hecha con tu nombre completo y tu fecha de nacimiento.`,
    pareja: (d) => `Hola ${d.n}. Acá va la compatibilidad de ${d.n} y ${d.n2} por numerología.`,
    tarotAnual: (d) => `Hola ${d.n}. Estas son tus cartas del ${C.anio}: la carta de tu año y una para cada mes.`,
    tres: (d) => `Hola ${d.n}. Ya tiré las cartas para tu pregunta. Acá está la lectura.`,
    runas: (d) => `Hola ${d.n}. Consulté las runas por tu tema. Esto es lo que salió.`,
    natal: (d) => `Hola ${d.n}. Calculé tu Sol${d.as === null ? ' y tu Luna' : ', tu Luna y tu Ascendente'}. Es el primer paso de tu carta natal.`,
    horoscopo: (d) => `Hola ${d.n}. Te mando el horóscopo ${C.anio} de tu signo.`,
    grupo: (d) => `Hola. Les mando las cartas que salieron en ${enMedio(d.n)}, una para cada persona.`,
    conjunto: (d) => `Hola ${d.n}. Ya está tu lectura completa.${d.ps.length > 1 ? ` Tiene ${d.ps.length} partes, para leer con tiempo.` : ''}`,
    sesion: (d) => `Hola ${d.n}. Te dejo por escrito lo que apareció en tu sesión, para que lo tengas a mano.`,
    regalo: (d) => `Hola ${d.n}. Tenés un regalo ${deQuien(d.de)} en ${C.marca}: ${d.sv}. Cuando quieras coordinamos el día.`
  };

  function mensaje(d, enlace) {
    const partes = [d.rg ? `Hola ${d.n}. Tenés un regalo ${deQuien(d.rg.de)}, una lectura de ${C.marca}: ${armar(d).titulo}.` : SALUDOS[d.t](d)];
    if (enlace) partes.push(`La podés abrir acá:\n${enlace}`);
    partes.push(`${C.terapeuta}\n${C.marca}`);
    return partes.join('\n\n');
  }

  raiz.Lecturas = { TIPOS, PLANTILLAS, OCASIONES, armar, codificar, decodificar, mensaje, carta, sacar, sacarArcanos, datosNatal, prearmar };
})(this);
