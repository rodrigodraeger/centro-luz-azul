(function (raiz) {
  const D = raiz.Datos;
  const $ = (id) => document.getElementById(id);

  function opciones(id, pares) {
    for (const [valor, texto] of pares) {
      const o = document.createElement('option');
      o.value = valor;
      o.textContent = texto;
      $(id).append(o);
    }
  }

  function preparar() {
    opciones('p-mes', D.MESES.map((m, i) => [String(i + 1), m]));
    opciones('p-lugar', [['', 'Elegí el lugar']].concat(D.lugares.map((l, i) => [String(i), l.nombre]), [['otro', 'Otro lugar (sin Ascendente)']]));
    opciones('p-zona', D.zonas.map((z) => [z.id, z.nombre]));
    $('p-anio').max = new Date().getFullYear();
    // Los lugares de la lista ya traen su hora oficial: se pregunta solo por los otros.
    const mostrarZona = () => { $('p-zona').closest('.campo').hidden = $('p-lugar').value !== 'otro'; };
    $('p-lugar').addEventListener('change', mostrarZona);
    window.addEventListener('pageshow', mostrarZona);
    mostrarZona();
  }

  // Devuelve { error } o los datos de la persona listos para Lecturas.prearmar.
  function leer() {
    const nombre = $('p-nombre').value.trim();
    const f = { dia: Number($('p-dia').value), mes: Number($('p-mes').value), anio: Number($('p-anio').value) };
    if (!nombre) return { error: 'falta el nombre completo.' };
    if (!raiz.Numerologia.alma(nombre) || !raiz.Numerologia.personalidad(nombre)) return { error: 'va el nombre completo, escrito entero y sin iniciales.' };
    const ultimo = new Date(f.anio, f.mes, 0).getDate();
    if (!(f.dia >= 1 && f.dia <= ultimo && f.anio >= 1900 && f.anio <= new Date().getFullYear())) {
      return { error: 'la fecha de nacimiento no es válida.' };
    }
    if (!$('p-lugar').value) return { error: 'falta el lugar de nacimiento.' };
    const lugar = $('p-lugar').value === 'otro' ? null : D.lugares[Number($('p-lugar').value)];
    return { nombre, pila: nombre.split(/\s+/)[0], f, hora: $('p-hora').value, lugar, zona: lugar ? lugar.zona : $('p-zona').value };
  }

  raiz.Persona = { preparar, leer };
})(this);
