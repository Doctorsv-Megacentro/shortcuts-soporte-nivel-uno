/* Compila el marcador Atajos N1.
   Uso:  npm run build        (desde la raíz del repositorio)

   Qué hace:
     1. Toma src/panel.js y le incrusta los marcadores sueltos de src/marcadores/.
     2. Minifica todo junto.
     3. Lo convierte en una URL de favorito y escribe dist/ y la página de instalación.

   Dos cosas que hay que respetar y que ya costaron caro:

   · NADA DE eval.  WhatsApp Web, SDP y claude.ai bloquean evaluar texto como código
     (CSP, 'unsafe-eval'). Por eso los marcadores se incrustan como CÓDIGO de verdad,
     dentro de una función, y no como cadenas que luego se evalúan.

   · EL LARGO.  Un favorito guarda el código en su URL y Chrome la corta si se pasa.
     Con 325.000 caracteres dejó de abrir; con 244.000 funcionaba. Por eso se escapa
     lo mínimo necesario en vez de usar encodeURIComponent, que infla la URL un 50 %. */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minify } from 'terser';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => join(raiz, ...p);
const miles = n => n.toLocaleString('es-SV');
const escHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TOPE = 244000;   /* por encima de esto Chrome empieza a cortar la URL del favorito */
mkdirSync(r('dist'), { recursive: true });

/* ---------- 1. los marcadores sueltos ---------- */
/* Cada archivo de src/marcadores/ entra tal cual, sin tocarle nada por dentro:
   son los marcadores que ya están instalados y probados por separado. */
const marcadores = {};
for (const f of readdirSync(r('src/marcadores')).filter(x => x.endsWith('.js')).sort()) {
  let codigo = readFileSync(r('src/marcadores', f), 'utf8').trim().replace(/^javascript:/, '');
  /* si viene en forma de URL de favorito, se decodifica como lo haría el navegador */
  if (/%[0-9A-Fa-f]{2}/.test(codigo)) {
    try { const d = decodeURIComponent(codigo); new Function(d); codigo = d; } catch (e) { /* no era URL */ }
  }
  try { new Function(codigo); } catch (e) { throw Error('src/marcadores/' + f + ' no compila: ' + e.message); }
  marcadores[f.replace(/\.js$/, '')] = codigo;
}
const nombres = Object.keys(marcadores);
console.log('marcadores incrustados:', nombres.join(', '));

/* ---------- 2. el panel ---------- */
const fuente = readFileSync(r('src/panel.js'), 'utf8');
if (!fuente.includes('__MARCADORES__')) throw Error('src/panel.js ya no tiene el hueco __MARCADORES__');
const conMarcadores = fuente.replace('__MARCADORES__', () =>
  '{\n' + nombres.map(n => '    ' + n + ': () => {\n' + marcadores[n] + '\n    }').join(',\n') + '\n  }');

const minificar = async fuente => {
  const { code, error } = await minify(fuente, {
    compress: { passes: 3 },
    mangle: true,
    format: { ascii_only: true, quote_style: 1 } });   /* comillas simples: no hay que escaparlas en la URL */
  if (error) throw error;
  return code.trim();
};
const panel = await minificar(conMarcadores);
writeFileSync(r('dist/atajos-n1.js'), panel + '\n');

if (/(^|[^.\w])eval\s*\(|new\s+Function\s*\(/.test(panel))
  throw Error('el código compilado usa eval o new Function: CSP lo va a bloquear en WhatsApp Web y SDP');

/* ---------- 3. la URL del favorito ---------- */
/* Se escapa solo lo que de verdad rompe una URL: % (escape), # (ancla),
   espacios y los signos que el navegador reescribiría igual. */
const aURL = js => 'javascript:' + js.replace(/[%#"<>`\s]/g, c => '%' + c.charCodeAt(0).toString(16).toUpperCase().padStart(2, '0'));
const url = aURL(panel);
writeFileSync(r('dist/atajos-n1.marcador.txt'), url);

/* ---------- 4. la página de instalación ---------- */
writeFileSync(r('instalar.html'), readFileSync(r('build/instalar.tpl.html'), 'utf8')
  .replace(/__BOOKMARKLET__/g, () => escHtml(url))
  .replace(/__RAW__/g, () => escHtml(url)));

/* ---------- cuánto cuesta cada marcador ---------- */
/* Se mide de verdad: se recompila sin cada uno y se resta. Sirve para saber qué sacar si el
   marcador vuelve a pasarse de largo. Tarda, así que solo con:  npm run build -- --costos */
if (process.argv.includes('--costos')) {
  const costos = [];
  for (const quitar of nombres) {
    const sinEse = fuente.replace('__MARCADORES__', () =>
      '{\n' + nombres.filter(n => n !== quitar)
        .map(n => '    ' + n + ': () => {\n' + marcadores[n] + '\n    }').join(',\n') + '\n  }');
    costos.push([ quitar, aURL(await minificar(sinEse)).length ]);
  }
  console.log('\nlo que cuesta cada marcador en la URL:');
  for (const [ n, largoSin ] of costos.sort((a, b) => a[1] - b[1]))
    console.log('  ' + n.padEnd(12) + '+' + miles(url.length - largoSin).padStart(8));
}

/* ---------- resumen ---------- */
console.log('panel minificado', miles(panel.length).padStart(9), 'caracteres');
console.log('marcador        ', miles(url.length).padStart(9), 'caracteres de URL');
console.log('instalar.html listo');
if (url.length > TOPE) {
  console.log('\n⚠️  El marcador pasa de ' + miles(TOPE) + ' caracteres: Chrome va a cortarlo y dejará de abrir.');
  console.log('    Hay que quitar algo, o sacar alguno de los marcadores sueltos de src/marcadores/.');
  process.exitCode = 1;
} else {
  console.log('margen hasta el tope:', miles(TOPE - url.length), 'caracteres');
}
