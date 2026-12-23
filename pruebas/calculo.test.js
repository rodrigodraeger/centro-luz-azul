const test = require('node:test');
const assert = require('node:assert/strict');
const N = require('../js/calculo/numerologia.js');
const A = require('../js/calculo/astro.js');

const cerca = (valor, esperado, margen) =>
  assert.ok(Math.abs(valor - esperado) <= margen, `${valor} no está a ${margen} de ${esperado}`);

test('reduce a un dígito y respeta los números maestros cuando se pide', () => {
  assert.equal(N.reducir(1975, true), 22);
  assert.equal(N.reducir(1975, false), 4);
  assert.equal(N.reducir(29, true), 11);
  assert.equal(N.reducir(38, true), 11);
  assert.equal(N.reducir(7, true), 7);
});

test('el año universal 2027 es 11', () => {
  assert.equal(N.anioUniversal(2027), 11);
});

test('camino de vida del 14/03/1975', () => {
  // 14 -> 5, 3 -> 3, 1975 -> 22. 5 + 3 + 22 = 30 -> 3
  assert.equal(N.caminoDeVida(14, 3, 1975), 3);
});

test('año, mes y día personal', () => {
  // 14 -> 5, 3, 2027 -> 2. 5 + 3 + 2 = 10 -> 1
  assert.equal(N.anioPersonal(14, 3, 2027), 1);
  assert.equal(N.mesPersonal(1, 1), 2);
  assert.equal(N.mesPersonal(1, 12), 4);
  assert.equal(N.diaPersonal(2, 17), 1);
});

test('los días de poder son los que repiten el número del año', () => {
  // Año personal 1, enero (mes personal 2): el día d cumple reducir(2 + d) = 1 -> 8, 17 y 26
  assert.deepEqual(N.diasDePoder(1, 1, 2027), [8, 17, 26]);
});

test('letras: tildes, eñe y la y como vocal', () => {
  // maría: m4 a1 r9 i9 a1 = 24 -> 6. Vocales a1 i9 a1 = 11. Consonantes m4 r9 = 13 -> 4
  assert.equal(N.expresion('María'), 6);
  assert.equal(N.alma('María'), 11);
  assert.equal(N.personalidad('María'), 4);
  // ñ vale 5 como la n: toño = t2 o6 ñ5 o6 = 19 -> 1
  assert.equal(N.expresion('Toño'), 1);
  // betty: la y final no tiene vocal al lado, cuenta como vocal. e5 + y7 = 12 -> 3
  assert.equal(N.alma('Betty'), 3);
  // yolanda: la y tiene una vocal al lado, es consonante. o6 a1 a1 = 8
  assert.equal(N.alma('Yolanda'), 8);
});

test('carta del año y quintaesencia quedan entre 1 y 22', () => {
  // 14 + 3 + 2027 = 2044 -> 10
  assert.equal(N.cartaDelAnio(14, 3, 2027), 10);
  // 21 + 20 + 19 = 60 -> 6
  assert.equal(N.quintaesencia([21, 20, 19]), 6);
  assert.equal(N.quintaesencia([22, 0, 0]), 22);
});

test('la afinidad es simétrica y trata a los maestros por su base', () => {
  assert.equal(N.afinidad(3, 9), N.afinidad(9, 3));
  assert.equal(N.afinidad(11, 4), N.afinidad(2, 4));
  assert.equal(N.afinidadPareja(3, 9, 6, 6), Math.round(0.6 * 95 + 0.4 * 84));
});

test('día juliano del 1 de enero de 2000 a las 12 UT', () => {
  assert.equal(A.diaJuliano(2000, 1, 1, 12), 2451545);
});

test('Sol y Luna en J2000', () => {
  const jd = 2451545;
  cerca(A.longitudSol(jd), 280.37, 0.05);
  cerca(A.longitudLuna(jd), 223.32, 0.15);
});

test('carta de Einstein: 14/03/1879, 11:30 hora local de Ulm', () => {
  // Ulm está a 10,0 grados Este: la hora local media va 40 minutos adelante de UT.
  const c = A.carta({
    anio: 1879, mes: 3, dia: 14, hora: 11, minuto: 30,
    desfaseMin: 40, latitud: 48.4, longitud: 10.0
  });
  cerca(c.sol, 353.5, 0.1);        // Piscis 23,5
  cerca(c.luna, 254.5, 0.3);       // Sagitario 14,5
  cerca(c.ascendente, 101.6, 1.0); // Cáncer 11,6
  assert.equal(A.signo(c.sol), 11);
  assert.equal(A.signo(c.luna), 8);
  assert.equal(A.signo(c.ascendente), 3);
});

test('huso histórico de La Pampa según la base horaria del sistema', () => {
  assert.equal(A.desfaseLocal(2026, 12, 22, 12, 0, 'America/Argentina/Salta'), -180);
  // Julio de 1968: invierno con -4. (De 1946 a 1963 el país estuvo corrido en -3.)
  assert.equal(A.desfaseLocal(1968, 7, 10, 12, 0, 'America/Argentina/Salta'), -240);
  // Enero de 1989: horario de verano, -2.
  assert.equal(A.desfaseLocal(1989, 1, 15, 12, 0, 'America/Argentina/Salta'), -120);
});

test('sin hora: el 20 de marzo de 1990 el Sol puede caer en Piscis o Aries', () => {
  const c = A.cartaSinHora(1990, 3, 20, -180);
  assert.deepEqual(c.sol, [11, 0]);
});
