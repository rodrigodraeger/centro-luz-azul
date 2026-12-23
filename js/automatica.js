(function () {
  const $ = (id) => document.getElementById(id);
  Persona.preparar();

  $('form-auto').addEventListener('submit', (evento) => {
    evento.preventDefault();
    const p = Persona.leer();
    const elegidas = Array.from(document.querySelectorAll('#partes input:checked'), (i) => i.value);
    const falla = p.error || (elegidas.length ? '' : 'elegí al menos una parte de la lectura.');
    $('auto-error').hidden = !falla;
    if (falla) {
      $('auto-error').textContent = falla;
      return;
    }
    const d = {
      t: 'conjunto', n: p.pila, au: 1,
      ps: Lecturas.prearmar({ ...p, mazo: 'egipcio' }).filter((parte) => elegidas.includes(parte.t))
    };
    const rg = Envio.leerRegalo();
    if (rg) d.rg = rg;
    location.href = `lectura.html#${Lecturas.codificar(d)}`;
  });
})();
