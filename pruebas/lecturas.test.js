const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const pagina = vm.createContext({ TextEncoder, TextDecoder, btoa, atob, crypto: globalThis.crypto });
for (const archivo of ['config', 'datos/numeros', 'datos/tarot', 'datos/signos', 'calculo/numerologia', 'calculo/astro', 'lecturas', 'envio']) {
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'js', `${archivo}.js`), 'utf8'), pagina, { filename: archivo });
}
const { Lecturas: L, Datos: D, Astro: A, Envio } = pagina;

const lugar = (nombre) => D.lugares.find((l) => l.nombre === nombre);
const persona = (f, hora, nombreLugar) => {
  const l = lugar(nombreLugar);
  return { nombre: 'Laura Beatriz Gómez', f, hora, lugar: l, zona: l.zona, mazo: 'egipcio' };
};

test('toda combinación de números, cartas, runas y signos arma una lectura sin huecos', () => {
  const casos = [];
  const numeros = Object.keys(D.numeros).map(Number);
  for (const enf of Object.keys(D.enfoques)) for (let ap = 1; ap <= 9; ap++) casos.push({ t: 'anual', ap, enf });
  for (const k of numeros) casos.push({ t: 'numerologica', cv: k, al: k, ex: k, pe: k, di: k, ma: k });
  for (const a of numeros) for (const b of numeros) casos.push({ t: 'pareja', n2: 'Martín', cv: a, cv2: b, al: a, al2: b });
  for (const mazo of ['egipcio', 'marsella']) {
    for (let c = 1; c <= 22; c++) {
      const ms = D.MESES.map((_, i) => ((c + i) % 22) + 1);
      casos.push({ t: 'tarotAnual', mazo, c, ms }, { t: 'grupo', mazo, ps: ['Ana', 'Luis'], cs: ms.slice(0, 2), cg: c });
      for (const ti of Object.keys(D.tiradas)) casos.push({ t: 'tres', q: '', ti, mazo, cs: ms.slice(0, 3) });
    }
  }
  D.runas.forEach((_, i) => casos.push({ t: 'runas', q: '', rs: [i] }, { t: 'runas', q: '¿Sigo?', rs: [i, (i + 1) % 24, (i + 2) % 24] }));
  D.signos.forEach((_, i) => casos.push(
    { t: 'horoscopo', sg: i },
    { t: 'natal', so: [i], lu: [i], as: i },
    { t: 'natal', so: [i, (i + 1) % 12], lu: [i, (i + 1) % 12], as: null }
  ));
  for (const sv of Object.keys(L.PLANTILLAS)) casos.push({ t: 'sesion', sv, fecha: '', ss: ['a', 'b', 'c'] });
  casos.push({ t: 'regalo', de: 'Tu hija Caro', sv: 'Reiki' });

  assert.deepEqual(new Set(casos.map((c) => c.t)), new Set(L.TIPOS.map((t) => t.id)));
  for (const caso of casos) {
    const d = { n: 'Laura', ...caso };
    const escrito = JSON.stringify(L.armar(L.decodificar(L.codificar(d)))) + L.mensaje(d, 'https://ejemplo.test/');
    assert.doesNotMatch(escrito, /undefined|NaN|\[object/, JSON.stringify(d));
  }
});

test('la nota de los meses se lee bien con cada enfoque', () => {
  const nota = (enf) => L.armar({ t: 'anual', n: 'Laura', ap: 1, enf }).bloques.find((b) => b.id === 'meses').nota;
  assert.match(nota('general'), /son los mejores para empezar cosas y concretarlas\./);
  assert.match(nota('amor'), /son los mejores para el amor y los vínculos\./);
});

test('el horóscopo usa el mismo Sol que la carta natal', () => {
  // El Sol entró en Aries el 20 de marzo de 1990 a las 21:19 UT, 18:19 en La Pampa.
  const signos = (hora) => {
    const partes = L.prearmar(persona({ dia: 20, mes: 3, anio: 1990 }, hora, 'Toay'));
    return [partes.find((p) => p.t === 'natal').so, partes.filter((p) => p.t === 'horoscopo').map((p) => p.sg)].map((l) => l.map((i) => D.signos[i].nombre).join(' y '));
  };
  assert.deepEqual(signos('17:00'), ['Piscis', 'Piscis']);
  assert.deepEqual(signos('22:00'), ['Aries', 'Aries']);
  assert.deepEqual(signos(''), ['Piscis y Aries', 'Piscis y Aries']);
});

test('cada lugar trae la hora oficial de su provincia', () => {
  // En el invierno de 1991 La Pampa y Córdoba atrasaron el reloj y Buenos Aires no.
  const desfase = (nombre) => A.desfaseLocal(1991, 6, 15, 12, 0, lugar(nombre).zona);
  assert.equal(desfase('Toay'), -240);
  assert.equal(desfase('Córdoba'), -240);
  assert.equal(desfase('Ciudad de Buenos Aires'), -180);
  assert.equal(desfase('Bahía Blanca'), -180);
});

test('sin hora o sin lugar no hay Ascendente, y el mensaje no lo promete', () => {
  const f = { dia: 14, mes: 3, anio: 1985 };
  const sinHora = L.datosNatal({ ...persona(f, '', 'Toay') });
  const sinLugar = L.datosNatal({ ...persona(f, '06:30', 'Toay'), lugar: null });
  for (const natal of [sinHora, sinLugar]) {
    assert.equal(natal.as, null);
    assert.match(L.mensaje({ t: 'natal', n: 'Laura', ...natal }), /Calculé tu Sol y tu Luna\./);
  }
  const completo = L.datosNatal(persona(f, '06:30', 'Toay'));
  assert.equal(D.signos[completo.as].nombre, 'Piscis');
  assert.match(L.mensaje({ t: 'natal', n: 'Laura', ...completo }), /Calculé tu Sol, tu Luna y tu Ascendente\./);
});

test('quien regala queda bien escrito en medio de la frase', () => {
  const de = (quien) => L.armar({ t: 'regalo', n: 'Laura', de: quien, sv: 'Reiki' }).bloques[0].de;
  assert.equal(de('Tu hija Caro'), 'de tu hija Caro');
  assert.equal(de('Las chicas de yoga'), 'de las chicas de yoga');
  assert.equal(de('El equipo de la escuela'), 'del equipo de la escuela');
  assert.equal(de('Elena'), 'de Elena');
  assert.equal(de('Laureano y Tuti'), 'de Laureano y Tuti');
  assert.match(L.mensaje({ t: 'grupo', n: 'El cumple de Marta' }), /salieron en el cumple de Marta,/);
});

test('el teléfono sale como lo pide wa.me, se escriba como se escriba', () => {
  for (const escrito of ['2954 123456', '2954 15 123456', '02954-15-123456', '+54 9 2954 123456', '+54 2954 15 123456', '5492954123456', '0054 9 2954 123456']) {
    assert.equal(Envio.telefono(escrito), '5492954123456', escrito);
  }
  assert.equal(Envio.telefono('11 15 1234 5678'), '5491112345678');
  assert.equal(Envio.telefono('(011) 15-1515-1515'), '5491115151515');
  assert.equal(Envio.telefono('299 15 123 4567'), '5492991234567');
  assert.equal(Envio.telefono('+598 99 123 456'), '59899123456');
  assert.equal(Envio.telefono(''), '');
});

test('un enlace cortado o con un tipo inventado da error en lugar de una lectura a medias', () => {
  const codigo = L.codificar({ t: 'conjunto', n: 'Begoña', ps: [{ t: 'horoscopo', sg: 3 }] });
  assert.equal(L.armar(L.decodificar(codigo)).titulo, 'La lectura completa de Begoña');
  for (let largo = 0; largo < codigo.length - 1; largo++) {
    assert.throws(() => L.armar(L.decodificar(codigo.slice(0, largo))), undefined, `cortado en ${largo}`);
  }
  assert.throws(() => L.armar({ t: 'constructor', n: 'Laura' }), /desconocido/);
  assert.throws(() => L.armar({ t: 'conjunto', n: 'Laura', ps: [{ t: 'conjunto', ps: [] }] }), /otra adentro/);
});
