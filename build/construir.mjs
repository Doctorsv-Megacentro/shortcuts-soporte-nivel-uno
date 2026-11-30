/* Compila el marcador Atajos N1.
   Uso:  npm run build        (desde la raíz del repositorio)

   Qué hace, en orden:
     1. Toma src/panel.js y le incrusta los marcadores sueltos de src/marcadores/.
     2. Minifica todo.
     3. Lo comprime y lo envuelve en un cargador pequeño.  <-- esto es lo que se instala
     4. Escribe dist/ y la página de instalación.

   Por qué comprimido: el panel pesa ~218.000 caracteres y, metido en la URL de un
   favorito, Chrome lo trunca y el marcador deja de abrir. Comprimido baja a ~96.000
   y entra sin problema. El cargador lo descomprime en el navegador y lo ejecuta. */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { deflateRawSync } from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { minify } from 'terser';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = (...p) => join(raiz, ...p);
const miles = n => n.toLocaleString('es-SV');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
mkdirSync(r('dist'), { recursive: true });

/* ---------- 1. los marcadores sueltos ---------- */
/* Cada archivo de src/marcadores/ se guarda tal cual, sin tocarle nada: son los
   marcadores que Ado ya tiene instalados y probados por separado. */
const marcadores = {};
for (const f of readdirSync(r('src/marcadores')).filter(x => x.endsWith('.js')).sort()) {
  const clave = f.replace(/\.js$/, '');
  let codigo = readFileSync(r('src/marcadores', f), 'utf8').trim().replace(/^javascript:/, '');
  /* si viene en forma de URL de favorito, se decodifica como lo haría el navegador */
  if (/%[0-9A-Fa-f]{2}/.test(codigo)) {
    try {
      const d = decodeURIComponent(codigo);
      new Function(d);
      codigo = d;
    } catch (e) { /* no era una URL codificada: se deja como está */ }
  }
  try { new Function(codigo); } catch (e) { throw Error('src/marcadores/' + f + ' no compila: ' + e.message); }
  marcadores[clave] = codigo;
}
const nombres = Object.keys(marcadores);
console.log('marcadores incrustados:', nombres.join(', '));

/* ---------- 2. el panel ---------- */
const fuente = readFileSync(r('src/panel.js'), 'utf8');
if (!fuente.includes('__MARCADORES__')) throw Error('src/panel.js ya no tiene el hueco __MARCADORES__');
const conMarcadores = fuente.replace('__MARCADORES__', () =>
  '{\n' + nombres.map(n => '    ' + n + ': ' + JSON.stringify(marcadores[n])).join(',\n') + '\n  }');

const { code, error } = await minify(conMarcadores, { compress: true, mangle: true, format: { ascii_only: true } });
if (error) throw error;
const panel = code.trim();
writeFileSync(r('dist/atajos-n1.js'), panel + '\n');

/* ---------- 3. el cargador comprimido ---------- */
const b64url = b => b.toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const blob = b64url(deflateRawSync(Buffer.from(panel, 'utf8'), { level: 9 }));

/* Cierra el panel sin descomprimir nada, para que apagarlo sea instantáneo. */
const cargador = `(async()=>{const f=document.getElementById("n1kit-frame");`
  + `if(f){window.__n1kitId=null;return void f.remove()}`
  + `const B="${blob}";try{`
  + `const u=Uint8Array.from(atob(B.replace(/-/g,"+").replace(/_/g,"/")),c=>c.charCodeAt(0));`
  + `const d=new DecompressionStream("deflate-raw"),w=d.writable.getWriter();w.write(u);w.close();`
  + `(0,eval)(await new Response(d.readable).text())}`
  + `catch(e){alert("No se pudo abrir Atajos N1: "+(e&&e.message||e)+"\\n\\nUsa el marcador sin comprimir de la pagina de instalacion.")}})()`;

const url = 'javascript:' + encodeURIComponent(cargador);
const urlSin = 'javascript:' + encodeURIComponent(panel);
writeFileSync(r('dist/atajos-n1.marcador.txt'), url);
writeFileSync(r('dist/atajos-n1-sin-comprimir.marcador.txt'), urlSin);

/* ---------- 4. la página de instalación ---------- */
const plantilla = readFileSync(r('build/instalar.tpl.html'), 'utf8');
writeFileSync(r('instalar.html'), plantilla
  .replace(/__BOOKMARKLET__/g, () => esc(url))
  .replace(/__RAW__/g, () => esc(url))
  .replace(/__BOOKMARKLET_SIN__/g, () => esc(urlSin)));

/* ---------- resumen ---------- */
const pct = n => (100 - n * 100 / urlSin.length).toFixed(0);
console.log('panel minificado      ', miles(panel.length).padStart(9), 'caracteres');
console.log('marcador comprimido   ', miles(url.length).padStart(9), 'caracteres de URL  (' + pct(url.length) + '% menos)');
console.log('marcador sin comprimir', miles(urlSin.length).padStart(9), 'caracteres de URL  (respaldo)');
console.log('instalar.html listo');
if (url.length > 150000) console.log('\n⚠️  El marcador pasa de 150.000 caracteres: vuelve a quedar en riesgo de truncarse en Chrome.');
