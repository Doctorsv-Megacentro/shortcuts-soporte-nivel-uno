/* Prueba: la pestaña Tickets y los 4 marcadores incrustados.
   Uso: node pruebas/ttickets.js <archivo del panel> */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const raiz = path.join(__dirname, '..');
const src = fs.readFileSync(process.argv[2], 'utf8');
const pay = n => fs.readFileSync(path.join(raiz, 'src', 'marcadores', n + '.js'), 'utf8').trim();
const esperar = ms => new Promise(r => setTimeout(r, ms));

const html = `
<div><label>ID de la Cita</label><input name=udf_long_2402></div>
<div><label>Especialidad</label><div class="select2-container" id="s2id_udf_pick_3902"><a class="select2-choice"><span class="select2-chosen">Sin especificar</span></a></div><select id=udf_pick_3902 name=udf_pick_3902><option>Sin especificar</option><option>MEDICINA GENERAL</option></select></div>
<div><label>Modelo Dispositivo</label><input name=udf_sline_8402></div>
<div><label>Version APP</label><input name=udf_sline_9601></div>
<div><label>TSJ</label><input name=udf_long_5708></div>`;
const dom = new JSDOM(html, { runScripts: 'outside-only', url: 'https://atencion.telesalud.gob.sv/WorkOrder.do?woMode=viewWO&woID=2926754', pretendToBeVisual: true });
const W = dom.window, D = W.document;
W.Element.prototype.getBoundingClientRect = function () { return { width: 10, height: 10, top: 0, left: 0, right: 10, bottom: 10 }; };
W.Element.prototype.getClientRects = function () { return [ { width: 10, height: 10 } ]; };
W.Element.prototype.scrollIntoView = function () {};
W.CSS = { escape: s => s };
W.URL.createObjectURL = () => 'blob:x'; W.URL.revokeObjectURL = () => {};
W.alert = () => {}; W.prompt = () => '';

const errores = [];
W.addEventListener('error', e => errores.push('página: ' + e.message));

(async () => {
  /* 1. se carga el panel con el eval de verdad */
  W.eval(src);
  const fr = D.getElementById('n1kit-frame');
  if (!fr) { console.log('✗ el panel no se montó'); process.exit(1); }
  const d = fr.contentDocument;
  console.log('pestañas:', [...d.querySelectorAll('.tab')].map(t => t.textContent).join(' · '));

  const abrir = n => { const t = [...d.querySelectorAll('.tab')].find(x => x.textContent === n); if (t) t.click(); };
  const acts = () => [...d.querySelectorAll('main .act')].map(b => b.textContent);
  abrir('Tickets');
  console.log('\napartados en Tickets:');
  acts().forEach(a => console.log('  ·', a));
  const dup = acts().filter(a => /Llenar cita|Modelo y versi/.test(a));
  console.log('\n¿quedaron duplicados de Llenar cita / Modelo y versión?', dup.length > 2 ? 'SÍ (' + dup.length + ')' : 'no, uno de cada uno');

  /* 2. se espía eval para ver qué código manda cada botón */
  const evalReal = W.eval.bind(W);
  let capturado = null;
  Object.defineProperty(W, 'eval', { value: c => { capturado = String(c); }, writable: true, configurable: true });

  const casos = [ ['Llenar cita', 'cita'], ['Modelo y versión', 'modelo'], ['Volcado de expediente', 'expediente'], ['Botones de pausa', 'pausa'] ];
  let fallos = 0;
  console.log('\ncada botón manda su marcador:');
  for (const [etiqueta, archivo] of casos) {
    abrir('Tickets');
    const b = [...d.querySelectorAll('main .act')].find(x => x.textContent.includes(etiqueta));
    if (!b) { console.log('  ✗', etiqueta, '— no está'); fallos++; continue; }
    capturado = null;
    b.click();
    await esperar(300);
    const ok = capturado === pay(archivo);
    if (!ok) fallos++;
    console.log('  ' + (ok ? '✓' : '✗'), etiqueta.padEnd(24),
      ok ? 'idéntico al anexo (' + pay(archivo).length.toLocaleString('es-SV') + ' car.)'
         : (capturado == null ? 'no ejecutó nada' : 'mandó otro código (' + capturado.length + ' car.)'));
    if (d.body.classList.contains('min')) { const r = [...d.querySelectorAll('header .ib')].find(x => x.textContent === '▢'); if (r) r.click(); }
  }

  /* 3. se ejecutan de verdad dos de ellos sobre la página */
  Object.defineProperty(W, 'eval', { value: evalReal, writable: true, configurable: true });
  console.log('\nejecutándolos de verdad en la página:');
  for (const [n, id] of [ ['modelo', 'n1mv-swal'], ['expediente', 'mapa-exp-panel'] ]) {
    let err = null;
    try { evalReal(pay(n)); } catch (e) { err = e.message; }
    await esperar(200);
    const puesto = !!D.getElementById(id);
    if (err || !puesto) fallos++;
    console.log('  ' + (!err && puesto ? '✓' : '✗'), n.padEnd(24), err ? 'lanzó: ' + err : (puesto ? 'abrió su ventana (#' + id + ')' : 'no abrió nada'));
  }

  /* 4. lo que ya existía debe seguir estando */
  abrir('N1');
  const n1 = acts().length;
  abrir('Herramientas');
  const her = acts().length;
  console.log('\nN1:', n1, 'apartados · Herramientas:', her, 'apartados');
  if (!n1 || !her) fallos++;

  console.log('errores:', errores.length ? errores.slice(0, 4).join(' | ') : 'ninguno');
  console.log('RESULTADO:', fallos ? fallos + ' fallo(s)' : 'todo bien');
  process.exit(fallos ? 1 : 0);
})();
