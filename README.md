# Atajos N1

Panel de atajos para el soporte técnico N1 de DoctorSV. Es un **marcador del navegador**
(bookmarklet): no se instala nada, no pide permisos de administrador y no sale de la máquina
donde se usa.

Sirve para dos cosas:

- **Redactar los mensajes repetitivos** del grupo N1 TIC en WhatsApp Web y las respuestas por
  correo, sin escribirlos a mano cada vez.
- **Llenar y leer tickets de ServiceDesk Plus** (`atencion.telesalud.gob.sv`) y datos de Assist,
  sin copiar y pegar campo por campo.

---

## Instalar

1. Abre **`instalar.html`** (descarga el repo y dale doble clic, o ábrelo desde el artefacto).
2. Arrastra el botón **⚡ Atajos N1** a la barra de marcadores.

Si la barra no se ve, en Chrome se activa con <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>B</kbd>.

**Para actualizarlo:** clic derecho sobre el marcador → Editar, y reemplaza la URL por el
contenido de `dist/atajos-n1.marcador.txt`.

## Usarlo

Abre WhatsApp Web, un ticket de SDP o Assist, y toca el marcador. Sale un panel flotante que se
mueve arrastrando la barra de arriba, se oculta con `–` y se cierra con `✕`. Si la página se
recarga, se vuelve a tocar el marcador. Arriba hay un buscador: escribes y te filtra los
apartados de todas las pestañas.

---

## Qué trae

### Pestaña N1 — mensajes del grupo

Respuestas a médicos, status de slot, apoyo de soporte, credenciales NERDS, eliminar doble
verificación, botón de pausa por correo, pedir modelo y versión, equipo dañado o faltante,
ticket de ronda, lluvia y filtraciones, corte de energía, visitas, localizar médico, validar
OTP, validar correo, contraseña permanente, NERDS en triage, latencia TCA/Assist y copiloto.

El **status de slot** cubre Megacentro, TM1-3, HES, UGP Triage, Phoenix, **Phoenix Nivel 8**,
**Phoenix Nivel 9**, **Phoenix Área CC** y **CC Tuscania**. Cuatro de ellas no redactan como el
resto y el panel usa su propia redacción al elegirlas:

| Sede | Qué reporta |
|---|---|
| Phoenix Nivel 8 | las citas **y** el área de CC, en dos párrafos, como lo mandan al grupo |
| Phoenix Nivel 9 | educación, tercerías e incidencias, dispensas y call center DoctorSV; sin citas |
| Phoenix Área CC | solo el área de call center |
| CC Tuscania | la operación y las llamadas; sin citas |

`Phoenix` a secas sigue con la redacción general. El **ticket de ronda** cubre las mismas sedes
menos los niveles, y marcar CC Tuscania llena la tipificación 3 con `Tuscania`.

CC Tuscania es call center: el apoyo es en **llamadas**, no en citas médicas. Por eso su ticket
de ronda lleva sus propias actividades de inicio, intermedia y cierre (operadores, llamadas,
plataformas) y el resumen y el comentario de cierre dejan de hablar de citas.

### Pestaña Tickets

Con un ticket de SDP abierto muestra su número, TSJ y tipificaciones para copiar el
"gestionando" o el escalado.

| Apartado | Qué hace |
|---|---|
| Exportar notas (.md) | Lee todas las notas del ticket, completas aunque estén cerradas, y las copia o descarga como `.md` |
| Reporte de citas | Lee la tabla del reporte y la copia en `.md` |
| Ticket de ronda | Genera los cuatro campos del ticket y los llena en SDP |
| Llenar cita | Marcador suelto: pegas la fila y llena ID, especialidad, fecha y hora |
| Modelo y versión | Marcador suelto: lo lee de Assist y lo pega en Modelo Dispositivo y Versión APP |
| Volcado de expediente | Marcador suelto: recorre el expediente y copia sus apartados |

Los tres marcados como **marcador suelto** son los que ya existían por separado. Viven en
`src/marcadores/` y se incrustan tal cual al compilar: el panel no los modifica, solo se
minimiza y los ejecuta. Siguen funcionando por su cuenta si los instalas aparte.

### Pestaña N2

Bandeja de seguimiento.

### Pestaña Herramientas

Diagnóstico rápido (graba red y consola mientras reproduces una falla y descarga un `.md`),
mapear campos de la página y grabar red y consola con opciones.

---

## Desarrollo

```
src/panel.js              el panel: todo el código, en un archivo
src/marcadores/*.js       los marcadores sueltos, tal cual se instalan por separado
build/construir.mjs       compila: genera dist/ e instalar.html
build/instalar.tpl.html   plantilla de la página de instalación
dist/                     lo que se instala (generado, no se edita a mano)
pruebas/                  pruebas con jsdom sobre copias simuladas de SDP
docs/                     notas de mantenimiento
```

### Compilar

```bash
npm install
npm run build
```

Genera:

| Archivo | Para qué |
|---|---|
| `dist/atajos-n1.marcador.txt` | **el que se instala** (~207.000 caracteres) |
| `dist/atajos-n1.js` | el panel minificado, para depurar |
| `instalar.html` | la página de instalación |

### Probar

```bash
npm test
```

Las pruebas corren sobre **copias simuladas** de SDP y WhatsApp Web hechas con jsdom, no contra
el sistema real. Sirven para no romper lo que ya funcionaba; la prueba de verdad siempre es
abrir un ticket.

### Cambiar algo

- **Un mensaje o un apartado del panel:** se edita `src/panel.js`.
- **Uno de los cuatro marcadores sueltos:** se edita su archivo en `src/marcadores/`. El
  compilador lo toma de ahí; no hay que tocar el panel.
- **Agregar un marcador suelto nuevo:** se pone el archivo en `src/marcadores/` y se agrega su
  entrada en la pestaña Tickets, dentro de `src/panel.js`, llamando a
  `correrMarcador("nombre-del-archivo", "Etiqueta")`.

Después de cualquier cambio: `npm run build && npm test`.

---

## Privacidad

Todo corre en el navegador de quien lo usa. No envía datos a ningún servidor, no guarda nada
fuera del `localStorage` del propio navegador (preferencias del panel) y los archivos que
genera se descargan a la máquina.

Aun así, los tickets y los expedientes traen datos de pacientes. Los apartados que exportan
tienen una casilla para ocultar nombre, DUI y teléfono antes de pegar el contenido en una IA
externa. Revisa siempre el archivo antes de compartirlo.

## Historial

Las mejoras implementadas están en [HISTORIAL.md](HISTORIAL.md). Las notas técnicas para quien
le dé mantenimiento están en [docs/mantenimiento.md](docs/mantenimiento.md).
