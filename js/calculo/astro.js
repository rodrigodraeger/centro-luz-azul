(function (raiz) {
  // Fórmulas de Jean Meeus, "Astronomical Algorithms" (caps. 12, 22, 25 y 47, series recortadas).
  // Precisión: Sol 0,01 grados, Luna 0,05 grados, Ascendente según la hora que se cargue.
  const RAD = Math.PI / 180;

  function mod360(x) {
    return ((x % 360) + 360) % 360;
  }

  function diaJuliano(anio, mes, dia, horasUT) {
    if (mes <= 2) {
      anio -= 1;
      mes += 12;
    }
    const a = Math.floor(anio / 100);
    const gregoriano = anio > 1582 || (anio === 1582 && (mes > 10 || (mes === 10 && dia >= 15)));
    const b = gregoriano ? 2 - a + Math.floor(a / 4) : 0;
    return Math.floor(365.25 * (anio + 4716)) + Math.floor(30.6001 * (mes + 1)) + dia + horasUT / 24 + b - 1524.5;
  }

  function siglos(jd) {
    return (jd - 2451545) / 36525;
  }

  function longitudSol(jd) {
    const t = siglos(jd);
    const l0 = 280.46646 + 36000.76983 * t + 0.0003032 * t * t;
    const m = (357.52911 + 35999.05029 * t - 0.0001537 * t * t) * RAD;
    const c = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(m)
      + (0.019993 - 0.000101 * t) * Math.sin(2 * m)
      + 0.000289 * Math.sin(3 * m);
    const omega = (125.04 - 1934.136 * t) * RAD;
    return mod360(l0 + c - 0.00569 - 0.00478 * Math.sin(omega));
  }

  // [coeficiente en millonésimas de grado, D, M, M', F]
  const TERMINOS_LUNA = [
    [6288774, 0, 0, 1, 0], [1274027, 2, 0, -1, 0], [658314, 2, 0, 0, 0], [213618, 0, 0, 2, 0],
    [-185116, 0, 1, 0, 0], [-114332, 0, 0, 0, 2], [58793, 2, 0, -2, 0], [57066, 2, -1, -1, 0],
    [53322, 2, 0, 1, 0], [45758, 2, -1, 0, 0], [-40923, 0, 1, -1, 0], [-34720, 1, 0, 0, 0],
    [-30383, 0, 1, 1, 0], [15327, 2, 0, 0, -2], [-12528, 0, 0, 1, 2], [10980, 0, 0, 1, -2],
    [10675, 4, 0, -1, 0], [10034, 0, 0, 3, 0], [8548, 4, 0, -2, 0], [-7888, 2, 1, -1, 0],
    [-6766, 2, 1, 0, 0], [-5163, 1, 0, -1, 0], [4987, 1, 1, 0, 0], [4036, 2, -1, 1, 0]
  ];

  function longitudLuna(jd) {
    const t = siglos(jd);
    const lp = 218.3164477 + 481267.88123421 * t - 0.0015786 * t * t;
    const d = (297.8501921 + 445267.1114034 * t - 0.0018819 * t * t) * RAD;
    const m = (357.5291092 + 35999.0502909 * t - 0.0001536 * t * t) * RAD;
    const mp = (134.9633964 + 477198.8675055 * t + 0.0087414 * t * t) * RAD;
    const f = (93.272095 + 483202.0175233 * t - 0.0036539 * t * t) * RAD;
    const e = 1 - 0.002516 * t - 0.0000074 * t * t;
    let suma = 0;
    for (const [coef, kd, km, kmp, kf] of TERMINOS_LUNA) {
      const excentricidad = Math.abs(km) === 1 ? e : 1;
      suma += coef * excentricidad * Math.sin(kd * d + km * m + kmp * mp + kf * f);
    }
    return mod360(lp + suma / 1e6);
  }

  function ascendente(jd, latitud, longitudEste) {
    const t = siglos(jd);
    const gmst = 280.46061837 + 360.98564736629 * (jd - 2451545) + 0.000387933 * t * t;
    const ramc = mod360(gmst + longitudEste) * RAD;
    const eps = (23.4392911 - 0.0130042 * t) * RAD;
    const y = Math.cos(ramc);
    const x = -(Math.sin(ramc) * Math.cos(eps) + Math.tan(latitud * RAD) * Math.sin(eps));
    return mod360(Math.atan2(y, x) / RAD);
  }

  function signo(longitud) {
    return Math.floor(mod360(longitud) / 30);
  }

  // Minutos que la zona le suma a UTC en ese instante, con la base horaria del navegador.
  function desfaseMinutos(instanteUTC, zona) {
    const partes = new Intl.DateTimeFormat('en-US', {
      timeZone: zona, hourCycle: 'h23',
      year: 'numeric', month: 'numeric', day: 'numeric',
      hour: 'numeric', minute: 'numeric', second: 'numeric'
    }).formatToParts(new Date(instanteUTC));
    const v = {};
    for (const p of partes) v[p.type] = Number(p.value);
    const comoUTC = Date.UTC(v.year, v.month - 1, v.day, v.hour, v.minute, v.second);
    return Math.round((comoUTC - instanteUTC) / 60000);
  }

  function desfaseLocal(anio, mes, dia, hora, minuto, zona) {
    const local = Date.UTC(anio, mes - 1, dia, hora, minuto);
    const primero = desfaseMinutos(local, zona);
    return desfaseMinutos(local - primero * 60000, zona);
  }

  // nacimiento: { anio, mes, dia, hora, minuto, desfaseMin, latitud, longitud }
  // desfaseMin son los minutos de la hora local respecto de UTC (Argentina hoy: -180).
  function carta(n) {
    const horasUT = n.hora + n.minuto / 60 - n.desfaseMin / 60;
    const jd = diaJuliano(n.anio, n.mes, n.dia, horasUT);
    return {
      sol: longitudSol(jd),
      luna: longitudLuna(jd),
      ascendente: ascendente(jd, n.latitud, n.longitud)
    };
  }

  // Sin hora de nacimiento: signos posibles del Sol y de la Luna entre las 0 y las 24 de ese día.
  function cartaSinHora(anio, mes, dia, desfaseMin) {
    const inicio = diaJuliano(anio, mes, dia, -desfaseMin / 60);
    const fin = inicio + 1;
    const unicos = (a, b) => (a === b ? [a] : [a, b]);
    return {
      sol: unicos(signo(longitudSol(inicio)), signo(longitudSol(fin))),
      luna: unicos(signo(longitudLuna(inicio)), signo(longitudLuna(fin)))
    };
  }

  const api = {
    diaJuliano, longitudSol, longitudLuna, ascendente, signo,
    desfaseMinutos, desfaseLocal, carta, cartaSinHora
  };
  if (typeof module !== 'undefined') module.exports = api;
  else raiz.Astro = api;
})(this);
