(function () {
  const el = Render.el;
  const $ = (id) => document.getElementById(id);
  const CLAVE = 'luzazul_armados';
  const TOPE = 20;
  const SORTEOS = {
    tarotAnual: (p) => { p.ms = Lecturas.sacarArcanos(12); },
    tres: (p) => { p.cs = Lecturas.sacarArcanos(3); },
    runas: (p) => { p.rs = Lecturas.sacar(24, p.rs.length); }
  };

  // Armado en curso: { id, n, ti, nota, rg, sig, ps, quitadas }. Cada parte lleva una clave k que no viaja en el enlace.
  let armado = null;
  const abiertas = new Set();

  const leerGuardados = () => JSON.parse(localStorage.getItem(CLAVE) || '[]');

  function guardar() {
    const lista = leerGuardados().filter((a) => a.id !== armado.id);
    lista.unshift({ ...armado, cuando: new Date().toISOString() });
    localStorage.setItem(CLAVE, JSON.stringify(lista.slice(0, TOPE)));
  }

  function pintarGuardados() {
    const lista = leerGuardados();
    $('guardados').hidden = lista.length === 0;
    $('guardados-lista').textContent = '';
    for (const a of lista) {
      const li = el('li');
      const dia = new Date(a.cuando).toLocaleDateString('es-AR', { day: 'numeric', month: 'long' });
      const abrir = boton('Abrir', () => abrirMesa(a));
      const borrar = boton('Borrar', () => {
        localStorage.setItem(CLAVE, JSON.stringify(leerGuardados().filter((x) => x.id !== a.id)));
        pintarGuardados();
      });
      const acciones = el('span');
      acciones.append(abrir, ' ', borrar);
      li.append(el('span', '', `${a.n}, ${a.ps.length} ${a.ps.length === 1 ? 'parte' : 'partes'}, ${dia}`), acciones);
      $('guardados-lista').append(li);
    }
  }

  function boton(texto, alTocar, clase) {
    const b = el('button', clase || '', texto);
    b.type = 'button';
    b.addEventListener('click', alTocar);
    return b;
  }

  const nombreParte = (p) => {
    if (p.t === 'libre') return p.ti || 'Texto tuyo';
    const nombre = Lecturas.TIPOS.find((t) => t.id === p.t).nombre;
    return p.t === 'horoscopo' ? `${nombre}, ${Datos.signos[p.sg].nombre}` : nombre;
  };

  function cuerpoLibre(p, resumen, i) {
    const titulo = el('input');
    titulo.type = 'text';
    titulo.placeholder = 'Título de esta parte';
    titulo.setAttribute('aria-label', 'Título de esta parte');
    titulo.value = p.ti;
    const texto = el('textarea');
    texto.setAttribute('aria-label', 'Texto');
    texto.value = p.tx;
    titulo.addEventListener('input', () => {
      p.ti = titulo.value.trim();
      resumen.textContent = `${i + 1}. ${nombreParte(p)}`;
      guardar();
    });
    texto.addEventListener('input', () => {
      p.tx = texto.value;
      guardar();
    });
    const caja = el('div', 'campo');
    caja.append(titulo, texto);
    return caja;
  }

  function pintarPartes() {
    const contenedor = $('partes');
    contenedor.textContent = '';
    armado.ps.forEach((p, i) => {
      const caja = el('details', 'parte');
      caja.open = abiertas.has(p.k);
      caja.addEventListener('toggle', () => (caja.open ? abiertas.add(p.k) : abiertas.delete(p.k)));
      const resumen = el('summary', '', `${i + 1}. ${nombreParte(p)}`);
      const mover = (hacia) => () => {
        [armado.ps[i], armado.ps[hacia]] = [armado.ps[hacia], armado.ps[i]];
        cambio();
      };
      const subir = boton('Subir', mover(i - 1), 'boton boton-linea boton-chico');
      subir.disabled = i === 0;
      const bajar = boton('Bajar', mover(i + 1), 'boton boton-linea boton-chico');
      bajar.disabled = i === armado.ps.length - 1;
      const quitar = boton('Quitar', () => {
        armado.ps.splice(i, 1);
        if (p.t !== 'libre') armado.quitadas.push(p);
        cambio();
      }, 'boton boton-linea boton-chico');
      const barra = el('div', 'acciones');
      barra.append(subir, bajar, quitar);
      if (SORTEOS[p.t]) {
        barra.append(boton(p.t === 'runas' ? 'Sacar otras runas' : 'Sacar otras cartas', () => {
          SORTEOS[p.t](p);
          delete p.x;
          cambio();
        }, 'boton boton-linea boton-chico'));
      }
      caja.append(resumen, barra);
      if (p.t === 'libre') {
        caja.append(cuerpoLibre(p, resumen, i));
      } else {
        const cuerpo = el('div', 'lectura');
        Render.pintarBloques(Lecturas.armar({ n: armado.n, ...p }).bloques, cuerpo, {
          editable: true,
          alEditar(id, texto) {
            p.x = p.x || {};
            p.x[id] = texto;
            guardar();
          }
        });
        caja.append(cuerpo);
      }
      contenedor.append(caja);
    });

    $('quitadas').textContent = '';
    armado.quitadas.forEach((p, i) => {
      $('quitadas').append(boton(`Volver a poner: ${nombreParte(p)}`, () => {
        armado.quitadas.splice(i, 1);
        armado.ps.push(p);
        cambio();
      }, 'boton boton-linea boton-chico'));
    });
  }

  function cambio() {
    guardar();
    pintarPartes();
  }

  function sincronizar() {
    armado.ti = $('a-ti').value.trim();
    armado.nota = $('nota').value.trim();
    armado.rg = Envio.leerRegalo();
    guardar();
  }

  function datos() {
    sincronizar();
    const d = {
      t: 'conjunto', n: armado.n,
      ps: armado.ps
        .filter((p) => p.t !== 'libre' || p.tx.trim())
        .map(({ k, ...parte }) => (parte.t === 'libre' ? { ...parte, ti: parte.ti || 'Algo más' } : parte))
    };
    if (armado.ti) d.ti = armado.ti;
    if (armado.nota) d.nota = armado.nota;
    if (armado.rg) d.rg = armado.rg;
    return d;
  }

  function abrirMesa(a) {
    armado = a;
    abiertas.clear();
    $('mesa-titulo').textContent = `Armado de ${a.n}`;
    $('a-ti').value = a.ti || '';
    $('a-ti').placeholder = `La lectura completa de ${a.n}`;
    $('nota').value = a.nota || '';
    Envio.ponerRegalo(a.rg);
    $('estado').textContent = '';
    $('telefono').value = '';
    pintarPartes();
    $('paso-datos').hidden = true;
    $('paso-mesa').hidden = false;
    window.scrollTo(0, 0);
  }

  Persona.preparar();
  for (const [id, e] of Object.entries(Datos.enfoques)) {
    const o = el('option', '', e.nombre);
    o.value = id;
    $('a-enf').append(o);
  }

  $('form-armado').addEventListener('submit', (evento) => {
    evento.preventDefault();
    const p = Persona.leer();
    $('armado-error').hidden = !p.error;
    if (p.error) {
      $('armado-error').textContent = p.error;
      return;
    }
    const ps = Lecturas.prearmar({ ...p, enf: $('a-enf').value, mazo: $('a-mazo').value, q: $('a-q').value.trim() });
    ps.forEach((parte, i) => { parte.k = i; });
    abrirMesa({ id: Date.now().toString(36), n: p.pila, ti: '', nota: '', rg: null, sig: ps.length, ps, quitadas: [] });
    guardar();
  });

  $('sumar-texto').addEventListener('click', () => {
    const parte = { t: 'libre', ti: '', tx: '', k: armado.sig++ };
    armado.ps.push(parte);
    abiertas.add(parte.k);
    cambio();
  });

  $('volver').addEventListener('click', () => {
    sincronizar();
    pintarGuardados();
    $('paso-mesa').hidden = true;
    $('paso-datos').hidden = false;
    window.scrollTo(0, 0);
  });

  for (const id of ['a-ti', 'nota', 'rg-de', 'rg-oc', 'rg-msj']) $(id).addEventListener('change', sincronizar);

  Envio.conectar(datos);
  pintarGuardados();
})();
