(function () {
  const contenedor = document.getElementById('lectura');
  const codigo = location.hash.slice(1);

  document.getElementById('firma').textContent =
    `${Config.terapeuta}, ${Config.rol.toLowerCase()}. ${Config.marca}, ${Config.lugar}. WhatsApp ${Config.whatsappVisible}. Instagram @${Config.instagram}.`;
  document.getElementById('imprimir').addEventListener('click', () => window.print());
  document.getElementById('compartir').addEventListener('click', () => {
    if (navigator.share) return navigator.share({ title: document.title, url: location.href });
    return navigator.clipboard.writeText(location.href).then(() => {
      document.getElementById('estado').textContent = 'Enlace copiado. Pegalo en el chat que quieras.';
    });
  });

  if (!codigo) {
    contenedor.append(
      Render.el('h1', '', 'Falta la lectura'),
      Render.el('p', '', 'Este enlace llegó incompleto. Pedile a Silvia que te lo mande otra vez.')
    );
    document.getElementById('escribir').href = `https://wa.me/${Config.whatsapp}`;
    return;
  }

  const datos = Lecturas.decodificar(codigo);
  const modelo = Lecturas.armar(datos);
  document.title = `${modelo.titulo}. ${Config.marca}`;
  Render.pintar(modelo, contenedor);
  const saludo = `Hola Silvia. Leí "${modelo.titulo}" y quiero hacerte una consulta.`;
  document.getElementById('escribir').href = `https://wa.me/${Config.whatsapp}?text=${encodeURIComponent(saludo)}`;
})();
