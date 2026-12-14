/* Prueba: lo de CC Tuscania, los dos apartados nuevos y la pestaña según la página.
   Uso: node pruebas/tsede.js [dist/atajos-n1.js] */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');
const raiz = path.join(__dirname, '..');
const codigo = fs.readFileSync(process.argv[2] || path.join(raiz, 'dist/atajos-n1.js'), 'utf8');

let fallos = 0;
const comprobar = (ok, txt) => { if (!ok) fallos++; console.log('  ' + (ok ? '✓' : '✗'), txt); };

/* monta el panel en la página que se le diga y devuelve su documento */
const montar = url => {
  const dom = new JSDOM('<div><label>TSJ</label><input name=udf_long_5708></div>', {
    runScripts: 'outside-only', url, pretendToBeVisual: true });
  const W = dom.window, D = W.document;
  W.Element.prototype.getBoundingClientRect = () => ({ width: 10, height: 10, top: 0, left: 0, right: 10, bottom: 10 });
  W.Element.prototype.getClientRects = function () { return [ { width: 10, height: 10 } ]; };
  W.Element.prototype.scrollIntoView = () => {};
  W.CSS = { escape: s => s };
  W.URL.createObjectURL = () => 'blob:x'; W.URL.revokeObjectURL = () => {};
  W.alert = () => {}; W.prompt = () => '';
  W.eval(codigo);
  const fr = D.getElementById('n1kit-frame');
  return fr && fr.contentDocument;
};

const pestanaActiva = d => {
  const t = [ ...d.querySelectorAll('.tab') ].find(x => /on|act|sel/.test(x.className));
  return t ? t.textContent : ([ ...d.querySelectorAll('.tab') ][0] || {}).textContent;
};
const apartados = d => [ ...d.querySelectorAll('main .act') ].map(b => b.textContent.replace(/^[^\wÁÉÍÓÚÑ]+/, ''));
const abrir = (d, nombre) => {
  const b = [ ...d.querySelectorAll('main .act') ].find(x => x.textContent.includes(nombre));
  if (b) b.click();
  return (d.querySelector('textarea.pv') || {}).value || '';
};
/* los campos se ubican por su placeholder: es lo único estable en el código minificado */
const poner = (d, marcaDeCampo, valor) => {
  const c = [ ...d.querySelectorAll('main input, main textarea') ]
    .find(x => !x.classList.contains('pv') && (x.placeholder || '').includes(marcaDeCampo));
  if (!c) return false;
  c.value = valor;
  c.dispatchEvent(new d.defaultView.Event('input', { bubbles: true }));
  c.dispatchEvent(new d.defaultView.Event('change', { bubbles: true }));
  return true;
};

/* ─── 1. la pestaña que abre depende de la página ─────────────────────────── */
console.log('\npestaña según la página:');
const casos = [
  [ 'https://web.whatsapp.com/', 'N1', 'WhatsApp Web → pedir apoyo (N1)' ],
  [ 'https://atencion.telesalud.gob.sv/WorkOrder.do?woMode=viewWO&woID=1', 'Tickets', 'SDP → Tickets' ],
  [ 'https://assist.doctorsv.gob.sv/panel', 'Tickets', 'Assist → Tickets' ] ];
const docs = {};
for (const [ url, esperada, que ] of casos) {
  const d = montar(url);
  docs[esperada] = docs[esperada] || d;
  comprobar(!!d && pestanaActiva(d) === esperada, que + (d ? ' (abrió en ' + pestanaActiva(d) + ')' : ' — no montó'));
}

/* ─── 2. los dos apartados nuevos están en N1 y redactan bien ─────────────── */
const wa = montar('https://web.whatsapp.com/');
const lista = apartados(wa);
console.log('\napartados nuevos en N1:');
comprobar(lista.some(a => a.includes('Contraseña permanente')), 'está "Contraseña permanente"');
comprobar(lista.some(a => a.includes('Validar correo')), 'está "Validar correo"');

const txtCor = (() => {
  abrir(wa, 'Validar correo');
  comprobar(poner(wa, '@gmail.com', 'aguiregabriela372@gmail.com'), 'se pudo escribir el correo');
  return (wa.querySelector('textarea.pv') || {}).value || '';
})();
console.log('\n  → ' + txtCor.replace(/\n/g, ' ⏎ '));
comprobar(/aguiregabriela372@gmail\.com/.test(txtCor), 'el correo entra en el mensaje');
comprobar(/(registrado|en uso)/i.test(txtCor), 'pregunta si ya está registrado / en uso');
comprobar(/^(Buenos d|Buenas t|Buenas n)/.test(txtCor), 'lleva el saludo según la hora');

const atras = () => { const b = [ ...wa.querySelectorAll('header .ib, .back') ].find(x => /←|◀|↩/.test(x.textContent)); if (b) b.click(); };
atras();
const txtPwd = (() => {
  abrir(wa, 'Contraseña permanente');
  comprobar(poner(wa, '02076171-5', '02076171-5'), 'se pudo escribir el DUI');
  return (wa.querySelector('textarea.pv') || {}).value || '';
})();
console.log('  → ' + txtPwd.replace(/\n/g, ' ⏎ '));
comprobar(/02076171-5/.test(txtPwd), 'el DUI entra en el mensaje');
comprobar(/contrase(ñ|n)a (fija|permanente)|de su ayuda con contrase/i.test(txtPwd), 'pide la contraseña con una de las redacciones del grupo');
comprobar(/brecha digital/i.test(txtPwd), 'incluye el motivo');

