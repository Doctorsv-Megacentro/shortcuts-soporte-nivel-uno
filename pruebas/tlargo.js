/* Prueba: que el marcador quepa en la URL de un favorito y no use eval.
   Las dos cosas que ya rompieron el marcador antes. */
const fs = require('node:fs');
const path = require('node:path');
const raiz = path.join(__dirname, '..');
/* Lo que cuenta es el largo que GUARDA el navegador, no el que escribimos: al arrastrar
   el marcador, Chrome reescribe cada comilla simple como %27 (son unas 10.000, +20.000
   caracteres). Comprobado en Chromium. El tope son 256 KiB. */
const TOPE = 262144;
const guardado = u => u.length + 2 * (u.split("'").length - 1);
const miles = n => n.toLocaleString('es-SV');

let fallos = 0;
const comprobar = (ok, txt) => { if (!ok) fallos++; console.log('  ' + (ok ? '✓' : '✗'), txt); };

const url = fs.readFileSync(path.join(raiz, 'dist/atajos-n1.marcador.txt'), 'utf8').trim();
const js = fs.readFileSync(path.join(raiz, 'dist/atajos-n1.js'), 'utf8');

comprobar(url.startsWith('javascript:'), 'el marcador empieza con javascript:');
const real = guardado(url);
comprobar(real <= TOPE, 'cabe en el favorito: ' + miles(real) + ' de ' + miles(TOPE)
  + (real <= TOPE ? ' (margen ' + miles(TOPE - real) + ')' : ' — SOBRAN ' + miles(real - TOPE)));
comprobar(!/(^|[^.\w])eval\s*\(|new\s+Function\s*\(/.test(js), 'no usa eval ni new Function');
comprobar(!/[^\x20-\x7E]/.test(url), 'el marcador es solo ASCII imprimible');
comprobar(!url.slice('javascript:'.length).includes('#'), 'no quedan # sin escapar (cortarían la URL)');

/* se lee con un parser de verdad: el código trae literales como '&lt;' y
   desescapar a mano los rompe */
const { JSDOM } = require('jsdom');
const pagina = new JSDOM(fs.readFileSync(path.join(raiz, 'instalar.html'), 'utf8')).window.document;
const href = (pagina.querySelector('a.bm') || {}).href || '';
const cuadro = (pagina.querySelector('textarea#code') || {}).value || '';
comprobar(href === url, 'el botón de la página usa el mismo marcador');
comprobar(cuadro === url, 'el cuadro de copiar usa el mismo marcador');

console.log('RESULTADO:', fallos ? fallos + ' fallo(s)' : 'todo bien');
process.exit(fallos ? 1 : 0);
