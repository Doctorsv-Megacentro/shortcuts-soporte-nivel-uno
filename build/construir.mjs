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
     Lo que cuenta NO es el largo que escribimos: al arrastrar el marcador el navegador
     reescribe por su cuenta cada comilla simple como %27, y eso infla la URL unos
     20.000 caracteres (hay ~10.000 comillas). Medido en Chromium: lo que escribimos
     + 2 por cada comilla = lo que el navegador guarda. El tope es ese número, no el
     nuestro, y son 262.144 (256 KiB). Con 240.677 escritos (unos 261.000 guardados)
     funcionaba; con 325.000 dejó de abrir.
     Por eso se escapa lo mínimo en vez de usar encodeURIComponent, que infla un 50 %. */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minify } from 'terser';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => join(raiz, ...p);
const miles = n => n.toLocaleString('es-SV');
const escHtml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TOPE = 262144;   /* 256 KiB: lo que Chrome aguanta en la URL de un favorito */
const guardado = u => u.length + 2 * (u.split("'").length - 1);   /* el navegador escapa ' como %27 */
mkdirSync(r('dist'), { recursive: true });

/* ---------- 1. los marcadores sueltos ---------- */
/* Cada archivo de src/marcadores/ entra tal cual, sin tocarle nada por dentro:
   son los marcadores que ya están instalados y probados por separado.

   FUERA son los que NO se incrustan y se siguen usando como favorito aparte.
   'pausa' salió porque costaba 43.683 caracteres de los 262.144 que aguanta un
   favorito (un 17 % del marcador completo) y solo corre en mail.google.com, que no
   es ninguna de las páginas donde se abre el panel. Su archivo se queda acá para no
   perderlo: si algún día hay espacio, se saca de esta lista y vuelve. */
const FUERA = [ 'pausa' ];
const marcadores = {};
for (const f of readdirSync(r('src/marcadores')).filter(x => x.endsWith('.js') && !FUERA.includes(x.replace(/\.js$/, ''))).sort()) {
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
if (FUERA.length) console.log('fuera del panel (favorito aparte):', FUERA.join(', '));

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

const real = guardado(url);

/* ---------- cuánto cuesta cada marcador ---------- */
/* Se mide de verdad: se recompila sin cada uno y se resta. Sirve para saber qué sacar si el
   marcador vuelve a pasarse de largo. Tarda, así que solo con:  npm run build -- --costos */
if (process.argv.includes('--costos')) {
  const costos = [];
  for (const quitar of nombres) {
    const sinEse = fuente.replace('__MARCADORES__', () =>
      '{\n' + nombres.filter(n => n !== quitar)
        .map(n => '    ' + n + ': () => {\n' + marcadores[n] + '\n    }').join(',\n') + '\n  }');
    costos.push([ quitar, guardado(aURL(await minificar(sinEse))) ]);
  }
  console.log('\nlo que cuesta cada marcador en la URL (medido en lo que guarda el navegador):');
  for (const [ n, largoSin ] of costos.sort((a, b) => a[1] - b[1]))
    console.log('  ' + n.padEnd(12) + '+' + miles(real - largoSin).padStart(8));
}

/* ---------- resumen ---------- */
console.log('panel minificado', miles(panel.length).padStart(9), 'caracteres');
console.log('marcador        ', miles(url.length).padStart(9), 'caracteres escritos');
console.log('  lo que guarda  ', miles(real).padStart(9), 'caracteres (el navegador escapa las comillas)');
console.log('instalar.html listo');
if (real > TOPE) {
  console.log('\n⚠️  Pasa de ' + miles(TOPE) + ': Chrome va a cortar la URL del favorito y dejará de abrir.');
  console.log('    Sobran ' + miles(real - TOPE) + ' caracteres. Hay que quitar algo, o sacar un marcador de src/marcadores/.');
  console.log('    Para ver qué cuesta cada uno:  npm run build -- --costos');
  process.exitCode = 1;
} else {
  console.log('margen hasta el tope:', miles(TOPE - real), 'caracteres');
}