/* ─── 3. CC Tuscania: sede nueva y redacción propia del status ────────────── */
console.log('\nCC Tuscania:');
const d2 = docs.Tickets || montar('https://web.whatsapp.com/');
comprobar(/['"]CC Tuscania['"]/.test(codigo), 'CC Tuscania está en la lista de sedes');
comprobar(/Sin reportes de incidencias; el flujo de la operaci/.test(codigo), 'están las redacciones de Tuscania');
comprobar(/\?\s*['"]Tuscania['"]\s*:/.test(codigo), 'la tipificación 3 se llena con Tuscania');

const wa2 = montar('https://web.whatsapp.com/');
abrir(wa2, 'Status de slot');
const sel = [ ...wa2.querySelectorAll('main select') ].find(s => [ ...s.options ].some(o => o.value === 'CC Tuscania'));
let txtSt = '';
if (sel) {
  sel.value = 'CC Tuscania';
  sel.dispatchEvent(new wa2.defaultView.Event('change', { bubbles: true }));
  txtSt = (wa2.querySelector('textarea.pv') || {}).value || '';
}
console.log('  → ' + txtSt.replace(/\n/g, ' ⏎ '));
comprobar(/CC Tuscania/.test(txtSt), 'el status sale a nombre de CC Tuscania');
comprobar(!/\bcitas?\b|m\u00e9dic/i.test(txtSt) && /incidencia|operaci\u00f3n|supervisor/i.test(txtSt),
  'usa la redacción de Tuscania (no habla de citas ni de médicos)');

/* ─── 3b. Phoenix: cada nivel con su propia redacción ─────────────────────── */
console.log('\nPhoenix por nivel:');
const statusDe = sede => {
  const d = montar('https://web.whatsapp.com/');
  abrir(d, 'Status de slot');
  const sel = [ ...d.querySelectorAll('main select') ].find(x => [ ...x.options ].some(o => o.value === sede));
  if (!sel) return null;
  sel.value = sede;
  sel.dispatchEvent(new d.defaultView.Event('change', { bubbles: true }));
  return (d.querySelector('textarea.pv') || {}).value || '';
};
const phx = [
  [ 'Phoenix Nivel 8', t => /cita|médic/i.test(t) && /\bCC\b|call center/i.test(t), 'habla de las citas y del área de CC' ],
  [ 'Phoenix Nivel 9', t => !/\bcitas?\b/i.test(t) && /tercer|educaci|piso 9|operaci/i.test(t), 'habla de las áreas del piso 9, no de citas' ],
  [ 'Phoenix Área CC', t => !/\bcitas?\b/i.test(t) && /\bCC\b|call center/i.test(t), 'habla solo del área de CC' ] ];
for (const [ sede, ok, que ] of phx) {
  const txt = statusDe(sede);
  if (txt === null) { comprobar(false, sede + ' — no está en la lista de sedes'); continue; }
  console.log('  → ' + txt.replace(/\n+/g, ' ⏎ ').slice(0, 150));
  comprobar(txt.includes(sede) && ok(txt), sede + ' — ' + que);
}
const plano = statusDe('Phoenix');
comprobar(!!plano && !/\bCC\b|call center|tercer|piso 9/i.test(plano),
  'Phoenix a secas sigue con la redacción general (no se rompió lo de antes)');

/* ─── 4. ticket de ronda: Tuscania apoya en llamadas, no en citas ─────────── */
console.log('\nticket de ronda en CC Tuscania:');
const sdp = montar('https://atencion.telesalud.gob.sv/WorkOrder.do?woMode=viewWO&woID=1');
abrir(sdp, 'Ticket de ronda');

/* marca CC Tuscania y desmarca TM1 */
const marcar = (texto, como) => {
  const c = [ ...sdp.querySelectorAll('main .chks label.pill') ]
    .filter(l => l.textContent.trim() === texto).map(l => l.querySelector('input'))[0];
  if (!c) return false;
  if (c.checked !== como) c.click();
  return true;
};
comprobar(marcar('CC Tuscania', true), 'se puede marcar CC Tuscania');
marcar('TM1', false);

const salidas = () => [ ...sdp.querySelectorAll('main textarea') ].map(t => t.value).join('\n---\n');
for (const [ idx, etiqueta ] of [ [ 0, 'Inicio de operaciones' ], [ 1, 'Ronda intermedia' ], [ 2, 'Cierre de operaciones' ] ]) {
  const sel = [ ...sdp.querySelectorAll('main select') ].find(x => [ ...x.options ].some(op => op.value === 'Ronda intermedia'));
  if (sel) { sel.selectedIndex = idx; sel.dispatchEvent(new sdp.defaultView.Event('change', { bubbles: true })); }
  const txt = salidas();
  const citas = /\bcitas?\b/i.test(txt), llamadas = /llamada|operador|operaci\u00f3n/i.test(txt);
  console.log('  ' + etiqueta + ': ' + (txt.match(/- [^\n]+/g) || []).slice(0, 2).join(' · ').slice(0, 110));
  comprobar(!citas && llamadas, etiqueta + ' — habla de llamadas y no de citas');
}

/* y con una telemedicina normal sigue hablando de citas, como antes */
marcar('CC Tuscania', false);
marcar('TM1', true);
const txtTM = salidas();
comprobar(/\bcitas?\b/i.test(txtTM), 'con TM1 sigue hablando de citas (no se rompió lo de antes)');

console.log('\nRESULTADO:', fallos ? fallos + ' fallo(s)' : 'todo bien');
process.exit(fallos ? 1 : 0);
