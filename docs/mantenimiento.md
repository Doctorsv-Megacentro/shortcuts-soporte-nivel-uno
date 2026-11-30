# Notas de mantenimiento

Cosas que conviene saber antes de tocar el código. Casi todas se aprendieron rompiendo algo.

## El marcador y su largo

Un favorito guarda el código en su URL, y Chrome la corta si se pasa de largo. Con los cuatro
marcadores sueltos incrustados, el panel llegó a **325.000 caracteres** y dejó de abrir.

Por eso lo que se instala va **comprimido**: `build/construir.mjs` minifica el panel, lo pasa
por `deflate` y lo guarda en base64url dentro de un cargador de unas pocas líneas. El navegador
lo descomprime con `DecompressionStream` y lo ejecuta. Queda en unos **97.000 caracteres**, 70 %
menos.

Dos detalles del cargador:

- **Cerrar no descomprime.** Si el panel ya está abierto, lo quita y sale. Así apagarlo es
  instantáneo.
- **base64url** (`-` y `_` en vez de `+` y `/`, sin `=`) para que `encodeURIComponent` no le
  agregue nada.

El compilador avisa si el marcador vuelve a pasar de 150.000 caracteres.

## El código legible se perdió una vez

Entre noviembre y diciembre de 2026 el panel se editó en varios chats y solo quedó el
minificado dentro del artefacto. Se recuperó descomprimiéndolo, así que **los nombres de
variables de esa parte están mangleados** (`lt`, `rt`, `jt`, `ft`, `xt`…) y no hay forma de
devolverles el nombre original.

Equivalencias útiles, por si hay que leer esa zona:

| Mangleado | Qué es |
|---|---|
| `lt` | crea elementos (el ayudante `h`) |
| `rt` | reemplaza el contenido de un elemento |
| `jt` | las pestañas |
| `Dt` | los apartados de la pestaña Tickets |
| `me` | los apartados de N1 |
| `_t` | los apartados de Herramientas |
| `ft` | el aviso flotante (toast) |
| `xt` | minimizar / restaurar el panel |
| `i` | las preferencias guardadas |

**Todo lo que se escriba de ahora en adelante va con nombres normales.** El archivo es el único
original: si se vuelve a perder, se vuelve a perder de verdad.

## SDP (ServiceDesk Plus)

- **Carga Prototype.js**, que le agrega `toJSON` a `Array` y rompe `JSON.stringify`. Por eso
  existe el `jsonStr` del panel; si se usa `JSON.stringify` directo, el panel sale en blanco
  dentro de SDP.
- **Las listas son select2 v3** y comparten un solo desplegable (`#select2-drop`). Al escribir
  en el buscador hay que asegurarse de estar dentro de la lista que se abrió: tomar "la primera
  caja visible de la página" hace que se escriba en **Derivación a especialidad**, que es un
  campo que no se debe tocar nunca.
- **La pantalla de crear ticket** antepone `udf_fields.` a los nombres de los campos; la vista
  del ticket no. Hay que probar las dos formas.
- **En la vista del ticket los datos no son campos de formulario**, son texto. Por eso los
  apartados que leen el ticket tienen dos caminos: leer campos o leer la página.
- **El calendario de la fecha de la cita** se cierra al elegir el día y confirma con la hora que
  tenga el reloj en ese momento. La hora se pone **antes** de tocar el día.
- **El campo "ID de la Cita"** recibe el **Id cupo** del Reporte de citas, no el Id cita.

## El panel

- Vive en un **iframe propio** para que los estilos de WhatsApp o de SDP no lo deformen. Se arma
  con el ayudante `lt` y nunca con `innerHTML`.
- Se **vuelve a armar solo** si la página lo quita o lo deja en blanco.
- Los marcadores sueltos se ejecutan con `(0, window.eval)(codigo)`, o sea en el contexto de la
  página y no del panel. Antes de lanzarlos el panel **se minimiza**, porque esos marcadores
  dibujan su propia ventana y el panel se las tapaba.

## Los marcadores sueltos

Están en `src/marcadores/` **tal cual se instalan por separado**. El compilador:

1. Les quita el `javascript:` del inicio.
2. Si vienen en forma de URL de favorito, los decodifica como lo haría el navegador.
3. Comprueba que compilen.
4. Los incrusta como texto dentro del panel.

No se les toca nada por dentro, a propósito: si uno falla, falla igual estando suelto, y se
arregla en su propio archivo.

Cuidado al decodificarlos a mano: varios traen `%25` dentro del CSS (`max-width:100%25`). Si se
desescapan mal, el CSS queda roto aunque el JavaScript compile sin quejarse.
