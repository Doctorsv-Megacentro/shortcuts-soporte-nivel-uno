/* Prueba: la pestaña Tickets y los 4 marcadores incrustados.
   Comprueba que cada botón ejecuta su marcador de verdad (sin eval) y que ninguno falla.
   Uso: node pruebas/ttickets.js [dist/atajos-n1.js] */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const raiz = path.join(__dirname, '..');
const archivo = process.argv[2] || path.join(raiz, 'dist/atajos-n1.js');
const esperar = ms => new Promise(r => setTimeout(r, ms));

const html = `
<div><label>ID de la Cita</label><input name=udf_long_2402></div>
<div><label>Especialidad</label><div class="select2-container" id="s2id_udf_pick_3902"><a class="select2-choice"><span class="select2-chosen">Sin especificar</span></a></div><select id=udf_pick_3902 name=udf_pick_3902><option>Sin especificar</option><option>MEDICINA GENERAL</option></select></div>
<div><label>Modelo Dispositivo</label><input name=udf_sline_8402></div>
<div><label>Version APP</label><input name=udf_sline_9601></div>
<div><label>TSJ</label><input name=udf_long_5708></div>`;
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'https://atencion.telesalud.gob.sv/WorkOrder.do?woMode=viewWO&woID=2926754', pretendToBeVisual: true });
const W = dom.window, D = W.document;
W.Element.prototype.getBoundingClientRect = () => ({ width: 10, height: 10, top: 0, left: 0, right: 10, bottom: 10 });
W.Element.prototype.getClientRects = function () { return [ { width: 10, height: 10 } ]; };
W.Element.prototype.scrollIntoView = () => {};
W.CSS = { escape: s => s };
W.URL.createObjectURL = () => 'blob:x'; W.URL.revokeObjectURL = () => {};

const avisos = [], preguntas = [];
W.alert = m => avisos.push(String(m));
W.prompt = m => { preguntas.push(String(m)); return ''; };

(async () => {
  let fallos = 0;
  const comprobar = (ok, txt) => { if (!ok) fallos++; console.log('  ' + (ok ? '✓' : '✗'), txt); };

  const codigo = fs.readFileSync(archivo, 'utf8');
  comprobar(!/(^|[^.\w])eval\s*\(|new\s+Function\s*\(/.test(codigo),
    'el código no usa eval ni new Function (si no, CSP lo bloquea)');
  comprobar(!/Botones de pausa/.test(codigo),
    'botones de pausa quedó fuera del panel (se usa como favorito aparte)');

  W.eval(codigo);
  const fr = D.getElementById('n1kit-frame');
  if (!fr) { console.log('  ✗ el panel no se montó'); console.log('RESULTADO: 1 fallo'); process.exit(1); }
  const d = fr.contentDocument;

  const abrir = n => { const t = [...d.querySelectorAll('.tab')].find(x => x.textContent === n); if (t) t.click(); };
  const acts = () => [...d.querySelectorAll('main .act')].map(b => b.textContent.replace(/^[^\wÁÉÍÓÚÑ]+/, ''));
  const restaurar = () => { if (d.body.classList.contains('min')) { const b = [...d.querySelectorAll('header .ib')].find(x => x.textContent === '▢'); if (b) b.click(); } };

  abrir('Tickets');
  console.log('\napartados en Tickets:');
  acts().forEach(a => console.log('   ·', a));
  comprobar(acts().length === 6, 'son 6 apartados');
  const repetidos = acts().filter(a => /Llenar cita|Modelo y versi/.test(a));
  comprobar(repetidos.length === 2, 'no quedaron duplicados de Llenar cita / Modelo y versión');

  /* cada botón debe ejecutar su marcador: se comprueba por lo que deja en la página */
  const casos = [
    [ 'Modelo y versión', () => !!D.getElementById('n1mv-swal'), 'abre su ventana' ],
    [ 'Volcado de expediente', () => !!D.getElementById('mapa-exp-panel'), 'abre su panel' ],
    [ 'Llenar cita', () => preguntas.some(p => /pegue la data/i.test(p)), 'pide la fila de la agenda' ] ];

  console.log('\ncada botón ejecuta su marcador:');
  for (const [ etiqueta, logrado, que ] of casos) {
    restaurar();
    abrir('Tickets');
    const b = [...d.querySelectorAll('main .act')].find(x => x.textContent.includes(etiqueta));
    if (!b) { comprobar(false, etiqueta + ' — no está en la pestaña'); continue; }
    const antes = d.querySelector('.toast') ? d.querySelector('.toast').textContent : '';
    b.click();
    await esperar(600);
    const toast = d.querySelector('.toast');
    const error = toast && toast.textContent !== antes && toast.textContent.startsWith(etiqueta + ':') ? toast.textContent : '';
    comprobar(!error && logrado(), etiqueta.padEnd(24) + (error || que));
    comprobar(d.body.classList.contains('min'), '  ' + '└ el panel se apartó'.padEnd(22));
  }

  restaurar();
  abrir('N1');
  const n1 = acts().length;
  abrir('Herramientas');
  const her = acts().length;
  console.log('\nlo de antes sigue estando: N1', n1, 'apartados · Herramientas', her);
  comprobar(n1 >= 15 && her >= 3, 'N1 y Herramientas intactas');
  comprobar(!avisos.some(a => /no se pudo|error/i.test(a)), avisos.length ? 'avisos: ' + avisos[0].slice(0, 90) : 'ningún aviso de error');

  console.log('\nRESULTADO:', fallos ? fallos + ' fallo(s)' : 'todo bien');
  process.exit(fallos ? 1 : 0);
})();
