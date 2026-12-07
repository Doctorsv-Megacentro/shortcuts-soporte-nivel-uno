# Notas de mantenimiento

Cosas que conviene saber antes de tocar el código. Casi todas se aprendieron rompiendo algo.

## El marcador y su largo

Un favorito guarda el código en su URL, y Chrome la corta si se pasa de largo.

**Lo que cuenta no es el largo que escribimos.** Al arrastrar el marcador, el navegador reescribe
por su cuenta cada comilla simple como `%27`. Como el código tiene unas 10.000 comillas, eso
infla la URL unos **20.000 caracteres** antes de guardarla. Medido en Chromium:

| | caracteres |
|---|---|
| lo que escribe el compilador | 206.898 |
| lo que el navegador guarda | 224.048 |

El tope es el segundo número, y son **262.144 (256 KiB)**. Eso explica lo de antes: con 240.677
escritos (unos 261.000 guardados) abría, y con 325.000 no. El compilador ya mide el número
correcto y se cae si pasa del tope.

### Nada de eval

El primer intento fue comprimir: guardar el panel en base64 y descomprimirlo al abrirlo. Compila,
pesa 70 % menos… y **no sirve**. WhatsApp Web, SDP y claude.ai prohíben evaluar texto como código
(política de seguridad del navegador, `unsafe-eval`), justo las tres páginas donde se usa:

```
Evaluating a string as JavaScript violates the following Content Security Policy directive
because 'unsafe-eval' is not an allowed source of script
```

El código del favorito sí corre; lo que no se puede es convertir una cadena en código. Así que
**los marcadores se incrustan como código de verdad**, cada uno dentro de su propia función. No
hay `eval` ni `new Function` en ninguna parte, y el compilador se cae si aparecen.

### Entonces, cómo cabe

Escapando **lo mínimo** en vez de usar `encodeURIComponent`, que infla la URL casi 50 %. Solo se
escapan los caracteres que de verdad rompen una URL: `%`, `#`, `"`, `<`, `>`, `` ` `` y los
espacios. Las comillas se minifican como simples (`quote_style: 1`) para no tener que escaparlas.

### Lo que cuesta cada marcador

Si vuelve a pasarse de largo, de aquí se decide qué sacar. Se mide recompilando sin cada uno:

```bash
npm run build -- --costos
```

**`pausa` ya salió del panel.** Costaba 43.683 caracteres —un 17 % del marcador completo— y
solo corre en `mail.google.com`, que no es ninguna de las páginas donde se abre el panel. Su
archivo sigue en `src/marcadores/` y se usa como favorito aparte; está en la lista `FUERA` de
`build/construir.mjs`, así que para devolverlo basta sacarlo de ahí (y volver a poner su
entrada en la pestaña Tickets).


| Marcador | Cuesta en la URL |
|---|---|
| `cita` | +15,380 |
| `expediente` | +11,993 |
| `modelo` | +9,233 |

El compilador imprime el margen que queda en cada compilación y se cae si pasa del tope.

## El código legible se perdió una vez

Entre noviembre y diciembre de 2026 el panel se editó en varios chats y solo quedó el
minificado dentro del artefacto. Se recuperó de ahí, así que **los nombres de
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
- Los marcadores sueltos están incrustados como **funciones**, no como texto que se evalúa: en
  WhatsApp Web, SDP y claude.ai `eval` está prohibido y el panel no abriría. Antes de lanzarlos
  el panel **se minimiza**, porque esos marcadores dibujan su propia ventana y el panel se las
  tapaba.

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
