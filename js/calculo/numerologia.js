(function (raiz) {
  const VALOR = {
    a: 1, j: 1, s: 1,
    b: 2, k: 2, t: 2,
    c: 3, l: 3, u: 3,
    d: 4, m: 4, v: 4,
    e: 5, n: 5, w: 5, 'ñ': 5,
    f: 6, o: 6, x: 6,
    g: 7, p: 7, y: 7,
    h: 8, q: 8, z: 8,
    i: 9, r: 9
  };
  const VOCALES = 'aeiou';
  const MAESTROS = [11, 22, 33];

  function sumaDigitos(n) {
    let s = 0;
    for (const c of String(Math.abs(n))) s += Number(c);
    return s;
  }

  function reducir(n, conMaestros) {
    while (n > 9 && !(conMaestros && MAESTROS.includes(n))) n = sumaDigitos(n);
    return n;
  }

  function base(n) {
    return reducir(n, false);
  }

  function normalizar(nombre) {
    return nombre
      .toLowerCase()
      .replace(/ñ/g, '\u0001')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0001/g, 'ñ');
  }

  // La "y" cuenta como vocal cuando no tiene una vocal al lado (Yvonne, Betty).
  function esVocal(palabra, i) {
    const c = palabra[i];
    if (VOCALES.includes(c)) return true;
    if (c !== 'y') return false;
    const vecinas = [palabra[i - 1], palabra[i + 1]];
    return !vecinas.some((v) => v !== undefined && VOCALES.includes(v));
  }

  function sumaNombre(nombre, filtro) {
    let total = 0;
    for (const palabra of normalizar(nombre).split(/[^a-zñ]+/)) {
      for (let i = 0; i < palabra.length; i++) {
        const vocal = esVocal(palabra, i);
        if (filtro === 'vocales' && !vocal) continue;
        if (filtro === 'consonantes' && vocal) continue;
        total += VALOR[palabra[i]];
      }
    }
    return total;
  }

  function caminoDeVida(dia, mes, anio) {
    return reducir(reducir(dia, true) + reducir(mes, true) + reducir(anio, true), true);
  }

  function alma(nombre) {
    return reducir(sumaNombre(nombre, 'vocales'), true);
  }

  function personalidad(nombre) {
    return reducir(sumaNombre(nombre, 'consonantes'), true);
  }

  function expresion(nombre) {
    return reducir(sumaNombre(nombre, 'todas'), true);
  }

  function diaDeNacimiento(dia) {
    return reducir(dia, true);
  }

  function madurez(camino, expr) {
    return reducir(camino + expr, true);
  }

  function anioUniversal(anio) {
    return reducir(anio, true);
  }

  function anioPersonal(dia, mes, anio) {
    return reducir(reducir(dia, false) + reducir(mes, false) + reducir(anio, false), false);
  }

  function mesPersonal(anioPers, mes) {
    return reducir(anioPers + mes, false);
  }

  function diaPersonal(mesPers, dia) {
    return reducir(mesPers + dia, false);
  }

  function diasEnMes(mes, anio) {
    return new Date(anio, mes, 0).getDate();
  }

  // Días del mes cuyo número personal coincide con el del año.
  function diasDePoder(anioPers, mes, anio) {
    const mp = mesPersonal(anioPers, mes);
    const dias = [];
    for (let d = 1; d <= diasEnMes(mes, anio); d++) {
      if (diaPersonal(mp, d) === anioPers) dias.push(d);
    }
    return dias;
  }

  function arcano(n) {
    while (n > 22) n = sumaDigitos(n);
    return n;
  }

  function cartaDelAnio(dia, mes, anio) {
    return arcano(sumaDigitos(dia + mes + anio));
  }

  function quintaesencia(numeros) {
    return arcano(numeros.reduce((a, b) => a + b, 0));
  }

  const AFINIDAD = [
    [75, 70, 90, 55, 92, 60, 85, 65, 88],
    [70, 80, 70, 90, 50, 92, 65, 93, 75],
    [90, 70, 82, 50, 90, 91, 60, 62, 95],
    [55, 90, 50, 78, 45, 85, 80, 90, 55],
    [92, 50, 90, 45, 80, 55, 88, 60, 78],
    [60, 92, 91, 85, 55, 84, 50, 82, 94],
    [85, 65, 60, 80, 88, 50, 82, 58, 68],
    [65, 93, 62, 90, 60, 82, 58, 72, 70],
    [88, 75, 95, 55, 78, 94, 68, 70, 86]
  ];

  function afinidad(a, b) {
    return AFINIDAD[base(a) - 1][base(b) - 1];
  }

  function afinidadPareja(camino1, camino2, alma1, alma2) {
    return Math.round(0.6 * afinidad(camino1, camino2) + 0.4 * afinidad(alma1, alma2));
  }

  const api = {
    sumaDigitos, reducir, base, normalizar, caminoDeVida, alma, personalidad, expresion,
    diaDeNacimiento, madurez, anioUniversal, anioPersonal, mesPersonal, diaPersonal,
    diasDePoder, cartaDelAnio, quintaesencia, arcano, afinidad, afinidadPareja
  };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Numerologia = api;
})(this);
