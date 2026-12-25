(function () {
  const N = Numerologia;
  const D = Datos;
  const el = Render.el;
  const CLAVE_HISTORIAL = 'luzazul_lecturas';
  const SIN_DEDICATORIA = ['regalo', 'sesion', 'grupo'];
  const TOPE_HISTORIAL = 40;

  const estado = { tipo: null, datos: null };
  const $ = (id) => document.getElementById(id);

  const { sacar, sacarArcanos } = Lecturas;

  const opcionesArcanos = Object.entries(D.arcanos).map(([n, a]) => [n, `${n}. ${a.egipcio} (Marsella: ${a.marsella})`]);
  const opcionesRunas = D.runas.map((r, i) => [String(i), `${r.nombre}, ${r.palabra.toLowerCase()}`]);
  const manual = (v) => v.modo === 'manual';

  const NOMBRE = { id: 'n', tipo: 'texto', rotulo: 'Nombre de quien consulta', ejemplo: 'Laura' };
  const MAZO = { id: 'mazo', tipo: 'select', rotulo: 'Mazo', opciones: [['egipcio', 'Tarot egipcio'], ['marsella', 'Tarot de Marsella']] };
  const MODO = { id: 'modo', tipo: 'select', rotulo: '¿Quién saca las cartas?', opciones: [['auto', 'Las saca la herramienta'], ['manual', 'Cargo las que salieron en mi mesa']] };
  const PREGUNTA = { id: 'q', tipo: 'textoLargo', rotulo: 'Pregunta o tema', opcional: true, ejemplo: '¿Me conviene aceptar el trabajo nuevo?' };

  const FORMULARIOS = {
    anual: {
      campos: [
        NOMBRE,
        { id: 'nac', tipo: 'diaMes', rotulo: 'Día y mes de nacimiento' },
        { id: 'enf', tipo: 'select', rotulo: 'Enfoque del año', opciones: Object.entries(D.enfoques).map(([id, e]) => [id, e.nombre]) }
      ],
      datos: (v) => ({ n: v.n, ap: N.anioPersonal(v.nac.dia, v.nac.mes, Config.anio), enf: v.enf })
    },

    numerologica: {
      campos: [
        { id: 'n', tipo: 'texto', rotulo: 'Nombre completo, como figura en el documento', ejemplo: 'Laura Beatriz Gómez', sirve: (n) => N.alma(n) && N.personalidad(n) },
        { id: 'f', tipo: 'fecha', rotulo: 'Fecha de nacimiento' }
      ],
      datos(v) {
        const cv = N.caminoDeVida(v.f.dia, v.f.mes, v.f.anio);
        const ex = N.expresion(v.n);
        return { n: v.n, cv, al: N.alma(v.n), ex, pe: N.personalidad(v.n), di: N.diaDeNacimiento(v.f.dia), ma: N.madurez(cv, ex) };
      }
    },

    pareja: {
      campos: [
        { id: 'n', tipo: 'texto', rotulo: 'Nombre de la primera persona', ejemplo: 'Laura', sirve: N.alma },
        { id: 'f', tipo: 'fecha', rotulo: 'Su fecha de nacimiento' },
        { id: 'n2', tipo: 'texto', rotulo: 'Nombre de la segunda persona', ejemplo: 'Martín', sirve: N.alma },
        { id: 'f2', tipo: 'fecha', rotulo: 'Su fecha de nacimiento' }
      ],
      datos: (v) => ({
        n: v.n, n2: v.n2,
        cv: N.caminoDeVida(v.f.dia, v.f.mes, v.f.anio), cv2: N.caminoDeVida(v.f2.dia, v.f2.mes, v.f2.anio),
        al: N.alma(v.n), al2: N.alma(v.n2)
      })
    },

    tarotAnual: {
      campos: [
        NOMBRE,
        { id: 'nac', tipo: 'diaMes', rotulo: 'Día y mes de nacimiento' },
        MAZO, MODO
      ].concat(D.MESES.map((mes, i) => ({ id: 'm' + i, tipo: 'select', rotulo: `Carta de ${mes.toLowerCase()}`, opciones: opcionesArcanos, visible: manual }))),
      datos: (v) => ({
        n: v.n, mazo: v.mazo,
        c: N.cartaDelAnio(v.nac.dia, v.nac.mes, Config.anio),
        ms: manual(v) ? D.MESES.map((_, i) => Number(v['m' + i])) : sacarArcanos(12)
      })
    },

    tres: {
      campos: [
        NOMBRE, PREGUNTA,
        { id: 'ti', tipo: 'select', rotulo: 'Tirada', opciones: Object.entries(D.tiradas).map(([id, t]) => [id, t.nombre]) },
        MAZO, MODO
      ].concat([0, 1, 2].map((i) => ({
        id: 'c' + i, tipo: 'select', opciones: opcionesArcanos, visible: manual, unica: true,
        rotulo: (v) => `Carta de la posición "${D.tiradas[v.ti].posiciones[i].nombre}"`
      }))),
      datos: (v) => ({
        n: v.n, q: v.q || '', ti: v.ti, mazo: v.mazo,
        cs: manual(v) ? [0, 1, 2].map((i) => Number(v['c' + i])) : sacarArcanos(3)
      })
    },

    runas: {
      campos: [
        NOMBRE, PREGUNTA,
        { id: 'cant', tipo: 'select', rotulo: 'Tirada', opciones: [['3', 'Las tres Nornas: lo que fue, lo que es y lo que puede ser'], ['1', 'Una runa de consejo']] },
        { ...MODO, rotulo: '¿Quién saca las runas?', opciones: [['auto', 'Las saca la herramienta'], ['manual', 'Cargo las que salieron en mi mesa']] }
      ].concat([0, 1, 2].map((i) => ({
        id: 'r' + i, tipo: 'select', opciones: opcionesRunas, unica: true,
        visible: (v) => manual(v) && i < Number(v.cant),
        rotulo: (v) => (v.cant === '1' ? 'Runa' : `Runa de ${D.nornas[i].nombre}`)
      }))),
      datos(v) {
        const cantidad = Number(v.cant);
        const rs = manual(v) ? Array.from({ length: cantidad }, (_, i) => Number(v['r' + i])) : sacar(24, cantidad);
        return { n: v.n, q: v.q || '', rs };
      }
    },

    natal: {
      campos: [
        NOMBRE,
        { id: 'f', tipo: 'fecha', rotulo: 'Fecha de nacimiento' },
        { id: 'hora', tipo: 'hora', rotulo: 'Hora de nacimiento', opcional: true, ayuda: 'Figura en la partida. Sin la hora no se calcula el Ascendente.' },
        { id: 'lugar', tipo: 'select', rotulo: 'Lugar de nacimiento', opciones: [['', 'Elegí el lugar']].concat(D.lugares.map((l, i) => [String(i), l.nombre]), [['otro', 'Otro lugar: cargo latitud y longitud']]) },
        { id: 'lat', tipo: 'numero', rotulo: 'Latitud en grados (Sur con signo menos)', ejemplo: '-36.62', visible: (v) => v.lugar === 'otro' },
        { id: 'lon', tipo: 'numero', rotulo: 'Longitud en grados (Oeste con signo menos)', ejemplo: '-64.29', visible: (v) => v.lugar === 'otro' },
        { id: 'zona', tipo: 'select', rotulo: 'Hora oficial del lugar', opciones: D.zonas.map((z) => [z.id, z.nombre]), visible: (v) => v.lugar === 'otro', ayuda: 'La herramienta busca sola qué hora regía ese día, con los cambios de horario de cada época.' }
      ],
      datos(v) {
        const lugar = v.lugar === 'otro' ? { lat: v.lat, lon: v.lon, zona: v.zona } : D.lugares[Number(v.lugar)];
        return { n: v.n, ...Lecturas.datosNatal({ f: v.f, hora: v.hora, lugar, zona: lugar.zona }) };
      }
    },

    horoscopo: {
      campos: [
        NOMBRE,
        { id: 'sg', tipo: 'select', rotulo: 'Signo', opciones: D.signos.map((s, i) => [String(i), `${s.nombre} (${s.desde} al ${s.hasta})`]) }
      ],
      datos: (v) => ({ n: v.n, sg: Number(v.sg) })
    },

    grupo: {
      campos: [
        { id: 'n', tipo: 'texto', rotulo: 'Nombre del encuentro', ejemplo: 'El cumpleaños de Marta' },
        { id: 'ps', tipo: 'lineas', rotulo: 'Quiénes participan, un nombre por renglón (hasta 21)' },
        MAZO
      ],
      datos(v) {
        const cartas = sacarArcanos(v.ps.length + 1);
        return { n: v.n, mazo: v.mazo, ps: v.ps, cs: cartas.slice(1), cg: cartas[0] };
      }
    },

    sesion: {
      campos: [
        { id: 'sv', tipo: 'select', rotulo: 'Sesión', opciones: Object.entries(Lecturas.PLANTILLAS).map(([id, p]) => [id, p.nombre]) },
        NOMBRE,
        { id: 'fecha', tipo: 'texto', rotulo: 'Fecha de la sesión', opcional: true, ejemplo: '22 de diciembre de 2026' }
      ].concat([0, 1, 2].map((i) => ({
        id: 's' + i, tipo: 'textoLargo', opcional: i > 0,
        rotulo: (v) => Lecturas.PLANTILLAS[v.sv].secciones[i]
      }))),
      datos: (v) => ({ n: v.n, sv: v.sv, fecha: v.fecha || '', ss: [v.s0, v.s1 || '', v.s2 || ''] })
    },

    regalo: {
      campos: [
        { id: 'n', tipo: 'texto', rotulo: '¿Para quién es?', ejemplo: 'Laura' },
        { id: 'de', tipo: 'texto', rotulo: '¿Quién lo regala?', ejemplo: 'Tu hija Caro' },
        { id: 'sv', tipo: 'select', rotulo: 'Sesión que se regala', opciones: D.servicios.map((s) => [s.nombre, s.nombre]) },
        { id: 'oc', tipo: 'select', rotulo: 'Ocasión', opcional: true, opciones: [['', 'Sin ocasión'], ['navidad', 'Navidad'], ['anio', 'Año nuevo'], ['reyes', 'Reyes'], ['cumple', 'Cumpleaños']] },
        { id: 'msj', tipo: 'textoLargo', rotulo: 'Dedicatoria', opcional: true },
        { id: 'vence', tipo: 'texto', rotulo: 'Válido hasta', opcional: true, ejemplo: '31 de marzo de 2027' }
      ],
      datos: (v) => ({ n: v.n, de: v.de, sv: v.sv, oc: v.oc, msj: v.msj || '', vence: v.vence || '' })
    }
  };

  function control(etiqueta, id) {
    const nodo = document.createElement(etiqueta);
    nodo.id = id;
    return nodo;
  }

  function selectCon(id, opciones) {
    const s = control('select', id);
    for (const [valor, texto] of opciones) {
      const o = el('option', '', texto);
      o.value = valor;
      s.append(o);
    }
    return s;
  }

  function numero(id, min, max, ejemplo) {
    const i = control('input', id);
    i.type = 'number';
    i.inputMode = 'numeric';
    i.min = min;
    i.max = max;
    i.placeholder = ejemplo;
    return i;
  }

  const CONTROLES = {
    texto(c, id) {
      const i = control('input', id);
      i.type = 'text';
      i.autocomplete = 'off';
      if (c.ejemplo) i.placeholder = c.ejemplo;
      return { nodos: [i], leer: () => i.value.trim() };
    },
    textoLargo(c, id) {
      const t = control('textarea', id);
      if (c.ejemplo) t.placeholder = c.ejemplo;
      return { nodos: [t], leer: () => t.value.trim() };
    },
    lineas(c, id) {
      const t = control('textarea', id);
      return { nodos: [t], leer: () => t.value.split('\n').map((l) => l.trim()).filter(Boolean) };
    },
    numero(c, id) {
      const i = control('input', id);
      i.type = 'number';
      i.step = 'any';
      if (c.ejemplo) i.placeholder = c.ejemplo;
      return { nodos: [i], leer: () => (i.value === '' ? '' : Number(i.value)) };
    },
    hora(c, id) {
      const i = control('input', id);
      i.type = 'time';
      return { nodos: [i], leer: () => i.value };
    },
    select(c, id) {
      const s = selectCon(id, c.opciones);
      return { nodos: [s], leer: () => s.value };
    },
    diaMes(c, id) {
      const dia = numero(id, 1, 31, 'Día');
      const mes = selectCon(id + '_m', D.MESES.map((m, i) => [String(i + 1), m]));
      mes.setAttribute('aria-label', 'Mes');
      const fila = el('div', 'fila fila-dos');
      fila.append(dia, mes);
      return { nodos: [fila], leer: () => (dia.value === '' ? '' : { dia: Number(dia.value), mes: Number(mes.value) }) };
    },
    fecha(c, id) {
      const dia = numero(id, 1, 31, 'Día');
      const mes = selectCon(id + '_m', D.MESES.map((m, i) => [String(i + 1), m]));
      mes.setAttribute('aria-label', 'Mes');
      const anio = numero(id + '_a', 1900, new Date().getFullYear(), 'Año');
      anio.setAttribute('aria-label', 'Año');
      const fila = el('div', 'fila fila-fecha');
      fila.append(dia, mes, anio);
      return {
        nodos: [fila],
        leer: () => (dia.value === '' || anio.value === '' ? '' : { dia: Number(dia.value), mes: Number(mes.value), anio: Number(anio.value) })
      };
    }
  };

  function fechaInvalida(valor) {
    const anio = valor.anio || 2000;
    const ultimo = new Date(anio, valor.mes, 0).getDate();
    if (valor.dia < 1 || valor.dia > ultimo) return true;
    return valor.anio !== undefined && (valor.anio < 1900 || valor.anio > new Date().getFullYear());
  }

  let camposActivos = [];

  function armarFormulario(tipo) {
    const form = $('form');
    form.textContent = '';
    camposActivos = FORMULARIOS[tipo].campos.map((c) => {
      const id = 'f_' + c.id;
      const caja = el('div', 'campo');
      const rotulo = el('label');
      rotulo.htmlFor = id;
      const { nodos, leer } = CONTROLES[c.tipo](c, id);
      caja.append(rotulo, ...nodos);
      if (c.ayuda) caja.append(el('p', 'ayuda', c.ayuda));
      form.append(caja);
      return { def: c, caja, rotulo, leer };
    });
    actualizarFormulario();
  }

  function valores() {
    const v = {};
    for (const campo of camposActivos) v[campo.def.id] = campo.leer();
    return v;
  }

  function actualizarFormulario() {
    const v = valores();
    for (const { def, caja, rotulo } of camposActivos) {
      caja.hidden = Boolean(def.visible) && !def.visible(v);
      const texto = typeof def.rotulo === 'function' ? def.rotulo(v) : def.rotulo;
      rotulo.textContent = def.opcional ? `${texto} (opcional)` : texto;
    }
  }

  function errores(v) {
    const lista = [];
    for (const { def, caja, rotulo } of camposActivos) {
      if (caja.hidden) continue;
      const valor = v[def.id];
      const vacio = valor === '' || (Array.isArray(valor) && valor.length === 0);
      if (vacio && !def.opcional) lista.push(`falta "${rotulo.textContent}"`);
      else if (!vacio && (def.tipo === 'fecha' || def.tipo === 'diaMes') && fechaInvalida(valor)) lista.push(`"${rotulo.textContent}" no es una fecha válida`);
      else if (def.sirve && !def.sirve(valor)) lista.push(`en "${rotulo.textContent}" va el nombre escrito entero, sin iniciales`);
      else if (def.tipo === 'lineas' && valor.length > 21) lista.push('entran hasta 21 personas por tirada');
    }
    const unicas = camposActivos.filter((x) => x.def.unica && !x.caja.hidden).map((x) => v[x.def.id]);
    if (new Set(unicas).size < unicas.length) lista.push('hay una carta o runa repetida');
    return lista;
  }

  function elegirTipo(tipo) {
    estado.tipo = tipo;
    const info = Lecturas.TIPOS.find((t) => t.id === tipo);
    $('form-titulo').textContent = info.nombre;
    $('form-bajada').textContent = info.bajada;
    armarFormulario(tipo);
    $('form-error').hidden = true;
    $('paso-tipo').hidden = true;
    $('paso-form').hidden = false;
    $('paso-vista').hidden = true;
    window.scrollTo(0, 0);
  }

  function leerHistorial() {
    return JSON.parse(localStorage.getItem(CLAVE_HISTORIAL) || '[]');
  }

  function guardarEnHistorial(datos) {
    const lista = leerHistorial().filter((e) => e.id !== datos.id);
    lista.unshift({ id: datos.id, cuando: new Date().toISOString(), datos });
    localStorage.setItem(CLAVE_HISTORIAL, JSON.stringify(lista.slice(0, TOPE_HISTORIAL)));
    pintarHistorial();
  }

  function pintarHistorial() {
    const lista = leerHistorial();
    $('historial-seccion').hidden = lista.length === 0;
    const ul = $('historial');
    ul.textContent = '';
    for (const entrada of lista) {
      const li = el('li');
      const tipo = Lecturas.TIPOS.find((t) => t.id === entrada.datos.t).nombre;
      const dia = new Date(entrada.cuando).toLocaleDateString('es-AR', { day: 'numeric', month: 'long' });
      const abrir = el('button', '', 'Abrir');
      abrir.type = 'button';
      abrir.addEventListener('click', () => mostrar(entrada.datos));
      li.append(el('span', '', `${entrada.datos.n}. ${tipo}, ${dia}`), abrir);
      ul.append(li);
    }
  }

  function mostrar(datos) {
    estado.datos = datos;
    $('nota').value = datos.nota || '';
    Envio.ponerRegalo(datos.rg);
    $('rg').hidden = SIN_DEDICATORIA.includes(datos.t);
    Render.pintar(Lecturas.armar(datos), $('vista'), {
      editable: true,
      alEditar(id, texto) {
        datos.x = datos.x || {};
        datos.x[id] = texto;
      }
    });
    $('paso-tipo').hidden = true;
    $('paso-vista').hidden = false;
    $('estado').textContent = '';
    $('telefono').value = '';
    $('paso-vista').scrollIntoView();
  }

  function datosFinales() {
    const d = estado.datos;
    const nota = $('nota').value.trim();
    if (nota) d.nota = nota;
    else delete d.nota;
    const rg = $('rg').hidden ? null : Envio.leerRegalo();
    if (rg) d.rg = rg;
    else delete d.rg;
    guardarEnHistorial(d);
    const { id, ...paraEnviar } = d;
    return paraEnviar;
  }

  function iniciar() {
    const tipos = $('tipos');
    for (const t of Lecturas.TIPOS) {
      const li = el('li');
      const boton = el('button');
      boton.type = 'button';
      boton.append(el('strong', '', t.nombre), el('span', '', t.bajada));
      boton.addEventListener('click', () => elegirTipo(t.id));
      li.append(boton);
      tipos.append(li);
    }

    $('form').addEventListener('input', actualizarFormulario);
    $('form').addEventListener('submit', (evento) => {
      evento.preventDefault();
      const v = valores();
      const fallas = errores(v);
      $('form-error').hidden = fallas.length === 0;
      if (fallas.length) {
        $('form-error').textContent = fallas.join('; ') + '.';
        return;
      }
      const datos = { t: estado.tipo, id: Date.now().toString(36), ...FORMULARIOS[estado.tipo].datos(v) };
      guardarEnHistorial(datos);
      mostrar(datos);
    });

    $('volver').addEventListener('click', () => {
      $('paso-form').hidden = true;
      $('paso-vista').hidden = true;
      $('paso-tipo').hidden = false;
      window.scrollTo(0, 0);
    });

    Envio.conectar(datosFinales);
    $('borrar-historial').addEventListener('click', () => {
      localStorage.removeItem(CLAVE_HISTORIAL);
      pintarHistorial();
    });

    pintarHistorial();
  }

  iniciar();
})();
