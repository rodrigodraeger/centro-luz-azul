(function (raiz) {
  const C = raiz.Config;
  const COLOR = { noche: '#0B1B32', profundo: '#10284A', azul: '#173C68', dorado: '#D0B880', marfil: '#F0F4F7' };
  const ROMANOS = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII'];

  // Cruz del Sur y los dos Punteros, con ascensión recta (horas) y declinación (grados) de catálogo.
  const ESTRELLAS = {
    acrux: [12.443, -63.1, 3.2], mimosa: [12.795, -59.69, 2.8], gacrux: [12.519, -57.11, 2.6],
    imai: [12.252, -58.75, 2.0], intrometida: [12.356, -60.4, 1.4],
    rigil: [14.66, -60.83, 3.4], hadar: [14.064, -60.37, 2.9]
  };
  const LINEAS = [['gacrux', 'acrux'], ['mimosa', 'imai'], ['rigil', 'hadar']];

  function proyectar(ancho, alto) {
    const cosDec = Math.cos((-60 * Math.PI) / 180);
    const puntos = {};
    for (const [nombre, [ar, dec, radio]] of Object.entries(ESTRELLAS)) {
      puntos[nombre] = { x: (ar - 12.2) * 15 * cosDec, y: -dec - 56.5, radio };
    }
    const escala = Math.min(ancho / 19.5, alto / 7.5);
    for (const p of Object.values(puntos)) {
      p.x = p.x * escala + ancho * 0.03;
      p.y = p.y * escala + alto * 0.05;
    }
    return puntos;
  }

  function cruzDelSur() {
    const ancho = 520;
    const alto = 200;
    const p = proyectar(ancho, alto);
    const lineas = LINEAS.map(([a, b]) => `<line x1="${p[a].x.toFixed(1)}" y1="${p[a].y.toFixed(1)}" x2="${p[b].x.toFixed(1)}" y2="${p[b].y.toFixed(1)}"/>`).join('');
    const puntos = Object.values(p).map((e) => `<circle cx="${e.x.toFixed(1)}" cy="${e.y.toFixed(1)}" r="${e.radio}"/>`).join('');
    return `<svg class="cielo" viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="La Cruz del Sur y los dos Punteros"><g fill="none" stroke="currentColor" stroke-width="0.8">${lineas}</g><g fill="currentColor">${puntos}</g></svg>`;
  }

  function el(etiqueta, clase, texto) {
    const nodo = document.createElement(etiqueta);
    if (clase) nodo.className = clase;
    if (texto !== undefined) nodo.textContent = texto;
    return nodo;
  }

  function parrafoEditable(bloqueId, texto, opciones) {
    const p = el('p', 'texto', texto);
    if (opciones.editable) {
      p.contentEditable = 'true';
      p.dataset.id = bloqueId;
      p.addEventListener('input', () => opciones.alEditar(bloqueId, p.textContent));
    }
    return p;
  }

  function naipe(c) {
    const n = el('div', 'naipe');
    n.append(el('span', 'naipe-numero', ROMANOS[c.numero]), el('span', 'naipe-nombre', c.nombre));
    return n;
  }

  function runa(r) {
    const n = el('div', 'naipe naipe-runa');
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 20 30');
    svg.setAttribute('aria-hidden', 'true');
    const trazo = document.createElementNS(NS, 'path');
    const atributos = { d: r.trazos, fill: 'none', stroke: 'currentColor', 'stroke-width': '1.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    for (const nombre in atributos) trazo.setAttribute(nombre, atributos[nombre]);
    svg.append(trazo);
    n.append(svg);
    n.append(el('span', 'naipe-nombre', r.nombre));
    return n;
  }

  const PINTORES = {
    capitulo(b) {
      const nodos = [el('h2', 'capitulo', b.titulo)];
      if (b.bajada) nodos.push(el('p', 'lectura-bajada', b.bajada));
      return nodos;
    },
    texto(b) {
      return b.texto.split('\n').filter((r) => r.trim()).map((r) => el('p', '', r));
    },
    dedicatoria(b) {
      const v = el('div', 'vale');
      if (b.ocasion) v.append(el('p', 'vale-titulo', b.ocasion));
      v.append(el('p', 'vale-sesion', `Un regalo para ${b.para}`), el('p', 'vale-linea', `De parte de ${b.de}`));
      if (b.mensaje) v.append(el('blockquote', 'cita', b.mensaje));
      return [v];
    },
    parrafo(b, o) {
      return [el('h2', '', b.titulo), parrafoEditable(b.id, b.texto, o)];
    },
    cita(b) {
      return [el('h2', '', b.titulo), el('blockquote', 'cita', b.texto)];
    },
    lista(b) {
      const ul = el('ul', 'lista');
      for (const item of b.items) ul.append(el('li', '', item));
      return [el('h2', '', b.titulo), ul];
    },
    ficha(b) {
      const dl = el('dl', 'ficha');
      for (const [rotulo, valor] of b.pares) dl.append(el('dt', '', rotulo), el('dd', '', valor));
      return [el('h2', '', b.titulo), dl];
    },
    meses(b) {
      const tabla = el('table', 'meses');
      const cabeza = el('thead');
      const fila = el('tr');
      for (const t of ['Mes', 'Número', 'Para qué sirve', 'Días de más fuerza']) fila.append(el('th', '', t));
      cabeza.append(fila);
      const cuerpo = el('tbody');
      for (const m of b.meses) {
        const tr = el('tr', m.fuerte ? 'fuerte' : '');
        const mes = el('td', 'mes', m.rotulo);
        if (m.fuerte) mes.append(el('span', 'marca', 'mes fuerte'));
        const numero = el('td', 'numero', `${m.numero}. ${m.palabra}`);
        tr.append(mes, numero, el('td', '', m.texto), el('td', 'dias', m.dias.join(', ')));
        cuerpo.append(tr);
      }
      tabla.append(cabeza, cuerpo);
      return [el('h2', '', b.titulo), el('p', 'nota', b.nota), tabla];
    },
    cartas(b, o) {
      const grupo = el('div', b.compacto ? 'tirada tirada-compacta' : 'tirada');
      for (const c of b.cartas) {
        const item = el('div', 'tirada-item');
        const cuerpo = el('div', 'tirada-texto');
        cuerpo.append(el('h3', '', `${c.posicion}: ${c.nombre}`));
        if (c.alterno !== c.nombre) cuerpo.append(el('p', 'alterno', `En el tarot de ${c.nombre === c.datos.egipcio ? 'Marsella' : 'egipcio'}: ${c.alterno}`));
        cuerpo.append(parrafoEditable(c.id, c.texto, o));
        item.append(naipe(c), cuerpo);
        grupo.append(item);
      }
      const nodos = [el('h2', '', b.titulo)];
      if (b.nota) nodos.push(el('p', 'nota', b.nota));
      nodos.push(grupo);
      return nodos;
    },
    runas(b, o) {
      const grupo = el('div', 'tirada');
      for (const r of b.runas) {
        const item = el('div', 'tirada-item');
        const cuerpo = el('div', 'tirada-texto');
        cuerpo.append(el('h3', '', `${r.posicion}: ${r.nombre}, ${r.palabra.toLowerCase()}`), parrafoEditable(r.id, r.texto, o));
        item.append(runa(r), cuerpo);
        grupo.append(item);
      }
      const nodos = [el('h2', '', b.titulo)];
      if (b.nota) nodos.push(el('p', 'nota', b.nota));
      nodos.push(grupo);
      return nodos;
    },
    vale(b) {
      const v = el('div', 'vale');
      v.append(
        el('p', 'vale-marca', C.marca),
        el('p', 'vale-titulo', b.ocasion ? `${b.ocasion}, un vale por una sesión` : 'Vale por una sesión'),
        el('p', 'vale-sesion', b.sesion),
        el('p', 'vale-linea', `Para ${b.para}`),
        el('p', 'vale-linea', `De parte de ${b.de}`)
      );
      if (b.mensaje) v.append(el('blockquote', 'cita', b.mensaje));
      if (b.vence) v.append(el('p', 'nota', `Válido hasta el ${b.vence}.`));
      v.append(el('p', 'nota', `Para coordinar el día, escribí por WhatsApp al ${C.whatsappVisible}.`));
      return [v];
    }
  };

  // opciones: { editable: boolean, alEditar: (id, texto) => void }
  function pintar(modelo, contenedor, opciones) {
    const o = opciones || { editable: false };
    contenedor.textContent = '';
    const cabecera = el('header', 'lectura-cabecera');
    cabecera.innerHTML = cruzDelSur();
    cabecera.append(el('p', 'lectura-marca', `${C.marca}. ${C.terapeuta}`), el('h1', '', modelo.titulo), el('p', 'lectura-bajada', modelo.bajada));
    contenedor.append(cabecera);
    pintarBloques(modelo.bloques, contenedor, o);
  }

  function pintarBloques(bloques, contenedor, o) {
    for (const bloque of bloques) {
      const seccion = el('section', `bloque bloque-${bloque.tipo}`);
      seccion.append(...PINTORES[bloque.tipo](bloque, o));
      contenedor.append(seccion);
    }
  }

  function partirEnRenglones(ctx, texto, anchoMaximo) {
    const renglones = [];
    let actual = '';
    for (const palabra of texto.split(' ')) {
      const prueba = actual ? `${actual} ${palabra}` : palabra;
      if (ctx.measureText(prueba).width > anchoMaximo && actual) {
        renglones.push(actual);
        actual = palabra;
      } else {
        actual = prueba;
      }
    }
    if (actual) renglones.push(actual);
    return renglones;
  }

  // Placa de 1080 x 1350 con el resumen de la lectura, para mandar como imagen.
  async function placa(modelo) {
    await Promise.all([document.fonts.load('400 72px Cinzel'), document.fonts.load('400 44px "EB Garamond"'), document.fonts.load('italic 400 44px "EB Garamond"')]);
    const lienzo = document.createElement('canvas');
    lienzo.width = 1080;
    lienzo.height = 1350;
    const ctx = lienzo.getContext('2d');
    ctx.fillStyle = COLOR.noche;
    ctx.fillRect(0, 0, 1080, 1350);

    const p = proyectar(620, 240);
    ctx.save();
    ctx.translate(400, 70);
    ctx.strokeStyle = COLOR.dorado;
    ctx.fillStyle = COLOR.dorado;
    ctx.lineWidth = 1.2;
    for (const [a, b] of LINEAS) {
      ctx.beginPath();
      ctx.moveTo(p[a].x, p[a].y);
      ctx.lineTo(p[b].x, p[b].y);
      ctx.stroke();
    }
    for (const e of Object.values(p)) {
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radio * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    const margen = 90;
    const ancho = 1080 - margen * 2;
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = COLOR.dorado;
    ctx.font = '400 30px Cinzel';
    ctx.fillText(C.marca.toUpperCase(), margen, 130);

    if (modelo.regaloDe) {
      ctx.fillStyle = COLOR.marfil;
      ctx.font = 'italic 400 38px "EB Garamond"';
      ctx.fillText(`Un regalo de ${modelo.regaloDe}`, margen, 368);
      ctx.fillStyle = COLOR.dorado;
    }

    let y = 430;
    ctx.font = '400 68px Cinzel';
    for (const renglon of partirEnRenglones(ctx, modelo.titulo.toUpperCase(), ancho)) {
      ctx.fillText(renglon, margen, y);
      y += 84;
    }
    ctx.fillStyle = COLOR.marfil;
    ctx.font = 'italic 400 40px "EB Garamond"';
    for (const renglon of partirEnRenglones(ctx, modelo.bajada, ancho)) {
      ctx.fillText(renglon, margen, y + 4);
      y += 52;
    }

    y += 56;
    ctx.strokeStyle = COLOR.dorado;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(margen, y - 40);
    ctx.lineTo(margen + 140, y - 40);
    ctx.stroke();

    ctx.font = '400 44px "EB Garamond"';
    const limite = 1180;
    for (const linea of modelo.destacados) {
      const renglones = partirEnRenglones(ctx, linea, ancho);
      if (y + renglones.length * 56 > limite) break;
      for (const renglon of renglones) {
        ctx.fillText(renglon, margen, y + 16);
        y += 56;
      }
      y += 18;
    }

    ctx.fillStyle = COLOR.dorado;
    ctx.font = '400 32px "EB Garamond"';
    ctx.fillText(`${C.terapeuta}, ${C.rol.toLowerCase()}`, margen, 1236);
    ctx.fillText(`@${C.instagram} | ${C.whatsappVisible}`, margen, 1282);
    return lienzo;
  }

  raiz.Render = { pintar, pintarBloques, placa, cruzDelSur, el, COLOR };
})(this);
