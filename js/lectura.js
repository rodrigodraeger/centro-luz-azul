(function () {
  const contenedor = document.getElementById('lectura');
  const codigo = location.hash.slice(1);

  document.getElementById('firma').textContent =
    `${Config.terapeuta}, ${Config.rol.toLowerCase()}. ${Config.marca}, ${Config.lugar}. WhatsApp ${Config.whatsappVisible}. Instagram @${Config.instagram}.`;
  document.getElementById('imprimir').addEventListener('click', () => window.print());
  document.getElementById('compartir').addEventListener('click', () => {
    if (navigator.share) return navigator.share({ title: document.title, url: location.href });
    const decir = (texto) => { document.getElementById('estado').textContent = texto; };
    return navigator.clipboard.writeText(location.href).then(
      () => decir('Enlace copiado. Pegalo en el chat que quieras.'),
      () => decir('El navegador no dejó copiar. Copiá la dirección que figura arriba, en la barra.')
    );
  });
  // Otro enlace abierto en la misma pestaña cambia solo el hash: sin recargar seguiría la lectura anterior.
  window.addEventListener('hashchange', () => location.reload());

  let modelo;
  try {
    modelo = Lecturas.armar(Lecturas.decodificar(codigo));
  } catch (error) {
    contenedor.append(
      Render.el('h1', '', 'Falta la lectura'),
      Render.el('p', '', 'Este enlace llegó incompleto. Si el mensaje de WhatsApp dice "Leer más", tocalo y volvé a abrir el enlace. Si sigue igual, pedile a Silvia que te lo mande otra vez.')
    );
    document.getElementById('escribir').href = `https://wa.me/${Config.whatsapp}`;
    document.getElementById('compartir').hidden = true;
    document.getElementById('imprimir').hidden = true;
    throw error;
  }
  document.title = `${modelo.titulo}. ${Config.marca}`;
  Render.pintar(modelo, contenedor);
  // Afuera del último bloque, Chrome imprime la firma sola en otra hoja o la corta al medio.
  contenedor.lastElementChild.append(document.querySelector('.pie'));
  const vale = modelo.bloques.find((b) => b.tipo === 'vale');
  const saludo = vale
    ? `Hola Silvia. Tengo un vale a nombre de ${vale.para} por una sesión de ${vale.sesion}. Quiero coordinar el día.`
    : `Hola Silvia. Leí "${modelo.titulo}" y quiero hacerte una consulta.`;
  document.getElementById('escribir').href = `https://wa.me/${Config.whatsapp}?text=${encodeURIComponent(saludo)}`;
})();
