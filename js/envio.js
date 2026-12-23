(function (raiz) {
  const $ = (id) => document.getElementById(id);
  const base = Config.urlPublica || location.href.replace(/[^/]*([?#].*)?$/, '');
  const compartible = base.startsWith('https://');
  const enlace = (d) => `${base}lectura.html#${Lecturas.codificar(d)}`;

  function leerRegalo() {
    const de = $('rg-de').value.trim();
    if (!de) return null;
    const rg = { de };
    if ($('rg-oc').value) rg.oc = $('rg-oc').value;
    if ($('rg-msj').value.trim()) rg.msj = $('rg-msj').value.trim();
    return rg;
  }

  function ponerRegalo(rg) {
    $('rg-de').value = rg ? rg.de : '';
    $('rg-oc').value = (rg && rg.oc) || '';
    $('rg-msj').value = (rg && rg.msj) || '';
    $('rg').open = Boolean(rg);
  }

  function telefono() {
    let t = $('telefono').value.replace(/\D/g, '').replace(/^0+/, '');
    if (!t) return '';
    if (!t.startsWith('54')) t = '549' + t;
    return t;
  }

  // datos: () => la lectura tal como va a viajar en el enlace
  function conectar(datos) {
    const decir = (texto) => { $('estado').textContent = texto; };
    const textoMensaje = () => {
      const d = datos();
      return Lecturas.mensaje(d, compartible ? enlace(d) : '');
    };
    const copiar = (texto, aviso) => navigator.clipboard.writeText(texto).then(
      () => decir(aviso),
      () => decir(`El navegador no dejó copiar. Copialo a mano: ${texto}`)
    );
    async function archivoPlaca() {
      const d = datos();
      const lienzo = await Render.placa(Lecturas.armar(d));
      const blob = await new Promise((resolver) => lienzo.toBlob(resolver, 'image/png'));
      const nombre = Numerologia.normalizar(d.n).replace(/[^a-zñ0-9]+/g, '-');
      return new File([blob], `lectura-${nombre}.png`, { type: 'image/png' });
    }

    $('aviso-enlace').hidden = compartible;
    $('copiar-enlace').disabled = !compartible;
    $('compartir-placa').hidden = !navigator.canShare;

    $('enviar').addEventListener('click', () => {
      window.open(`https://wa.me/${telefono()}?text=${encodeURIComponent(textoMensaje())}`, '_blank', 'noopener');
    });
    $('copiar-mensaje').addEventListener('click', () => copiar(textoMensaje(), 'Mensaje copiado.'));
    $('copiar-enlace').addEventListener('click', () => copiar(enlace(datos()), 'Enlace copiado.'));
    $('abrir').addEventListener('click', () => window.open(`lectura.html#${Lecturas.codificar(datos())}`, '_blank'));
    $('bajar-placa').addEventListener('click', async () => {
      const archivo = await archivoPlaca();
      const a = document.createElement('a');
      a.href = URL.createObjectURL(archivo);
      a.download = archivo.name;
      a.click();
      URL.revokeObjectURL(a.href);
      decir('Placa descargada. Adjuntala en el chat de WhatsApp.');
    });
    $('compartir-placa').addEventListener('click', async () => {
      const archivo = await archivoPlaca();
      await navigator.share({ files: [archivo], text: textoMensaje() });
    });
  }

  raiz.Envio = { conectar, leerRegalo, ponerRegalo, enlace };
})(this);
