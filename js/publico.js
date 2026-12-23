(function () {
  const D = Datos;
  const el = Render.el;
  const $ = (id) => document.getElementById(id);
  const wa = (texto) => `https://wa.me/${Config.whatsapp}?text=${encodeURIComponent(texto)}`;

  function botonWhatsApp(rotulo, texto) {
    const a = el('a', 'boton', rotulo);
    a.href = wa(texto);
    a.rel = 'noopener';
    return a;
  }

  function precio(id) {
    const valor = Config.precios[id];
    return valor ? `Valor: $ ${valor}.` : 'Consultá el valor por WhatsApp.';
  }

  for (const a of document.querySelectorAll('[data-wa]')) {
    a.href = wa(a.dataset.wa);
    a.rel = 'noopener';
  }

  $('cielo').innerHTML = Render.cruzDelSur();

  const resultado = $('orientador-resultado');
  for (const opcion of D.orientador) {
    const li = el('li');
    const boton = el('button', '', opcion.texto);
    boton.type = 'button';
    boton.setAttribute('aria-pressed', 'false');
    boton.addEventListener('click', () => {
      for (const b of $('orientador').querySelectorAll('button')) b.setAttribute('aria-pressed', String(b === boton));
      const s = D.servicios.find((x) => x.id === opcion.servicio);
      resultado.textContent = '';
      resultado.append(
        el('h3', '', `Te conviene empezar por: ${s.nombre}`),
        el('p', '', s.texto),
        el('p', 'nota', precio(s.id)),
        botonWhatsApp('Consultar por WhatsApp', `Hola Silvia. ${opcion.texto}. Quiero consultar por ${s.nombre}.`)
      );
      resultado.hidden = false;
    });
    li.append(boton);
    $('orientador').append(li);
  }

  for (const s of D.servicios) {
    const art = el('article', 'sesion');
    art.append(el('h3', '', s.nombre), el('p', 'sesion-bajada', s.bajada), el('p', '', s.texto));
    const dato = [s.modalidad, precio(s.id)].filter(Boolean).join('. ');
    art.append(el('p', 'dato', dato));
    const enlace = el('a', '', 'Consultar por WhatsApp');
    enlace.href = wa(`Hola Silvia. Quiero consultar por ${s.nombre}.`);
    enlace.rel = 'noopener';
    art.append(enlace);
    $('lista-sesiones').append(art);
  }

  for (const r of D.regalos) {
    const art = el('article', 'sesion');
    const enlace = el('a', '', 'Pedir por WhatsApp');
    enlace.href = wa(`Hola Silvia. ${r.pedido}`);
    enlace.rel = 'noopener';
    art.append(el('h3', '', r.nombre), el('p', '', r.texto), enlace);
    $('lista-regalos').append(art);
  }

  for (const { p, r } of D.preguntas) {
    const d = el('details');
    d.append(el('summary', '', p), el('p', '', r));
    $('lista-preguntas').append(d);
  }

  D.MESES.forEach((mes, i) => {
    const o = el('option', '', mes);
    o.value = String(i + 1);
    $('anio-mes').append(o);
  });

  $('form-anio').addEventListener('submit', (evento) => {
    evento.preventDefault();
    const nombre = $('anio-nombre').value.trim();
    const dia = Number($('anio-dia').value);
    const mes = Number($('anio-mes').value);
    const valido = nombre && dia >= 1 && dia <= new Date(2000, mes, 0).getDate();
    $('anio-error').hidden = Boolean(valido);
    $('anio-resultado').hidden = !valido;
    if (!valido) {
      $('anio-error').textContent = 'poné tu nombre y un día que exista en ese mes.';
      return;
    }
    const numero = Numerologia.anioPersonal(dia, mes, Config.anio);
    const anio = D.anios[numero];
    const caja = $('anio-resultado');
    caja.textContent = '';
    caja.append(
      el('h3', '', `${nombre}, tu año personal en ${Config.anio} es el ${numero}. ${anio.titulo}.`),
      el('p', '', anio.texto),
      el('p', '', `Palabra del año: ${anio.palabra}.`),
      el('p', 'nota', 'La lectura completa trae tus doce meses, tus días de más fuerza, tres oportunidades, tres cuidados y tres consejos.'),
      botonWhatsApp('Pedir mi 2027 completo', `Hola Silvia. Soy ${nombre}. Mi año personal en ${Config.anio} es el ${numero} y quiero la lectura completa.`)
    );
  });

  $('form-akashicos').addEventListener('submit', (evento) => {
    evento.preventDefault();
    const nombre = $('ak-nombre').value.trim();
    const fecha = $('ak-fecha').value;
    $('ak-error').hidden = Boolean(nombre && fecha);
    if (!nombre || !fecha) {
      $('ak-error').textContent = 'faltan el nombre completo o la fecha de nacimiento.';
      return;
    }
    const [a, m, d] = fecha.split('-');
    const pregunta = $('ak-pregunta').value.trim();
    const renglones = [
      'Hola Silvia. Quiero una lectura de registros akáshicos.',
      `Nombre completo: ${nombre}`,
      `Fecha de nacimiento: ${d}/${m}/${a}`,
      `Tema: ${$('ak-tema').value}`
    ];
    if (pregunta) renglones.push(`Mi pregunta: ${pregunta}`);
    window.open(wa(renglones.join('\n')), '_blank', 'noopener');
  });
})();
