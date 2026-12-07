/* Corre todas las pruebas. Uso: npm test
   Las pruebas usan jsdom sobre copias simuladas de SDP y de WhatsApp Web, no el sistema real. */
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const raiz = path.join(__dirname, '..');

const dist = path.join(raiz, 'dist/atajos-n1.js');
if (!fs.existsSync(dist)) { console.error('Falta dist/. Corré primero: npm run build'); process.exit(1); }

const pruebas = [
  [ 'pestaña Tickets', 'ttickets.js', [ dist ] ],
  [ 'sedes y apartados', 'tsede.js', [ dist ] ],
  [ 'largo del marcador', 'tlargo.js', [] ] ];

let fallaron = 0;
for (const [ nombre, archivo, args ] of pruebas) {
  process.stdout.write('· ' + nombre.padEnd(22));
  try {
    const salida = execFileSync(process.execPath, [ path.join(__dirname, archivo), ...args ], { encoding: 'utf8', stdio: [ 'ignore', 'pipe', 'pipe' ], timeout: 180000 });
    const linea = salida.split('\n').filter(l => l.startsWith('RESULTADO:')).pop() || '';
    console.log(linea.replace('RESULTADO:', '').trim() || 'sin resultado');
  } catch (e) {
    fallaron++;
    const salida = (e.stdout || '') + (e.stderr || '');
    const malas = salida.split('\n').filter(l => l.includes('✗')).slice(0, 4);
    console.log('FALLÓ');
    malas.forEach(l => console.log('    ' + l.trim()));
    if (!malas.length) console.log('    ' + salida.split('\n').filter(Boolean).slice(-3).join(' | ').slice(0, 300));
  }
}
console.log(fallaron ? '\n' + fallaron + ' prueba(s) con fallos' : '\nTodo bien');
process.exit(fallaron ? 1 : 0);
