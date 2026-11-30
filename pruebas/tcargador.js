/* Prueba del cargador comprimido: que descomprima, abra el panel y cierre al segundo toque.
   Uso: node pruebas/tcargador.js [dist/atajos-n1.marcador.txt] */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const raiz = path.join(__dirname, '..');
const archivo = process.argv[2] || path.join(raiz, 'dist/atajos-n1.marcador.txt');
const esperar = ms => new Promise(r => setTimeout(r, ms));

const url = fs.readFileSync(archivo, 'utf8').trim();
if (!url.startsWith('javascript:')) { console.log('✗ el archivo no empieza con javascript:'); process.exit(1); }
const cargador = decodeURIComponent(url.slice('javascript:'.length));
console.log('marcador:', url.length.toLocaleString('es-SV'), 'caracteres de URL');
console.log('cargador:', cargador.length.toLocaleString('es-SV'), 'caracteres ya decodificados');

const dom = new JSDOM('<div><input name=udf_long_2402></div>', { runScripts: 'outside-only', url: 'https://web.whatsapp.com/', pretendToBeVisual: true });
const W = dom.window, D = W.document;
W.Element.prototype.getBoundingClientRect = () => ({ width: 10, height: 10, top: 0, left: 0, right: 10, bottom: 10 });
W.Element.prototype.getClientRects = function () { return [ { width: 10, height: 10 } ]; };
W.Element.prototype.scrollIntoView = () => {};
W.CSS = { escape: s => s };
W.URL.createObjectURL = () => 'blob:x'; W.URL.revokeObjectURL = () => {};
W.alert = m => { avisos.push(String(m)); };
/* lo que el navegador trae de fábrica y jsdom no */
for (const n of [ 'DecompressionStream', 'Response', 'Blob', 'TextDecoder' ]) if (!W[n] && global[n]) W[n] = global[n];

const avisos = [];
(async () => {
  let fallos = 0;
  const comprobar = (ok, txt) => { if (!ok) fallos++; console.log('  ' + (ok ? '✓' : '✗'), txt); };

  console.log('\nprimer toque (debe abrir):');
  W.eval(cargador);
  await esperar(900);
  const fr = D.getElementById('n1kit-frame');
  comprobar(!!fr, 'el panel se montó');
  comprobar(!avisos.length, avisos.length ? 'salió un aviso: ' + avisos[0].slice(0, 120) : 'sin avisos de error');
  if (!fr) { console.log('RESULTADO: 1 fallo'); process.exit(1); }

  const d = fr.contentDocument;
  const tabs = [...d.querySelectorAll('.tab')].map(t => t.textContent);
  comprobar(tabs.length === 4, 'pestañas: ' + tabs.join(' · '));
  const tk = [...d.querySelectorAll('.tab')].find(x => x.textContent === 'Tickets');
  tk.click();
  const acts = [...d.querySelectorAll('main .act')].map(b => b.textContent.replace(/^[^\wÁÉÍÓÚÑ]+/, ''));
  comprobar(acts.length === 7, 'Tickets trae ' + acts.length + ' apartados');
  for (const n of [ 'Llenar cita', 'Modelo y versión', 'Volcado de expediente', 'Botones de pausa' ])
    comprobar(acts.some(a => a.includes(n)), 'está ' + n);

  console.log('\nsegundo toque (debe cerrar, sin descomprimir):');
  const t0 = Date.now();
  W.eval(cargador);
  const ms = Date.now() - t0;
  comprobar(!D.getElementById('n1kit-frame'), 'el panel se cerró');
  comprobar(ms < 50, 'cerró al instante (' + ms + ' ms)');

  console.log('\nRESULTADO:', fallos ? fallos + ' fallo(s)' : 'todo bien');
  process.exit(fallos ? 1 : 0);
})();
