(() => {
  const e = "n1kit-frame", t = document.getElementById(e);
  if (t) return window.__n1kitId = null, void t.remove();
  const o = (e, t, o) => {
    const a = [ Array.prototype, String.prototype, Number.prototype, Boolean.prototype ], n = [];
    a.forEach(e => {
      if (Object.prototype.hasOwnProperty.call(e, "toJSON")) {
        n.push([ e, e.toJSON ]);
        try {
          delete e.toJSON;
        } catch (e) {}
      }
    });
    try {
      return JSON.stringify(e, t, o);
    } finally {
      n.forEach(([e, t]) => {
        e.toJSON = t;
      });
    }
  }, a = e => {
    if ("string" == typeof e && /^\s*[\[{]/.test(e)) {
      try {
        const t = JSON.parse(e);
        if (t && "object" == typeof t) return a(t);
      } catch (e) {}
      return e;
    }
    if (Array.isArray(e)) return e.map(a);
    if (e && "object" == typeof e) {
      for (const t in e) Object.prototype.hasOwnProperty.call(e, t) && (e[t] = a(e[t]));
      return e;
    }
    return e;
  }, n = "n1kit";
  let i = {};
  try {
    i = a(JSON.parse(localStorage.getItem(n))) || {};
  } catch (e) {}
  i && "object" == typeof i && !Array.isArray(i) || (i = {});
  const s = () => {
    try {
      localStorage.setItem(n, o(i));
    } catch (e) {}
  }, r = "n1kit-red", l = /pass|pwd|contrase|clave|token|secret|otp|authorization|cookie|session|api[-_]?key|jwt|bearer|credential|\bpin\b/i, c = e => (e || "").replace(/\s+/g, " ").trim(), d = (e, t) => null == e ? "" : (e = String(e)).length > t ? e.slice(0, t) + " …(" + e.length + " caracteres en total)" : e, p = e => {
    if (null == e) return e;
    e = String(e);
    try {
      const t = JSON.parse(e);
      if (t && "object" == typeof t) {
        const a = e => {
          for (const t in e) e[t] && "object" == typeof e[t] ? a(e[t]) : l.test(t) && (e[t] = "***");
        };
        a(t), e = o(t);
      }
    } catch (t) {
      /^[^=&\s]+=[^&]*(&[^=&\s]+=[^&]*)*$/.test(e) && (e = e.split("&").map(e => {
        const t = e.split("=")[0];
        let o = t;
        try {
          o = decodeURIComponent(t);
        } catch (e) {}
        return l.test(o) ? t + "=***" : e;
      }).join("&"));
    }
    return e.replace(/eyJ[\w-]{8,}\.[\w-]{8,}\.[\w-]{6,}/g, "eyJ***(token oculto)").replace(/(bearer\s+)[\w.~+/-]+=*/gi, "$1***");
  }, u = e => {
    try {
      const t = new URL(e, location.href);
      return [ ...t.searchParams.keys() ].forEach(e => {
        l.test(e) && t.searchParams.set(e, "***");
      }), t.href;
    } catch (t) {
      return String(e);
    }
  }, m = e => {
    const t = {};
    try {
      (e && "function" == typeof e.forEach && !Array.isArray(e) ? (() => {
        const t = [];
        return e.forEach((e, o) => t.push([ o, e ])), t;
      })() : Array.isArray(e) ? e : Object.entries(e || {})).forEach(([e, o]) => {
        t[e] = l.test(e) ? "***" : d(o, 200);
      });
    } catch (e) {}
    return t;
  }, h = e => {
    if (null == e || "" === e) return "";
    if ("string" == typeof e) return d(p(e), 3e3);
    if ("undefined" != typeof URLSearchParams && e instanceof URLSearchParams) return d(p(e.toString()), 3e3);
    if ("undefined" != typeof FormData && e instanceof FormData) {
      const t = [];
      return e.forEach((e, o) => t.push(o + "=" + (l.test(o) ? "***" : "string" == typeof e ? d(e, 200) : "(archivo)"))), 
      t.join("&");
    }
    return "(" + (e.constructor && e.constructor.name || "datos") + ")";
  };
  let f = (() => {
    try {
      const e = JSON.parse(localStorage.getItem(r));
      if (!e || "object" != typeof e) return null;
      if ("string" == typeof e.ev) try {
        e.ev = JSON.parse(e.ev);
      } catch (t) {
        e.ev = [];
      }
      return Array.isArray(e.ev) || (e.ev = []), e;
    } catch (e) {
      return null;
    }
  })(), g = 0;
  const b = () => {
    if (f) try {
      localStorage.setItem(r, o(f));
    } catch (e) {
      f.ev.forEach((e, t) => {
        t < f.ev.length - 200 && (e.resBody && (e.resBody = d(e.resBody, 300)), e.reqBody && (e.reqBody = d(e.reqBody, 300)));
      }), f.recortado = !0;
      try {
        localStorage.setItem(r, o(f));
      } catch (e) {}
    }
  }, v = () => location.pathname + location.search.slice(0, 80) + location.hash, y = e => {
    f && f.activo && (e.t0 || (e.t0 = Date.now()), /^(fetch|xhr|recurso|ws)$/.test(e.tipo) && f.filtro && !String(e.url || "").toLowerCase().includes(f.filtro.toLowerCase()) || (e.ruta || (e.ruta = v()), 
    f.ev.length >= 4e3 ? f.lleno = !0 : (f.ev.push(e), clearTimeout(g), g = setTimeout(b, 700))));
  }, x = () => {
    if (window.__n1net) return;
    window.__n1net = !0;
    const e = window;
    if (e.fetch) {
      const t = e.fetch;
      e.fetch = function(e, o) {
        const a = Date.now(), n = performance.now(), i = "undefined" != typeof Request && e instanceof Request ? e : null, s = {
          tipo: "fetch",
          t0: a,
          method: String(o && o.method || i && i.method || "GET").toUpperCase(),
          url: u(i ? i.url : String(e)),
          ruta: v(),
          reqHeaders: m(o && o.headers || i && i.headers),
          reqBody: h(o && o.body)
        };
        return t.apply(this, arguments).then(e => {
          try {
            s.status = e.status, s.ms = Math.round(performance.now() - n), s.type = e.headers.get("content-type") || "", 
            s.resHeaders = m(e.headers);
            const t = +e.headers.get("content-length") || 0;
            /json|text|xml|javascript|html/i.test(s.type) && t < 4e5 && !/event-stream/i.test(s.type) ? Promise.race([ e.clone().text(), new Promise(e => setTimeout(() => e("(no se leyó: tardó demasiado)"), 4e3)) ]).then(e => {
              s.resBody = d(p(e), 4e3), y(s);
            }, () => y(s)) : (s.resBody = s.type ? "(" + s.type + ")" : "", y(s));
          } catch (e) {
            y(s);
          }
          return e;
        }, e => {
          throw s.error = String(e && e.message || e), s.ms = Math.round(performance.now() - n), 
          y(s), e;
        });
      };
    }
    const t = e.XMLHttpRequest && e.XMLHttpRequest.prototype;
    if (t) {
      const e = t.open, a = t.send, n = t.setRequestHeader;
      t.open = function(t, o) {
        return this.__n1 = {
          tipo: "xhr",
          method: String(t).toUpperCase(),
          url: u(String(o)),
          reqHeaders: {}
        }, e.apply(this, arguments);
      }, t.setRequestHeader = function(e, t) {
        return this.__n1 && (this.__n1.reqHeaders[e] = l.test(e) ? "***" : d(t, 200)), n.apply(this, arguments);
      }, t.send = function(e) {
        const t = this.__n1;
        if (t) {
          t.t0 = Date.now(), t.ruta = v();
          const a = performance.now();
          t.reqBody = h(e), this.addEventListener("loadend", () => {
            t.status = this.status, t.ms = Math.round(performance.now() - a);
            try {
              t.type = this.getResponseHeader("content-type") || "";
            } catch (e) {}
            try {
              const e = {};
              (this.getAllResponseHeaders() || "").trim().split(/[\r\n]+/).forEach(t => {
                const o = t.indexOf(":");
                o > 0 && (e[t.slice(0, o).trim()] = t.slice(o + 1).trim());
              }), t.resHeaders = m(e);
            } catch (e) {}
            try {
              "" === this.responseType || "text" === this.responseType ? t.resBody = d(p(this.responseText), 4e3) : "json" === this.responseType ? t.resBody = d(p(o(this.response)), 4e3) : t.resBody = "(" + this.responseType + ")";
            } catch (e) {}
            this.status || (t.error = "sin respuesta (red, CORS, tiempo agotado o cancelada)"), 
            y(t);
          });
        }
        return a.apply(this, arguments);
      };
    }
    if (e.WebSocket) {
      const t = e.WebSocket, o = function(e, o) {
        const a = void 0 !== o ? new t(e, o) : new t(e), n = u(String(e));
        let i = 0;
        const s = (e, t) => {
          i++ > 400 || y({
            tipo: "ws",
            dir: e,
            url: n,
            data: d(p("string" == typeof t ? t : "(binario " + (t && (t.byteLength || t.size) || "") + " bytes)"), 800)
          });
        };
        y({
          tipo: "ws",
          dir: "abre",
          url: n
        }), a.addEventListener("message", e => s("recibe", e.data)), a.addEventListener("close", e => y({
          tipo: "ws",
          dir: "cierra",
          url: n,
          data: "código " + e.code + (e.reason ? " · " + e.reason : "")
        })), a.addEventListener("error", () => y({
          tipo: "ws",
          dir: "error",
          url: n
        }));
        const r = a.send;
        return a.send = function(e) {
          return s("envía", e), r.apply(this, arguments);
        }, a;
      };
      o.prototype = t.prototype, [ "CONNECTING", "OPEN", "CLOSING", "CLOSED" ].forEach(e => {
        o[e] = t[e];
      }), e.WebSocket = o;
    }
    [ "log", "info", "warn", "error", "debug" ].forEach(e => {
      const t = console[e];
      "function" == typeof t && (console[e] = function(...a) {
        try {
          y({
            tipo: "console",
            nivel: e,
            msg: d(p(a.map(e => {
              if ("string" == typeof e) return e;
              if (e instanceof Error) return e.stack || e.message;
              try {
                return o(e);
              } catch (t) {
                return String(e);
              }
            }).join(" ")), 1500)
          });
        } catch (e) {}
        return t.apply(this, a);
      });
    }), e.addEventListener("error", t => {
      const o = t.target, a = o && o !== e && (o.src || o.href);
      y({
        tipo: "error",
        msg: d(a ? "No cargó: " + u(a) : (t.message || "error") + (t.filename ? " @ " + t.filename + ":" + t.lineno : ""), 1500)
      });
    }, !0), e.addEventListener("unhandledrejection", e => {
      const t = e.reason;
      y({
        tipo: "error",
        msg: "Promesa rechazada: " + d(t && (t.stack || t.message) || String(t), 1500)
      });
    });
    let a = location.href;
    const n = () => {
      setTimeout(() => {
        location.href !== a && (a = location.href, y({
          tipo: "pagina",
          accion: "navega",
          url: u(location.href),
          titulo: document.title
        }));
      }, 0);
    };
    [ "pushState", "replaceState" ].forEach(e => {
      const t = history[e];
      "function" == typeof t && (history[e] = function() {
        const e = t.apply(this, arguments);
        return n(), e;
      });
    }), e.addEventListener("popstate", n), e.addEventListener("hashchange", n), e.addEventListener("pagehide", () => {
      f && f.activo && (f.ev.push({
        tipo: "pagina",
        accion: "sale",
        url: u(location.href),
        t0: Date.now()
      }), clearTimeout(g), b());
    });
  }, k = () => {
    if (!f || !f.activo) return;
    const e = !window.__n1net;
    if (x(), e) {
      y({
        tipo: "pagina",
        accion: "activa",
        url: u(location.href),
        titulo: document.title
      });
      try {
        const e = performance.timeOrigin || Date.now() - performance.now(), t = performance.getEntriesByType("navigation")[0];
        t && e + t.startTime >= f.inicio - 1e3 && y({
          tipo: "recurso",
          previo: !0,
          method: "GET",
          recurso: "documento",
          url: u(t.name),
          status: t.responseStatus || "",
          ms: Math.round(t.duration),
          t0: Math.round(e + t.startTime)
        }), performance.getEntriesByType("resource").forEach(t => {
          const o = Math.round(e + t.startTime);
          if (o < f.inicio - 1e3) return;
          const a = /xmlhttprequest|fetch|beacon|other/.test(t.initiatorType), n = t.responseStatus >= 400;
          (a || n) && y({
            tipo: "recurso",
            previo: !0,
            recurso: t.initiatorType,
            url: u(t.name),
            status: t.responseStatus || "",
            ms: Math.round(t.duration),
            t0: o
          });
        });
      } catch (e) {}
    }
  }, w = e => {
    f = {
      activo: !0,
      inicio: Date.now(),
      host: location.host,
      ua: navigator.userAgent,
      filtro: c(e),
      ev: []
    }, b(), window.__n1net ? y({
      tipo: "pagina",
      accion: "activa",
      url: u(location.href),
      titulo: document.title
    }) : k();
  }, E = () => {
    f && (f.activo = !1, f.fin = Date.now(), clearTimeout(g), b());
  }, S = () => {
    f = null;
    try {
      localStorage.removeItem(r);
    } catch (e) {}
  }, q = e => {
    e = Math.max(0, e || 0);
    const t = Math.floor(e / 6e4), o = e % 6e4 / 1e3;
    return String(t).padStart(2, "0") + ":" + o.toFixed(1).padStart(4, "0");
  }, C = e => String(null == e ? "" : e).replace(/\|/g, "\\|").replace(/[\r\n]+/g, " "), _ = (e, t) => {
    const o = (e = String(e || "")).includes("```") ? "~~~~" : "```";
    return o + (t || "") + "\n" + e + "\n" + o;
  }, T = e => {
    try {
      return o(JSON.parse(e), null, 2);
    } catch (t) {
      return e;
    }
  }, D = e => {
    try {
      const t = new URL(e);
      return t.host === location.host ? t.pathname + t.search : t.host + t.pathname + t.search;
    } catch (t) {
      return e;
    }
  }, j = e => "fetch" === e.tipo || "xhr" === e.tipo || "recurso" === e.tipo || "har" === e.tipo, A = e => j(e) && (e.error || "" !== e.status && null != e.status && (+e.status >= 400 || 0 === +e.status)), L = (e, t) => {
    const o = e.ev.slice().sort((e, t) => e.t0 - t.t0), a = e.inicio || o[0] && o[0].t0 || Date.now(), n = e.fin || (o.length ? o[o.length - 1].t0 : a), i = o.filter(j), s = i.filter(A), r = o.filter(e => "console" === e.tipo), l = o.filter(e => "error" === e.tipo), c = o.filter(e => "ws" === e.tipo), p = r.filter(e => "error" === e.nivel || "warn" === e.nivel), u = [], m = e => q(e - a);
    u.push("# Grabación de red y consola — " + (e.host || ""), ""), u.push("- **Origen:** " + (e.origen || "Atajos N1 (grabación en la página)")), 
    u.push("- **Inicio:** " + new Date(a).toLocaleString() + " · **Fin:** " + new Date(n).toLocaleString() + " · **Duración:** " + q(n - a)), 
    e.ua && u.push("- **Navegador:** " + e.ua), u.push("- **Solicitudes:** " + i.length + " (" + s.length + " con error) · **Errores de página:** " + l.length + " · **Consola:** " + r.length + " mensajes (" + p.length + " errores/avisos) · **WebSocket:** " + c.length + " eventos"), 
    e.filtro && u.push("- **Solo URLs que contienen:** `" + e.filtro + "`"), e.recortado && u.push("- ⚠️ Se recortaron respuestas antiguas porque la grabación era muy grande."), 
    e.lleno && u.push("- ⚠️ Se alcanzó el máximo de 4000 eventos; lo posterior no se guardó."), 
    u.push("", "> Contraseñas, tokens, cookies y el encabezado Authorization aparecen como `***`. Revisa el archivo antes de compartirlo.", "");
    const h = t => {
      try {
        const o = new URL(t), a = o.pathname.split("/").map(e => /^\d+$/.test(e) || /^[0-9a-f]{8}-[0-9a-f-]{20,}$/i.test(e) || /^[0-9a-f]{16,}$/i.test(e) || /^[\w-]{28,}$/.test(e) ? "{id}" : e).join("/");
        return (o.host === e.host ? "" : o.host) + a;
      } catch (e) {
        return String(t);
      }
    }, f = [], g = {};
    s.forEach(e => {
      const t = (e.method || e.recurso || "") + " " + h(e.url);
      (g[t] = g[t] || []).push(e);
    }), Object.entries(g).sort((e, t) => t[1].length - e[1].length).forEach(([e, t]) => {
      const o = [ ...new Set(t.map(e => e.error ? "sin respuesta" : e.status)) ].join(", ");
      f.push("**" + e + "** falló " + t.length + (1 === t.length ? " vez" : " veces") + " (" + o + "): " + (e => {
        const t = +e.status;
        return e.error || !t ? "no llegó respuesta: sin conexión, bloqueo por CORS, tiempo agotado o se canceló." : 401 === t ? "la sesión o el token no son válidos (¿expiró o se cerró la sesión?)." : 403 === t ? "el usuario no tiene permiso para esa acción." : 404 === t ? "la dirección no existe o cambió." : 400 === t || 422 === t ? "el servidor rechazó los datos enviados; revisa el payload." : 408 === t || 504 === t ? "el servidor tardó demasiado en responder." : 429 === t ? "demasiadas solicitudes seguidas." : t >= 500 ? "error del lado del servidor." : "";
      })(t[0]) + " Ver #" + t.slice(0, 6).map(e => i.indexOf(e) + 1).join(", #") + ".");
    });
    const b = i.filter(e => e.ms > 3e3).sort((e, t) => t.ms - e.ms).slice(0, 5);
    b.length && f.push("**Lentas (más de 3 s):** " + b.map(e => "#" + (i.indexOf(e) + 1) + " " + (e.method || "") + " " + h(e.url) + " (" + (e.ms / 1e3).toFixed(1) + " s)").join("; ") + ".");
    const v = {};
    o.filter(e => "error" === e.tipo || "console" === e.tipo && "error" === e.nivel).forEach(e => {
      const t = d(e.msg, 140);
      v[t] = (v[t] || 0) + 1;
    }), Object.entries(v).sort((e, t) => t[1] - e[1]).slice(0, 6).forEach(([e, t]) => f.push("**Error en consola" + (t > 1 ? " (" + t + " veces)" : "") + ":** " + e)), 
    c.filter(e => "cierra" === e.dir && !/c\xf3digo (1000|1005)\b/.test(e.data || "")).forEach(e => f.push("**WebSocket cerrado de forma anormal** en " + m(e.t0) + " (" + D(e.url) + ", " + e.data + ")" + (/1006/.test(e.data) ? ": se perdió la conexión." : "."))), 
    u.push("## Análisis automático", ""), f.length ? f.forEach(e => u.push("- " + e)) : u.push("- No se encontraron solicitudes con error, errores de consola ni cierres anormales."), 
    u.push("");
    const y = new Map;
    i.forEach(e => {
      const t = e.ruta || "(sin dato)";
      y.has(t) || y.set(t, new Map);
      const o = y.get(t), a = (e.method || e.recurso || "") + " " + h(e.url);
      o.has(a) || o.set(a, []), o.get(a).push(e);
    }), y.size && (u.push("## Endpoints por pantalla", "", "_Agrupados por la pantalla (ruta) en la que estabas. Los números largos de la URL se muestran como `{id}`._", ""), 
    y.forEach((e, t) => {
      u.push("### " + t, "", "| Método y endpoint | Veces | Estados | ms promedio |", "|---|---|---|---|"), 
      e.forEach((e, t) => u.push("| " + C(d(t, 150)) + " | " + e.length + " | " + C([ ...new Set(e.map(e => e.error ? "falló" : e.status)) ].join(", ")) + " | " + Math.round(e.reduce((e, t) => e + (t.ms || 0), 0) / e.length) + " |")), 
      u.push("");
    })), u.push("## Línea de tiempo", "", "| Tiempo | Evento |", "|---|---|"), u.push("| 00:00.0 | ▶️ Inicio de la grabación |"), 
    o.forEach(e => {
      let t = "";
      "pagina" === e.tipo ? t = ("sale" === e.accion ? "↪️ Sale de: " : "navega" === e.accion ? "➡️ Navega a: " : "📄 Página: ") + D(e.url) + (e.titulo ? " — " + e.titulo : "") : "nota" === e.tipo ? t = "📌 **" + e.msg + "**" : "error" === e.tipo ? t = "❌ Error de página: " + d(e.msg, 160) : "console" === e.tipo && "error" === e.nivel ? t = "🟥 Consola: " + d(e.msg, 160) : A(e) ? t = "⚠️ " + (e.method || e.recurso || "") + " " + D(e.url) + " → " + (e.error || e.status) : "ws" === e.tipo && /abre|cierra|error/.test(e.dir) && (t = "🔌 WebSocket " + e.dir + ": " + D(e.url) + (e.data ? " (" + e.data + ")" : "")), 
      t && u.push("| " + m(e.t0) + " | " + C(t) + " |");
    }), u.push("| " + q(n - a) + " | ⏹️ Fin de la grabación |", ""), s.length && (u.push("## Solicitudes con error", "", "| # | Tiempo | Método | Estado | ms | URL |", "|---|---|---|---|---|---|"), 
    s.forEach(e => u.push("| " + (i.indexOf(e) + 1) + " | " + m(e.t0) + " | " + (e.method || e.recurso || "") + " | " + C(e.error || e.status) + " | " + (null != e.ms ? e.ms : "") + " | " + C(d(e.url, 160)) + " |")), 
    u.push("")), u.push("## Todas las solicitudes", "", "| # | Tiempo | Método | Estado | ms | URL |", "|---|---|---|---|---|---|"), 
    i.forEach((e, t) => u.push("| " + (t + 1) + " | " + m(e.t0) + " | " + (e.previo ? "(carga) " : "") + (e.method || e.recurso || "") + " | " + C(e.error ? "falló" : e.status) + " | " + (null != e.ms ? e.ms : "") + " | " + C(d(e.url, 160)) + " |")), 
    i.some(e => e.previo) && u.push("", "_(carga) = solicitudes de cuando la página cargó, antes de volver a tocar el marcador: solo hay URL, estado y tiempo._"), 
    u.push("");
    const x = i.filter(e => "recurso" !== e.tipo && (e.reqBody || e.resBody || e.error || Object.keys(e.reqHeaders || {}).length));
    if (x.length) {
      u.push("## Detalle de solicitudes", "");
      const e = x.filter(A).concat(x.filter(e => !A(e))).slice(0, 400);
      x.length > 400 && u.push("_Se muestran 400 de " + x.length + " (primero las que fallaron)._", ""), 
      e.forEach(e => {
        u.push("### #" + (i.indexOf(e) + 1) + " · " + (e.method || "") + " " + d(D(e.url), 120) + " — " + (e.error ? "falló" : e.status) + " · " + (null != e.ms ? e.ms + " ms" : "") + " · " + m(e.t0)), 
        u.push("", "- **URL:** `" + e.url + "`"), e.ruta && u.push("- **Pantalla:** " + e.ruta), 
        e.error && u.push("- **Error:** " + e.error);
        try {
          const t = [ ...new URL(e.url).searchParams ];
          t.length && u.push("- **Parámetros (query):** " + t.map(([e, t]) => "`" + e + "=" + d(t, 80) + "`").join(", "));
        } catch (e) {}
        e.type && u.push("- **Tipo de respuesta:** " + e.type);
        const t = Object.entries(e.reqHeaders || {});
        t.length && u.push("- **Encabezados enviados:** " + t.map(([e, t]) => "`" + e + ": " + t + "`").join(", ")), 
        e.resHeaders && Object.keys(e.resHeaders).length && u.push("- **Encabezados recibidos:** " + Object.entries(e.resHeaders).map(([e, t]) => "`" + e + ": " + t + "`").join(", ")), 
        "har" === e.tipo || t.length || u.push("- **Encabezados enviados:** solo los que pone el navegador (cookies, user-agent…); esos se ven completos en el HAR."), 
        e.reqBody && u.push("", "**Enviado (payload):**", "", _(T(e.reqBody), /^[[{]/.test(e.reqBody) ? "json" : "")), 
        e.resBody && u.push("", "**Respuesta:**", "", _(T(e.resBody), /^[[{]/.test(e.resBody) ? "json" : "")), 
        u.push("");
      });
    }
    return c.length && (u.push("## WebSocket", "", "| Tiempo | Dirección | Conexión | Datos |", "|---|---|---|---|"), 
    c.slice(0, 1500).forEach(e => u.push("| " + m(e.t0) + " | " + e.dir + " | " + C(d(D(e.url), 80)) + " | " + C(d(e.data, 300)) + " |")), 
    u.push("")), (r.length || l.length) && (u.push("## Consola y errores de la página", ""), 
    u.push(_(o.filter(e => "console" === e.tipo || "error" === e.tipo).map(e => "[" + m(e.t0) + "] " + ("error" === e.tipo ? "ERROR DE PÁGINA" : e.nivel.toUpperCase()) + " " + e.msg).join("\n")), "")), 
    t && u.push(t, ""), u.push("## Notas del análisis", "", "_Qué se estaba haciendo, qué se esperaba y qué pasó:_", ""), 
    u.join("\n");
  }, M = (e, t, o) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([ t ], {
      type: o || "text/markdown;charset=utf-8"
    })), a.download = e, document.body.appendChild(a), a.click(), a.remove(), setTimeout(() => URL.revokeObjectURL(a.href), 4e3);
  }, N = () => (new Date).toISOString().slice(0, 16).replace(/[-:T]/g, "");
  k();
  const P = [ "Megacentro", "TM1", "TM2", "TM3", "HES", "UGP Triage", "Phoenix", "Phoenix Nivel 8", "Phoenix Nivel 9", "Phoenix Área CC", "CC Tuscania" ], R = () => {
    const e = (new Date).getHours();
    return e < 12 ? "Buenos días" : e < 18 ? "Buenas tardes" : "Buenas noches";
  }, z = () => {
    const e = new Date, t = e.getHours();
    return (t % 12 || 12) + ":" + (e.getMinutes() < 30 ? "00" : "30") + (t < 12 ? "am" : "pm");
  }, I = () => {
    const e = new Date, t = e => String(e).padStart(2, "0");
    return t(e.getDate()) + "/" + t(e.getMonth() + 1) + "/" + e.getFullYear();
  }, B = e => /^(Status\b|[A-Z\xc1\xc9\xcd\xd3\xda\xd1][a-z\xe1\xe9\xed\xf3\xfa\xf1]*\s+[a-z\xe1\xe9\xed\xf3\xfa\xf1])/.test(e) ? e[0].toLowerCase() + e.slice(1) : e, O = e => e ? e.replace(/^([\xbf\xa1]?)(.)/, (e, t, o) => t + o.toUpperCase()) : e, $ = e => (e = (e || "").trim()) ? /[.!?:]$/.test(e) ? e : e + "." : "", H = e => $(O((e || "").trim())), U = e => (e = e.filter(Boolean)).length < 2 ? e.join("") : e.slice(0, -1).join(", ") + " y " + e[e.length - 1], V = e => {
    const t = e.replace(/\D/g, "");
    return 8 === t.length ? "503" + t : t || e;
  }, F = "@doctorsv.gob.sv", J = (e, t) => t ? "*" + e + ":* " + t : "", G = e => e.filter(Boolean).join("\n"), Q = e => e.filter(Boolean).join(" "), W = e => (e || "").trim(), X = [ [ "Cable HDMI (falso / intermitencia)", "el cable HDMI presenta falso o intermitencia" ], [ "Hub no reconoce Ethernet", "el hub no reconoce la conexión Ethernet" ], [ "Sin señal Ethernet", "el puesto no recibe señal Ethernet" ], [ "Hub sin video, carga ni conexión", "el hub no presenta video, carga ni conexión" ], [ "Headset / micrófono", "el micrófono del headset no funciona" ], [ "Monitor no enciende", "el monitor no enciende" ], [ "Cargador no funciona", "el cargador no funciona" ], [ "Wifi / red intermitente", "la red presenta intermitencia" ], [ "Cámara de la laptop", "la cámara de la laptop presenta fallas" ], [ "Enrolamiento biométrico (nuevo ingreso)", "enrolamiento en biométricos de médico de nuevo ingreso" ], [ "Enrolado pero no lo reconoce", "el médico ya fue enrolado pero el biométrico no lo reconoce" ], [ "Permisos de configuración del equipo", "permisos de configuración del equipo del médico" ], [ "Otro", "" ] ], Y = [ "el ingreso al módulo", "la generación de productos (receta, estudios, referencia)", "la generación de nota médica / apreciación diagnóstica", "la finalización de la consulta", "la confirmación del paciente", "la carga de la agenda", "otra acción" ], K = [ "Activar botón de pausa", "Retirar botón de pausa", "Retirar + perfil de reserva", "Pausa + agendamiento automático", "Bloqueo de comida o descanso", "Faltan datos", "No le aparece al médico", "Incidencia escalada a Jira" ], Z = [ 0, 1, 2, 3, 4, 6 ], ee = [ 0, 4 ], te = [ 0, 1 ], oe = /\b\d{3}[A-Z0-9]{3}\b/gi, ae = [ [ "Headsets", "headsets", "los", 1 ], [ "Mouses", "mouses", "los", 1 ], [ "Equipo", "equipo", "el", 0 ], [ "Adaptador de headset", "adaptador de headset", "el", 0 ], [ "HDMI", "HDMI", "el", 0 ], [ "Hub", "hub", "el", 0 ], [ "Bolsa para audífonos", "bolsa para audífonos", "la", 0 ], [ "Cargador", "cargador", "el", 0 ] ], ne = {
    tipo1: e => 1 === e._i.tipo
  }, ie = {
    "Sin incidencias": [ [ "Se realiza ronda de monitoreo y se consulta con médicos supervisores; no se reportan incidencias hasta el momento. Las citas continúan con normalidad.", "Pasamos ronda y consultamos con médicos supervisores: todo tranquilo, sin incidencias. Las citas siguen fluyendo con normalidad.", "Bloque sin incidencias. Hicimos ronda y los médicos supervisores nos confirman que todo va bien.", "Ronda de monitoreo hecha; los médicos supervisores no reportan inconvenientes y las citas se están dando con normalidad.", "Todo fluye correctamente: se pasa ronda, se consulta con médicos supervisores y no hay incidencias por el momento.", "Se valida con médicos supervisores que las citas se están dando bien y se les consulta si han tenido inconvenientes con copiloto; nos comentan que no. Sin incidencias por ahora.", "Seguimos sin novedades: ronda hecha y los médicos supervisores comentan que todo va con normalidad.", "Ronda realizada en los puestos; los médicos supervisores nos indican que no han tenido inconvenientes. Las citas avanzan con normalidad.", "Sin novedades en este bloque: se consulta con médicos supervisores y todo marcha bien.", "Se verifica con médicos supervisores que las consultas se están brindando sin problemas; no hay incidencias que reportar." ], [ "Se realiza ronda de monitoreo; no se reportan incidencias hasta el momento. Las citas continúan con normalidad.", "Pasamos ronda por los puestos: todo tranquilo y sin incidencias. Las citas siguen con normalidad.", "Bloque sin incidencias; ronda hecha y todo fluye correctamente.", "Ronda de monitoreo hecha, sin novedades. Las citas se están dando con normalidad.", "Todo en orden por ahora: se pasa ronda y no hay incidencias. Seguimos pendientes.", "Se valida en ronda que las citas se están dando bien; sin incidencias reportadas.", "Ronda realizada en los puestos; no se presentan inconvenientes y las citas avanzan con normalidad.", "Sin novedades en este bloque; las consultas se están brindando sin problemas.", "Se pasa por los puestos y todo marcha bien; sin incidencias que reportar." ] ],
    "Incidencias menores solventadas": [ [ "Se realiza ronda y se consulta con médicos supervisores; hubo incidencias menores que ya quedaron solventadas, sin afectar las citas. Todo sigue con normalidad.", "Pasamos ronda y apoyamos con un par de detalles menores que ya quedaron resueltos; los médicos supervisores confirman que las citas siguen bien.", "Se presentaron incidencias menores y se solventaron en el momento, sin afectar las citas. Seguimos en contacto con médicos supervisores.", "Bloque con detalles menores ya resueltos; los médicos supervisores comentan que las citas continúan con normalidad.", "Durante la ronda se atendieron incidencias menores que quedaron resueltas en el momento; los médicos supervisores confirman que las citas no se vieron afectadas.", "Se apoyó con detalles menores en los puestos, ya solventados. Se consulta con médicos supervisores y las citas siguen con normalidad." ], [ "Se realiza ronda; hubo incidencias menores que ya quedaron solventadas, sin afectar las citas. Todo sigue con normalidad.", "Pasamos ronda y apoyamos con detalles menores que ya quedaron resueltos; las citas siguen bien.", "Se presentaron incidencias menores y se solventaron en el momento, sin afectar las citas.", "Bloque con detalles menores ya resueltos; las citas continúan con normalidad.", "Durante la ronda se atendieron incidencias menores que quedaron resueltas en el momento; las citas no se vieron afectadas.", "Se apoyó con detalles menores en los puestos, ya solventados. Las citas siguen con normalidad." ] ],
    "Con incidencia": [ [ "Se realiza ronda y se consulta con médicos supervisores; se reporta {d}. Seguimos dando seguimiento.", "En la ronda se identifica {d}. Ya se informó a médicos supervisores y estamos dando seguimiento.", "Se reporta {d}. Lo comentamos con médicos supervisores y seguimos pendientes del caso.", "Pasamos ronda y se presenta {d}; los médicos supervisores ya están enterados y le damos seguimiento.", "Durante la ronda se presenta {d}. Los médicos supervisores están al tanto y continuamos con el seguimiento.", "Se informa {d}; ya se comentó con médicos supervisores y se mantiene el seguimiento." ], [ "Se realiza ronda; se reporta {d}. Seguimos dando seguimiento.", "En la ronda se identifica {d}. Estamos dando seguimiento.", "Se reporta {d}; seguimos pendientes del caso.", "Pasamos ronda y se presenta {d}; le damos seguimiento.", "Durante la ronda se presenta {d}; continuamos con el seguimiento.", "Se informa {d}; se mantiene el seguimiento." ] ],
    "Incidencia en seguimiento": [ [ "Continúa en seguimiento {d}; por el momento sin cambios. Los médicos supervisores están al tanto.", "Seguimos pendientes de {d}. Se mantiene informados a los médicos supervisores.", "Sin cambios por ahora con {d}; se le sigue dando seguimiento junto con médicos supervisores.", "Se mantiene el seguimiento a {d}. Las demás citas continúan con normalidad, según confirman los médicos supervisores." ], [ "Continúa en seguimiento {d}; por el momento sin cambios.", "Seguimos pendientes de {d}.", "Sin cambios por ahora con {d}; se le sigue dando seguimiento.", "Se mantiene el seguimiento a {d}. Las demás citas continúan con normalidad." ] ],
    "Incidencia solventada": [ [ "Se da seguimiento a {d}: ya se solventó. Los médicos supervisores confirman que las citas continúan con normalidad.", "Ya se resolvió {d}; se valida con médicos supervisores que no hubo más afectación.", "Actualización: ya se solventó {d}. Se informó a médicos supervisores y todo sigue con normalidad.", "Se cierra el seguimiento de {d}, que ya se solventó. Los médicos supervisores no reportan más inconvenientes." ], [ "Se da seguimiento a {d}: ya se solventó. Las citas continúan con normalidad.", "Ya se resolvió {d}; no hubo más afectación.", "Actualización: ya se solventó {d} y todo sigue con normalidad.", "Se cierra el seguimiento de {d}, que ya se solventó. Sin más inconvenientes." ] ],
    "Inicio de slot": [ [ "Inicia el slot: se pasa ronda y se valida con médicos supervisores que los médicos ingresaron sin inconvenientes. Las citas inician con normalidad.", "Arranca el bloque sin novedades; los médicos supervisores confirman que las citas están iniciando bien.", "Inicio de slot validado con médicos supervisores: médicos conectados y citas iniciando con normalidad.", "Se realiza ronda de inicio y se consulta con médicos supervisores; no se reportan inconvenientes al comenzar el bloque." ], [ "Inicia el slot: se pasa ronda y los médicos ingresaron sin inconvenientes. Las citas inician con normalidad.", "Arranca el bloque sin novedades; las citas están iniciando bien.", "Inicio de slot validado: médicos conectados y citas iniciando con normalidad.", "Se realiza ronda de inicio; no se reportan inconvenientes al comenzar el bloque." ] ],
    "Cierre de slot": [ [ "Se valida con médicos supervisores el cierre del slot: las citas finalizaron con normalidad, sin incidencias.", "Cerramos el slot sin incidencias; los médicos supervisores confirman que las citas terminaron bien.", "Finaliza el bloque con normalidad. Se consulta con médicos supervisores y no hubo inconvenientes.", "Ronda de cierre hecha: los médicos supervisores comentan que las citas del bloque terminaron sin novedades.", "Se cierra el slot: los médicos supervisores indican que las citas concluyeron sin inconvenientes.", "Bloque finalizado. Se valida con médicos supervisores y las citas terminaron con normalidad." ], [ "Cierre del slot: las citas finalizaron con normalidad, sin incidencias.", "Cerramos el slot sin novedades; las citas terminaron bien.", "Ronda de cierre hecha; las citas del bloque concluyeron sin incidencias.", "Finaliza el bloque con normalidad, sin incidencias reportadas.", "Se cierra el slot; las citas concluyeron sin inconvenientes.", "Bloque finalizado; las citas terminaron con normalidad." ] ]
  }, se = Object.keys(ie), re = se.filter(e => ie[e][0][0].includes("{d}")), le = [ [ "Se realiza ronda de monitoreo y se consulta con médicos supervisores si han presentado latencia con la TCA y comentan que no; no se reportan incidencias hasta el momento. Las citas continúan con normalidad.", "Pasamos ronda y preguntamos a los médicos supervisores por latencia en la TCA; nos comentan que todo va bien, sin lentitud. Las citas siguen con normalidad.", "Se consulta con médicos supervisores si han tenido lentitud con la TCA y nos dicen que no; la plataforma responde bien y las citas fluyen con normalidad.", "Ronda de monitoreo hecha: los médicos supervisores nos confirman que la TCA va fluida, sin latencia. Seguimos pendientes.", "Validamos con médicos supervisores y no han presentado latencia con la TCA; sin incidencias por ahora y las citas siguen su curso normal.", "Se pregunta a médicos supervisores por lentitud en la TCA y nos indican que no han tenido; todo responde con normalidad y las citas avanzan sin problema.", "Sin reportes de latencia en la TCA: se valida con médicos supervisores y la plataforma responde bien." ], [ "Se realiza ronda de monitoreo y no se observa latencia en la TCA; no se reportan incidencias hasta el momento. Las citas continúan con normalidad.", "Pasamos ronda por los puestos y la TCA responde bien, sin latencia. Las citas siguen con normalidad.", "Ronda hecha: la TCA va fluida y ningún médico reporta lentitud. Seguimos pendientes.", "Sin latencia en la TCA por el momento; las citas fluyen con normalidad y seguimos monitoreando.", "Se revisa en ronda y la TCA responde con normalidad; no hay reportes de lentitud. Las citas avanzan sin problema.", "Sin reportes de latencia en la TCA por ahora; seguimos monitoreando en los puestos." ] ], esTusc = e => /tuscania/i.test(e || ""), tu = {
    /* CC Tuscania redacta sus status distinto al resto de sedes: esta es la mezcla de las
       formas que usan en el grupo. Mismo orden que ie: [con supervisores, sin ellos].
       Los estados que no están acá caen en la redacción general de ie. */
    "Sin incidencias": [ [ "Sin reportes de incidencias por parte de supervisores; el flujo de la operación continúa desarrollándose con normalidad.", "Se consulta con los supervisores y de momento no se presentan incidencias; todo está en normalidad.", "Se realiza ronda, se consulta con los supervisores e informan que no hay incidencias.", "Se realiza ronda, se consulta con los supervisores e informan que no hay incidencias, y de momento no se presenta ningún tipo de inconveniente.", "Se consulta con supervisores en turno y no reportan ningún inconveniente por el momento; la operación continúa con normalidad.", "Se realiza ronda de monitoreo; supervisores en turno no reportan incidencias hasta el momento.", "Supervisores no reportan incidencias hasta el momento; la operación se desarrolla con normalidad.", "Sin reportes de incidencias en turno; el flujo de la operación continúa con normalidad." ], [ "Sin reportes de incidencias hasta el momento; la operación se desarrolla con normalidad.", "Sin reportes de incidencias; el flujo de la operación continúa con normalidad.", "No se reportan inconvenientes hasta el momento; la operación continúa con normalidad.", "Sin reportes de incidencias con plataformas en uso; la operación continúa con normalidad.", "Hasta el momento no se reportan inconvenientes; la operación continúa desarrollándose con normalidad.", "Se realiza la ronda correspondiente y no se reportan incidencias de momento.", "Sin reportes de incidencias hasta el momento; el flujo de la operación se desarrolla con normalidad." ] ],
    "Incidencias menores solventadas": [ [ "Se realizó ronda de monitoreo; supervisores y agentes ya no presentan inconvenientes, el detalle quedó solventado.", "Se consulta con supervisores: el inconveniente ya se solventó y la operación continúa con normalidad.", "Se presentaron detalles menores que ya quedaron solventados; supervisores confirman que la operación sigue con normalidad." ], [ "Se presentaron detalles menores que ya quedaron solventados; la operación continúa con normalidad.", "El inconveniente reportado ya se restableció y actualmente la operación funciona con normalidad.", "Se validó con operadores y ya les está cargando correctamente." ] ],
    "Con incidencia": [ [ "Supervisores en turno reportan {d}; se realizará ronda.", "Se consulta con supervisores y reportan {d}; nos encontramos dando seguimiento.", "Se reporta {d}; se está recolectando evidencia y damos seguimiento." ], [ "Se reporta {d}; nos encontramos recolectando evidencia.", "Agentes reportan {d}; estamos validando.", "Se reporta {d}; seguimos dando seguimiento." ] ],
    "Inicio de slot": [ [ "Inicia el bloque; se consulta con supervisores en turno y no se reportan incidencias.", "Da inicio el bloque con normalidad; supervisores no reportan inconvenientes." ], [ "Da inicio el bloque; la operación arranca con normalidad, sin reportes de incidencias.", "Inicia el bloque con normalidad, sin inconvenientes hasta el momento." ] ],
    "Cierre de slot": [ [ "Finaliza el bloque; se consulta con supervisores y no se reportaron incidencias.", "Cierra el bloque con normalidad; supervisores confirman que no hubo inconvenientes." ], [ "Finaliza el bloque con normalidad, sin incidencias que reportar.", "Cierra el bloque sin inconvenientes; la operación se desarrolló con normalidad." ] ]
  }, p8 = {
    /* Phoenix Nivel 8: área médica y área de call center en el mismo mensaje,
       que es como lo mandan al grupo. Mismo orden que ie: [con supervisores, sin ellos]. */
    "Sin incidencias": [ [ "Durante el monitoreo realizado se valida con médicos supervisores, quienes no reportan inconvenientes con las citas, las cuales se brindan con normalidad.\n\nAsimismo, con el área de CC no se identifican incidencias; la operación se mantiene con normalidad.", "Se valida con médicos supervisores que no hay incidencias que reportar; las citas se desarrollan con normalidad.\n\nCon el área de CC tampoco hay incidencias que reportar; la operación se desarrolla correctamente.", "Se realiza ronda de monitoreo y se verifica con médicos supervisores que no se reportan inconvenientes en la atención, tanto en el área médica como en el área de call center.", "Se valida con supervisores que no han tenido reporte de incidencias y se observa a los médicos dando consulta con normalidad.\n\nEl área de CC también se validó y no hay incidencias que reportar." ], [ "Durante la ronda de monitoreo se confirma que las citas se están desarrollando con normalidad.\n\nEn la validación con el área de CC no se identifican incidencias que afecten la operación.", "Las citas se desarrollan con normalidad, sin reportes de incidencias.\n\nEl área de CC sigue su flujo normal de trabajo, sin inconvenientes reportados.", "Se realiza ronda de monitoreo y se verifica que la operación se mantiene según flujo normal, sin inconvenientes en la atención, tanto en el área médica como en el área de call center.", "Las citas se desarrollan de manera normal, no hay incidencias que reportar.\n\nCon el área de CC tampoco hay incidencias mayores que reportar; la operación se desarrolla correctamente." ] ],
    "Incidencias menores solventadas": [ [ "Se realizó ronda de monitoreo; médicos supervisores confirman que el inconveniente ya quedó solventado y las citas se desarrollan con normalidad.\n\nCon el área de CC no se identifican incidencias." ], [ "Se presentaron detalles menores que ya quedaron solventados; las citas se desarrollan con normalidad.\n\nEl área de CC se mantiene sin inconvenientes reportados." ] ],
    "Con incidencia": [ [ "Se valida con médicos supervisores y se reporta {d}; nos encontramos dando seguimiento.", "Durante el monitoreo se identifica {d}; se está recolectando evidencia y damos seguimiento." ], [ "Se reporta {d}; nos encontramos recolectando evidencia y dando seguimiento.", "Durante la ronda de monitoreo se identifica {d}; se está validando." ] ],
    "Inicio de slot": [ [ "Da inicio el bloque y se valida con supervisores que no hay incidencias que reportar; las citas se desarrollan con normalidad.\n\nEl área de CC inicia operaciones sin inconvenientes reportados.", "Se consulta con supervisores y no hay incidencias mayores que reportar; las citas del inicio del bloque se desarrollan con normalidad.\n\nCon el área de CC tampoco se reportan inconvenientes." ], [ "Inician las operaciones por parte del área médica; en el inicio del bloque no hay incidencias que reportar y las citas se desarrollan con normalidad.\n\nPor parte del área de CC no se han reportado fallas; las operaciones se desarrollan con normalidad.", "Da inicio el bloque, sin reportes de incidencias.\n\nEl área de CC también inicia con normalidad, sin inconvenientes reportados." ] ],
    "Cierre de slot": [ [ "Se valida con médicos supervisores el cierre del bloque: las citas finalizaron con normalidad, sin incidencias.\n\nEl área de CC cierra el bloque sin inconvenientes reportados." ], [ "Finaliza el bloque con normalidad; las citas se desarrollaron sin incidencias.\n\nEl área de CC también cierra sin inconvenientes reportados." ] ]
  }, p9 = {
    /* Phoenix Nivel 9: no hay citas, son las áreas de educación, tercerías e incidencias,
       dispensas y call center DoctorSV. */
    "Sin incidencias": [ [ "Se consulta con las áreas de educación y tercerías, las cuales no reportan inconvenientes hasta el momento.", "Se valida con las áreas de educación y tercerías, quienes no reportan inconvenientes hasta el momento.", "Se realiza ronda de monitoreo y se consulta con el área de tercerías y educación, las cuales mencionan que hasta el momento no tienen ningún inconveniente que reportar.", "Se realiza ronda de monitoreo y se verifica que no hay inconvenientes en las áreas de tercerías e incidencias, dispensas y call center DoctorSV / Educación." ], [ "La operación se encuentra trabajando sin reportes de incidencias.", "Se realiza ronda de monitoreo y se verifica que no hay inconvenientes con la operación.", "Las operaciones se desarrollan con normalidad; no se reportan incidencias hasta el momento.", "Se realizaron las rondas de monitoreo correspondientes en el piso 9; hasta el momento no hay incidencias que reportar." ] ],
    "Incidencias menores solventadas": [ [ "Se informa que el inconveniente presentado en el área de tercerías e incidencias ya fue solventado; actualmente la plataforma funciona con total normalidad." ], [ "El inconveniente reportado en el piso 9 ya quedó solventado; la operación continúa con normalidad." ] ],
    "Con incidencia": [ [ "Se consulta con las áreas de educación y tercerías y se reporta {d}; nos encontramos dando seguimiento." ], [ "Se reporta {d} en el piso 9; se está recolectando evidencia y damos seguimiento." ] ],
    "Inicio de slot": [ [ "Inicia el bloque; se consulta con las áreas de educación y tercerías y no se reportan inconvenientes." ], [ "Inician las operaciones en el piso 9 con normalidad, sin incidencias que reportar." ] ],
    "Cierre de slot": [ [ "Se valida con las áreas de educación y tercerías el cierre del bloque; no se reportaron inconvenientes." ], [ "Finalizan las operaciones del bloque en el piso 9 sin incidencias que reportar." ] ]
  }, pcc = {
    /* El área de CC de Phoenix reportada sola, sin la parte de las citas. */
    "Sin incidencias": [ [ "Se realiza ronda de monitoreo en el área de call center y se consulta con supervisores en turno; no se reportan incidencias y la operación continúa con normalidad.", "Se valida con el área de CC y no hay incidencias que reportar; la operación se desarrolla correctamente." ], [ "Se realiza ronda de monitoreo en el área de call center; no se reportan incidencias y la operación continúa con normalidad.", "El área de CC sigue su flujo normal de trabajo, sin inconvenientes reportados.", "Por parte del área de CC no se han reportado fallas; las operaciones se desarrollan con normalidad." ] ],
    "Incidencias menores solventadas": [ [ "Se validó con el área de CC: el inconveniente ya quedó solventado y la operación continúa con normalidad." ], [ "El inconveniente en el área de CC ya se restableció; la operación continúa con normalidad." ] ],
    "Con incidencia": [ [ "Se consulta con supervisores del área de call center y se reporta {d}; damos seguimiento." ], [ "En el área de CC se reporta {d}; nos encontramos recolectando evidencia." ] ],
    "Inicio de slot": [ [ "Inicia el bloque en el área de call center; se consulta con supervisores en turno y no se reportan inconvenientes." ], [ "El área de CC inicia operaciones con normalidad, sin inconvenientes reportados." ] ],
    "Cierre de slot": [ [ "Se valida con supervisores el cierre del bloque en el área de call center; sin incidencias reportadas." ], [ "El área de CC cierra el bloque sin inconvenientes reportados." ] ]
  }, redac = e => esTusc(e) ? [ tu, "tu" ] : /nivel\s*8/i.test(e) ? [ p8, "p8" ] : /nivel\s*9/i.test(e) ? [ p9, "p9" ] : /phoenix[^a-z]*(á|a)rea\s*cc/i.test(e) ? [ pcc, "pc" ] : null, ce = e => W(e).replace(/^tsj-?/i, "").replace(/\D/g, ""), de = e => "gestionando " + (W(e).replace(/\D/g, "") || "(N.º SDP)"), pe = (e, t, o, a) => {
    const n = ce(t) || "(TSJ)";
    return [ "SDP# " + (W(e).replace(/\D/g, "") || "(N.º SDP)") + " ||[TSJ-" + n + "](https://telemedicina-sv.atlassian.net/servicedesk/customer/portal/40/TSJ-" + n + ")" ].concat([ W(o), W(a) ].filter(Boolean)).join(" || ");
  }, pe2 = (e, t, o, a, n) => [ "SDP " + (W(e).replace(/\D/g, "") || "(N.º SDP)"), "TSJ-" + (ce(t) || "(TSJ)") ].concat([ W(o), W(a), W(n) ].filter(Boolean)).join(" || "), N1CITA = async N1D => {
    const e = e => new Promise(t => setTimeout(t, e)), t = e => (null == e ? "" : String(e)).replace(/\s+/g, " ").trim(), n = e => t(e).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toUpperCase(), o = e => !!e && e.getClientRects().length > 0, a = e => String(e).padStart(2, "0"), r = [];
    !function e(t) {
      try {
        r.push(t), t.querySelectorAll("iframe").forEach(t => {
          try {
            "n1kit-frame" !== t.id && t.contentDocument && e(t.contentDocument);
          } catch (e) {}
        });
      } catch (e) {}
    }(document);
    const l = e => {
      for (const t of r) try {
        const n = t.querySelector(e);
        if (n) return n;
      } catch (e) {}
      return null;
    }, c = (e, t) => {
      const n = e.ownerDocument.defaultView, o = "TEXTAREA" === e.tagName ? n.HTMLTextAreaElement.prototype : n.HTMLInputElement.prototype;
      e.focus(), Object.getOwnPropertyDescriptor(o, "value").set.call(e, t), [ "input", "change" ].forEach(t => e.dispatchEvent(new n.Event(t, {
        bubbles: !0
      }))), e.dispatchEvent(new n.KeyboardEvent("keyup", {
        bubbles: !0,
        key: "a",
        code: "KeyA",
        keyCode: 65,
        which: 65
      }));
      try {
        n.jQuery && n.jQuery(e).trigger("change");
      } catch (e) {}
    }, i = e => {
      if (!e) return;
      const t = e.ownerDocument.defaultView;
      [ "pointerdown", "mousedown", "mouseup", "click" ].forEach(n => {
        const o = n.startsWith("pointer") && t.PointerEvent ? t.PointerEvent : t.MouseEvent;
        e.dispatchEvent(new o(n, {
          bubbles: !0,
          cancelable: !0,
          view: t,
          button: 0
        }));
      });
    }, s = (e, t, n, o) => {
      const a = e.ownerDocument.defaultView, r = "ArrowUp" === t ? 38 : "ArrowDown" === t ? 40 : "Tab" === t ? 9 : 13;
      if (e.focus(), null != n) try {
        e.setSelectionRange(n, o);
      } catch (e) {}
      [ "keydown", "keyup" ].forEach(n => e.dispatchEvent(new a.KeyboardEvent(n, {
        bubbles: !0,
        cancelable: !0,
        key: t,
        code: t,
        keyCode: r,
        which: r
      })));
    }, d = /^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/, u = /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/, p = /^(\d{1,2}):(\d{2})/, f = e => {
      let t = e.match(d);
      return t ? [ +t[1], +t[2], +t[3] ] : (t = e.match(u), t ? [ +t[3], +t[2], +t[1] ] : null);
    }, h = e => {
      const t = (e.value || "").toUpperCase().match(/(\d{1,2}):(\d{2})(?:\s*([AP])\.?M)?/);
      if (!t) return null;
      const n = +t[1], o = +t[2], a = t[3] || "";
      return {
        H: a ? n % 12 + ("P" === a ? 12 : 0) : n,
        I: o,
        h12: n,
        ap: a,
        hay12: !!a
      };
    }, y = async (t, n, o, a, r, l, c) => {
      const i = new Set;
      for (let d = 0; d < c; d++) {
        const c = h(t);
        if (!c) return "no-leido";
        const d = a(c);
        if (d === r) return "ok";
        if (i.has(t.value)) return "no-alcanza";
        i.add(t.value);
        const u = ((r - d) % l + l) % l, p = ((d - r) % l + l) % l, f = t.value;
        if (s(t, u <= p ? "ArrowUp" : "ArrowDown", n, o), await e(45), t.value === f) return "sin-efecto";
      }
      const d = h(t);
      return d && a(d) === r ? "ok" : "fallo";
    }, m = async (t, n, o) => {
      const r = () => {
        const e = h(t);
        return !!e && e.H === n && e.I === o;
      };
      if (r()) return "ok";
      const l = n % 12 == 0 ? 12 : n % 12, i = h(t);
      if (!i) return "no-leido";
      let d = await y(t, 0, 2, e => e.hay12 ? e.h12 : e.H, i.hay12 ? l : n, i.hay12 ? 12 : 24, 26);
      if ("sin-efecto" !== d && "no-leido" !== d) {
        d = await y(t, 3, 5, e => e.I, o, 60, 70);
        const a = h(t);
        if ("sin-efecto" !== d && a && a.hay12 && a.H !== n) {
          const n = t.value.toUpperCase().search(/\b(?:AM|PM)\b/);
          if (n >= 0 && (s(t, "ArrowUp", n, n + 2), await e(150)), !r()) {
            const n = t.value.toUpperCase().search(/\b(?:AM|PM)\b/);
            n >= 0 && (s(t, "ArrowDown", n, n + 2), await e(150));
          }
        }
      }
      if (r()) return "ok";
      const u = i.hay12 ? a(l) + ":" + a(o) + " " + (n >= 12 ? "PM" : "AM") : a(n) + ":" + a(o);
      try {
        c(t, u), s(t, "Enter"), await e(200), s(t, "Tab"), t.blur(), await e(250);
      } catch (e) {}
      return r() ? "ok" : "sin-efecto" === d ? "el reloj no responde" : "no llegó a la hora";
    }, w = {
      ene: 1,
      feb: 2,
      mar: 3,
      abr: 4,
      may: 5,
      jun: 6,
      jul: 7,
      ago: 8,
      sep: 9,
      set: 9,
      oct: 10,
      nov: 11,
      dic: 12
    }, g = async (r, d, u, p, f, h) => {
      const y = l('[id$="udf_date_628_IN_Display"]');
      if (!y) throw Error('No encontré el campo "Fecha y hora de la cita". Abre el ticket en Editar.');
      const g = y.ownerDocument, b = y.id.replace(/_IN_Display$/, "") + "_IN_calendar_parent", _ = async () => {
        const t = g.getElementById(b);
        if (!t || "true" !== t.getAttribute("aria-expanded") || !g.querySelector(".zdatetimepicker__monthnav")) {
          const e = y.parentElement && y.parentElement.querySelector(".input-group-addon");
          if (!e) throw Error("No encontré el botón del calendario.");
          e.click();
        }
        for (let t = 0; t < 25 && !g.querySelector(".zdatetimepicker__monthnav"); t++) await e(100);
        if (!g.querySelector(".zdatetimepicker__monthnav")) throw Error("No se abrió el calendario.");
      }, v = async () => {
        for (let o = 0; o < 130; o++) {
          const o = g.querySelector(".zdatetimepicker__monthnav"), a = g.querySelector(".zdatetimepicker__yearnav");
          if (!o || !a) return;
          const l = w[n(o.textContent).toLowerCase().replace(/[^a-z]/g, "").slice(0, 3)], c = parseInt(a.textContent, 10);
          if (!l || isNaN(c)) throw Error('No entendí el mes del calendario ("' + t(o.textContent) + " " + t(a.textContent) + '").');
          const i = 12 * (r - c) + d - l;
          if (!i) return;
          const s = g.getElementById(b + (i > 0 ? "-right-month-0" : "-left-month-0"));
          if (!s) throw Error("No encontré la flecha del calendario.");
          s.click(), await e(180);
        }
      }, E = () => {
        const e = g.getElementById(b + "-timeinput");
        return e && e.querySelector("input.zinputfield__textbox");
      }, k = () => {
        let e = [ ...g.querySelectorAll("td.zdatetimepicker__date[role=gridcell]") ].filter(e => parseInt(t(e.textContent), 10) === u);
        const n = e.filter(e => !/prev|next|other|outside|disabled|--off/i.test(e.className));
        n.length ? e = n : u >= 15 && (e = [ e[e.length - 1] ]);
        const o = e[0];
        if (!o) throw Error("No encontré el día " + u + " en el calendario.");
        i(o.querySelector(".zdatetimepicker__text") || o);
      }, C = () => !!g.querySelector(".zdatetimepicker__monthnav") && !!E(), x = async () => {
        let n = g.querySelector(".OKButton-zdatetimepicker");
        if (!n) {
          const e = [ ...g.querySelectorAll(".zbutton__text") ].find(e => "Aceptar" === t(e.textContent));
          n = e && e.closest("button");
        }
        n && o(n) && (n.click(), await e(400));
      }, S = () => {
        const e = (() => {
          const e = t(y.value).toUpperCase().match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:\D+(\d{1,2}):(\d{2})(?:\s*([AP])\.?M)?)?/);
          if (!e) return null;
          const n = null == e[4] ? null : e[6] ? +e[4] % 12 + ("P" === e[6] ? 12 : 0) : +e[4];
          return {
            Y: +e[3],
            M: +e[2],
            G: +e[1],
            H: n,
            I: null == e[5] ? null : +e[5]
          };
        })();
        return !!e && e.Y === r && e.M === d && e.G === u && e.H === p && e.I === f;
      };
      let A = "";
      for (let t = 0; t < 2 && !S(); t++) {
        await _(), await v();
        const t = E();
        if (t && (A = await m(t, p, f)), k(), await e(350), C()) {
          const t = E();
          if (t) {
            const n = await m(t, p, f);
            A = "ok" !== n ? n : "ok", t.dispatchEvent(new g.defaultView.Event("input", {
              bubbles: !0
            })), t.dispatchEvent(new g.defaultView.Event("change", {
              bubbles: !0
            })), s(t, "Tab"), t.blur(), await e(600);
          }
          await x();
        }
        await e(300);
      }
      if (!S()) {
        const t = a(u) + "/" + a(d) + "/" + r + " " + a(p % 12 == 0 ? 12 : p % 12) + ":" + a(f) + " " + (p >= 12 ? "PM" : "AM"), n = y.readOnly;
        y.readOnly = !1, c(y, t), s(y, "Tab"), y.blur(), y.readOnly = n, await e(300);
        const o = l('input[name$="udf_date_628"], input[id="udf_date_628"]');
        if (o) try {
          c(o, String(new Date(r, d - 1, u, p, f, 0).getTime()));
        } catch (e) {}
        h.push(S() ? "La hora se escribió a mano en el campo (el reloj del calendario no respondió" + (A ? ": " + A : "") + "). REVISA la fecha y la hora antes de guardar." : "No pude dejar la hora en " + a(p) + ":" + a(f) + (A ? " (" + A + ")" : "") + ". Ponla a mano antes de guardar.");
      }
      return t(y.value);
    }, b = [];
    try {
      const s = (e => {
        for (const t of r) try {
          const n = [ ...t.querySelectorAll(e) ].find(o);
          if (n) return n;
        } catch (e) {}
        return null;
      })("#s2id_udf_pick_3902, #s2id_udf_fields\\.udf_pick_3902"), d = l('select[name="udf_pick_3902"], select[name="udf_fields.udf_pick_3902"], #udf_pick_3902'), u = d ? [ ...d.options ].map(e => t(e.textContent)).filter(e => e && !/^(sin especificar|seleccionar|--)/i.test(e)) : [], h = N1D || "";
      if (!t(h)) return "Sin datos";
      const y = ((e, o) => {
        const a = e.split(/\r?\n/).filter(e => t(e)), r = a.reverse().find(e => /\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4}/.test(e)) || a[0] || "";
        let l = r.split("\t").map(e => t(e.replace(/\xa0/g, " ")));
        l.filter(e => e).length < 3 && (l = r.split(/\s{2,}|\t/).map(e => t(e.replace(/\xa0/g, " "))));
        const c = l.filter(e => e), i = l.findIndex(e => f(e)), s = {
          id: "",
          esp: "",
          f: null,
          h: null,
          cols: c.length,
          crudo: t(r).slice(0, 160)
        };
        if (i >= 0) {
          s.f = f(l[i]);
          for (let e = i - 1; e >= 0; e--) if (l[e]) {
            s.esp = l[e];
            break;
          }
          for (let e = i + 1; e < l.length; e++) {
            const t = l[e].match(p);
            if (t) {
              s.h = [ +t[1], +t[2] ];
              break;
            }
          }
          return s.id = ((c[0] || "").match(/\d+/) || [ "" ])[0], s;
        }
        const d = t(r), u = d.match(/(\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-]\d{1,2}[\/-]\d{4})\s*(\d{1,2}:\d{2})?/);
        if (!u) return s;
        if (s.pegado = !0, s.f = f(u[1]), u[2]) {
          const e = u[2].match(p);
          s.h = [ +e[1], +e[2] ];
        }
        const h = d.slice(0, d.indexOf(u[1])), y = n(h), m = (o || []).filter(e => n(e) && y.endsWith(n(e))).sort((e, t) => n(t).length - n(e).length)[0];
        m && (s.esp = m);
        const w = (h.match(/^\D*(\d+)/) || [])[1] || "";
        return w && w.length <= 8 ? s.id = w : w && (s.idPegado = w), s;
      })(h, u);
      if (!y.f || !y.h || !y.esp) throw Error("No pude leer la fila.\nColumnas: " + y.cols + "\nID: " + (y.id || y.idPegado || "-") + " | Especialidad: " + (y.esp || "-") + "\nFecha: " + (y.f ? y.f.join("/") : "-") + " | Hora de inicio: " + (y.h ? y.h.join(":") : "-") + "\n\nSelecciona la fila completa en la agenda y pégala tal cual.\n\nLeí: " + y.crudo);
      const [m, w, _] = y.f, [v, E] = y.h;
      if (w < 1 || w > 12 || _ < 1 || _ > 31 || v > 23 || E > 59) throw Error("La fecha o la hora no son válidas: " + y.f.join("/") + " " + y.h.join(":"));
      y.pegado && b.push("El cuadro de pegado borró los tabuladores, así que la fila llegó sin columnas; revisa el ID y la especialidad.");
      const k = l('input[name="udf_long_2402"], input[name="udf_fields.udf_long_2402"], input[data-field="WorkOrder_Fields_UDF_LONG5"]');
      if (!k) throw Error('No encontré el campo "ID de la Cita". Abre el ticket en Editar.');
      y.id ? (c(k, y.id), k.dispatchEvent(new k.ownerDocument.defaultView.Event("blur", {
        bubbles: !0
      }))) : b.push('El ID vino pegado al de al lado ("' + y.idPegado + '") y no sé dónde cortarlo: ponlo a mano.');
      let C = "";
      if (s) C = await (async (a, r) => {
        const l = a.ownerDocument, s = l.defaultView, d = n(r), u = a.id && a.id.startsWith("s2id_") ? l.getElementById(a.id.slice(5)) : null;
        if (u && "SELECT" === u.tagName && u.options.length) {
          const e = [ ...u.options ].find(e => n(e.textContent) === d) || [ ...u.options ].find(e => n(e.textContent).includes(d));
          if (e) {
            u.value = e.value;
            try {
              s.jQuery ? s.jQuery(u).val(e.value).trigger("change") : u.dispatchEvent(new s.Event("change", {
                bubbles: !0
              }));
            } catch (e) {
              u.dispatchEvent(new s.Event("change", {
                bubbles: !0
              }));
            }
            const o = a.querySelector(".select2-chosen, .select2-selection__rendered");
            if (o && n(o.textContent).includes(d)) return t(o.textContent);
          }
        }
        let p = !1;
        try {
          s.jQuery && u && s.jQuery(u).data("select2") && (s.jQuery(u).select2("open"), p = !0);
        } catch (e) {}
        p || i(a.querySelector(".select2-choice, .select2-selection, a") || a), await e(450);
        const f = (e => [ ...e.querySelectorAll(".select2-drop-active, .select2-container--open .select2-dropdown") ].find(e => e.getClientRects().length && !e.classList.contains("select2-display-none")))(l);
        if (!f) return null;
        const h = [ ...f.querySelectorAll("input") ].find(e => o(e) && !e.classList.contains("select2-offscreen"));
        h && c(h, r);
        for (let r = 0; r < 28; r++) {
          await e(250);
          const r = [ ...f.querySelectorAll(".select2-result-label, .select2-results__option, li.select2-result") ].filter(e => o(e) && t(e.textContent) && !/^(buscando|searching|cargando|loading|no se encontr|sin resultados)/i.test(n(e.textContent))), l = r.find(e => n(e.textContent) === d) || r.find(e => n(e.textContent).includes(d)) || r.find(e => d.includes(n(e.textContent)) && n(e.textContent).length > 5);
          if (l) {
            const n = l.closest('li, [role="option"]') || l;
            [ "mouseover", "mousemove", "mousedown", "mouseup", "click" ].forEach(e => n.dispatchEvent(new s.MouseEvent(e, {
              bubbles: !0,
              cancelable: !0,
              view: s,
              button: 0
            }))), await e(350);
            const o = a.querySelector(".select2-chosen, .select2-selection__rendered");
            return t(o ? o.textContent : l.textContent);
          }
        }
        try {
          s.jQuery && u && s.jQuery(u).data("select2") && s.jQuery(u).select2("close");
        } catch (e) {}
        return null;
      })(s, y.esp) || ""; else if (d) {
        const e = [ ...d.options ].find(e => n(e.textContent) === n(y.esp)) || [ ...d.options ].find(e => n(e.textContent).includes(n(y.esp)));
        if (e) {
          d.value = e.value;
          const n = d.ownerDocument.defaultView;
          try {
            n.jQuery ? n.jQuery(d).val(e.value).trigger("change") : d.dispatchEvent(new n.Event("change", {
              bubbles: !0
            }));
          } catch (e) {}
          C = t(e.textContent);
        }
      } else b.push('No encontré la lista "Especialidad".');
      C || b.push('No pude elegir la especialidad "' + y.esp + '": ponla a mano.');
      const x = await g(m, w, _, v, E, b);
      return "Listo" + (b.length ? " (con avisos)" : "") + ":\nID de la cita: " + (y.id || "sin poner") + "\nEspecialidad: " + (C || y.esp + " — no se eligió") + "\nHora de inicio leída: " + a(v) + ":" + a(E) + "\nFecha y hora del ticket: " + x + (b.length ? "\n\n" + b.join("\n") : "\n\nRevisa y guarda tú.");
    } catch (e) {
      return "Proceso detenido:\n" + e.message + (b.length ? "\n\n" + b.join("\n") : "");
    }
  }, ue = [ [ "Armar la nota", "arma la nota." ], [ "Recomendaciones según SP2", "dale las recomendaciones en base al SP2." ], [ "Derivar a…", "derívalo a " ], [ "Validar ticket", "valida el ticket y dime si hace falta algún dato antes de gestionarlo." ], [ "Escalar a Jira", "arma el escalamiento a Jira." ], [ "Dar formato", "dale formato." ] ], me = [ {
    n: "Responder a médicos",
    ic: "🩺",
    wide: 1,
    groups: [ [ "Verificado ✅", 0, [ "Verificado ✅" ] ], [ "Solventado ✅", 0, [ "Solventado ✅" ] ], [ "Enseguida 🫡", 0, [ "Enseguida 🫡" ] ], [ "Con gusto 😊", 0, [ "Con gusto 😊" ] ] ]
  }, {
    n: "Gestionando / Escalado",
    off: 1,
    ic: "📌",
    sal: 0,
    tk: 1,
    live: () => {
      const e = ze(1);
      return {
        tipo: e.tsj ? "Escalado (con TSJ)" : "Gestionando",
        sdp: e.sdp,
        tsj: e.tsj,
        t2: e.t2,
        t3: e.t3
      };
    },
    f: [ {
      k: "tipo",
      l: "Mensaje",
      t: "sel",
      o: [ "Gestionando", "Escalado (con TSJ)" ],
      d: () => ze().tsj ? "Escalado (con TSJ)" : "Gestionando"
    }, {
      k: "sdp",
      l: "N.º de SDP",
      t: "txt",
      d: () => ze().sdp,
      ph: "Se toma del ticket abierto",
      req: 1
    }, {
      k: "tsj",
      l: "TSJ",
      t: "txt",
      d: () => ze().tsj,
      ph: "Ej. 13790",
      show: e => 1 === e._i.tipo,
      req: 1
    }, {
      k: "t2",
      l: "Tipificación 2",
      t: "txt",
      d: () => ze().t2,
      show: e => 1 === e._i.tipo
    }, {
      k: "t3",
      l: "Tipificación 3",
      t: "txt",
      d: () => ze().t3,
      show: e => 1 === e._i.tipo
    } ],
    g: e => 0 === e._i.tipo ? de(e.sdp) : pe(e.sdp, e.tsj, e.t2, e.t3)
  }, {
    n: "Credenciales NERDS",
    ic: "🔑",
    sal: 1,
    f: [ {
      k: "tipo",
      l: "Tipo de solicitud",
      t: "sel",
      o: [ "Alta: nuevo ingreso, sin cuenta", "Restablecer contraseña: no le cae el correo", "Quitar doble verificación" ]
    }, {
      k: "meds",
      l: "Médico(s)",
      t: "pairs",
      req: 1
    }, {
      k: "nota",
      l: "Nota (opcional)",
      t: "txt",
      ph: "Ej. se encuentra en consulta en TM1-C4"
    } ],
    g: e => {
      const t = e.meds.filter(e => W(e[0]) || W(e[1])), o = t.length > 1;
      return [ "Me apoyan con el alta y credenciales de NERDS para " + (o ? "los siguientes médicos de nuevo ingreso (aún no tienen cuenta)" : "médico de nuevo ingreso (aún no tiene cuenta)") + ":", "Me apoyan con el restablecimiento de contraseña de NERDS " + (o ? "de los siguientes médicos; ya tienen cuenta pero no les llega" : "del siguiente médico; ya tiene cuenta pero no le llega") + " el correo de restablecimiento:", "Me apoyan eliminando la doble verificación de NERDS " + (o ? "de los siguientes médicos" : "del siguiente médico") + ":" ][e._i.tipo] + "\n\n" + (t.length ? t.map(e => G([ W(e[0]), W(e[1]) ])).join("\n\n") : "(nombre y correo)") + (W(e.nota) ? "\n\n" + H(e.nota) : "");
    }
  }, {
    n: "Eliminar doble verificación",
    ic: "🔓",
    sal: 0,
    f: [ {
      k: "id",
      l: "Piden el ID de empleado",
      t: "chk",
      mem: 1
    }, {
      k: "meds",
      l: "Médico(s)",
      t: "pairs",
      p3: "DSV000",
      show3: e => e.id,
      req: 1
    }, {
      k: "nota",
      l: "Nota (opcional)",
      t: "txt",
      ph: "Ej. se encuentra en consulta en TM1-C4"
    } ],
    g: e => {
      const t = e.meds.filter(e => W(e[0]) || W(e[1]) || W(e[2]));
      return "Me ayudan con eliminación de verificación de dos pasos\n\n" + (t.length ? t.map(t => {
        return G([ W(t[0]), (o = t[1], (o = W(o).replace(/\s+/g, "")) ? o.includes("@") ? o : o.replace(/@+$/, "") + F : ""), e.id ? W(t[2]) : "" ]);
        var o;
      }).join("\n\n") : "(nombre y correo)") + (W(e.nota) ? "\n\n" + H(e.nota) : "");
    }
  }, {
    n: "Status de slot",
    ic: "📋",
    sal: 0,
    vary: 1,
    f: [ {
      k: "ubic",
      l: "Ubicación",
      t: "loc"
    }, {
      k: "slot",
      l: "Slot",
      t: "txt",
      d: z
    }, {
      k: "est",
      l: "Estado",
      t: "sel",
      o: se
    }, {
      k: "det",
      l: "Detalle",
      t: "txt",
      ph: "Opcional; obligatorio si hay incidencia",
      reqIf: e => re.includes(e.est)
    }, {
      k: "sup",
      l: "Consulté con médicos supervisores",
      t: "chk",
      d: 1
    } ],
    g: e => {
      const t = W(e.det), o = B(t.replace(/\.$/, "")) || "(detalle)", a = re.includes(e.est), rd = redac(e.ubic), T = rd && rd[0][e.est], n = (T || ie[e.est])[e.sup ? 0 : 1], i = e._pick((T ? rd[1] : "st") + e._i.est + (e.sup ? "s" : "n"), n).replace("{d}", o);
      return "Status " + e.ubic + " | Slot " + W(e.slot) + ":\n" + i + (!a && t ? " " + H(t) : "");
    }
  }, {
    n: "Apoyo de soporte",
    ic: "🛠️",
    sal: 1,
    f: [ {
      k: "lug",
      l: "Ubicación",
      t: "txt",
      ph: "Ej. TM1-J12",
      req: 1
    }, {
      k: "prob",
      l: "Problema",
      t: "sel",
      o: X.map(e => e[0])
    }, {
      k: "otro",
      l: "Describe el problema",
      t: "txt",
      req: 1,
      show: e => "Otro" === e.prob
    }, {
      k: "med",
      l: "Médico (opcional)",
      t: "txt",
      show: e => /nrol/.test(e.prob)
    }, {
      k: "pru",
      l: "Pruebas realizadas (opcional)",
      t: "txt",
      ph: "Ej. se probó con otro equipo y persiste"
    }, {
      k: "cons",
      l: "El médico",
      t: "sel",
      o: [ "Está en consulta", "Está disponible", "No indicar" ]
    } ],
    g: e => {
      const t = "Otro" === e.prob ? B(W(e.otro) || "(problema)") : X[e._i.prob][1], o = /nrol/.test(e.prob) && W(e.med) ? " (" + W(e.med) + ")" : "";
      return Q([ "Se solicita apoyo de soporte en " + (W(e.lug) || "(ubicación)") + ": " + $(t + o), W(e.pru) ? "Pruebas realizadas: " + B($(e.pru)) : "", [ "El médico se encuentra en consulta.", "El médico se encuentra disponible en este momento.", "" ][e._i.cons] ]);
    }
  }, {
    n: "Botón de pausa (correo)",
    ic: "⏸️",
    sal: 0,
    f: [ {
      k: "dump",
      l: "Para responder con Claude: vuelca aquí el correo y los datos",
      t: "dump",
      pre: "responde el correo:",
      btn: "Copiar para Claude",
      ph: 'Pega el correo y lo que haga falta (agenda, códigos, horario). Se copia tal cual con "responde el correo:" arriba, listo para pegar en Claude.'
    }, {
      k: "pegar",
      l: "O arma la respuesta con plantilla: pega aquí el correo",
      t: "area",
      ph: "Con esto se llenan solos el solicitante, el código del médico, el horario y la acción.",
      auto: (e, t) => ((e, t) => {
        const o = String(e || "");
        if (!W(o)) return;
        let a = (o.match(/(?:^|\n)\s*(?:De|From|Remitente)\s*:\s*([^\n<(]+)/i) || [])[1] || "";
        if (a || (a = (o.match(/\d{1,2}:\d{2}\s*(?:a\.?\s*m\.?|p\.?\s*m\.?)?\s*,\s*([^\n<(]{4,60}?)\s*[<(]/i) || [])[1] || ""), 
        a || (a = (o.match(/(?:Saludos[^\n]*|Atentamente|Cordialmente|Quedo atent[oa][^\n]*|Gracias)[,.]?\s*\n+\s*([^\n<]{4,60})/i) || [])[1] || ""), 
        !a && !/\n/.test(W(o)) && W(o).length < 60 && !oe.test(o) && (a = W(o)), oe.lastIndex = 0, 
        a = W(a).replace(/["'`]/g, "").replace(/\s*\(.*?\)\s*/g, " ").trim(), a) {
          const e = a.replace(/\b(dr|dra|lic|licda|sr|sra|ing|inga)\.?(?=\s|$)/gi, "").split(/[\s.,]+/).filter(e => /[a-z\xe1\xe9\xed\xf3\xfa\xf1]/i.test(e)), n = e.length ? e.length >= 4 ? e[2] : e[e.length - 1] : "";
          n && t("ape", O(n.toLowerCase()));
          let i = a;
          if (!/\b(dr|dra|lic|licda|sr|sra)\b/i.test(fe(a)) && n) try {
            i = (o.match(new RegExp("\\b(dra|dr|licda|lic|sra|sr)\\.?\\s+[^\\n]{0,40}?" + n, "i")) || [])[0] || "";
          } catch (e) {
            i = "";
          }
          const s = fe(i), r = /\blicda\b/.test(s) ? "Licda." : /\blic\b/.test(s) ? "Lic." : /\bdra\b/.test(s) ? "Dra." : /\bdr\b/.test(s) ? "Dr." : /\bsra\b/.test(s) ? "Sra." : /\bsr\b/.test(s) ? "Sr." : "";
          r && t("trato", r);
        }
        const n = o.search(/retir|elimin|quitar|desactiv|remover|deshabilit/i), i = o.search(/activ|asign|generar|colocar|habilit/i);
        if (n >= 0 || i >= 0) {
          const e = n >= 0 && (i < 0 || n < i);
          t("plan", K[e ? 1 : 0]), t("perfil", e ? "médico de reserva" : "médico consultante por servicios profesionales");
        }
        const s = [ ...new Set((o.match(oe) || []).map(e => e.toUpperCase())) ];
        if (s.length) {
          const e = "((?:[A-ZÁÉÍÓÚÑ][\\wáéíóúñ]*\\.?\\s+){1,4}[A-ZÁÉÍÓÚÑ][\\wáéíóúñ]+)", a = e => W(e).replace(/\b(licda|dra|lic|sra|dr|sr)\b\.?\s*/gi, "").replace(/\s*\b(de|del|la|los|para|con|quien|que|y|el)\b\s*$/i, "").trim();
          t("meds", s.map(t => {
            let n = (o.match(new RegExp(t + "\\s*[-–—:,]?\\s*" + e)) || [])[1] || (o.match(new RegExp(e + "\\s*[-–—:,(]*\\s*" + t)) || [])[1] || "";
            return [ t, a(n), "" ];
          }));
        }
        const r = o.match(/(\d{1,2}(?::\d{2})?\s*(?:a\.?\s*m\.?|p\.?\s*m\.?|hrs?)?)\s*(?:a|-|\u2013|\u2014|hasta)\s*(\d{1,2}(?::\d{2})?\s*(?:a\.?\s*m\.?|p\.?\s*m\.?|hrs?)?)/i);
        r && /[ap]\.?\s*m|:/i.test(r[0]) && t("hor", W(r[1]) + " – " + W(r[2]));
        const l = (o.match(/TSJ-?\s*(\d+)/i) || [])[1];
        l && t("jira", "TSJ-" + l);
      })(e, t)
    }, {
      k: "trato",
      l: "Trato",
      t: "sel",
      o: [ "Dr./Dra.", "Dr.", "Dra.", "Lic.", "Licda.", "Sr.", "Sra.", "(sin título)" ]
    }, {
      k: "ape",
      l: "Apellido del solicitante",
      t: "txt",
      ph: "Ej. Flores",
      req: 1
    }, {
      k: "plan",
      l: "Respuesta",
      t: "sel",
      o: K,
      auto: (e, t) => t("perfil", 1 === K.indexOf(e) ? "médico de reserva" : "médico consultante por servicios profesionales")
    }, {
      k: "meds",
      l: "Médico(s)",
      t: "pairs",
      p1: "Código 000XXX",
      p2: "Nombre del médico",
      show: e => Z.includes(e._i.plan)
    }, {
      k: "hor",
      l: "Horario",
      t: "txt",
      ph: "Ej. 7:00 a. m. – 1:00 p. m.",
      show: e => ee.includes(e._i.plan)
    }, {
      k: "perfil",
      l: "Perfil",
      t: "sel",
      o: [ "médico consultante por servicios profesionales", "médico de célula", "médico de reserva", "(no indicar)" ],
      show: e => te.includes(e._i.plan)
    }, {
      k: "acc",
      l: "Botón de pausa",
      t: "sel",
      o: [ "activado", "retirado" ],
      show: e => 3 === e._i.plan
    }, {
      k: "agen",
      l: "Agendamiento automático",
      t: "sel",
      o: [ "habilitado", "deshabilitado" ],
      show: e => 3 === e._i.plan
    }, {
      k: "bloq",
      l: "Bloqueo",
      t: "sel",
      o: [ "tiempo de comida", "descanso" ],
      show: e => 4 === e._i.plan
    }, {
      k: "fecha",
      l: "Fecha",
      t: "txt",
      d: I,
      show: e => 4 === e._i.plan
    }, {
      k: "falta",
      l: "Qué hace falta",
      t: "chks",
      o: [ "Código y nombre completo del médico", "Horario del turno", "Perfil del día (reserva, célula, servicios profesionales)", "Si se activa o se retira el botón" ],
      d: [ "Código y nombre completo del médico", "Horario del turno" ],
      show: e => 5 === e._i.plan
    }, {
      k: "desc",
      l: "Qué se reportó",
      t: "txt",
      ph: "Ej. un paciente agendado con el médico en pausa",
      req: 1,
      show: e => 7 === e._i.plan
    }, {
      k: "jira",
      l: "Número de Jira",
      t: "txt",
      ph: "Ej. TSJ-13790",
      show: e => 7 === e._i.plan
    }, {
      k: "estado",
      l: "Estado actual",
      t: "sel",
      o: [ "en análisis", "en espera de implementación", "en pruebas" ],
      show: e => 7 === e._i.plan
    }, {
      k: "firma",
      l: "Tu nombre (firma)",
      t: "txt",
      d: "Josué López",
      mem: 1
    } ],
    g: e => {
      const t = e._i.plan, o = e.meds.filter(e => W(e[0]) || W(e[1])), a = e => e.filter(e => null != e && !1 !== e).join("\n"), n = e => Q([ W(e[0]).toUpperCase(), W(e[1]) ? "– " + W(e[1]) : "" ]) || "[código] – [médico]", i = o.length ? U(o.map(n)) : "[código] – [médico]", s = o.length > 1, r = R() + ", " + ("(sin título)" === e.trato ? "" : e.trato + " ") + (W(e.ape) || "[apellido]") + ".", l = a([ "Saludos cordiales,", W(e.firma) || "Josué López", "Equipo de Soporte Técnico" ]), c = i => a([ ...1 === o.length ? [ "- Código: " + n(o[0]) ] : o.length ? o.map(e => "- " + n(e)) : [ "- Código: [código] – [médico]" ], i && W(e.hor) ? "- Horario: " + W(e.hor) : "", "(no indicar)" === e.perfil ? "" : "- Perfil" + (0 === t ? " del día" : "") + ": " + e.perfil ]), d = [ () => a([ r, "", "Se activó el botón de pausa para " + (s ? "los siguientes médicos:" : "el siguiente médico:"), "", c(1), "", "Le agradecemos validar en la agenda médica que el botón ya aparece y confirmarnos en este mismo correo.", "", "Quedamos atentos.", l ]), () => a([ r, "", "Se retiró el botón de pausa " + (s ? "de los siguientes médicos:" : "del siguiente médico:"), "", c(0), "", "Le agradecemos validar en la agenda médica que el botón ya no aparece y confirmarnos en este mismo correo.", "", "Quedamos atentos.", l ]), () => a([ r, "", "Se realizaron los siguientes cambios para " + i + ":", "", "1. Botón de pausa: retirado.", "2. Perfil: cambiado a médico de reserva.", "", "Por favor valide en la agenda médica que ambos cambios se reflejan y confírmenos en este mismo correo.", "", l ]), () => a([ r, "", "Para " + i + " se realizó lo siguiente:", "", "1. Botón de pausa: " + e.acc + ".", "2. Agendamiento automático de pacientes: " + e.agen + ".", "", "Por favor valide en la agenda médica y confírmenos en este mismo correo.", "", l ]), () => a([ r, "", "Se realizó el bloqueo de " + e.bloq + " para " + i + ":", "", "- Fecha: " + (W(e.fecha) || I()), W(e.hor) ? "- Horario bloqueado: " + W(e.hor) : "", "", "Por favor valide en la agenda médica.", "", l ]), () => a([ r, "", "Para atender su solicitud necesitamos que nos confirme:", "", a((e.falta.length ? e.falta : [ "(qué hace falta)" ]).map(e => "- " + e)), "", "En cuanto recibamos la información procedemos de inmediato.", "", l ]), () => a([ r, "", "El cambio sí está aplicado en el sistema para " + i + ". Si no lo ve reflejado, le pedimos al médico:", "", "1. Cerrar sesión por completo.", "2. Volver a ingresar y actualizar la agenda médica.", "", "Si después de esto continúa sin aparecer, respóndanos con una captura de pantalla de su agenda y lo escalamos.", "", l ]), () => a([ r, "", "En seguimiento al caso reportado, le informamos que el problema relacionado con " + B(W(e.desc).replace(/\.$/, "") || "[qué se reportó]") + " fue identificado y escalado al área correspondiente bajo el número de Jira " + (W(e.jira) || "[TSJ-XXXXX]") + ".", "", "Estado actual: " + e.estado + ".", "", "Agradecemos el reporte y las evidencias proporcionadas, que contribuyeron a la identificación del caso.", "", l ]) ][t];
      return d ? d() : "";
    }
  }, {
    n: "Pedir modelo y versión",
    ic: "📲",
    sal: 0,
    f: [ {
      k: "users",
      l: "Usuario(s)",
      t: "pairs",
      p1: "Nombre completo",
      p2: "DUI (01234567-8)",
      mas: "+ Agregar otro usuario",
      req: 1
    } ],
    g: e => {
      const t = e.users.filter(e => W(e[0]) || W(e[1])), o = e => {
        const t = W(e).replace(/\D/g, "");
        return 9 === t.length ? t.slice(0, 8) + "-" + t.slice(8) : W(e);
      };
      return "Me apoyan con el modelo del dispositivo y la versión de la app " + (t.length > 1 ? "de los siguientes usuarios" : "del siguiente usuario") + ":\n\n" + (t.length ? t.map(e => G([ W(e[0]), o(e[1]) ])).join("\n\n") : "(nombre y DUI)");
    }
  }, {
    n: "Equipo dañado o faltante",
    ic: "🧰",
    sal: 0,
    f: [ {
      k: "maq",
      l: "Máquina (activo fijo)",
      t: "txt",
      ph: "Ej. 00431",
      req: 1
    }, {
      k: "pc",
      l: "Patchcore",
      t: "txt",
      ph: "Ej. PP3-N8-D45"
    }, {
      k: "tipo",
      l: "Reporte",
      t: "sel",
      o: [ "Falta", "Está dañado" ]
    }, {
      k: "cosas",
      l: "¿Qué?",
      t: "chks",
      o: ae.map(e => e[0]),
      reqIf: e => !W(e.otro)
    }, {
      k: "otro",
      l: "Otro (opcional)",
      t: "txt",
      ph: "Ej. base del monitor"
    }, {
      k: "lug",
      l: "Ubicación (opcional)",
      t: "txt",
      ph: "Ej. TM1-C4"
    }, {
      k: "nota",
      l: "Nota (opcional)",
      t: "txt",
      ph: "Ej. se dejó el equipo apagado"
    } ],
    g: e => {
      const t = ae.filter(t => e.cosas.includes(t[0])).map(e => ({
        t: e[1],
        art: e[2],
        pl: e[3]
      }));
      W(e.otro) && t.push({
        t: B(W(e.otro)),
        art: "el",
        pl: 0
      });
      const o = t.length > 1 || t.some(e => e.pl), a = "Máquina: " + (W(e.maq) || "(activo fijo)") + (W(e.pc) ? " patchcore: " + W(e.pc) : "") + (W(e.lug) ? " (" + W(e.lug) + ")" : "");
      let n;
      if (t.length) if (0 === e._i.tipo) n = (o ? "Faltan " : "Falta ") + U(t.map(e => e.t)); else {
        n = (o ? "Están " : "Está ") + (o ? t.every(e => "la" === e.art) ? "dañadas" : "dañados" : "la" === t[0].art ? "dañada" : "dañado") + " " + U(t.map(e => e.art + " " + e.t));
      } else n = "(qué falta o qué está dañado)";
      return Q([ a + ".", $(n), W(e.nota) ? H(e.nota) : "" ]);
    }
  }, {
    n: "Ticket de ronda",
    ic: "🎫",
    sdp: 1,
    tk: 1,
    outs: [ [ "sol", "Solicitante" ], [ "res", "Resumen del caso" ], [ "des", "Descripción" ], [ "com", "Comentario de cierre del ticket" ] ],
    f: [ {
      k: "tipo",
      l: "Tipo de ronda",
      t: "sel",
      o: [ "Inicio de operaciones", "Ronda intermedia", "Cierre de operaciones" ]
    }, {
      k: "sol",
      l: "Solicitante (como aparece en SDP)",
      t: "txt",
      ph: "Ej. ST Josue Adonai Perez Lopez",
      mem: 1,
      req: 1
    }, {
      k: "locs",
      l: "Telemedicina(s)",
      t: "chks",
      o: [ "TM1", "TM2", "TM3", "HES", "Megacentro", "Phoenix", "CC Tuscania" ],
      d: [ "TM1" ],
      mem: 1,
      req: 1
    }, {
      k: "hora",
      l: "Hora / slot",
      t: "txt",
      d: z
    }, {
      k: "a0",
      l: "Actividades",
      t: "chks",
      show: e => 0 === e._i.tipo && !e.locs.some(esTusc),
      o: [ "Verificación de equipos en los puestos", "Validación de que los médicos ingresan sin inconvenientes", "Validación de que las citas inician correctamente", "Consulta con médicos supervisores sobre posibles inconvenientes con copiloto" ],
      d: [ "Verificación de equipos en los puestos", "Validación de que los médicos ingresan sin inconvenientes", "Validación de que las citas inician correctamente", "Consulta con médicos supervisores sobre posibles inconvenientes con copiloto" ]
    }, {
      k: "a1",
      l: "Actividades",
      t: "chks",
      show: e => 1 === e._i.tipo && !e.locs.some(esTusc),
      o: [ "Ronda de monitoreo en los puestos", "Validación de que las citas se brindan correctamente", "Consulta con médicos supervisores sobre posibles inconvenientes con copiloto", "Apoyo a médicos en su puesto" ],
      d: [ "Ronda de monitoreo en los puestos", "Validación de que las citas se brindan correctamente", "Consulta con médicos supervisores sobre posibles inconvenientes con copiloto" ]
    }, {
      k: "a2",
      l: "Actividades",
      t: "chks",
      show: e => 2 === e._i.tipo && !e.locs.some(esTusc),
      o: [ "Validación de que las citas finalizan correctamente", "Consulta con médicos supervisores sobre inconvenientes durante el bloque", "Apagado y resguardo de equipos", "Verificación de que los puestos quedan en orden" ],
      d: [ "Validación de que las citas finalizan correctamente", "Consulta con médicos supervisores sobre inconvenientes durante el bloque" ]
    }, {
      /* CC Tuscania es call center: el apoyo es en llamadas, no en citas médicas,
         así que lleva sus propias actividades para cada tipo de ronda. */
      k: "b0",
      l: "Actividades",
      t: "chks",
      show: e => 0 === e._i.tipo && e.locs.some(esTusc),
      o: [ "Verificación de equipos en los puestos", "Validación de que los operadores ingresan a las plataformas sin inconvenientes", "Validación de que las llamadas se asignan y se reciben correctamente", "Consulta con supervisores en turno sobre posibles inconvenientes" ],
      d: [ "Verificación de equipos en los puestos", "Validación de que los operadores ingresan a las plataformas sin inconvenientes", "Validación de que las llamadas se asignan y se reciben correctamente", "Consulta con supervisores en turno sobre posibles inconvenientes" ]
    }, {
      k: "b1",
      l: "Actividades",
      t: "chks",
      show: e => 1 === e._i.tipo && e.locs.some(esTusc),
      o: [ "Ronda de monitoreo en los puestos", "Validación de que las llamadas se atienden correctamente", "Consulta con supervisores en turno sobre posibles inconvenientes con las plataformas", "Apoyo a operadores en su puesto" ],
      d: [ "Ronda de monitoreo en los puestos", "Validación de que las llamadas se atienden correctamente", "Consulta con supervisores en turno sobre posibles inconvenientes con las plataformas" ]
    }, {
      k: "b2",
      l: "Actividades",
      t: "chks",
      show: e => 2 === e._i.tipo && e.locs.some(esTusc),
      o: [ "Validación de que las llamadas en curso finalizan correctamente", "Consulta con supervisores en turno sobre inconvenientes durante el bloque", "Apagado y resguardo de equipos", "Verificación de que los puestos quedan en orden" ],
      d: [ "Validación de que las llamadas en curso finalizan correctamente", "Consulta con supervisores en turno sobre inconvenientes durante el bloque" ]
    }, {
      k: "otras",
      l: "Otras actividades (una por línea, opcional)",
      t: "area",
      ph: "Ej. Apoyo a médico con configuración de audio en TM1-C4"
    }, {
      k: "inc",
      l: "Incidencias",
      t: "sel",
      o: [ "Sin incidencias", "Incidencia solventada en el momento", "Incidencia reportada a soporte" ]
    }, {
      k: "det",
      l: "Qué se presentó",
      t: "txt",
      ph: "Ej. un falso en el cable HDMI de TM1-J12",
      show: e => e._i.inc > 0,
      req: 1
    }, {
      k: "llt2",
      l: "Al llenar en SDP, poner también la tipificación",
      t: "chk",
      d: 1,
      mem: 1
    }, {
      k: "t1",
      l: "Tipificación 1",
      t: "txt",
      d: "Gestiones complementarias de soporte tecnico",
      mem: 1,
      show: e => e.llt2
    }, {
      k: "t2",
      l: "Tipificación 2",
      t: "txt",
      d: "Ronda de Monitoreo",
      mem: 1,
      show: e => e.llt2
    }, {
      k: "t3",
      l: "Tipificación 3 (vacío = según la sede marcada)",
      t: "txt",
      ph: "Automático: Telemedicina 1, 2 o 3, o Tuscania",
      show: e => e.llt2
    } ],
    g: e => {
      /* T: la ronda es de CC Tuscania, que apoya en llamadas y no en citas médicas,
         así que cambian las actividades y todo lo que decía "las citas". */
      const t = e._i.tipo, o = e._i.inc, T = e.locs.some(esTusc), a = U(e.locs) || "(telemedicina)", n = B(W(e.det).replace(/\.$/, "")) || "(detalle)", i = [ "ronda de inicio de operaciones", "ronda intermedia de monitoreo", "ronda de cierre de operaciones" ][t], s = e[(T ? "b" : "a") + t].concat((e.otras || "").split("\n").map(W).filter(Boolean).map(O)), q = T ? "la operación" : "las citas", r = [ "Sin incidencias reportadas.", "Se presentó " + n + "; se solventó en el momento, sin afectación en " + q + ".", "Se presentó " + n + "; se reportó a soporte para que realicen las validaciones y gestiones correspondientes." ][o], l = G([ "Se realiza " + i + " en " + a + (W(e.hora) ? " (" + W(e.hora) + ")" : "") + ".", s.length ? "\nActividades realizadas:\n" + s.map(e => "- " + e).join("\n") : "", "\n" + r ]), c = (T ? [ "la operación inicia correctamente", "las llamadas se atienden correctamente", "la operación cierra correctamente" ] : [ "las citas inician correctamente", "las citas se brindan correctamente", "las citas del bloque finalizaron correctamente" ])[t], d = "Se completa la " + i + " en " + a + ". " + [ "Se valida que " + c + ", sin incidencias reportadas.", "Se presentó " + n + ", que se solventó en el momento sin afectar " + q + ". Se valida que " + c + ".", "Se presentó " + n + " y se reportó a soporte para que realicen las validaciones y gestiones correspondientes. Se valida que " + c + "." ][o];
      return {
        sol: W(e.sol),
        res: O(i) + " - " + a + " - " + I(),
        des: l,
        com: d
      };
    }
  }, {
    n: "Respuestas al grupo",
    ic: "💬",
    quick: [ "Enseguida validamos.", "Enseguida verificamos con médicos de triage.", "Con gusto.", "Validado.", "El médico se encuentra en consulta; validamos al finalizar y confirmamos.", "El médico ya pudo ingresar, muchas gracias por el apoyo.", "El médico ya recibió el correo, muchas gracias.", "Enterado, quedamos pendientes.", "Muchas gracias por el apoyo." ]
  }, {
    n: "Lluvia / filtraciones",
    ic: "🌧️",
    sal: 0,
    f: [ {
      k: "tipo",
      l: "Reporte",
      t: "sel",
      o: [ "Inicia lluvia (monitoreo)", "Filtración encontrada", "Sin filtraciones", "Filtración solventada" ]
    }, {
      k: "ubic",
      l: "Ubicación",
      t: "loc",
      show: e => 0 === e._i.tipo
    }, {
      k: "lug",
      l: "Lugar",
      t: "sel",
      o: [ "TM1", "TM2", "TM3", "TIC", "UGP Triage", "HES", "Phoenix" ],
      show: e => 1 === e._i.tipo || 3 === e._i.tipo
    }, {
      k: "areas",
      l: "Área(s)",
      t: "txt",
      ph: "Ej. H, K y A",
      show: e => 1 === e._i.tipo || 3 === e._i.tipo
    }, {
      k: "limp",
      l: "Limpieza",
      t: "sel",
      o: [ "Ya se encuentra solventando", "Se solicita apoyo de limpieza" ],
      show: e => 1 === e._i.tipo
    }, {
      k: "eq",
      l: "Equipos",
      t: "sel",
      o: [ "No afecta equipos", "Se resguardan equipos de la zona", "Afecta equipos" ],
      show: e => 1 === e._i.tipo
    }, {
      k: "ok",
      l: "Lugares sin filtraciones",
      t: "chks",
      o: [ "TM1", "TM2", "TM3", "TIC", "UGP Triage", "HES", "Phoenix" ],
      d: [ "TM2", "TM3" ],
      show: e => 2 === e._i.tipo,
      reqIf: e => 2 === e._i.tipo
    } ],
    g: e => {
      const t = (e.areas || "").split(/\s*(?:,|;|\n|\sy\s)\s*/).map(e => e.trim()).filter(Boolean), o = t.length ? ", área" + (t.length > 1 ? "s " : " ") + U(t) : "";
      return [ "Status " + e.ubic + ": comienza la lluvia; estamos pendientes en las telemedicinas ante posibles filtraciones.", "Se reporta filtración en " + e.lug + o + "; " + [ "personal de limpieza se encuentra solventando.", "se solicita apoyo de personal de limpieza." ][e._i.limp] + " " + [ "No afecta equipos.", "Se resguardan los equipos de la zona.", "Afecta equipos de la zona; se solicita apoyo." ][e._i.eq], "Se verifica en " + (U(e.ok) || "(lugares)") + " y no se reportan filtraciones hasta el momento; quedamos pendientes.", "Se solventa la filtración en " + e.lug + o + "; no hubo afectación en equipos ni en las citas." ][e._i.tipo];
    }
  }, {
    n: "Corte de energía",
    ic: "🔌",
    sal: 0,
    f: [ {
      k: "tipo",
      l: "Reporte",
      t: "sel",
      o: [ "Reporte del corte", "Validación después del corte" ]
    }, {
      k: "ubic",
      l: "Ubicación",
      t: "loc"
    }, {
      k: "dur",
      l: "Duración en segundos (opcional)",
      t: "txt",
      ph: "Ej. 15",
      show: e => 0 === e._i.tipo
    } ],
    g: e => 0 === e._i.tipo ? "Se reporta corte de energía en " + e.ubic + (W(e.dur) ? " con duración de " + W(e.dur).replace(/\s*s(eg(undos)?)?\.?$/i, "") + " segundos" : "") + ". Se procede a validar que no haya afectación en las citas." : "Status " + e.ubic + ": se valida con médicos supervisores que las citas continúan con normalidad después del corte de energía; no se reportan afectaciones."
  }, {
    n: "Validar OTP",
    ic: "📱",
    sal: 1,
    f: [ {
      k: "nums",
      l: "Número(s), uno por línea",
      t: "area",
      ph: "7083 8515",
      req: 1
    } ],
    g: e => {
      const t = (o = e.nums, (o || "").split(/[\n,;]+/).map(e => e.trim()).filter(Boolean)).map(V);
      var o;
      return "Me apoyan validando si " + (t.length > 1 ? "los siguientes números reciben" : "el siguiente número recibe") + " códigos OTP, por favor:\n" + (t.join("\n") || "(número)");
    }
  }, {
    n: "Contraseña permanente",
    ic: "🔑",
    sal: 1,
    vary: 1,
    f: [ {
      k: "nom",
      l: "Nombre completo (opcional)",
      t: "txt",
      ph: "Ej. ELSI DEL CARMEN MEDRANO REYES"
    }, {
      k: "dui",
      l: "DUI",
      t: "txt",
      ph: "02076171-5",
      req: 1
    }, {
      k: "gen",
      l: "Es",
      t: "sel",
      o: [ "usuario", "usuaria" ]
    }, {
      k: "edad",
      l: "Edad (opcional)",
      t: "txt",
      ph: "Ej. 63"
    }, {
      k: "mot",
      l: "Motivo",
      t: "sel",
      o: [ "que presenta brecha digital", "que presenta brecha tecnológica", "de la tercera edad con brecha tecnológica", "a quien se le dificulta la tecnología", "con problemas para actualizar su contraseña", "con condición especial" ]
    }, {
      k: "extra",
      l: "Agregar",
      t: "sel",
      o: [ "(nada)", "y ya bloqueó su cuenta", "y llevan rato intentando con paso a paso" ]
    }, {
      k: "min",
      l: "Minutos intentando",
      t: "txt",
      ph: "Ej. 22",
      show: e => 2 === e._i.extra
    } ],
    g: e => {
      const t = W(e.dui).replace(/\D/g, ""), o = 9 === t.length ? t.slice(0, 8) + "-" + t.slice(8) : W(e.dui), a = Q([ e.gen + (W(e.edad) ? " del " + W(e.edad).replace(/\D/g, "") : ""), e.mot, 2 === e._i.extra ? "y llevan " + (W(e.min).replace(/\D/g, "") || "?") + " min intentando con paso a paso" : 1 === e._i.extra ? "y ya bloqueó su cuenta" : "" ]), n = W(e.nom).toUpperCase();
      return e._pick("cp", [ "Me apoyan por favor con contraseña fija para " + a, "Me apoyan con contraseña permanente, " + a, "Me ayudan por favor con una contraseña fija para " + a, "De su ayuda con contraseña, " + a ]) + ":\n\n" + G([ n ? "NOMBRE: " + n : "", "DUI: " + (o || "(DUI)") ]);
    }
  }, {
    n: "Validar correo",
    ic: "📧",
    sal: 1,
    vary: 1,
    f: [ {
      k: "cor",
      l: "Correo(s), uno por línea",
      t: "area",
      ph: "aguiregabriela372@gmail.com",
      req: 1
    } ],
    g: e => {
      const t = (e.cor || "").split(/[\n,;\s]+/).map(W).filter(Boolean);
      return t.length > 1 ? e._pick("vcn", [ "Me apoyan validando si los siguientes correos se encuentran en uso, por favor:", "Me ayudan validando si los siguientes correos ya se encuentran registrados, por favor:" ]) + "\n" + t.join("\n") : e._pick("vc1", [ "Me ayudan validando si el correo " + (t[0] || "(correo)") + " ya se encuentra registrado, por favor", "Me apoyan validando si el correo " + (t[0] || "(correo)") + " se encuentra en uso, por favor", "Me apoyan validando si el correo " + (t[0] || "(correo)") + " ya está registrado, por favor" ]);
    }
  }, {
    n: "NERDS en triage",
    ic: "☎️",
    sal: 0,
    f: [ {
      k: "lug",
      l: "Lugar",
      t: "sel",
      o: [ "UGP Triage", "TM1", "TM2", "TM3", "Phoenix", "Salas (Las Pavas, Chinchontepec, Las Delicias)" ]
    }, {
      k: "res",
      l: "Resultado",
      t: "sel",
      o: [ "Sin incidencias", "Con incidencia" ]
    }, {
      k: "det",
      l: "Detalle de la incidencia",
      t: "txt",
      req: 1,
      show: e => 1 === e._i.res,
      ph: "Ej. una médico no podía transferir; se configuró y se solventó"
    }, {
      k: "n",
      l: "Pruebas de llamada (cantidad, opcional)",
      t: "txt",
      ph: "Ej. 3"
    }, {
      k: "tr",
      l: "Incluye prueba de transferencia",
      t: "chk"
    } ],
    g: e => {
      const t = parseInt(e.n, 10), o = /Salas/.test(e.lug) ? "Se valida con médicos de célula en las salas Las Pavas, Chinchontepec y Las Delicias" : "Se valida con médicos de triage en " + e.lug;
      return Q([ o + (0 === e._i.res ? ": no presentan incidencias con NERDS." : ": " + B($(W(e.det) || "(detalle)"))), t > 0 ? "Se realiza" + (t > 1 ? "n " : " ") + t + " prueba" + (t > 1 ? "s" : "") + " de llamada" + (e.tr ? " con transferencia" : "") + ", " + (t > 1 ? "exitosas." : "exitosa.") : e.tr ? "Se realiza prueba de llamada con transferencia, exitosa." : "" ]);
    }
  }, {
    n: "Latencia TCA / Assist",
    ic: "🐢",
    sal: 0,
    vary: 1,
    f: [ {
      k: "modo",
      l: "Qué vas a enviar",
      t: "sel",
      o: [ "Status: sin latencia", "Reportar latencia" ]
    }, {
      k: "ubic",
      l: "Ubicación",
      t: "loc",
      show: e => 0 === e._i.modo
    }, {
      k: "lug",
      l: "Ubicación",
      t: "txt",
      ph: "Ej. TM1-E6",
      req: 1,
      show: e => 1 === e._i.modo
    }, {
      k: "slot",
      l: "Slot",
      t: "txt",
      d: z
    }, {
      k: "sup",
      l: "Consulté con médicos supervisores",
      t: "chk",
      d: 1,
      show: e => 0 === e._i.modo
    }, {
      k: "acc",
      l: "Acción que tardó",
      t: "sel",
      o: Y.map(O),
      show: e => 1 === e._i.modo
    }, {
      k: "otra",
      l: "Describe la acción",
      t: "txt",
      req: 1,
      show: e => 1 === e._i.modo && e._i.acc === Y.length - 1
    }, {
      k: "tie",
      l: "Tiempo aproximado",
      t: "txt",
      ph: "Ej. 3 min",
      req: 1,
      show: e => 1 === e._i.modo
    }, {
      k: "con",
      l: "Conexión",
      t: "sel",
      o: [ "Ethernet", "Wifi" ],
      show: e => 1 === e._i.modo
    }, {
      k: "tabs",
      l: "Pestañas abiertas (opcional)",
      t: "txt",
      ph: "Ej. 9",
      show: e => 1 === e._i.modo
    }, {
      k: "sol",
      l: "Solución aplicada",
      t: "sel",
      o: [ "Borrado de cookies y caché + Assist en nueva pestaña", "Nueva sesión de Assist en otra pestaña", "Reinicio del navegador (chrome://restart)", "Persiste, sin solución por el momento" ],
      show: e => 1 === e._i.modo
    }, {
      k: "med",
      l: "Médico",
      t: "txt",
      req: 1,
      show: e => 1 === e._i.modo
    }, {
      k: "cor",
      l: "Correo",
      t: "txt",
      req: 1,
      show: e => 1 === e._i.modo
    }, {
      k: "vm",
      l: "Máquina virtual",
      t: "txt",
      ph: "(@MP-WEB-MIG-XXXX) 169-20261005_12345 | es-mx",
      req: 1,
      show: e => 1 === e._i.modo
    }, {
      k: "ev",
      l: "Evidencia (link, opcional)",
      t: "txt",
      show: e => 1 === e._i.modo
    } ],
    g: e => 0 === e._i.modo ? "Status " + e.ubic + " | Slot " + W(e.slot) + ":\n" + e._pick("lat" + (e.sup ? "s" : "n"), le[e.sup ? 0 : 1]) : G([ "Se reporta latencia en TCA/Assist en " + (W(e.lug) || "(ubicación)") + ", slot " + W(e.slot) + ", durante " + (e._i.acc === Y.length - 1 ? B(W(e.otra) || "(acción)") : Y[e._i.acc]) + " (aprox. " + (W(e.tie) || "?") + ").", "Conexión: " + e.con + (W(e.tabs) ? " | Pestañas abiertas: " + W(e.tabs) : ""), "Solución aplicada: " + B(e.sol) + "." ]) + "\n\n" + G([ J("Médico", W(e.med)), J("Correo", W(e.cor)), J("Máquina virtual", W(e.vm)), J("Evidencia", W(e.ev)) ])
  }, {
    n: "Copiloto",
    ic: "🎙️",
    sal: 1,
    f: [ {
      k: "tipo",
      l: "Tipo",
      t: "sel",
      o: [ "Verificar correo en BD de copiloto", "Caso: falla al generar nota / transcripción" ]
    }, {
      k: "cla",
      l: "Clave del médico (opcional)",
      t: "txt",
      ph: "Ej. 000LF6",
      show: ne.tipo1
    }, {
      k: "med",
      l: "Nombre completo del médico",
      t: "txt",
      req: 1
    }, {
      k: "cor",
      l: "Correo",
      t: "txt",
      req: 1
    }, {
      k: "fal",
      l: "Falla",
      t: "sel",
      o: [ "No genera la nota médica", "La transcripción se detiene", "No transcribe desde el inicio de la Meet", "La nota se genera incompleta", "No permite identificarse / iniciar sesión", "La nota tarda demasiado en generarse" ],
      show: ne.tipo1
    }, {
      k: "det",
      l: "Detalle (opcional)",
      t: "txt",
      show: ne.tipo1
    }, {
      k: "acc",
      l: "Acciones realizadas (opcional)",
      t: "txt",
      ph: "Ej. se borró caché desde el complemento",
      show: ne.tipo1
    }, {
      k: "fh",
      l: "Fecha y hora de la cita",
      t: "txt",
      d: () => (() => {
        const e = new Date, t = e => String(e).padStart(2, "0");
        return e.getFullYear() + "/" + t(e.getMonth() + 1) + "/" + t(e.getDate());
      })() + " - " + z(),
      req: 1,
      show: ne.tipo1
    }, {
      k: "idc",
      l: "ID de cita",
      t: "txt",
      req: 1,
      show: ne.tipo1
    }, {
      k: "pac",
      l: "Paciente",
      t: "txt",
      req: 1,
      show: ne.tipo1
    }, {
      k: "meet",
      l: "Liga de Meet",
      t: "txt",
      ph: "https://meet.google.com/...",
      req: 1,
      show: ne.tipo1
    }, {
      k: "ev",
      l: "Evidencia (link, opcional)",
      t: "txt",
      show: ne.tipo1
    } ],
    g: e => {
      const t = "@Gabriela Guardado @Carolina Cortez";
      return 0 === e._i.tipo ? "Me apoyan verificando si el correo del médico se encuentra habilitado en la BD de copiloto:\n\n" + G([ W(e.med) || "(nombre completo)", W(e.cor) || "(correo)" ]) + "\n\n@Christopher Urrutia " + t : Q([ "Me apoyan verificando el siguiente caso de copiloto: " + B(e.fal) + ".", W(e.det) ? H(e.det) : "", W(e.acc) ? "Acciones realizadas: " + B($(e.acc)) : "" ]) + "\n\n" + G([ J("Médico", Q([ W(e.cla), W(e.cla) && W(e.med) ? "-" : "", W(e.med) ])), J("Correo", W(e.cor)), J("Fecha y hora de la cita", W(e.fh)), J("ID de cita", W(e.idc)), J("Paciente", W(e.pac)), J("Liga Meet", W(e.meet)), J("Evidencia", W(e.ev)) ]) + "\n\n" + t;
    }
  }, {
    n: "Visita",
    ic: "👥",
    sal: 0,
    f: [ {
      k: "tipo",
      l: "Reporte",
      t: "sel",
      o: [ "Ingreso de visita", "Retiro de visita", "En espera de visita" ]
    }, {
      k: "ubic",
      l: "Ubicación",
      t: "loc",
      o: [ "TM1", "TM2", "TM3", "HES", "Megacentro", "Phoenix" ]
    } ],
    g: e => "Status " + e.ubic + ": " + [ "se informa el ingreso de visita.", "se informa el retiro de la visita.", "se está a la espera de visita." ][e._i.tipo]
  }, {
    n: "Localizar médico",
    ic: "📍",
    sal: 0,
    f: [ {
      k: "med",
      l: "Médico (opcional)",
      t: "txt",
      ph: "Ej. 000KM5 Karla Martínez"
    }, {
      k: "lug",
      l: "Ubicación",
      t: "txt",
      ph: "Ej. TM1, área B",
      req: 1
    }, {
      k: "est",
      l: "Situación",
      t: "sel",
      o: [ "En consulta", "Disponible", "Se retiró", "No se encuentra" ]
    }, {
      k: "hora",
      l: "Hora en que se retiró (opcional)",
      t: "txt",
      ph: "Ej. 3:00pm",
      show: e => 2 === e._i.est
    }, {
      k: "det",
      l: "Detalle (opcional)",
      t: "txt"
    } ],
    g: e => {
      const t = W(e.lug) || "(ubicación)", o = [ "se encuentra en " + t + ", en consulta.", "se encuentra en " + t + ", disponible.", "se encontraba en " + t + " pero se retiró" + (W(e.hora) ? " a las " + W(e.hora) : "") + ".", "no se encuentra en " + t + "." ][e._i.est];
      return Q([ W(e.med) ? W(e.med) + ": " + o : O(o), W(e.det) ? H(e.det) : "" ]);
    }
  } ], he = () => document.querySelector('#main footer [contenteditable="true"]') || document.querySelector('footer [contenteditable="true"]'), fe = e => (e || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim().toLowerCase(), ge = e => new Promise(t => setTimeout(t, e)), be = () => {
    const t = [], o = a => {
      t.push(a), a.querySelectorAll("iframe").forEach(t => {
        if (t.id !== e) try {
          t.contentDocument && o(t.contentDocument);
        } catch (e) {}
      });
    };
    return o(document), t;
  }, ve = e => {
    const t = e.getBoundingClientRect();
    if (t.width || t.height) return !0;
    const o = e.id && e.ownerDocument.getElementById("s2id_" + e.id) || [ e.previousElementSibling, e.nextElementSibling ].find(e => e && e.classList && e.classList.contains("select2-container"));
    return !(!o || !o.getBoundingClientRect().width);
  }, ye = e => {
    const t = e.ownerDocument, o = e => (e || "").replace(/\s+/g, " ").trim();
    if (e.id) {
      const a = [ ...t.querySelectorAll("label[for]") ].find(t => t.htmlFor === e.id);
      if (a && o(a.textContent)) return a.textContent;
    }
    let a = e.parentElement;
    for (let t = 0; t < 6 && a && !(a.querySelectorAll("input:not([type=hidden]), select, textarea, iframe").length > 6); t++, 
    a = a.parentElement) {
      const t = [ ...a.querySelectorAll('label, th, [class*="label" i], [class*="fieldname" i], [class*="field-name" i]') ].filter(t => !t.contains(e) && !t.querySelector("input, select, textarea") && o(t.textContent) && 4 & t.compareDocumentPosition(e));
      if (t.length) return t[t.length - 1].textContent;
    }
    const n = e.getBoundingClientRect();
    if (!n.width && !n.height) return "";
    let i = "", s = 1e9;
    return t.querySelectorAll("label, span, div, td, th, b, strong").forEach(e => {
      if (e.querySelector("input, select, textarea, label, span, div")) return;
      const t = o(e.textContent);
      if (t.length < 2 || t.length > 70) return;
      const a = e.getBoundingClientRect();
      if (!a.width) return;
      let r = 1e9;
      const l = n.top - a.bottom;
      l > -6 && l < 60 && Math.abs(a.left - n.left) < 220 ? r = l + Math.abs(a.left - n.left) / 4 : Math.abs((a.top + a.bottom) / 2 - (n.top + n.bottom) / 2) < 14 && a.right <= n.left + 6 && n.left - a.right < 300 && (r = (n.left - a.right) / 2), 
      r < s && (s = r, i = t);
    }), i;
  }, xe = e => fe(e).replace(/^\*\s*/, "").replace(/\s*[*:]\s*$/, "").replace(/\s*\*\s*$/, ""), ke = (e, t, o) => {
    const a = be(), n = e.reduce((e, t) => e.concat((e => {
      const t = e.match(/\[name="(udf_[^"]+)"\]/);
      return t ? [ e, e.replace(t[1], "udf_fields." + t[1]) ] : [ e ];
    })(t)), []);
    for (const e of n) for (const t of a) {
      let o;
      try {
        o = [ ...t.querySelectorAll(e) ];
      } catch (e) {
        continue;
      }
      const a = o.find(ve) || o[0];
      if (a) return a;
    }
    if (!t) return null;
    for (const e of a) for (const a of e.querySelectorAll(o || "input:not([type=hidden]), select, textarea")) if ((!/^s2id_/.test(a.id) || a.classList.contains("select2-container")) && ve(a) && t.test(xe(ye(a)))) return a;
    return null;
  }, we = (e, t) => {
    const o = e.ownerDocument.defaultView, a = "TEXTAREA" === e.tagName ? o.HTMLTextAreaElement.prototype : o.HTMLInputElement.prototype;
    e.focus(), Object.getOwnPropertyDescriptor(a, "value").set.call(e, t), [ "input", "change" ].forEach(t => e.dispatchEvent(new o.Event(t, {
      bubbles: !0
    }))), e.dispatchEvent(new o.KeyboardEvent("keyup", {
      bubbles: !0,
      key: "a"
    }));
    try {
      o.jQuery && o.jQuery(e).trigger("change");
    } catch (e) {}
  }, Ee = e => {
    const t = e.ownerDocument.defaultView;
    [ "pointerdown", "mousedown", "mouseup", "click" ].forEach(o => {
      const a = o.startsWith("pointer") && t.PointerEvent ? t.PointerEvent : t.MouseEvent;
      e.dispatchEvent(new a(o, {
        bubbles: !0,
        cancelable: !0,
        view: t,
        button: 0
      }));
    });
  }, Se = e => {
    if (!e) return null;
    if (e.classList.contains("select2-container")) return e;
    const t = e.ownerDocument, o = e => e && e.classList && e.classList.contains("select2-container") ? e : null;
    return e.id && t.getElementById("s2id_" + e.id) || o(e.previousElementSibling) || o(e.nextElementSibling) || e.closest(".select2-container");
  }, qe = e => [ ...e.querySelectorAll(".select2-drop-active, .select2-container--open .select2-dropdown") ].find(ve) || (() => {
    const t = [ ...e.querySelectorAll("input.select2-input, input.select2-search__field") ].find(e => ve(e) && !e.classList.contains("select2-offscreen") && !e.classList.contains("select2-focusser") && !e.closest(".select2-container-multi, .select2-search-field"));
    return t ? t.closest(".select2-drop, .select2-dropdown") : null;
  })(), Ce = /^(buscando|searching|cargando|loading|no se encontr|no results|no matches|sin resultados|por favor|please|ingrese|introduzca|escriba)/, _e = (e, t) => {
    const o = e.ownerDocument.defaultView;
    e.focus(), Object.getOwnPropertyDescriptor(o.HTMLInputElement.prototype, "value").set.call(e, t), 
    e.dispatchEvent(new o.Event("input", {
      bubbles: !0
    })), [ "keydown", "keyup" ].forEach(a => e.dispatchEvent(new o.KeyboardEvent(a, {
      bubbles: !0,
      key: t.slice(-1) || "a"
    })));
    try {
      o.jQuery && o.jQuery(e).trigger("keyup-change");
    } catch (e) {}
  }, Te = async (e, t, o) => {
    const a = e.defaultView;
    let n = [];
    for (let o = 0; o < 28; o++) {
      await ge(250);
      const o = [ ...e.querySelectorAll('.select2-result-label, .select2-results__option, li.select2-result, .ui-menu-item, [role="option"], .autocomplete-suggestion, .tt-suggestion') ].filter(e => ve(e) && fe(e.textContent) && !Ce.test(fe(e.textContent)));
      n = o.map(e => W(e.textContent)).slice(0, 6);
      const i = o.find(e => fe(e.textContent) === t) || o.find(e => fe(e.textContent).startsWith(t)) || o.find(e => fe(e.textContent).includes(t)) || o.find(e => t.includes(fe(e.textContent)) && fe(e.textContent).length > 8);
      if (i) {
        const e = i.closest('li, [role="option"]') || i;
        return [ "mouseover", "mousemove", "mousedown", "mouseup", "click" ].forEach(t => e.dispatchEvent(new a.MouseEvent(t, {
          bubbles: !0,
          cancelable: !0,
          view: a,
          button: 0
        }))), await ge(350), W(i.textContent);
      }
    }
    return o.push(n.length ? "la lista mostró: " + n.join(" / ") : "la lista no mostró opciones"), 
    null;
  }, De = async (e, t, o) => {
    o = o || [];
    const a = fe(t), n = Se(e);
    if (n) {
      const i = n.ownerDocument, s = i.defaultView, r = n.id && n.id.startsWith("s2id_") ? i.getElementById(n.id.slice(5)) : e !== n ? e : n.nextElementSibling && /^(SELECT|INPUT)$/.test(n.nextElementSibling.tagName) ? n.nextElementSibling : n.previousElementSibling, l = t.split(/\s+/).filter(e => e.length > 2 && !/^st$/i.test(e)), c = [ ...new Set([ t, l.slice(0, 2).join(" "), l[0] || "" ]) ].filter(Boolean);
      for (const e of c) {
        let l = !1;
        try {
          s.jQuery && r && s.jQuery(r).data("select2") && (s.jQuery(r).select2("open"), l = !0);
        } catch (e) {}
        l || Ee(n.querySelector(".select2-choice, .select2-selection, .select2-choices, a") || n), 
        await ge(400);
        const c = [ ...i.querySelectorAll("input.select2-input, input.select2-search__field") ].find(e => ve(e) && !e.classList.contains("select2-offscreen") && !e.classList.contains("select2-focusser") && !e.closest(".select2-container-multi, .select2-search-field"));
        c ? _e(c, e) : o.push("no se abrió el buscador de la lista");
        const d = await Te(i, fe(t), o);
        if (d) {
          const e = n.querySelector(".select2-chosen, .select2-selection__rendered"), t = W(e ? e.textContent : d);
          if (!e || fe(t).includes(a) || a.includes(fe(t))) return t;
          o.push('quedó "' + t + '"');
        }
        try {
          s.jQuery && r && s.jQuery(r).data("select2") && s.jQuery(r).select2("close");
        } catch (e) {}
        if (!c) break;
      }
    }
    if ("SELECT" === e.tagName) {
      const a = await (async (e, t, o) => {
        const a = e.ownerDocument.defaultView, n = fe(t);
        let i = null;
        for (let t = 0; t < (o || 30) && !i; t++) {
          const t = [ ...e.options ].filter(e => fe(e.textContent));
          i = t.find(e => fe(e.textContent) === n) || t.find(e => fe(e.textContent).startsWith(n)) || t.find(e => fe(e.textContent).includes(n)), 
          i || await ge(250);
        }
        if (!i) return null;
        e.value = i.value;
        try {
          a.jQuery ? a.jQuery(e).val(i.value).trigger("change") : e.dispatchEvent(new a.Event("change", {
            bubbles: !0
          }));
        } catch (t) {
          e.dispatchEvent(new a.Event("change", {
            bubbles: !0
          }));
        }
        return i.textContent.trim();
      })(e, t, n ? 4 : 30);
      return a || (o.push("opciones: " + [ ...e.options ].map(e => W(e.textContent)).filter(Boolean).slice(0, 6).join(" / ")), 
      null);
    }
    if ("INPUT" === e.tagName && !n) {
      _e(e, t);
      const n = await Te(e.ownerDocument, a, o);
      return n || t + " (escrito; si sale una lista, elígelo)";
    }
    return null;
  }, je = async (e, t, o) => {
    const a = fe(t), n = a.split(" ").filter(e => e.length > 2), i = e => {
      const t = fe(e);
      return !!t && (t === a || t.includes(a) || t.length > 8 && a.includes(t) || n.length >= 2 && n.every(e => t.includes(e)));
    }, s = e => "<" + e.tagName.toLowerCase() + (e.id ? "#" + e.id : "") + (e.name ? " name=" + e.name : "") + ">", r = Se(e);
    if (!r) return o.push("el campo es " + s(e) + ", sin lista con buscador"), "INPUT" !== e.tagName || "hidden" === e.type ? null : (_e(e, t), 
    await Te(e.ownerDocument, a, o));
    const l = r.ownerDocument, c = l.defaultView, d = r.id && r.id.startsWith("s2id_") ? l.getElementById(r.id.slice(5)) : e !== r ? e : null, p = ((e, t) => {
      for (const o of [ "jQuery", "$j", "jq", "$" ]) try {
        const a = e[o];
        if (a && a.fn && a.fn.jquery && t && a(t).data("select2")) return a;
      } catch (e) {}
      return null;
    })(c, d), u = () => {
      const e = r.querySelector(".select2-chosen, .select2-selection__rendered");
      return W(e ? e.textContent : "");
    };
    if (i(u())) return u() + " (ya estaba puesto)";
    const m = () => qe(l), h = () => ((e, t, o) => {
      try {
        t && o && t(o).select2("close");
      } catch (e) {}
      const a = e.defaultView;
      for (let t = 0; t < 2 && qe(e); t++) {
        const o = qe(e).querySelector("input");
        try {
          if (0 === t && o) [ "keydown", "keyup" ].forEach(e => o.dispatchEvent(new a.KeyboardEvent(e, {
            bubbles: !0,
            cancelable: !0,
            key: "Escape",
            code: "Escape",
            keyCode: 27,
            which: 27
          }))); else {
            const t = e.getElementById("select2-drop-mask");
            t && Ee(t);
          }
        } catch (e) {}
      }
    })(l, p, d), f = t.split(/\s+/).filter(e => e.length > 2 && !/^st$/i.test(e)), g = [ ...new Set([ t, f.slice(0, 2).join(" ") ]) ].filter(Boolean);
    let b = [], v = 0;
    for (const e of g) {
      v++;
      let t = !1;
      try {
        p && (p(d).select2("open"), t = !0);
      } catch (e) {}
      t || m() || Ee(r.querySelector(".select2-choice, .select2-selection, a") || r), 
      await ge(450);
      const n = m();
      if (!n) {
        o.push("no se abrió la lista del solicitante"), h();
        break;
      }
      const s = [ ...n.querySelectorAll("input") ].find(e => ve(e) && !e.classList.contains("select2-offscreen"));
      if (!s) {
        o.push("no apareció el buscador"), h();
        break;
      }
      _e(s, e);
      try {
        p && p(d).select2("search", e);
      } catch (e) {}
      await ge(120), s.value !== e && o.push('el buscador no aceptó el texto (quedó "' + s.value + '")');
      let l = null, f = 0, g = "", y = 0;
      for (let e = 0; e < 24 && !l && f < 8 && y < 3; e++) {
        await ge(250), y = n.querySelector(".select2-no-results") && !n.querySelector(".select2-searching, .select2-active") ? y + 1 : 0;
        const e = [ ...n.querySelectorAll(".select2-result-label, .select2-results__option") ].filter(e => ve(e) && fe(e.textContent) && !Ce.test(fe(e.textContent)));
        b = e.map(e => W(e.textContent)).slice(0, 6), l = e.find(e => fe(e.textContent) === a) || e.find(e => i(e.textContent));
        const t = b.join("|");
        f = t && t === g ? f + 1 : 0, g = t;
      }
      if (l) {
        const e = l.closest("li") || l;
        if ([ "mouseover", "mousemove", "mousedown", "mouseup", "click" ].forEach(t => e.dispatchEvent(new c.MouseEvent(t, {
          bubbles: !0,
          cancelable: !0,
          view: c,
          button: 0
        }))), await ge(350), !i(u()) && p) try {
          const t = p(e).data("select2-data");
          t && (p(d).select2("data", t, !0), p(d).select2("close"), await ge(200));
        } catch (e) {}
        const t = u();
        if (!t || i(t)) return t || W(l.textContent);
        o.push('se eligió de la lista pero quedó "' + t + '"');
      }
      h(), await ge(200);
    }
    return o.push("campo " + (d ? s(d) : "sin id") + (p ? ", con API de select2" : ", sin API de select2") + " · " + v + " intento(s)"), 
    o.push(b.length ? "la lista mostró: " + b.join(" / ") : "la lista no mostró opciones"), 
    null;
  }, Ae = () => {
    const e = be();
    let t = Le(e);
    for (const o of e) try {
      t += "|" + o.defaultView.location.href;
    } catch (e) {}
    return t;
  };
  function Le(e) {
    for (const t of e) try {
      const e = t.defaultView.location, o = new URLSearchParams(e.search).get("woID") || ((e.pathname + e.hash).match(/\/requests?\/(\d{4,9})\b/) || [])[1];
      if (o) return o;
    } catch (e) {}
    const t = (document.title + " " + location.href).match(/(?:woID=|#)\s*(\d{6,8})/);
    return t ? t[1] : "";
  }
  let Me = null, Ne = 0, Pe = "", Re = 0;
  const ze = e => {
    const t = Ae(), o = Date.now();
    t !== Pe && (Re = o);
    if (Me && t === Pe && o - Ne < (e ? o - Re < 6e3 ? 500 : 2500 : 3e3)) return Me;
    const a = {
      sdp: "",
      tsj: "",
      t1: "",
      t2: "",
      t3: ""
    };
    try {
      const t = be();
      a.sdp = Le(t);
      const o = e => {
        const t = Se(e), o = t && t.querySelector(".select2-chosen, .select2-selection__rendered");
        return W(o ? o.textContent : "SELECT" === e.tagName && e.selectedOptions[0] ? e.selectedOptions[0].textContent : "");
      }, n = e => e && ve(e) ? e : null, i = n(ke([ 'input[name="udf_long_5708"]', 'input[data-field="WorkOrder_Fields_UDF_LONG4"]' ], e ? null : /^tsj$/, "input")), s = [ [ [ 'select[name="category"]', "#s2id_category" ], /^tipificacion 1$|^categoria$/, "Tipificacion 1" ], [ [ 'select[name="subcategory"]', "#s2id_subcategory" ], /^tipificacion 2$|^subcategoria$/, "Tipificacion 2" ], [ [ 'select[name="item"]', "#s2id_item" ], /^tipificacion 3$|^elemento$/, "Tipificacion 3" ] ].map(([t, o]) => n(ke(t, e ? null : o, "select, .select2-container")));
      let r = [ i ? W(i.value) : "", ...s.map(e => e ? o(e) : "") ];
      if (!i && !s.some(Boolean)) {
        const e = Gt();
        r = [ "TSJ", "Tipificacion 1", "Tipificacion 2", "Tipificacion 3" ].map(t => {
          const o = Qt(e, [ t ]);
          return o ? W(Wt(o)) : "";
        });
      }
      r = r.map(e => $t(e) ? "" : e), a.tsj = ce(r[0]), a.t1 = r[1], a.t2 = r[2], a.t3 = r[3];
    } catch (e) {}
    return Me = a, Ne = o, Pe = t, a;
  }, Ie = async (e, t) => {
    const o = [], a = (e, t) => o.push("✓ " + e + (t ? " — " + t : "")), n = (e, t) => o.push("✗ " + e + " — " + t);
    if (t && t.some(e => W(e))) {
      const e = [ [ "Tipificación 1", [ 'select[name="category"]', "#s2id_category" ], /^tipificacion 1$|^categoria$/ ], [ "Tipificación 2", [ 'select[name="subcategory"]', "#s2id_subcategory" ], /^tipificacion 2$|^subcategoria$/ ], [ "Tipificación 3", [ 'select[name="item"]', "#s2id_item" ], /^tipificacion 3$|^elemento$/ ] ];
      for (let o = 0; o < 3; o++) {
        if (!W(t[o])) continue;
        const i = ke(e[o][1], e[o][2], "select, .select2-container");
        if (!i) {
          n(e[o][0], "no encontré la lista");
          continue;
        }
        const s = [], r = await De(i, t[o], s);
        r ? a(e[o][0], r) : n(e[o][0], 'no pude elegir "' + W(t[o]) + '"' + (s.length ? " · " + s.join(" · ") : "")), 
        await ge(900);
      }
    }
    if (W(e.sol)) {
      const t = ke([ 'select[name="requester"]', 'input[name="requester"]', 'input[name="requesterName"]', "#requesterName", "#s2id_requester" ], /^solicitante$/, "input:not([type=hidden]), select, .select2-container");
      if (t) {
        const o = [], i = await je(t, e.sol, o);
        i ? a("Solicitante", i) : n("Solicitante", 'no pude elegir "' + W(e.sol) + '"' + (o.length ? " · " + o.join(" · ") : "") + "; elígelo a mano");
      } else n("Solicitante", "no encontré el campo en esta pantalla");
    }
    const i = [ [ "Resumen del caso", "res", [ 'textarea[name="udf_mline_6903"]' ], /^resumen del caso$/ ], [ "Comentario de cierre", "com", [ 'textarea[name="udf_mline_6904"]' ], /^comentario de cierre/ ] ];
    for (const [t, o, s, r] of i) {
      if (!W(e[o])) continue;
      const i = ke(s, r);
      i ? (we(i, e[o]), a(t)) : n(t, "no encontré el campo en esta pantalla");
    }
    const s = ke([ 'input[name="subject"]', 'input[name="title"]' ], /^titulo( de la solicitud)?$|^asunto$/, "input");
    if (s && !W(s.value) && W(e.res) && (we(s, e.res), a("Título", "se puso el resumen")), 
    W(e.des)) {
      const t = (e => {
        let t = null;
        for (const e of be()) if (e !== document && ("on" === e.designMode || e.body && e.body.isContentEditable) && e.defaultView.frameElement && ve(e.defaultView.frameElement)) {
          const o = e.defaultView.frameElement, a = xe(ye(o));
          if (t && !/descripci/.test(a) || (t = {
            doc: e,
            el: e.body
          }), /descripci/.test(a)) break;
        }
        if (!t) for (const e of be()) {
          const o = [ ...e.querySelectorAll('[contenteditable="true"]') ].filter(e => ve(e) && !(e.parentElement && e.parentElement.closest('[contenteditable="true"]'))).find(e => /descripci/.test(xe(ye(e)))) || null;
          if (o) {
            t = {
              doc: e,
              el: o
            };
            break;
          }
        }
        const o = ke([ 'textarea[name="description"]', "textarea#HTMLDesc", 'textarea[name="HTMLDesc"]' ], null);
        if (!t) {
          const t = ke([ 'textarea[name="description"]' ], /^descripcion$/, "textarea");
          return t && ve(t) ? (we(t, e), "cuadro de texto") : o ? (we(o, e), "campo oculto (revisa que se vea)") : null;
        }
        const {doc: a, el: n} = t;
        n.focus();
        let i = !1;
        try {
          a.execCommand("selectAll", !1, null), i = a.execCommand("insertText", !1, e);
        } catch (e) {}
        if ((!i || fe(n.textContent).length < .8 * fe(e).length) && rt(n, ...e.split("\n").map(e => {
          const t = a.createElement("div");
          return e ? t.textContent = e : t.appendChild(a.createElement("br")), t;
        })), n.dispatchEvent(new a.defaultView.Event("input", {
          bubbles: !0
        })), o) try {
          Object.getOwnPropertyDescriptor(o.ownerDocument.defaultView.HTMLTextAreaElement.prototype, "value").set.call(o, e);
        } catch (e) {}
        return "editor";
      })(e.des);
      t ? a("Descripción", t) : n("Descripción", "no encontré el editor");
    }
    return o;
  }, Be = "abre el ticket en Editar (o Nueva solicitud) y vuelve a tocar", Oe = (e, t, o, a, n) => {
    const i = ke(o, a, "input:not([type=hidden]), textarea");
    if (i && ve(i)) {
      we(i, n);
      try {
        i.dispatchEvent(new i.ownerDocument.defaultView.Event("blur", {
          bubbles: !0
        }));
      } catch (e) {}
      e.push("✓ " + t + " — " + n);
    } else e.push("✗ " + t + " — no encontré el campo; " + Be);
  }, $e = async (e, t, o, a, n) => {
    const i = ke(o, a, "select, .select2-container");
    if (!i || !ve(i)) return void e.push("✗ " + t + " — no encontré la lista; " + Be);
    const s = [], r = await De(i, n, s);
    e.push(r ? "✓ " + t + " — " + r : "✗ " + t + ' — no pude elegir "' + n + '"' + (s.length ? " · " + s.join(" · ") : "") + "; elígelo a mano"), 
    await ge(500);
  }, He = e => String(e).padStart(2, "0"), Ue = (e, t, o, a) => {
    const n = e.ownerDocument.defaultView, i = "ArrowUp" === t ? 38 : "ArrowDown" === t ? 40 : "Tab" === t ? 9 : 13;
    if (e.focus(), null != o) try {
      e.setSelectionRange(o, a);
    } catch (e) {}
    [ "keydown", "keyup" ].forEach(o => e.dispatchEvent(new n.KeyboardEvent(o, {
      bubbles: !0,
      cancelable: !0,
      key: t,
      code: t,
      keyCode: i,
      which: i
    })));
  }, Ve = e => {
    const t = (e.value || "").toUpperCase().match(/(\d{1,2}):(\d{2})(?:\s*([AP])\.?M)?/);
    if (!t) return null;
    const o = +t[1], a = +t[2], n = t[3] || "";
    return {
      H: n ? o % 12 + ("P" === n ? 12 : 0) : o,
      I: a,
      h12: o,
      ap: n,
      hay12: !!n
    };
  }, Fe = async (e, t, o, a, n, i, s) => {
    const r = new Set;
    for (let l = 0; l < s; l++) {
      const s = Ve(e);
      if (!s) return "no-leido";
      const l = a(s);
      if (l === n) return "ok";
      if (r.has(e.value)) return "no-alcanza";
      r.add(e.value);
      const c = ((n - l) % i + i) % i, d = ((l - n) % i + i) % i, p = e.value;
      if (Ue(e, c <= d ? "ArrowUp" : "ArrowDown", t, o), await ge(45), e.value === p) return "sin-efecto";
    }
    const l = Ve(e);
    return l && a(l) === n ? "ok" : "fallo";
  }, Je = async (e, t, o) => {
    const a = () => {
      const a = Ve(e);
      return !!a && a.H === t && a.I === o;
    };
    if (a()) return "ok";
    const n = t % 12 == 0 ? 12 : t % 12, i = Ve(e);
    if (!i) return "no-leido";
    let s = await Fe(e, 0, 2, e => e.hay12 ? e.h12 : e.H, i.hay12 ? n : t, i.hay12 ? 12 : 24, 26);
    if ("sin-efecto" !== s && "no-leido" !== s) {
      s = await Fe(e, 3, 5, e => e.I, o, 60, 70);
      const n = Ve(e);
      if ("sin-efecto" !== s && n && n.hay12 && n.H !== t) {
        const t = e.value.toUpperCase().search(/\b(?:AM|PM)\b/);
        if (t >= 0 && (Ue(e, "ArrowUp", t, t + 2), await ge(150)), !a()) {
          const t = e.value.toUpperCase().search(/\b(?:AM|PM)\b/);
          t >= 0 && (Ue(e, "ArrowDown", t, t + 2), await ge(150));
        }
      }
    }
    if (a()) return "ok";
    try {
      we(e, i.hay12 ? He(n) + ":" + He(o) + " " + (t >= 12 ? "PM" : "AM") : He(t) + ":" + He(o)), 
      Ue(e, "Enter"), await ge(200), Ue(e, "Tab"), e.blur(), await ge(250);
    } catch (e) {}
    return a() ? "ok" : "sin-efecto" === s ? "el reloj no responde" : "no llegó a la hora";
  }, Ge = e => {
    let t = (e = W(e)).match(/^(\d{4})[\/-](\d{1,2})[\/-](\d{1,2})$/);
    const o = t ? [ +t[1], +t[2], +t[3] ] : (t = e.match(/^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/)) ? [ +t[3], +t[2], +t[1] ] : null;
    return o && o[1] >= 1 && o[1] <= 12 && o[2] >= 1 && o[2] <= 31 ? o : null;
  }, Qe = [ [ "id cupo", "ID de cupo" ], [ "id cita", "ID de cita" ], [ "cita administrativa", "Cita administrativa" ], [ "canal de atencion", "Canal de atención" ], [ "tipo de consulta", "Tipo de consulta" ], [ "clave medico", "Clave médica" ], [ "medico asignado", "Médico asignado" ], [ "especialidad", "Especialidad" ], [ "fecha cita", "Fecha de la cita" ], [ "h.inicio", "Hora de inicio" ], [ "h.fin", "Hora de finalización" ], [ "programa cronico", "Programa crónico" ], [ "hora ingreso paciente", "Hora de ingreso del paciente" ], [ "hora asignacion medico", "Hora de asignación del médico" ], [ "hora ingreso medico", "Hora de ingreso del médico" ] ], We = [ [ "estatus", "Estatus" ], [ "usuario modifica", "Usuario modifica" ], [ "hora modifica", "Hora modifica" ], [ "inicio cita", "Inicio cita" ], [ "inicio llamada", "Inicio llamada" ], [ "comentarios", "Comentarios" ] ], Xe = [ [ "nombre", "Nombre" ], [ "documento", "Documento" ], [ "telefono", "Teléfono" ] ], Ye = async (e, t) => {
    if (W(t.id) && Oe(e, "ID de la cita", [ 'input[name="udf_long_2402"]', 'input[data-field="WorkOrder_Fields_UDF_LONG5"]' ], /^id de la cita$/, W(t.id).replace(/\D/g, "")), 
    W(t.esp) && await $e(e, "Especialidad", [ 'select[name="udf_pick_3902"]', "#s2id_udf_pick_3902" ], /^especialidad$/, W(t.esp)), 
    W(t.fecha) || W(t.hora)) {
      const o = Ge(t.fecha), a = (e => {
        const t = W(e).toLowerCase().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*([ap])?\.?\s*m?\.?$/);
        if (!t) return null;
        let o = +t[1];
        const a = +t[2];
        if (t[3]) {
          if (o < 1 || o > 12) return null;
          o = o % 12 + ("p" === t[3] ? 12 : 0);
        }
        return o <= 23 && a <= 59 ? [ o, a ] : null;
      })(t.hora);
      o ? a ? await (async (e, t, o, a, n, i) => {
        const s = "Fecha y hora de la cita";
        try {
          let r = null;
          for (const e of be()) if (r = e.querySelector('[id$="udf_date_628_IN_Display"]'), 
          r) break;
          if (!r || !ve(r)) throw Error("no encontré el campo; " + Be);
          const l = r.ownerDocument, c = l.defaultView, d = r.id.replace(/_IN_Display$/, "") + "_IN_calendar_parent", p = {
            ene: 1,
            feb: 2,
            mar: 3,
            abr: 4,
            may: 5,
            jun: 6,
            jul: 7,
            ago: 8,
            sep: 9,
            set: 9,
            oct: 10,
            nov: 11,
            dic: 12
          }, u = async () => {
            const e = l.getElementById(d);
            if (!e || "true" !== e.getAttribute("aria-expanded") || !l.querySelector(".zdatetimepicker__monthnav")) {
              const e = r.parentElement && r.parentElement.querySelector(".input-group-addon");
              if (!e) throw Error("no encontré el botón del calendario");
              e.click();
            }
            for (let e = 0; e < 25 && !l.querySelector(".zdatetimepicker__monthnav"); e++) await ge(100);
            if (!l.querySelector(".zdatetimepicker__monthnav")) throw Error("no se abrió el calendario");
          }, m = async () => {
            for (let e = 0; e < 130; e++) {
              const e = l.querySelector(".zdatetimepicker__monthnav"), a = l.querySelector(".zdatetimepicker__yearnav");
              if (!e || !a) return;
              const n = p[fe(e.textContent).replace(/[^a-z]/g, "").slice(0, 3)], i = parseInt(a.textContent, 10);
              if (!n || isNaN(i)) throw Error('no entendí el mes del calendario ("' + W(e.textContent) + " " + W(a.textContent) + '")');
              const s = 12 * (t - i) + o - n;
              if (!s) return;
              const r = l.getElementById(d + (s > 0 ? "-right-month-0" : "-left-month-0"));
              if (!r) throw Error("no encontré la flecha del calendario");
              r.click(), await ge(180);
            }
          }, h = () => {
            const e = l.getElementById(d + "-timeinput");
            return e && e.querySelector("input.zinputfield__textbox");
          }, f = () => {
            let e = [ ...l.querySelectorAll("td.zdatetimepicker__date[role=gridcell]") ].filter(e => parseInt(W(e.textContent), 10) === a);
            const t = e.filter(e => !/prev|next|other|outside|disabled|--off/i.test(e.className));
            if (t.length ? e = t : a >= 15 && (e = [ e[e.length - 1] ]), !e[0]) throw Error("no encontré el día " + a + " en el calendario");
            Ee(e[0].querySelector(".zdatetimepicker__text") || e[0]);
          }, g = () => !!l.querySelector(".zdatetimepicker__monthnav") && !!h(), b = async () => {
            let e = l.querySelector(".OKButton-zdatetimepicker");
            if (!e) {
              const t = [ ...l.querySelectorAll(".zbutton__text") ].find(e => "Aceptar" === W(e.textContent));
              e = t && t.closest("button");
            }
            e && ve(e) && (e.click(), await ge(400));
          }, v = () => {
            const e = W(r.value).toUpperCase().match(/(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})(?:\D+(\d{1,2}):(\d{2})(?:\s*([AP])\.?M)?)?/);
            if (!e) return null;
            const t = null == e[4] ? null : e[6] ? +e[4] % 12 + ("P" === e[6] ? 12 : 0) : +e[4];
            return {
              Y: +e[3],
              M: +e[2],
              G: +e[1],
              H: t,
              I: null == e[5] ? null : +e[5]
            };
          }, y = () => {
            const e = v();
            return !!e && e.Y === t && e.M === o && e.G === a && e.H === n && e.I === i;
          };
          let x = "";
          for (let e = 0; e < 2 && !y(); e++) {
            await u(), await m();
            const e = h();
            if (e && (x = await Je(e, n, i)), f(), await ge(350), g()) {
              const e = h();
              e && (x = await Je(e, n, i), [ "input", "change" ].forEach(t => e.dispatchEvent(new c.Event(t, {
                bubbles: !0
              }))), Ue(e, "Tab"), e.blur(), await ge(600)), await b();
            }
            await ge(300);
          }
          if (y()) return void e.push("✓ " + s + " — " + W(r.value));
          const k = He(a) + "/" + He(o) + "/" + t + " " + He(n % 12 == 0 ? 12 : n % 12) + ":" + He(i) + " " + (n >= 12 ? "PM" : "AM"), w = r.readOnly;
          r.readOnly = !1, we(r, k), Ue(r, "Tab"), r.blur(), r.readOnly = w, await ge(300);
          const E = ke([ 'input[name="udf_date_628"]', 'input[id="udf_date_628"]' ], null);
          if (E) try {
            we(E, String(new Date(t, o - 1, a, n, i, 0).getTime()));
          } catch (e) {}
          e.push(y() ? "✗ " + s + " — quedó " + W(r.value) + ", pero escrita a mano porque el reloj del calendario no respondió" + (x ? " (" + x + ")" : "") + ": REVÍSALA antes de guardar" : "✗ " + s + " — no pude dejar la hora en " + He(n) + ":" + He(i) + (x ? " (" + x + ")" : "") + "; ponla a mano");
        } catch (t) {
          e.push("✗ " + s + " — " + t.message);
        }
      })(e, o[0], o[1], o[2], a[0], a[1]) : e.push('✗ Fecha y hora de la cita — la hora "' + W(t.hora) + '" no es válida (usa 14:30)') : e.push('✗ Fecha y hora de la cita — la fecha "' + W(t.fecha) + '" no es válida (usa aaaa/mm/dd)');
    }
    t.queja && "No tocar" !== t.queja && await $e(e, "Queja Aplica", [ 'select[name="udf_pick_3003"]', "#s2id_udf_pick_3003" ], /^queja aplica$/, t.queja);
  }, Ke = (e, t) => {
    const o = ke(e, t, "select, .select2-container");
    if (!o) return [];
    const a = "SELECT" === o.tagName ? o : o.id && o.id.startsWith("s2id_") ? o.ownerDocument.getElementById(o.id.slice(5)) : null;
    return a && a.options ? [ ...a.options ].map(e => W(e.textContent)).filter(e => e && !/^(sin especificar|seleccionar|--)/i.test(e)) : [];
  }, Ze = document.body.classList.contains("dark"), et = document.createElement("iframe");
  et.id = e;
  const tt = Math.random().toString(36).slice(2);
  window.__n1kitId = tt;
  let ot = !1;
  i.min = !(!f || !f.activo);
  const at = () => {
    const e = !!i.min, t = e ? f && f.activo ? 300 : 230 : 380;
    let o = "top:70px;right:20px;";
    if (i.pos) {
      o = "left:" + Math.max(0, Math.min(i.pos.x, innerWidth - t)) + "px;top:" + Math.max(0, Math.min(i.pos.y, innerHeight - 48)) + "px;";
    }
    et.style.cssText = "position:fixed;z-index:2147483647;width:" + t + "px;height:" + (e ? "46px" : "min(640px,calc(100vh - 100px))") + ";border:1px solid rgba(0,0,0,.18);border-radius:12px;box-shadow:0 12px 32px rgba(0,0,0,.28);background:" + (Ze ? "#111b21" : "#fff") + ";" + o;
  };
  let nt, it;
  at(), addEventListener("resize", () => {
    et.isConnected && at();
  }), document.body.appendChild(et);
  const st = "*{box-sizing:border-box;font-family:\"Segoe UI\",system-ui,-apple-system,Helvetica,Arial,sans-serif}\nhtml,body{margin:0;height:100%}\n:root{--bg:#fff;--fg:#111b21;--mut:#667781;--bd:#e1e5e8;--in:#f5f6f6;--hov:#eef1f2;--ac:#00a884;--warn:#b25000}\n:root.dark{--bg:#111b21;--fg:#e9edef;--mut:#8696a0;--bd:#2a3942;--in:#202c33;--hov:#2a3942;--warn:#f7b267}\nbody{background:var(--bg);color:var(--fg);font-size:13px;display:flex;flex-direction:column}\nheader{display:flex;align-items:center;gap:4px;padding:10px 10px 10px 12px;border-bottom:1px solid var(--bd);cursor:move;user-select:none;touch-action:none}\nheader b{flex:1;font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\nbody.min header{border-bottom:0;padding:9px 8px 9px 12px}\nbody.min header b{cursor:pointer}\nbody.min main,body.min .foot,body.min .toast{display:none!important}\n.ib{border:0;background:transparent;color:var(--mut);font-size:15px;cursor:pointer;padding:4px 7px;border-radius:6px;line-height:1}\n.ib:hover{background:var(--hov);color:var(--fg)}\nmain{flex:1;overflow:auto;padding:12px}\n.hint{font-size:11.5px;color:var(--mut);margin:0 0 10px}\n.grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}\n.act{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:10px;border:1px solid var(--bd);border-radius:10px;background:var(--in);color:var(--fg);cursor:pointer;text-align:left;font-size:12.5px;font-weight:600;min-height:62px}\n.act:hover{border-color:var(--ac)}\n.act span{font-size:17px}\n.act.wide{grid-column:1/-1;flex-direction:row;align-items:center;min-height:0;gap:8px;border-color:var(--ac)}\n.g3{grid-template-columns:1fr 1fr;margin-top:10px}\n.act.sm{min-height:0;padding:9px 10px;font-size:12.5px}\n.outs{border-top:1px solid var(--bd);margin-top:14px;padding-top:12px}\n.oh{display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:4px}\n.oh .l{margin:0}\n.cp{border:1px solid var(--ac);background:transparent;color:var(--ac);border-radius:6px;padding:3px 10px;font-size:11.5px;font-weight:600;cursor:pointer}\n.cp:hover{background:var(--ac);color:#fff}\n.ot{min-height:38px;font-size:12.5px;line-height:1.4}\n.ot.big{min-height:150px}\n.sdpbox{display:flex;flex-direction:column;gap:6px;margin-top:4px}\n.sdpbox .hint{margin:0}\n.log{font-size:12px;display:flex;flex-direction:column;gap:3px}\n.log .ok{color:var(--ac)}\n.log .bad{color:var(--warn)}\nmain>.log:not(:empty){margin-bottom:10px}\n.b:disabled{opacity:.6;cursor:wait}\n.tabs{display:flex;gap:4px;margin-bottom:10px;border-bottom:1px solid var(--bd)}\n.tab{flex:1;border:0;background:transparent;color:var(--mut);padding:7px 4px 8px;font-weight:600;font-size:12.5px;cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px}\n.tab.on{color:var(--fg);border-bottom-color:var(--ac)}\n.empty{border:1px dashed var(--bd);border-radius:10px;padding:18px 14px;text-align:center;color:var(--mut)}\n.empty b{color:var(--fg)}\n.empty p{margin:6px 0 0;font-size:12.5px}\n.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#e5484d;margin-left:6px;vertical-align:middle;animation:pul 1.4s infinite}\n@keyframes pul{50%{opacity:.35}}\n.rec{display:flex;flex-direction:column;gap:2px;padding:10px;border:1px solid var(--bd);border-radius:10px;background:var(--in);margin-bottom:8px;font-size:12.5px}\n.rec .on{color:#e5484d}\n.rec span{color:var(--mut)}\n.warnt{color:var(--warn)!important}\n.recacc{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}\n.ayuda{border:1px solid var(--bd);border-radius:10px;padding:8px 10px;margin-bottom:10px;font-size:12.5px}\n.ayuda summary{cursor:pointer;font-weight:600}\n.ayuda ol{margin:8px 0;padding-left:18px;display:flex;flex-direction:column;gap:3px}\n.ayuda input[type=file]{font-size:11.5px;width:100%;margin-bottom:4px}\n.ayuda textarea{min-height:44px;font-size:11.5px}\n.ayuda li.sub{list-style:none;margin-left:-4px;color:var(--mut)}\n.ayuda .b{width:100%;margin-top:6px}\n.sec{display:flex;flex-direction:column;gap:6px;margin-bottom:10px}\n.sec .l{margin:0}\n.stop{color:#e5484d!important;font-size:13px}\n.hall{margin:4px 0 10px;padding-left:18px;display:flex;flex-direction:column;gap:5px;font-size:12.5px}\n.hall li.ok{color:var(--ac)}\nbody.min header b{font-variant-numeric:tabular-nums}\n.last{margin-top:12px;font-size:12px;color:var(--mut);white-space:pre-wrap}\n.last:not(:empty)::before{content:'Último: ';font-weight:600}\n.q{display:flex;flex-direction:column;gap:6px}\n.q .act{min-height:0;font-weight:500}\n.f{margin-bottom:10px}\n.l{display:block;font-size:11.5px;color:var(--mut);margin-bottom:4px;font-weight:600}\ninput[type=text],select,textarea{width:100%;padding:7px 9px;border:1px solid var(--bd);border-radius:8px;background:var(--in);color:var(--fg);font-size:13px;outline:none}\ninput:focus,select:focus,textarea:focus{border-color:var(--ac)}\ntextarea{resize:vertical;min-height:52px}\n.row{display:flex;gap:6px;margin-bottom:6px}\n.row input{flex:1;min-width:0}\n.chk{display:flex;align-items:center;gap:6px;font-size:12.5px;cursor:pointer}\n.chks{display:flex;flex-wrap:wrap;gap:6px}\n.pill{display:flex;align-items:center;gap:4px;padding:4px 9px;border:1px solid var(--bd);border-radius:999px;font-size:12px;cursor:pointer}\n.add{border:1px dashed var(--bd);background:transparent;color:var(--ac);border-radius:8px;padding:6px;width:100%;cursor:pointer;font-weight:600}\n.foot{border-top:1px solid var(--bd);padding:10px 12px;display:flex;flex-direction:column;gap:7px}\n.pv{min-height:96px;max-height:170px;font-size:12.5px;line-height:1.4}\n.warn{color:var(--warn);font-size:11.5px}\n.warn:empty{display:none}\n.btns{display:flex;gap:6px}\n.b{flex:1;border:1px solid var(--bd);background:var(--in);color:var(--fg);padding:8px 6px;border-radius:8px;cursor:pointer;font-weight:600;font-size:12.5px}\n.b:hover{border-color:var(--ac)}\n.b.p{background:var(--ac);border-color:var(--ac);color:#fff;flex:1.7}\n.toast{position:fixed;left:50%;top:52px;transform:translateX(-50%);background:#111b21;color:#fff;padding:6px 12px;border-radius:999px;font-size:12px;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}\n:root.dark .toast{background:#e9edef;color:#111b21}\n.toast.on{opacity:1}\n.card{border:1px solid var(--bd);border-radius:10px;padding:10px 10px 4px;margin-bottom:10px}\n.card h4{margin:0 0 8px;font-size:12.5px;display:flex;align-items:center;justify-content:space-between;gap:6px}\n.card .f{margin-bottom:8px}\n.r2{display:flex;gap:6px}.r2>*{flex:1;min-width:0}\n.card .b{width:100%;margin-bottom:6px}\n.aviso{border:1px solid var(--warn);border-radius:10px;padding:10px;margin-bottom:10px;font-size:12.5px}\n.aviso b{color:var(--warn)}\n.aviso p{margin:4px 0 0;color:var(--mut)}\n.bus{margin-bottom:8px}\n.rec.tk{gap:6px}\n.rec.tk b{font-size:13.5px}\n.chips{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px}\n.chip{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--ac);background:transparent;color:var(--fg);border-radius:999px;padding:5px 10px;font-size:12px;font-weight:600;cursor:pointer}\n.chip:hover{background:var(--ac);color:#fff}\n.chip i{font-style:normal;color:var(--warn);padding-left:2px}\n.lk{border:0;background:transparent;color:var(--ac);font-size:11.5px;font-weight:600;cursor:pointer;padding:2px 0;text-align:left}\n.mini{font-size:11.5px;color:var(--mut)}", rt = (e, ...t) => e.replaceChildren(...t.flat(2).filter(e => null != e && !1 !== e)), lt = (e, t, ...o) => {
    const a = nt.createElement(e);
    if (t) for (const e in t) {
      const o = t[e];
      if ("on" === e) for (const e in o) a.addEventListener(e, o[e]); else "cls" === e ? a.className = o : e in a ? a[e] = o : a.setAttribute(e, o);
    }
    return o.flat(2).forEach(e => {
      null != e && !1 !== e && a.append(e.nodeType ? e : nt.createTextNode(String(e)));
    }), a;
  }, ct = (e, t, o) => {
    const a = setInterval(() => {
      if (!ot && window.__n1kitId === tt && e.isConnected && e.ownerDocument === nt) try {
        t();
      } catch (e) {} else clearInterval(a);
    }, o || 800);
    return a;
  };
  let dt, pt, ut, mt, ht;
  const ft = e => {
    mt.textContent = e, mt.classList.add("on"), clearTimeout(ht), ht = setTimeout(() => mt.classList.remove("on"), 2200);
  }, gt = async (e, t) => {
    if (!(e = e.trim())) return;
    const o = [];
    1 & t && o.push(await (async e => {
      try {
        return await navigator.clipboard.writeText(e), !0;
      } catch (t) {
        const o = document.createElement("textarea");
        o.value = e, o.style.position = "fixed", o.style.opacity = "0", document.body.appendChild(o), 
        o.select();
        let a = !1;
        try {
          a = document.execCommand("copy");
        } catch (e) {}
        return o.remove(), a;
      }
    })(e) ? "Copiado" : "No se pudo copiar"), 2 & t && o.push(await (e => new Promise(t => {
      const o = he();
      if (!o) return t(!1);
      o.focus();
      const a = o.textContent;
      try {
        const t = new DataTransfer;
        t.setData("text/plain", e), o.dispatchEvent(new ClipboardEvent("paste", {
          clipboardData: t,
          bubbles: !0,
          cancelable: !0
        }));
      } catch (e) {}
      setTimeout(() => {
        if (o.textContent === a) {
          o.focus();
          try {
            document.execCommand("insertText", !1, e);
          } catch (e) {}
        }
        t(!0);
      }, 150);
    }))(e) ? "Escrito en el chat" : "Abre un chat para escribir"), ft(o.join(" · "));
  };
  let bt = "Atajos N1", vt = !1, yt = !1;
  const xt = () => {
    i.min = !i.min, s(), nt.body.classList.toggle("min", i.min), at(), wt(bt, vt);
  }, kt = () => {
    const e = f && f.ev || [], t = e.filter(j);
    return {
      rq: t.length,
      mal: t.filter(A).length + e.filter(e => "error" === e.tipo || "console" === e.tipo && "error" === e.nivel).length
    };
  }, wt = (e, t) => {
    bt = e, vt = t;
    const o = i.min && f && f.activo, a = o ? kt() : null;
    rt(dt, t && !i.min ? lt("button", {
      cls: "ib",
      title: "Volver",
      on: {
        click: Nt
      }
    }, "←") : null, lt("b", {
      title: i.min ? "Mostrar el panel" : "Arrastra para mover",
      on: {
        click: () => {
          i.min && !yt && xt();
        }
      }
    }, o ? lt("i", {
      cls: "dot"
    }) : null, o ? " " + q(Date.now() - f.inicio).slice(0, 5) + " · " + a.rq + " req · " + a.mal + " ⚠" : i.min ? "⚡ Atajos N1" : e, !o && f && f.activo ? lt("i", {
      cls: "dot",
      title: "Grabando red y consola"
    }) : null), o ? lt("button", {
      cls: "ib stop",
      title: "Terminar y descargar el diagnóstico",
      on: {
        click: St
      }
    }, "■") : null, lt("button", {
      cls: "ib",
      title: i.min ? "Mostrar" : "Ocultar (sin cerrar)",
      on: {
        click: xt
      }
    }, i.min ? "▢" : "–"), lt("button", {
      cls: "ib",
      title: "Cerrar",
      on: {
        click: () => (ot = !0, window.__n1kitId = null, void et.remove())
      }
    }, "✕"));
  }, Et = () => {
    f && f.activo || w(i.filtroRed || ""), i.min ? wt(bt, vt) : xt(), ft("Diagnosticando");
  };
  function St() {
    if (!f) return;
    E();
    const e = L(f);
    M("diagnostico-" + (f.host || "pagina").replace(/[^\w.-]/g, "_") + "-" + N() + ".md", e), 
    i.min && (i.min = !1, s(), nt.body.classList.remove("min"), at()), function(e) {
      wt("Diagnóstico", 1), ut.style.display = "none";
      const t = kt(), o = (e.split("## Análisis automático")[1] || "").split("\n## ")[0], a = o.split("\n").filter(e => e.startsWith("- ")).map(e => e.slice(2).replace(/\*\*/g, "").replace(/`/g, ""));
      rt(pt, lt("div", {
        cls: "rec"
      }, lt("b", null, "✓ Diagnóstico descargado (.md)"), lt("span", null, t.rq + " solicitudes · " + q((f.fin || Date.now()) - f.inicio) + " de grabación")), lt("label", {
        cls: "l"
      }, "Lo que encontró"), lt("ul", {
        cls: "hall"
      }, a.map(e => lt("li", {
        cls: /^No se encontraron/.test(e) ? "ok" : ""
      }, e))), lt("div", {
        cls: "btns"
      }, lt("button", {
        cls: "b",
        on: {
          click: () => {
            M("diagnostico-" + (f.host || "pagina").replace(/[^\w.-]/g, "_") + "-" + N() + ".md", e), 
            ft("Descargado");
          }
        }
      }, "Descargar otra vez"), lt("button", {
        cls: "b p",
        on: {
          click: () => {
            S(), Et();
          }
        }
      }, "Nuevo diagnóstico")), lt("p", {
        cls: "hint"
      }, "El .md trae el detalle de cada solicitud (headers, payload y respuesta), los endpoints por pantalla y la consola.")), 
      pt.scrollTop = 0;
    }(e);
  }
  const qt = setInterval(() => {
    window.__n1kitId === tt ? et.isConnected && dt && i.min && f && f.activo && wt(bt, vt) : clearInterval(qt);
  }, 1e3), Ct = e => {
    if (0 !== e.button || e.target.closest("button")) return;
    e.preventDefault();
    const t = et.getBoundingClientRect(), o = e.screenX, a = e.screenY;
    yt = !1;
    const n = e => {
      Math.abs(e.screenX - o) + Math.abs(e.screenY - a) > 4 && (yt = !0), yt && (i.pos = {
        x: t.left + e.screenX - o,
        y: t.top + e.screenY - a
      }, at());
    }, r = () => {
      [ it, window ].forEach(e => {
        e.removeEventListener("pointermove", n), e.removeEventListener("pointerup", r);
      }), yt && s(), setTimeout(() => {
        yt = !1;
      }, 0);
    };
    [ it, window ].forEach(e => {
      e.addEventListener("pointermove", n), e.addEventListener("pointerup", r);
    });
    try {
      dt.setPointerCapture(e.pointerId);
    } catch (e) {}
  }, _t = [ {
    n: "Diagnóstico rápido",
    ic: "⚡",
    wide: 1,
    norest: 1,
    view: () => Et()
  }, {
    n: "Mapear campos de esta página",
    ic: "🗺️",
    wide: 1,
    view: () => function() {
      wt("Mapear campos", 1), ut.style.display = "none";
      const e = lt("input", {
        type: "checkbox"
      }), t = lt("div", {
        cls: "log"
      });
      rt(pt, lt("p", {
        cls: "hint"
      }, "Abre el formulario (ej. Nueva solicitud en SDP), elige la tipificación como siempre para que aparezcan todos sus campos y toca Mapear. Se descarga un .json con cada campo: etiqueta, nombre interno, tipo y opciones."), lt("label", {
        cls: "chk"
      }, e, "Incluir lo escrito en los campos (solo si no hay datos de pacientes)"), lt("button", {
        cls: "b p",
        on: {
          click: () => {
            try {
              const a = Pt(e.checked);
              M("campos-" + (location.hostname.split(".")[0] || "pagina") + "-" + (a.pagina.modo || "form") + "-" + N() + ".json", o(a, null, 2), "application/json"), 
              rt(t, lt("div", {
                cls: "ok"
              }, "✓ " + a.campos.length + " campos (" + a.campos.filter(e => e.etiqueta).length + " con etiqueta), " + a.editores.length + " editores y " + a.botones.length + " botones. Se descargó el .json.")), 
              ft("Campos mapeados");
            } catch (e) {
              rt(t, lt("div", {
                cls: "bad"
              }, "No se pudo mapear: " + e.message));
            }
          }
        }
      }, "Mapear y descargar .json"), t), pt.scrollTop = 0;
    }()
  }, {
    n: "Grabar red y consola (opciones)",
    ic: "🛰️",
    wide: 1,
    view: () => function() {
      wt("Grabar red y consola", 1), ut.style.display = "none";
      const e = lt("div", {
        cls: "rec"
      }), t = lt("div", {
        cls: "recacc"
      }), o = lt("div", {
        cls: "log"
      }), a = lt("div", {
        cls: "log"
      }), m = () => {
        const e = f && f.ev || [], t = e.filter(j);
        return {
          rq: t.length,
          mal: t.filter(A).length,
          cons: e.filter(e => "console" === e.tipo || "error" === e.tipo).length,
          ev: e.length
        };
      }, h = () => {
        const t = m();
        f && f.activo ? rt(e, ...[ lt("b", {
          cls: "on"
        }, "● Grabando · " + q(Date.now() - f.inicio)), lt("span", null, t.rq + " solicitudes · " + t.mal + " con error · " + t.cons + " de consola"), f.filtro ? lt("span", null, "Siguiendo solo: " + f.filtro) : null, lt("span", null, "Pantalla actual: " + v()), f.host !== location.host ? lt("span", {
          cls: "warnt"
        }, "Se inició en " + f.host + "; aquí solo se agrega lo de esta página.") : null ].filter(Boolean)) : f ? rt(e, lt("b", null, "Grabación detenida"), lt("span", null, t.ev + " eventos · " + t.rq + " solicitudes · " + t.mal + " con error")) : rt(e, lt("b", null, "Sin grabación"), lt("span", null, "Funciona en cualquier página: graba sus solicitudes (headers, payload y respuesta), WebSocket, consola y errores."));
      }, g = () => {
        M("red-" + (f && f.host || "pagina").replace(/[^\w.-]/g, "_") + "-" + N() + ".md", L(f)), 
        ft("Descargado .md");
      }, b = () => {
        if (h(), f && f.activo) {
          const e = lt("input", {
            type: "text",
            placeholder: "Ej. inicia traslado, entra llamada…"
          }), o = () => {
            var t;
            t = e.value, y({
              tipo: "nota",
              msg: c(t) || "Marca"
            }), e.value = "", ft("Paso marcado"), h();
          };
          e.addEventListener("keydown", e => {
            "Enter" === e.key && o();
          }), rt(t, lt("div", {
            cls: "row"
          }, e, lt("button", {
            cls: "cp",
            on: {
              click: o
            }
          }, "Marcar paso")), lt("button", {
            cls: "b p",
            on: {
              click: () => {
                E(), g(), b(), wt("Grabar red y consola", 1);
              }
            }
          }, "Detener y descargar .md"));
        } else if (f) rt(t, lt("div", {
          cls: "btns"
        }, lt("button", {
          cls: "b p",
          on: {
            click: g
          }
        }, "Descargar .md"), lt("button", {
          cls: "b",
          on: {
            click: () => {
              S(), b();
            }
          }
        }, "Nueva"), lt("button", {
          cls: "b",
          on: {
            click: () => {
              S(), b();
            }
          }
        }, "Borrar")), lt("p", {
          cls: "hint"
        }, "Nueva y Borrar descartan esta grabación; descárgala antes si la necesitas.")); else {
          const e = lt("input", {
            type: "text",
            value: i.filtroRed || "",
            placeholder: "Ej. /api/  o  api.misitio.com  (vacío = todo)"
          });
          rt(t, lt("div", {
            cls: "f"
          }, lt("label", {
            cls: "l"
          }, "Seguir solo URLs que contengan (opcional)"), e), lt("button", {
            cls: "b p",
            on: {
              click: () => {
                i.filtroRed = c(e.value), s(), w(e.value), b(), wt("Grabar red y consola", 1), ft("Grabando");
              }
            }
          }, "Iniciar grabación"));
        }
      };
      let x = !1;
      const k = lt("button", {
        cls: "b",
        on: {
          click: async () => {
            if (!x) return x = !0, k.textContent = "¿Seguro? Cerrará tu sesión. Toca otra vez", 
            void setTimeout(() => {
              x = !1, k.textContent = "Borrar cookies y datos de este sitio";
            }, 5e3);
            x = !1, k.textContent = "Borrar cookies y datos de este sitio";
            const e = await (async () => {
              const e = [];
              let t = [];
              try {
                t = document.cookie.split(";").map(e => e.split("=")[0].trim()).filter(Boolean);
              } catch (e) {}
              const o = location.hostname.split("."), a = [ "" ];
              for (let e = 0; e < o.length - 1; e++) a.push(o.slice(e).join("."), "." + o.slice(e).join("."));
              const i = [ ...new Set([ "/", location.pathname, location.pathname.replace(/\/[^/]*$/, "") || "/" ]) ];
              t.forEach(e => a.forEach(t => i.forEach(o => {
                document.cookie = e + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=" + o + (t ? "; domain=" + t : "");
              })));
              let s = 0;
              try {
                s = document.cookie.split(";").filter(e => e.trim()).length;
              } catch (e) {}
              e.push("Cookies: " + t.length + " borradas" + (s ? " (quedan " + s + ")" : ""));
              try {
                let t = 0;
                Object.keys(localStorage).forEach(e => {
                  e !== n && e !== r && (localStorage.removeItem(e), t++);
                }), e.push("Almacenamiento local: " + t + " datos");
              } catch (e) {}
              try {
                const t = sessionStorage.length;
                sessionStorage.clear(), e.push("Almacenamiento de sesión: " + t + " datos");
              } catch (e) {}
              try {
                if (indexedDB.databases) {
                  const t = await indexedDB.databases();
                  t.forEach(e => {
                    e.name && indexedDB.deleteDatabase(e.name);
                  }), e.push("Bases IndexedDB: " + t.length);
                }
              } catch (e) {}
              try {
                if (window.caches) {
                  const t = await caches.keys();
                  await Promise.all(t.map(e => caches.delete(e))), e.push("Caché: " + t.length);
                }
              } catch (e) {}
              return y({
                tipo: "nota",
                msg: "Se borraron cookies y datos del sitio desde Atajos N1"
              }), e;
            })();
            rt(o, ...e.map(e => lt("div", {
              cls: "ok"
            }, "✓ " + e)), lt("div", {
              cls: "bad"
            }, "Las cookies protegidas (HttpOnly) no se pueden borrar desde aquí. Para dejarlo todo limpio: F12 → Application → Storage → Clear site data.")), 
            h();
          }
        }
      }, "Borrar cookies y datos de este sitio"), C = lt("input", {
        type: "file",
        accept: ".har,application/json"
      }), T = lt("input", {
        type: "file",
        accept: ".log,.txt,text/plain"
      }), D = lt("textarea", {
        placeholder: "O pega aquí el HAR (Copy all as HAR)",
        spellcheck: !1
      }), P = lt("textarea", {
        placeholder: "O pega aquí el texto de la consola",
        spellcheck: !1
      }), R = lt("input", {
        type: "checkbox",
        checked: !0
      }), z = lt("button", {
        cls: "b p",
        on: {
          click: async () => {
            const e = C.files && C.files[0], t = e ? await e.text() : D.value.trim();
            if (t) try {
              a.textContent = "Leyendo…";
              const o = ((e, t) => {
                const o = e && e.log;
                if (!o || !o.entries) throw new Error("El archivo no parece un HAR de DevTools");
                const a = [], n = {};
                (o.pages || []).forEach(e => {
                  n[e.id] = e.title || e.id, a.push({
                    tipo: "pagina",
                    accion: "activa",
                    url: e.title || e.id,
                    t0: Date.parse(e.startedDateTime)
                  });
                });
                const i = e => {
                  const t = n[e];
                  if (!t) return "";
                  try {
                    const e = new URL(t);
                    return e.pathname + e.hash;
                  } catch (e) {
                    return t;
                  }
                };
                return o.entries.forEach(e => {
                  const o = e._resourceType || "", n = e.response ? e.response.status : 0, s = /xhr|fetch|document|websocket|eventsource|preflight|other/i.test(o) || !o;
                  if (t && !s && !(n >= 400 || 0 === n)) return;
                  const r = Date.parse(e.startedDateTime), c = e.request || {}, m = e.response || {}, h = m.content && m.content.mimeType || "";
                  if (/websocket/i.test(o) && e._webSocketMessages) return a.push({
                    tipo: "ws",
                    dir: "abre",
                    url: u(c.url),
                    t0: r
                  }), void e._webSocketMessages.slice(0, 400).forEach(e => a.push({
                    tipo: "ws",
                    dir: "send" === e.type ? "envía" : "recibe",
                    url: u(c.url),
                    data: d(p(e.data), 800),
                    t0: Math.round(1e3 * e.time)
                  }));
                  const f = {};
                  (c.headers || []).forEach(e => {
                    /^:/.test(e.name) || (f[e.name] = l.test(e.name) ? "***" : d(e.value, 200));
                  });
                  const g = {};
                  (m.headers || []).forEach(e => {
                    /^:/.test(e.name) || (g[e.name] = l.test(e.name) ? "***" : d(e.value, 200));
                  });
                  let b = m.content && m.content.text;
                  b && "base64" === m.content.encoding ? b = "(contenido en base64, " + b.length + " caracteres)" : b && !/json|text|xml|javascript|html/i.test(h) && (b = "(" + h + ")"), 
                  a.push({
                    tipo: "har",
                    method: c.method,
                    url: u(c.url),
                    ruta: i(e.pageref),
                    status: n,
                    ms: Math.round(e.time || 0),
                    t0: r,
                    type: h,
                    recurso: o,
                    reqHeaders: f,
                    resHeaders: g,
                    reqBody: c.postData ? d(p(c.postData.text || ""), 3e3) : "",
                    resBody: b ? d(p(b), 4e3) : "",
                    error: 0 === n ? e._error || e.response && e.response._error || "sin respuesta" : ""
                  });
                }), a;
              })(JSON.parse(t), R.checked), n = o.map(e => e.t0).filter(e => e > 0);
              let i = "";
              try {
                i = new URL((o.find(e => e.url && /^http/.test(e.url)) || {}).url).host;
              } catch (e) {}
              const s = T.files && T.files[0], r = s ? await s.text() : P.value.trim(), c = r ? "## Consola (exportada de DevTools)\n\n" + _(d(p(r), 2e5)) : "", m = {
                origen: "DevTools (" + (e ? e.name : "HAR pegado") + ")",
                host: i,
                inicio: Math.min(...n),
                fin: Math.max(...n),
                ev: o
              };
              M("red-" + (i || "har").replace(/[^\w.-]/g, "_") + "-" + N() + ".md", L(m, c)), 
              rt(a, lt("div", {
                cls: "ok"
              }, "✓ Listo: " + o.filter(j).length + " solicitudes (" + o.filter(A).length + " con error). Se descargó el .md."));
            } catch (e) {
              rt(a, lt("div", {
                cls: "bad"
              }, "No se pudo leer: " + e.message + ". Revisa que sea un HAR completo."));
            } else rt(a, lt("div", {
              cls: "bad"
            }, "Carga el archivo .har o pega el HAR en el cuadro."));
          }
        }
      }, "Convertir a .md");
      rt(pt, e, t, lt("details", {
        cls: "ayuda",
        open: !f
      }, lt("summary", null, "Cómo grabar (cualquier página)"), lt("ol", null, lt("li", null, "Abre la página que quieres analizar y este panel."), lt("li", null, "Opcional: escribe una parte de la URL para seguir solo esas solicitudes (ej. /api/)."), lt("li", null, 'Si hay que empezar limpio, usa "Borrar cookies y datos" de abajo (cierra la sesión) y luego Iniciar grabación.'), lt("li", null, "Navega normal. Cada cambio de pantalla queda anotado con sus endpoints."), lt("li", null, "Si la página se recarga (p. ej. al iniciar sesión), toca el marcador otra vez: la grabación sigue."), lt("li", null, "Usa Marcar paso para anotar qué estás haciendo. Al final, Detener y descargar .md.")), lt("p", {
        cls: "hint"
      }, "Desde la página no se ven las cookies ni los encabezados que agrega el navegador, ni lo que pasa durante una recarga. Para eso usa DevTools (abajo).")), lt("div", {
        cls: "sec"
      }, lt("label", {
        cls: "l"
      }, "Empezar desde cero"), k, o), lt("details", {
        cls: "ayuda"
      }, lt("summary", null, "Desde DevTools: más completo (todos los headers, cookies y el login)"), lt("ol", null, lt("li", null, "Abre DevTools con F12 y entra a la pestaña Network (Red)."), lt("li", null, 'Marca "Preserve log" (Conservar registro) para que no se borre al recargar.'), lt("li", null, "Haz el proceso: iniciar sesión, navegar, llamada, traslado…"), lt("li", null, "Saca el HAR de una de estas formas:"), lt("li", {
        cls: "sub"
      }, 'a) Botón ⤓ "Export HAR" en la barra de arriba de Network: se descarga un archivo .har.'), lt("li", {
        cls: "sub"
      }, 'b) Clic derecho en cualquier fila de la lista → Copy → "Copy all as HAR", y pégalo abajo.'), lt("li", null, 'Consola (opcional): clic derecho dentro de Console → "Save as…" guarda un .log; cárgalo abajo. También puedes copiar el texto y pegarlo.')), lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, "HAR"), C, D), lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, "Consola (opcional)"), T, P), lt("label", {
        cls: "chk"
      }, R, "Solo API, documentos, WebSocket y errores (sin imágenes ni estilos)"), z, a)), 
      b();
      const I = setInterval(() => {
        e.isConnected ? h() : clearInterval(I);
      }, 1e3);
      pt.scrollTop = 0;
    }()
  } ], Tt = [ {
    n: "Bandeja de seguimiento (prueba)",
    ic: "🧪",
    wide: 1,
    view: () => function() {
      wt("Bandeja de seguimiento", 1), ut.style.display = "none";
      const e = Ke([ 'select[name="udf_pick_8405"]', "#s2id_udf_pick_8405" ], /^tipo de error$/), t = Ke([ 'select[name="udf_pick_3003"]', "#s2id_udf_pick_3003" ], /^queja aplica$/), o = (e, t) => lt("select", null, e.map(e => lt("option", {
        value: e,
        selected: e === t
      }, e))), a = e.length ? o(e, e[0]) : lt("input", {
        type: "text",
        placeholder: "Escríbelo igual que en la lista de SDP"
      }), n = t.length ? o(t, t.find(e => /^no$/i.test(e)) || t[0]) : lt("input", {
        type: "text",
        value: "No"
      }), i = lt("textarea", {
        cls: "ot big",
        value: Zt.res,
        spellcheck: !1
      }), s = lt("input", {
        type: "text",
        value: Zt.mod
      }), r = lt("input", {
        type: "text",
        value: Zt.ver
      }), l = lt("input", {
        type: "checkbox",
        checked: !0
      }), c = (e, t) => lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, e), t), d = lt("div", {
        cls: "log"
      }), p = lt("button", {
        cls: "b p",
        on: {
          click: async () => {
            p.disabled = !0, rt(d, lt("div", null, "Llenando…"));
            const e = [];
            try {
              await (async (e, t) => {
                W(t.err) && await $e(e, "Tipo de Error", [ 'select[name="udf_pick_8405"]', "#s2id_udf_pick_8405" ], /^tipo de error$/, W(t.err)), 
                W(t.queja) && await $e(e, "Queja Aplica", [ 'select[name="udf_pick_3003"]', "#s2id_udf_pick_3003" ], /^queja aplica$/, W(t.queja)), 
                W(t.res) && Oe(e, "Resumen del caso", [ 'textarea[name="udf_mline_6903"]' ], /^resumen del caso$/, W(t.res));
                const o = [ [ "Modelo Dispositivo", "mod", [ 'input[name="udf_sline_8402"]' ], /^modelo( de)? dispositivo$/ ], [ "Versión APP", "ver", [ 'input[name="udf_sline_9601"]' ], /^version( de)? (la )?app$/ ] ];
                for (const [a, n, i, s] of o) {
                  if (!W(t[n])) continue;
                  const o = ke(i, s, "input:not([type=hidden])");
                  o && ve(o) && W(o.value) && t.soloVacios ? e.push("✓ " + a + ' — ya tenía "' + W(o.value) + '", no se tocó') : Oe(e, a, i, s, W(t[n]));
                }
              })(e, {
                err: a.value,
                queja: n.value,
                res: i.value,
                mod: s.value,
                ver: r.value,
                soloVacios: l.checked
              });
            } catch (t) {
              e.push("✗ Error: " + t.message);
            }
            e.length || e.push("✗ No hay datos para llenar"), rt(d, e.map(e => lt("div", {
              cls: "✓" === e[0] ? "ok" : "bad"
            }, e))), ft(e.some(e => "✗" === e[0]) ? "Llenado con avisos" : "Listo, revisa y cambia los datos"), 
            p.disabled = !1;
          }
        }
      }, "Llenar con datos de prueba");
      rt(pt, lt("div", {
        cls: "aviso"
      }, lt("b", null, "⚠️ Solo datos de prueba"), lt("p", null, "Este apartado está para comprobar que el script llena bien los campos de la bandeja de seguimiento. Lo que escribe lleva la palabra PRUEBA a propósito: cámbialo por los datos reales antes de guardar el ticket. No guarda nada por sí solo.")), lt("p", {
        cls: "hint"
      }, "Abre el ticket de seguimiento en Editar y toca el botón." + (e.length ? " Las opciones de Tipo de Error y Queja Aplica se leyeron de este ticket." : " No pude leer las listas de este ticket: escribe el Tipo de Error igual que aparece en SDP.")), c("Tipo de Error", a), c("Queja Aplica", n), c("Resumen del caso", i), lt("div", {
        cls: "r2"
      }, c("Modelo Dispositivo", s), c("Versión APP", r)), lt("label", {
        cls: "chk"
      }, l, "Modelo y versión solo si están vacíos"), lt("div", {
        cls: "f sdpbox"
      }, p, d)), pt.scrollTop = 0;
    }()
  } ], Dt = [ {
    n: "Ticket para Claude (prompts)",
    off: 1,
    ic: "🤖",
    wide: 1,
    view: () => function() {
      wt("Ticket para Claude", 1), ut.style.display = "none";
      const e = (e, t) => lt("input", {
        type: "checkbox",
        checked: null != i[e] ? !!i[e] : t,
        on: {
          change: t => {
            i[e] = t.target.checked, s(), v();
          }
        }
      }), t = e("cTodos", !1), o = e("cOcultar", !1), a = e("cSal", !0), n = lt("textarea", {
        cls: "ot big",
        spellcheck: !1,
        readonly: !0
      }), r = lt("div", {
        cls: "log"
      }), l = lt("div", {
        cls: "chips"
      }), c = lt("div", {
        cls: "mini"
      }), d = lt("input", {
        type: "text",
        value: i.cFrase || "",
        placeholder: "Frase al final. Ej. derívalo a TER CRÍTICO"
      });
      let p = null, u = !1, m = Ae(), h = [], f = null;
      const g = () => Array.isArray(i.prompts) && i.prompts.length ? i.prompts : ue, b = () => !(!p || !n.value.trim());
      function v() {
        if (!p) return;
        const e = Kt(p, t.checked, o.checked), a = e.puestos || p.desc;
        n.value = a ? e.md : "", rt(r, a ? lt("div", {
          cls: "ok"
        }, "✓ " + (p.num ? "Ticket #" + p.num + " · " : "") + [ e.puestos + " campos", p.desc ? "descripción" : "", p.notas ? "notas" : "" ].filter(Boolean).join(" · ") + (p.vista ? " (leído de la vista del ticket)" : "")) : lt("div", {
          cls: "bad"
        }, "No veo un ticket abierto en esta página. Ábrelo en SDP y se lee solo."), a && !p.desc ? lt("div", {
          cls: "bad"
        }, "No encontré la descripción. Abre la pestaña Detalles del ticket; se vuelve a leer con ↻.") : null);
      }
      const y = e => {
        e || rt(r, lt("div", null, "Leyendo…"));
        try {
          p = Yt(), v();
        } catch (e) {
          p = null, n.value = "", rt(r, lt("div", {
            cls: "bad"
          }, "No se pudo leer el ticket: " + e.message));
        }
      }, x = e => n.value.trim() + (W(e) ? "\n\n" + (a.checked ? R().toLowerCase() + ", " : "") + W(e) : ""), k = e => {
        if (!b()) return ft("No hay ticket leído");
        gt(x(e), 1);
      }, w = () => {
        rt(l, g().map(([e, t], o) => lt("button", {
          cls: "chip",
          title: t,
          on: {
            click: () => {
              if (u) {
                const e = g().slice();
                return e.splice(o, 1), i.prompts = e, s(), void w();
              }
              if (/\s$/.test(t)) {
                d.value = t, d.focus();
                try {
                  d.setSelectionRange(t.length, t.length);
                } catch (e) {}
              } else k(t);
            }
          }
        }, e, u ? lt("i", null, "✕") : null))), rt(c, lt("button", {
          cls: "lk",
          on: {
            click: () => {
              u = !u, w();
            }
          }
        }, u ? "Listo" : "Editar frases"), u ? " · toca una frase para quitarla · " : null, u ? lt("button", {
          cls: "lk",
          on: {
            click: () => {
              delete i.prompts, s(), w(), ft("Frases restablecidas");
            }
          }
        }, "Restablecer las originales") : null);
      }, E = () => {
        i.cFrase = d.value, s(), k(d.value);
      };
      d.addEventListener("keydown", e => {
        "Enter" === e.key && (e.preventDefault(), E());
      }), rt(pt, lt("p", {
        cls: "hint"
      }, "Lee el ticket abierto y lo copia con una frase al final, para pegarlo directo en Claude. Al cambiar de ticket se vuelve a leer solo."), r, lt("label", {
        cls: "l"
      }, "Un clic: copia el ticket con esta frase"), l, c, lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, "O escribe la frase (Enter copia)"), lt("div", {
        cls: "row"
      }, d, lt("button", {
        cls: "cp",
        title: "Guarda esta frase como botón",
        on: {
          click: () => {
            const e = W(d.value);
            if (!e) return ft("Escribe la frase primero");
            i.prompts = g().concat([ [ e.length > 30 ? e.slice(0, 29) + "…" : e, d.value.replace(/^\s+/, "") ] ]), 
            s(), w(), ft("Frase guardada");
          }
        }
      }, "＋ Guardar"))), lt("label", {
        cls: "chk"
      }, a, "Empezar la frase con el saludo (" + R().toLowerCase() + ")"), lt("label", {
        cls: "chk"
      }, t, "Incluir todos los campos del ticket"), lt("label", {
        cls: "chk"
      }, o, "Ocultar datos personales (nombre, DUI, teléfono, correo; también en la descripción y las notas)"), lt("div", {
        cls: "btns",
        style: "margin:8px 0"
      }, lt("button", {
        cls: "b p",
        on: {
          click: E
        }
      }, "Copiar ticket + frase"), lt("button", {
        cls: "b",
        on: {
          click: () => k("")
        }
      }, "Solo el ticket"), lt("button", {
        cls: "b",
        title: "Volver a leer el ticket",
        on: {
          click: () => y()
        }
      }, "↻"), lt("button", {
        cls: "b",
        title: "Descargar .md",
        on: {
          click: () => {
            if (!b()) return ft("No hay ticket leído");
            M("ticket-" + (p.num || "sdp") + "-" + N() + ".md", n.value, "text/markdown"), ft("Descargado");
          }
        }
      }, ".md")), n), w(), y(), b() || (h = [ Date.now() + 1500 ]);
      ct(n, () => {
        const e = Ae(), t = Date.now();
        if (e !== m && (m = e, f = p ? p.desc : "", h = [ t + 500, t + 2e3, t + 4500 ]), 
        !h.length || t < h[0]) return;
        h.shift();
        const o = p && p.num;
        y(1), p && p.num && p.num !== o && ft("Ticket #" + p.num + " leído"), null != f && p && p.desc && p.desc !== f && (h = [], 
        f = null);
      }, 400), pt.scrollTop = 0;
    }()
  }, {
    n: "Llenar ticket: modelo, cita y TSJ",
    off: 1,
    ic: "🧾",
    wide: 1,
    view: () => function() {
      wt("Llenar ticket", 1), ut.style.display = "none";
      const e = (e, t) => lt("input", {
        type: "text",
        placeholder: e || "",
        value: t || ""
      }), t = (e, t) => lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, e), t), o = e("Ej. SM-A057M"), a = e("Ej. 1.4.45");
      [ o, a ].forEach(e => e.addEventListener("input", () => {
        const t = (e => {
          const t = W(e).match(/DoctorSV\/([\d.]+)\s*(?:\(([^)]*)\))?/i);
          return t ? {
            ver: t[1],
            mod: W(((t[2] || "").match(/;\s*([^;]+?)\s+Build\//i) || [])[1])
          } : null;
        })(e.value);
        t && (o.value = t.mod, a.value = t.ver, ft(t.mod ? "Modelo y versión separados" : "Versión tomada; el modelo no viene en ese texto"));
      }));
      const n = lt("textarea", {
        cls: "ot",
        placeholder: 'Pega aquí lo que copia "Reporte de citas" o la fila de la agenda: se llenan los datos de abajo'
      }), r = e("Ej. 5840809"), l = e("Ej. Medicina General"), c = e("aaaa/mm/dd"), d = e("14:30"), p = lt("select", {
        on: {
          change: () => {
            i.gQueja = p.value, s();
          }
        }
      }, [ "Sí", "No", "No tocar" ].map(e => lt("option", {
        value: e,
        selected: e === (i.gQueja || "Sí")
      }, e))), u = e("Ej. TSJ-13790 o 13790"), m = e("", "En curso proveedor"), h = lt("select", {
        style: "display:none;margin-bottom:8px"
      }), f = lt("select", {
        on: {
          change: () => {
            i.gIdDe = f.value, s(), v();
          }
        }
      }, [ "Id Cita", "Id Cupo" ].map(e => lt("option", {
        value: e,
        selected: e === (i.gIdDe || "Id Cita")
      }, e))), g = lt("div", {
        cls: "mini",
        style: "display:none;margin-bottom:8px"
      });
      let b = [];
      const v = () => {
        const e = b[+h.value || 0];
        if (!e) return;
        r.value = ("Id Cupo" === f.value ? e.cupo : e.cita) || e.cita || e.cupo || "", l.value = e.esp, 
        c.value = e.fecha, d.value = e.hora;
        const t = !(!e.cupo || !e.cita);
        g.style.display = t || e.aviso ? "" : "none", rt(g, t ? [ "Id Cupo " + e.cupo + " · Id Cita " + e.cita + ' · en "ID de la Cita" va: ', f ] : null, e.aviso ? lt("div", {
          cls: "warnt"
        }, e.aviso) : null);
      };
      h.addEventListener("change", v);
      const y = () => {
        const e = n.value;
        if (!W(e)) return;
        let t = /\*\*ID de (cita|cupo):\*\*/i.test((o = e) || "") ? String(o).split(/\n(?=## )/).map(e => {
          const t = t => W((e.match(new RegExp("\\*\\*" + t + ":\\*\\*[ \\t]*([^\\n]*)", "i")) || [])[1]);
          return {
            cupo: t("ID de cupo"),
            cita: t("ID de cita"),
            esp: t("Especialidad"),
            fecha: t("Fecha de la cita"),
            hora: (t("Hora de inicio").match(/\d{1,2}:\d{2}/) || [ "" ])[0],
            aviso: ""
          };
        }).filter(e => e.cupo || e.cita) : null;
        var o;
        if (!t) {
          const o = ((e, t) => {
            const o = String(e || "").split(/\r?\n/).filter(e => W(e)), a = o.slice().reverse().find(e => /\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4}/.test(e)) || o[0] || "", n = e => W(e.replace(/\xa0/g, " "));
            let i = a.split("\t").map(n);
            i.filter(Boolean).length < 3 && (i = a.split(/\s{2,}|\t/).map(n));
            const s = i.filter(Boolean), r = i.findIndex(e => Ge(e)), l = {
              cupo: "",
              cita: "",
              esp: "",
              fecha: "",
              hora: "",
              aviso: ""
            };
            if (r >= 0) {
              l.fecha = i[r];
              for (let e = r - 1; e >= 0; e--) if (i[e]) {
                l.esp = i[e];
                break;
              }
              for (let e = r + 1; e < i.length; e++) {
                const t = i[e].match(/^\d{1,2}:\d{2}/);
                if (t) {
                  l.hora = t[0];
                  break;
                }
              }
              const e = ((s[0] || "").match(/^\D{0,4}(\d{4,})$/) || [])[1] || "", t = /^\d{4,}$/.test(s[1] || "") ? s[1] : "";
              return e && t ? (l.cupo = e, l.cita = t) : l.cita = e, l;
            }
            const c = W(a), d = c.match(/(\d{4}[\/-]\d{1,2}[\/-]\d{1,2}|\d{1,2}[\/-]\d{1,2}[\/-]\d{4})\s*(\d{1,2}:\d{2})?/);
            if (!d) return null;
            l.fecha = d[1], l.hora = d[2] || "";
            const p = c.slice(0, c.indexOf(d[1])), u = fe(p);
            l.esp = (t || []).filter(e => fe(e) && u.endsWith(fe(e))).sort((e, t) => fe(t).length - fe(e).length)[0] || "";
            const m = (p.match(/^\D*(\d+)/) || [])[1] || "";
            return m && m.length <= 8 && (l.cita = m), l.aviso = "La fila llegó sin columnas" + (m && m.length > 8 ? ' y el ID vino pegado al de al lado ("' + m + '"): ponlo a mano' : "; revisa el ID y la especialidad"), 
            l;
          })(e, Ke([ 'select[name="udf_pick_3902"]', "#s2id_udf_pick_3902" ], /^especialidad$/));
          t = o ? [ o ] : [];
        }
        t.length ? (b = t, rt(h, t.map((e, t) => lt("option", {
          value: String(t)
        }, t + 1 + ". " + [ e.cupo ? "Cupo " + e.cupo : "ID " + e.cita, e.esp, Q([ e.fecha, e.hora ]) ].filter(Boolean).join(" · ")))), 
        h.style.display = t.length > 1 ? "" : "none", v(), ft(t.length > 1 ? t.length + " citas: elige cuál" : "Datos de la cita tomados")) : ft("No reconocí una cita en lo pegado");
      };
      n.addEventListener("input", y);
      const x = async () => {
        let e = "";
        for (const t of [ it.navigator, navigator ]) try {
          if (e = await t.clipboard.readText(), e) break;
        } catch (e) {}
        if (!W(e)) return ft("No pude leer el portapapeles: pega con Ctrl+V en el cuadro");
        n.value = e, y();
      }, k = lt("div", {
        cls: "log"
      }), w = [], E = async e => {
        w.forEach(e => {
          e.disabled = !0;
        }), rt(k, lt("div", null, "Llenando…"));
        const t = [];
        try {
          for (const o of e) await o(t);
        } catch (e) {
          t.push("✗ Error: " + e.message);
        }
        t.length || t.push("✗ No hay datos para llenar"), rt(k, t.map(e => lt("div", {
          cls: "✓" === e[0] ? "ok" : "bad"
        }, e))), ft(t.some(e => "✗" === e[0]) ? "Llenado con avisos" : "Listo, revisa y guarda"), 
        w.forEach(e => {
          e.disabled = !1;
        });
        try {
          k.scrollIntoView({
            block: "nearest"
          });
        } catch (e) {}
      }, S = e => (async (e, t) => {
        W(t.mod) && Oe(e, "Modelo Dispositivo", [ 'input[name="udf_sline_8402"]' ], /^modelo( de)? dispositivo$/, W(t.mod)), 
        W(t.ver) && Oe(e, "Versión APP", [ 'input[name="udf_sline_9601"]' ], /^version( de)? (la )?app$/, W(t.ver));
      })(e, {
        mod: o.value,
        ver: a.value
      }), q = e => Ye(e, {
        id: r.value,
        esp: l.value,
        fecha: c.value,
        hora: d.value,
        queja: p.value
      }), C = e => (async (e, t) => {
        const o = W(t.tsj), a = (o.match(/TSJ-?\s*(\d+)/i) || o.match(/(\d{3,})/) || [])[1];
        o && !a && e.push('✗ TSJ — "' + o + '" no trae número'), a && Oe(e, "TSJ", [ 'input[name="udf_long_5708"]', 'input[data-field="WorkOrder_Fields_UDF_LONG4"]' ], /^tsj$/, a), 
        W(t.est) && await $e(e, "Estado Jira", [ 'select[name="udf_pick_6907"]', "#s2id_udf_pick_6907" ], /^estado jira$/, W(t.est));
      })(e, {
        tsj: u.value,
        est: m.value
      }), _ = (e, t, o) => {
        const a = lt("button", {
          cls: "b" + (o ? " p" : ""),
          on: {
            click: t
          }
        }, e);
        return w.push(a), a;
      };
      rt(pt, lt("p", {
        cls: "hint"
      }, 'Abre el ticket en Editar (o Nueva solicitud). Cada bloque tiene su botón; "Llenar todo" llena solo los bloques con datos. No guarda: revisa y guarda tú.'), lt("div", {
        cls: "card"
      }, lt("h4", null, "📱 Modelo y versión"), lt("div", {
        cls: "r2"
      }, t("Modelo Dispositivo", o), t("Versión APP", a)), lt("p", {
        cls: "hint"
      }, "Si pegas el texto del dispositivo (DoctorSV/1.4.45 (…)), se separan solos."), _("Llenar modelo", () => E([ S ]))), lt("div", {
        cls: "card"
      }, lt("h4", null, "📅 Datos de la cita", lt("button", {
        cls: "cp",
        on: {
          click: x
        }
      }, "📋 Pegar")), t("Reporte de citas o fila de la agenda", n), h, g, lt("div", {
        cls: "r2"
      }, t("ID de la cita", r), t("Especialidad", l)), lt("div", {
        cls: "r2"
      }, t("Fecha", c), t("Hora (24 h)", d), t("Queja Aplica", p)), _("Llenar cita", () => E([ q ]))), lt("div", {
        cls: "card"
      }, lt("h4", null, "🔗 TSJ y Estado Jira"), lt("div", {
        cls: "r2"
      }, t("TSJ", u), t("Estado Jira", m)), _("Poner TSJ y estado", () => E([ C ]))), lt("div", {
        cls: "btns"
      }, _("Llenar todo", () => E([ e => W(o.value) || W(a.value) ? S(e) : null, e => W(r.value) || W(l.value) || W(c.value) ? q(e) : null, e => W(u.value) ? C(e) : null ]), 1)), lt("div", {
        cls: "f sdpbox"
      }, k)), pt.scrollTop = 0;
    }()
  }, {
    n: "Exportar notas (.md)",
    ic: "📝",
    wide: 1,
    view: () => function() {
      wt("Exportar notas", 1), ut.style.display = "none";
      const n = lt("textarea", {
        cls: "ot big",
        spellcheck: !1,
        readonly: !0
      }), r = lt("div", {
        cls: "log"
      });
      let l = null, c = Ae(), d = [], q = 0, k = "";
      const h = e => {
        const t = (new DOMParser).parseFromString(String(e || "").replace(/<br\s*\/?>/gi, "\n").replace(/<\/(p|div|li|tr|h\d|blockquote)>/gi, "\n"), "text/html");
        return zt(String(t.body && t.body.textContent || "").replace(/ /g, " ").replace(/[ \t]+\n/g, "\n"));
      }, A = async e => {
        const t = (document.cookie.match(/(?:^|;\s*)sdpcsrfcookie=([^;]+)/) || [])[1], o = {
          Accept: "application/vnd.manageengine.sdp.v3+json"
        };
        t && (o["X-ZCSRF-TOKEN"] = "sdpcsrfparam=" + t);
        const a = async e => {
          const a = await fetch(e, {
            credentials: "same-origin",
            headers: o
          });
          if (!a.ok) throw Error("HTTP " + a.status);
          const n = await a.json();
          if (n && n.response_status && "failed" === String(n.response_status.status || "").toLowerCase()) throw Error("SDP respondió failed");
          return n;
        }, n = await a("/api/v3/requests/" + e + "/notes?input_data=" + encodeURIComponent(JSON.stringify({
          list_info: {
            row_count: 100,
            start_index: 1
          }
        })));
        if (!n || !Array.isArray(n.notes)) throw Error("la respuesta no trae notas");
        for (const t of n.notes) if (!W(t.description || "") && t.id) try {
          const o = await a("/api/v3/requests/" + e + "/notes/" + t.id);
          t.description = o && o.note && o.note.description || "";
        } catch (e) {}
        return n.notes.slice().sort((e, t) => (+(t.created_time && t.created_time.value) || 0) - (+(e.created_time && e.created_time.value) || 0));
      }, F = (e, t) => {
        const o = new Date;
        return [ "# Notas del ticket" + (l.num ? " #" + l.num : ""), "", l.asunto ? "**Asunto:** " + l.asunto : null, l.asunto ? "" : null, "> Exportado el " + I() + " " + o.toLocaleTimeString("es-SV", {
          hour: "2-digit",
          minute: "2-digit"
        }) + (t ? " · " + t : ""), "", e, "" ].filter(e => null != e).join("\n");
      }, p = async e => {
        const t = ++q;
        let o = null;
        try {
          o = Yt();
        } catch (e) {}
        if (e && k && o && o.num === k) return;
        e || rt(r, lt("div", null, "Leyendo…"));
        if (l = o, !l || !l.num) return n.value = "", k = "", void rt(r, lt("div", {
          cls: "bad"
        }, "No veo un ticket abierto en esta página. Ábrelo en SDP y se lee solo."));
        try {
          const e = await A(l.num);
          if (t !== q) return;
          const o = e.map(e => {
            const t = e.created_by && (e.created_by.name || e.created_by.email_id) || "(sin autor)", o = e.created_time && e.created_time.display_value || "";
            return "## " + t + (o ? " · " + o : "") + "\n\n" + (h(e.description) || "_(sin texto)_");
          }).join("\n\n---\n\n");
          n.value = F(o || "_El ticket no tiene notas._", e.length + (1 === e.length ? " nota" : " notas")), 
          k = l.num, rt(r, lt("div", {
            cls: "ok"
          }, "✓ " + e.length + (1 === e.length ? " nota leída" : " notas leídas") + " completas desde SDP · ticket #" + l.num));
        } catch (e) {
          if (t !== q) return;
          k = "";
          const o = zt(String(l.notas || "").split("\n").filter(e => !/^\s*(Editar|Eliminar|Editar Eliminar|Responder|Reenviar)\s*$/.test(e)).join("\n"));
          n.value = o ? F(o, "leído de la pantalla") : "", rt(r, lt("div", {
            cls: "bad"
          }, "No pude leer las notas desde SDP (" + e.message + ")" + (o ? "; se tomaron de la pantalla. Las notas cerradas salen solo con encabezado: ábrelas en SDP y toca ↻." : ". Abre la pestaña Conversaciones del ticket y toca ↻.")));
        }
      }, u = () => !!n.value.trim();
      rt(pt, lt("p", {
        cls: "hint"
      }, "Lee todas las notas del ticket abierto en SDP (completas, aunque estén cerradas en pantalla) y las deja como .md para descargar o copiar. Al cambiar de ticket se vuelve a leer solo."), r, lt("div", {
        cls: "btns",
        style: "margin:8px 0"
      }, lt("button", {
        cls: "b p",
        on: {
          click: () => {
            if (!u()) return ft("No hay notas leídas");
            M("notas-ticket-" + (l && l.num || "sdp") + "-" + N() + ".md", n.value, "text/markdown;charset=utf-8"), 
            ft("Descargado");
          }
        }
      }, "Descargar .md"), lt("button", {
        cls: "b",
        on: {
          click: () => u() ? gt(n.value, 1) : ft("No hay notas leídas")
        }
      }, "Copiar"), lt("button", {
        cls: "b",
        title: "Volver a leer el ticket",
        on: {
          click: () => {
            k = "", p();
          }
        }
      }, "↻")), n), p(), d = [ Date.now() + 1500 ], ct(n, () => {
        const e = Ae(), t = Date.now();
        if (e !== c && (c = e, d = [ t + 500, t + 2e3, t + 4500 ]), !d.length || t < d[0]) return;
        d.shift();
        const o = l && l.num;
        p(1).then(() => {
          l && l.num && l.num !== o && ft("Ticket #" + l.num + " leído");
        });
      }, 400), pt.scrollTop = 0;
    }()
  }, {
    n: "Reporte de citas",
    ic: "📅",
    wide: 1,
    view: () => function() {
      wt("Reporte de citas", 1), ut.style.display = "none";
      const e = lt("textarea", {
        cls: "ot big",
        spellcheck: !1,
        readonly: !0
      }), t = lt("div", {
        cls: "log"
      });
      let o = null;
      const a = () => o && 1 === o.regs.length ? "reporte-cita_" + (o.regs[0]["id cupo"] || "cupo") + ".md" : "reporte-citas.md", n = a => {
        let n;
        try {
          n = (() => {
            const e = e => String(null == e ? "" : e).replace(/\s+/g, " ").trim(), t = e => [ ...e.children ].filter(e => /^(TH|TD)$/.test(e.tagName) || /^(columnheader|gridcell)$/.test(e.getAttribute("role") || ""));
            let o = null;
            for (const e of be()) {
              const t = [ ...e.querySelectorAll('tr,[role="row"]') ].filter(e => {
                const t = fe(e.textContent);
                return t.includes("id cupo") && t.includes("id cita") && t.includes("especialidad");
              }).sort((e, t) => e.textContent.length - t.textContent.length)[0];
              if (t) {
                o = t;
                break;
              }
            }
            const a = [];
            if (o) {
              const n = t(o).map(e => fe(e.textContent)), i = n.length, s = a => {
                if (a === o || a.contains(o) || o.contains(a) || a.closest("thead")) return !1;
                const n = t(a);
                return n.length === i && !n.some(e => "TH" === e.tagName || "columnheader" === e.getAttribute("role")) && n.some(t => e(t.textContent));
              };
              let r = [];
              for (let e = o.parentElement, t = 0; e && t < 12 && !r.length; e = e.parentElement, 
              t++) r = [ ...e.querySelectorAll('tr,[role="row"]') ].filter(s);
              const l = {};
              r.forEach(o => {
                const i = t(o).map(t => e(t.textContent)), s = i.join("|");
                if (l[s]) return;
                l[s] = 1;
                const r = {};
                n.forEach((e, t) => {
                  e && !(e in r) && (r[e] = i[t] || "");
                }), a.push(r);
              });
            }
            const n = t => {
              const o = e(t).match(/(\d{1,2}):(\d{2})(?::(\d{2}))?/);
              return o ? 3600 * o[1] + 60 * o[2] + +(o[3] || 0) : null;
            }, i = (e, t) => {
              const o = n(e), a = n(t);
              return null == o || null == a || a < o ? "" : Math.floor((a - o) / 60) + " min " + (a - o) % 60 + " s";
            };
            let s = "# Reporte de citas\n\n- **Registros:** " + a.length + "\n";
            return o ? a.length || (s += "\n_Sin registros con los filtros actuales._\n") : s = "", 
            a.forEach((t, o) => {
              s += "\n---\n\n## " + (o + 1) + ". Cupo " + (t["id cupo"] || "—") + "\n\n**Datos de la cita:**\n\n", 
              Qe.forEach(([e, o]) => {
                e in t && (s += "- **" + o + ":** " + ("fecha cita" === e ? (e => {
                  const t = e.match(/^(\d{4})[\/-](\d{2})[\/-](\d{2})$/);
                  return t ? t[3] + "/" + t[2] + "/" + t[1] : e;
                })(t[e]) : t[e]) + "\n");
              }), s += "\n**Validación:**\n\n", We.forEach(([e, o]) => {
                t[e] && (s += "- **" + o + ":** " + t[e] + "\n");
              });
              const a = i(t["h.inicio"], t["hora asignacion medico"]), n = i(t["hora ingreso paciente"], t["hora asignacion medico"]);
              if (a && (s += "- **Asignación del médico:** " + a + " después de la hora de inicio\n"), 
              n && (s += "- **Asignación del médico:** " + n + " después del ingreso del paciente\n"), 
              fe(t.estatus).includes("inasist")) {
                const o = e(t["usuario modifica"]);
                s += "- **Sugerencia:** " + (/^job$/i.test(o) ? "Plantilla A (marcada por el job)" : o ? "Plantilla B (marcada por " + o + ")" : "revisar Usuario modifica") + "\n";
              }
              s += "\n**Paciente:**\n\n", Xe.forEach(([e, o]) => {
                t[e] && (s += "- **" + o + ":** " + t[e] + "\n");
              });
            }), {
              hayTabla: !!o,
              regs: a,
              md: s
            };
          })();
        } catch (e) {
          return void rt(t, lt("div", {
            cls: "bad"
          }, "No se pudo leer el reporte: " + e.message));
        }
        if (o && n.md === o.md) return;
        const i = !o;
        o = n, e.value = n.md, rt(t, n.hayTabla ? lt("div", {
          cls: n.regs.length ? "ok" : "bad"
        }, n.regs.length ? "✓ " + n.regs.length + " registro(s)" + (i ? "" : " · actualizado, toca Copiar") : "La tabla está, pero sin registros con los filtros actuales.") : lt("div", {
          cls: "bad"
        }, "No encontré la tabla del Reporte de citas. Abre el reporte con resultados: se lee solo.")), 
        a && n.regs.length && gt(n.md, 1);
      };
      rt(pt, lt("p", {
        cls: "hint"
      }, "Abre el Reporte de citas con resultados. Al abrir este apartado se lee la tabla y queda copiada; si cambias los filtros se vuelve a leer sola. Trae datos del paciente: revisa antes de compartir."), t, lt("div", {
        cls: "btns",
        style: "margin:8px 0"
      }, lt("button", {
        cls: "b p",
        on: {
          click: () => o && o.regs.length ? gt(e.value, 1) : ft("No hay registros")
        }
      }, "Copiar"), lt("button", {
        cls: "b",
        on: {
          click: () => {
            if (!o || !o.regs.length) return ft("No hay registros");
            M(a(), e.value, "text/markdown"), ft("Descargado");
          }
        }
      }, "Descargar .md"), lt("button", {
        cls: "b",
        title: "Volver a leer la tabla",
        on: {
          click: () => {
            o = null, n(!0);
          }
        }
      }, "↻")), e), n(!0), ct(e, () => n(!1), 2e3), pt.scrollTop = 0;
    }()
  } ].concat(me.filter(e => e.tk)).concat([ {
    n: "Llenar cita",
    ic: "📅",
    wide: 1,
    norest: 1,
    view: () => correrMarcador("cita", "Llenar cita")
  }, {
    n: "Modelo y versión",
    ic: "📱",
    wide: 1,
    norest: 1,
    view: () => correrMarcador("modelo", "Modelo y versión")
  }, {
    n: "Volcado de expediente",
    ic: "🗂️",
    wide: 1,
    norest: 1,
    view: () => correrMarcador("expediente", "Volcado de expediente")
  } ]), jt = [ [ "n1", "N1", me.filter(e => !e.tk) ], [ "tk", "Tickets", Dt.filter(e => !e.off) ], [ "n2", "N2", Tt ], [ "her", "Herramientas", _t ] ], tabDeLaPagina = () => {
    /* Dónde se está usando el panel decide qué pestaña abre primero: SDP y Assist se trabajan
       desde Tickets, y en WhatsApp Web lo que se hace es pedir apoyo al grupo (N1).
       En cualquier otra página no se decide nada y queda la última pestaña usada. */
    const e = location.hostname;
    return /(^|\.)whatsapp\.com$/i.test(e) ? "n1" : /(^|\.)telesalud\.gob\.sv$/i.test(e) || /assist/i.test(e) || /\/WorkOrder\.do/i.test(location.pathname) ? "tk" : null;
  };
  /* Marcadores sueltos de Ado, incrustados tal cual como él los tiene instalados.
     No se les toca nada por dentro: el panel solo se aparta y los ejecuta en la página. */
  /* Los marcadores sueltos se incrustan al compilar desde src/marcadores/.
     No los pegues aquí a mano: edita el archivo de cada uno. */
  const MARCADOR = __MARCADORES__;

  /* Los marcadores van incrustados como código, no como texto: nada de eval.
     WhatsApp Web, SDP y claude.ai bloquean eval por política de seguridad (CSP),
     así que evaluar una cadena hace que el panel no abra en esas páginas. */
  const correrMarcador = (clave, etiqueta) => {
    const marcador = MARCADOR[clave];
    if (typeof marcador !== "function") return ft("No encontré el marcador de " + etiqueta);
    if (!i.min) xt();   /* se aparta: cada marcador dibuja su propia ventana */
    setTimeout(() => {
      try {
        marcador();
      } catch (e) {
        ft(etiqueta + ": " + (e && e.message || e));
      }
    }, 150);
  };
  let At = null;
  const Lt = e => (At = e.norest ? null : e, e.view ? e.view(e) : e.groups ? function(e) {
    wt(e.n, 1), ut.style.display = "none";
    let t = !1 !== i.salMed;
    const o = lt("div", {
      cls: "last"
    }), a = e => {
      const a = e[2];
      let n;
      do {
        n = Math.floor(Math.random() * a.length);
      } while (a.length > 1 && n === eo[e[0]]);
      eo[e[0]] = n;
      const i = e[1] && t ? R() + ", " + a[n] : O(a[n]);
      o.textContent = i, gt(i, 3);
    };
    rt(pt, lt("p", {
      cls: "hint"
    }, "Un clic escribe la respuesta en el chat y la copia."), e.groups.some(e => e[1]) && lt("label", {
      cls: "chk"
    }, lt("input", {
      type: "checkbox",
      checked: t,
      on: {
        change: e => {
          t = i.salMed = e.target.checked, s();
        }
      }
    }), 'Saludo en "Enseguida" (' + R() + ")"), lt("div", {
      cls: "grid g3"
    }, e.groups.map(e => lt("button", {
      cls: "act sm",
      title: e[2].map(O).join("\n"),
      on: {
        click: () => a(e)
      }
    }, e[0]))), o);
  }(e) : e.quick ? function(e) {
    wt(e.n, 1), ut.style.display = "none", rt(pt, lt("p", {
      cls: "hint"
    }, "Un clic escribe la respuesta en el chat abierto y la copia."), lt("div", {
      cls: "q"
    }, e.quick.map(e => lt("button", {
      cls: "act",
      on: {
        click: () => gt(e, 3)
      }
    }, e))));
  }(e) : function(e) {
    wt(e.n, 1);
    const t = {
      _i: {}
    }, o = {};
    t._pick = (e, t) => {
      if (null == o[e]) {
        const a = i.lv = i.lv || {};
        let n = (Array.isArray(a[e]) ? a[e] : []).filter(e => e < t.length);
        n.length >= t.length && (n = n.slice(-1));
        const r = t.map((e, t) => t).filter(e => !n.includes(e)), l = r[Math.floor(Math.random() * r.length)];
        o[e] = l, n.push(l), a[e] = n, s();
      }
      return t[o[e] % t.length];
    }, e.f.forEach(e => {
      let o = "function" == typeof e.d ? e.d() : e.d;
      if ("sel" === e.t) o = null != o ? o : e.o[0]; else if ("loc" === e.t) {
        const t = e.o || P;
        o = t.includes(i.loc) ? i.loc : t[0];
      } else o = "chk" === e.t ? !!o : "chks" === e.t ? (o || []).slice() : "pairs" === e.t ? [ [ "", "", "" ] ] : o || "";
      e.mem && null != i["m_" + e.k] && (o = i["m_" + e.k]), t[e.k] = o;
    });
    let a = !!e.sal;
    const n = [], r = lt("textarea", {
      cls: "pv",
      spellcheck: !1
    }), l = lt("div", {
      cls: "warn"
    }), c = e => !e.show || e.show(t), d = {}, p = () => {
      e.f.forEach(e => {
        "sel" === e.t && (t._i[e.k] = e.o.indexOf(t[e.k]));
      }), n.forEach(([e, o]) => {
        o.style.display = c(e) ? "" : "none", e.p3 && o.querySelectorAll(".p3").forEach(o => {
          o.style.display = !e.show3 || e.show3(t) ? "" : "none";
        });
      });
      const o = e.f.filter(e => c(e) && (e.req || e.reqIf && e.reqIf(t)) && to(t[e.k])).map(e => e.l.replace(/ \(.*\)$/, ""));
      let i;
      l.textContent = o.length ? "Falta: " + o.join(", ") : "";
      try {
        i = e.g(t);
      } catch (e) {
        i = "(error al generar: " + e.message + ")";
      }
      e.outs ? e.outs.forEach(([e]) => {
        d[e].value = "object" == typeof i ? i[e] : i;
      }) : (a && (i = R() + ", " + B(i)), r.value = i);
    }, u = {}, m = (o, a) => {
      const n = e.f.find(e => e.k === o);
      if (!n || null == a || "" === a) return;
      t[o] = a;
      const i = u[o];
      i && ("chk" === n.t ? i.checked = !!a : "chks" === n.t ? i.querySelectorAll("input").forEach((e, t) => {
        e.checked = a.includes(n.o[t]);
      }) : "pairs" === n.t ? h[o] && h[o]() : i.value = a);
    }, h = {}, f = {};
    let g = null;
    const b = e => {
      "Enter" === e.key && g && (e.preventDefault(), g());
    }, v = e => {
      let o;
      const a = o => {
        t[e.k] = o, f[e.k] = 1, "loc" === e.t && (i.loc = o, s()), e.mem && (i["m_" + e.k] = o, 
        s()), p();
      };
      switch (e.t) {
       case "txt":
        o = lt("input", {
          type: "text",
          value: t[e.k],
          placeholder: e.ph || "",
          on: {
            keydown: b,
            input: o => {
              a(o.target.value), e.auto && (e.auto(o.target.value, m, t), p());
            }
          }
        });
        break;

       case "area":
        o = lt("textarea", {
          value: t[e.k],
          placeholder: e.ph || "",
          on: {
            input: o => {
              a(o.target.value), e.auto && (e.auto(o.target.value, m, t), p());
            }
          }
        });
        break;

       case "sel":
       case "loc":
        {
          const n = "loc" === e.t ? e.o || P : e.o;
          o = lt("select", {
            on: {
              change: o => {
                a(o.target.value), e.auto && (e.auto(o.target.value, m, t), p());
              }
            }
          }, n.map(o => lt("option", {
            value: o,
            selected: o === t[e.k]
          }, o)));
          break;
        }

       case "dump":
        {
          const o = lt("textarea", {
            cls: "ot",
            style: "min-height:84px",
            value: t[e.k],
            placeholder: e.ph || "",
            spellcheck: !1,
            on: {
              input: o => {
                t[e.k] = o.target.value;
              }
            }
          });
          return u[e.k] = o, lt("div", {
            cls: "card"
          }, lt("h4", null, e.l), lt("div", {
            cls: "f"
          }, o), lt("button", {
            cls: "b",
            on: {
              click: () => W(o.value) ? gt(e.pre + "\n\n" + o.value.trim(), 1) : ft("Pega primero el correo")
            }
          }, e.btn));
        }

       case "chk":
        {
          const o = lt("input", {
            type: "checkbox",
            checked: t[e.k],
            on: {
              change: e => a(e.target.checked)
            }
          });
          return u[e.k] = o, lt("div", {
            cls: "f"
          }, lt("label", {
            cls: "chk"
          }, o, e.l));
        }

       case "chks":
        o = lt("div", {
          cls: "chks"
        }, e.o.map(o => lt("label", {
          cls: "pill"
        }, lt("input", {
          type: "checkbox",
          checked: t[e.k].includes(o),
          on: {
            change: n => {
              const i = new Set(t[e.k]);
              n.target.checked ? i.add(o) : i.delete(o), a(e.o.filter(e => i.has(e)));
            }
          }
        }), o)));
        break;

       case "pairs":
        {
          const a = lt("div"), n = () => rt(a, ...t[e.k].map((o, a) => lt("div", {
            cls: "row"
          }, lt("input", {
            type: "text",
            placeholder: e.p1 || "Nombre completo",
            value: o[0],
            on: {
              input: e => {
                o[0] = e.target.value, p();
              }
            }
          }), lt("input", {
            type: "text",
            placeholder: e.p2 || "usuario" + F,
            value: o[1],
            on: {
              input: e => {
                o[1] = e.target.value, p();
              }
            }
          }), e.p3 ? lt("input", {
            cls: "p3",
            type: "text",
            placeholder: e.p3,
            value: o[2] || "",
            on: {
              input: e => {
                o[2] = e.target.value, p();
              }
            }
          }) : null, t[e.k].length > 1 ? lt("button", {
            cls: "ib",
            title: "Quitar",
            on: {
              click: () => {
                t[e.k].splice(a, 1), n(), p();
              }
            }
          }, "✕") : null)), lt("button", {
            cls: "add",
            on: {
              click: () => {
                t[e.k].push([ "", "", "" ]), n(), p();
              }
            }
          }, e.mas || "+ Agregar otro médico"));
          h[e.k] = n, n(), o = a;
          break;
        }
      }
      return u[e.k] = o, lt("div", {
        cls: "f"
      }, lt("label", {
        cls: "l"
      }, e.l + (e.req ? " *" : "")), o);
    };
    if (rt(pt, ...e.f.map(e => {
      const t = v(e);
      return n.push([ e, t ]), t;
    })), pt.scrollTop = 0, e.outs) {
      ut.style.display = "none", pt.append(lt("div", {
        cls: "outs"
      }, lt("p", {
        cls: "hint"
      }, "Campos del ticket: copia cada uno y pégalo en SDP. Puedes editarlos aquí antes de copiar."), l, e.outs.map(([e, t]) => (d[e] = lt("textarea", {
        cls: "ot" + ("des" === e ? " big" : ""),
        spellcheck: !1
      }), lt("div", {
        cls: "f"
      }, lt("div", {
        cls: "oh"
      }, lt("label", {
        cls: "l"
      }, t), lt("button", {
        cls: "cp",
        on: {
          click: () => gt(d[e].value, 1)
        }
      }, "Copiar")), d[e]))), e.sdp && (() => {
        const o = lt("div", {
          cls: "log"
        }), a = lt("button", {
          cls: "b p",
          on: {
            click: async () => {
              a.disabled = !0, o.textContent = "Llenando…";
              try {
                const a = {};
                e.outs.forEach(([e]) => {
                  a[e] = d[e].value;
                });
                const n = (t.locs.find(e => /^TM\d/.test(e)) || "").replace("TM", "Telemedicina ") || (t.locs.some(esTusc) ? "Tuscania" : ""), i = await Ie(a, t.llt2 ? [ t.t1, t.t2, W(t.t3) || n ] : []);
                rt(o, ...i.map(e => lt("div", {
                  cls: "✓" === e[0] ? "ok" : "bad"
                }, e))), ft(i.some(e => "✗" === e[0]) ? "Llenado con avisos" : "Campos llenados en SDP");
              } catch (e) {
                o.textContent = "Error: " + e.message;
              }
              a.disabled = !1;
            }
          }
        }, "Llenar en SDP");
        return lt("div", {
          cls: "f sdpbox"
        }, a, lt("p", {
          cls: "hint"
        }, "Abre el ticket en SDP y toca el botón. No guarda ni cierra: revisa y guarda tú."), o, lt("button", {
          cls: "lk",
          on: {
            click: () => W(o.textContent) ? gt([ ...o.children ].map(e => e.textContent).join("\n") || o.textContent, 1) : ft("Todavía no hay registro")
          }
        }, "Copiar este registro (para reportar una falla)"));
      })())), p();
      const o = pt.querySelector("input[type=text]");
      return void (o && !o.value && o.focus());
    }
    ut.style.display = "";
    const y = !!he(), x = () => gt(r.value, y ? 3 : 1);
    if (rt(ut, lt("label", {
      cls: "chk"
    }, lt("input", {
      type: "checkbox",
      checked: a,
      on: {
        change: e => {
          a = e.target.checked, p();
        }
      }
    }), "Incluir saludo (" + R() + ")"), r, l, e.vary && lt("button", {
      cls: "add",
      on: {
        click: () => {
          for (const e in o) delete o[e];
          p();
        }
      }
    }, "↻ Otra redacción"), lt("div", {
      cls: "btns"
    }, y ? [ lt("button", {
      cls: "b p",
      on: {
        click: x
      }
    }, "Escribir + copiar"), lt("button", {
      cls: "b",
      on: {
        click: () => gt(r.value, 1)
      }
    }, "Copiar"), lt("button", {
      cls: "b",
      on: {
        click: () => gt(r.value, 2)
      }
    }, "Escribir") ] : lt("button", {
      cls: "b p",
      on: {
        click: x
      }
    }, "Copiar"))), p(), g = x, e.live && n[0]) {
      let o = e.live();
      ct(n[0][1], () => {
        const a = e.live();
        if (!a) return;
        if (o && a.sdp !== o.sdp) {
          for (const e in f) delete f[e];
          a.sdp && ft("Ticket #" + a.sdp);
        }
        let n = !1;
        for (const e in a) !f[e] && t[e] !== a[e] && e in t && (t[e] = a[e], n = !0, u[e] && "value" in u[e] && (u[e].value = a[e]));
        o = a, n && p();
      });
    }
    const k = pt.querySelector("input[type=text],textarea");
    k && k.focus();
  }(e)), Mt = () => {
    const e = lt("div", {
      cls: "rec tk"
    });
    let t = null;
    const o = () => {
      const o = ze(1), a = [ o.sdp, o.tsj, o.t1, o.t2, o.t3 ].join("|");
      if (a === t) return;
      const n = null != t && o.sdp && o.sdp !== t.split("|")[0];
      t = a, o.sdp ? (rt(e, lt("b", null, "Ticket #" + o.sdp + (o.tsj ? " · TSJ-" + o.tsj : "")), lt("span", null, [ o.t1, o.t2, o.t3 ].filter(Boolean).join(" || ") || "Tipificaciones: no están a la vista"), lt("div", {
        cls: "btns"
      }, lt("button", {
        cls: "b" + (o.tsj ? "" : " p"),
        on: {
          click: () => gt(de(o.sdp), 1)
        }
      }, 'Copiar "gestionando"'), lt("button", {
        cls: "b" + (o.tsj ? " p" : ""),
        on: {
          click: () => o.tsj ? gt(pe2(o.sdp, o.tsj, o.t1, o.t2, o.t3), 1) : ft("Este ticket no tiene TSJ todavía")
        }
      }, "Copiar escalado"))), n && ft("Ticket #" + o.sdp)) : rt(e, lt("b", null, "Sin ticket abierto"), lt("span", null, "Abre un ticket en SDP: aquí salen su número, el TSJ y las tipificaciones, listos para copiar."));
    };
    return o(), ct(e, o), e;
  };
  function Nt() {
    wt("Atajos N1"), At = null, ut.style.display = "none", 28 !== i.ver && (i.ver = 28, 
    ze().sdp && (i.tab = "tk"), s());
    const e = jt.find(e => e[0] === i.tab) || (ze().sdp ? jt[1] : jt[0]), t = e[2], o = e => lt("button", {
      cls: "act" + (e.wide ? " wide" : ""),
      on: {
        click: () => Lt(e)
      }
    }, lt("span", null, e.ic), e.n), a = lt("div"), n = lt("input", {
      type: "text",
      cls: "bus",
      placeholder: "Buscar apartado… (Enter abre el primero)"
    }), r = () => {
      const e = fe(n.value);
      return e ? [].concat(...jt.map(e => e[2])).filter(t => fe(t.n).includes(e)) : null;
    }, l = () => {
      const i = r();
      i ? rt(a, i.length ? lt("div", {
        cls: "grid"
      }, i.map(o)) : lt("div", {
        cls: "empty"
      }, lt("p", null, 'Ningún apartado coincide con "' + W(n.value) + '".'))) : rt(a, "tk" === e[0] ? Mt() : null, t.length ? lt("div", {
        cls: "grid"
      }, t.map(o)) : lt("div", {
        cls: "empty"
      }, lt("b", null, "Apartados de N2"), lt("p", null, "Próximamente. Aquí van a ir las acciones de N2 cuando estén definidas.")), "n1" === e[0] ? lt("p", {
        cls: "hint"
      }, "Arrastra la barra de arriba para mover el panel; – lo oculta sin cerrarlo.") : null, "tk" === e[0] ? lt("p", {
        cls: "hint"
      }, "Copia el gestionando o el escalado del ticket abierto. Llenar cita y Modelo y versión se llenan pegando la data con el ticket en Editar.") : null, "her" === e[0] ? lt("p", {
        cls: "hint"
      }, "Diagnóstico rápido: un clic empieza a grabar y el panel queda como barrita. Reproduce el fallo y toca ■ para terminar: se descarga el .md con lo que falló. Si la página se recarga, toca el marcador y sigue.") : null);
    };
    if (n.addEventListener("input", l), n.addEventListener("keydown", e => {
      if ("Enter" === e.key) {
        const e = r();
        e && e[0] && Lt(e[0]);
      } else "Escape" === e.key && n.value && (n.value = "", l());
    }), rt(pt, n, lt("div", {
      cls: "tabs"
    }, jt.map(([t, o]) => lt("button", {
      cls: "tab" + (t === e[0] ? " on" : ""),
      on: {
        click: () => {
          i.tab = t, s(), Nt();
        }
      }
    }, o))), a), l(), pt.scrollTop = 0, !i.min) try {
      n.focus();
    } catch (e) {}
  }
  const Pt = (e, t) => {
    const o = /^(searchText|subheader_search_box|conv-filter-chkb|profilepic|userOnOffStatus|navigation_menu|pro-font|cust_box|req_chat_title|files|filter)$|^qc_|^s2id_/, a = e => W(e).replace(/^\*\s*/, "").replace(/\s*[*:]\s*$/, "").replace(/\s*\*\s*$/, "").slice(0, 80), n = o => e ? W(o).slice(0, t || 150) : W(o) ? "(con texto)" : "", i = e => {
      let t = "";
      return e.ownerDocument.querySelectorAll('h1, h2, h3, h4, legend, [class*="sectionhead" i], [class*="section-title" i], [class*="sectiontitle" i], [class*="section-header" i]').forEach(o => {
        const a = W(o.textContent);
        a && a.length < 70 && 4 & o.compareDocumentPosition(e) && (t = a);
      }), t;
    }, s = [], r = [], l = {};
    be().forEach((e, t) => {
      if (t > 0 && ("on" === e.designMode || e.body && e.body.isContentEditable)) {
        const o = e.defaultView.frameElement;
        return void r.push({
          ventana: t,
          tipo: "editor (iframe)",
          iframe: o && (o.id || o.name) || "",
          etiqueta: o ? a(ye(o)) : "",
          texto: n(e.body && e.body.textContent)
        });
      }
      e.querySelectorAll('[contenteditable="true"]').forEach(e => {
        e.parentElement && e.parentElement.closest('[contenteditable="true"]') || r.push({
          ventana: t,
          tipo: "editor (contenteditable)",
          id: e.id,
          etiqueta: a(ye(e)),
          texto: n(e.textContent)
        });
      }), e.querySelectorAll("input, select, textarea").forEach(r => {
        if ("hidden" === r.type || "file" === r.type || o.test(r.name) || o.test(r.id)) return;
        const c = r.dataset.field || "";
        if (!r.name && !r.id && !c) return;
        const d = ve(r);
        if (!d && "SELECT" !== r.tagName && "TEXTAREA" !== r.tagName && !/udf/i.test(r.name + r.id)) return;
        const p = ye(r), u = {
          ventana: t,
          seccion: i(r),
          etiqueta: a(p),
          obligatorio: /\*/.test(p) || r.required ? "sí" : "",
          name: r.name,
          id: r.id,
          "data-field": c,
          visible: d ? "sí" : "no"
        };
        if ("radio" === r.type || "checkbox" === r.type) {
          const o = [ ...e.querySelectorAll("label[for]") ].find(e => e.htmlFor === r.id), n = a((o || r.parentElement).textContent) || r.value, i = l[t + "|" + r.name];
          if (i) return i.opciones.push(n), void (r.checked && (i.valor = n));
          const c = Object.assign(u, {
            tipo: "radio" === r.type ? "opción única" : "casilla",
            valor: r.checked ? n : "",
            opciones: [ n ]
          });
          return l[t + "|" + r.name] = c, void s.push(c);
        }
        if ("SELECT" === r.tagName) {
          const e = [ ...r.options ].map(e => W(e.textContent)).filter(Boolean), t = Se(r), o = t && t.querySelector(".select2-chosen, .select2-selection__rendered");
          return void s.push(Object.assign(u, {
            tipo: r.multiple ? "lista múltiple" : t ? "lista con buscador" : "lista",
            valor: W(o ? o.textContent : [ ...r.selectedOptions ].map(e => e.textContent).join(", ")),
            opciones: e.length <= 80 ? e : e.slice(0, 30).concat("… (" + e.length + " en total)")
          }));
        }
        const m = "TEXTAREA" === r.tagName ? "texto largo" : /_IN_Display$/.test(r.id) ? "fecha (calendario)" : /^udf_pick_/.test(r.name) ? "buscador" : "texto";
        s.push(Object.assign(u, {
          tipo: m,
          valor: n(r.value)
        }));
      });
    });
    const c = [], d = new Set;
    be().forEach((e, t) => e.querySelectorAll("button, input[type=submit], input[type=button], a.btn, [role=button]").forEach(e => {
      const o = W(e.textContent || e.value || e.title);
      !o || o.length > 40 || !ve(e) || d.has(t + o) || (d.add(t + o), c.push({
        ventana: t,
        texto: o,
        id: e.id,
        name: e.name || ""
      }));
    }));
    const p = new URLSearchParams(location.search);
    return {
      pagina: {
        titulo: document.title,
        ruta: location.pathname,
        modo: p.get("woMode") || "",
        fecha: (new Date).toString(),
        conValores: !!e
      },
      campos: s,
      editores: r,
      botones: c.slice(0, 80)
    };
  }, Rt = /^(sin especificar|seleccionar|--+|-|:|0|no aplica|no asignado|n\/a|null|n\/d|no esta asociado a ningun sitio)$/i, zt = e => String(e || "").replace(/\r/g, "").replace(/[ \t]+$/gm, "").replace(/\n{3,}/g, "\n\n").trim(), It = [ "resumen del caso", "descripcion", "comentario de cierre del ticket" ], Bt = e => zt(e ? null != e.innerText ? e.innerText : e.textContent : ""), Ot = e => String(e).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $t = e => !W(e) || Rt.test(fe(e)), Ht = [ "Estado", "Técnico", "Tipificacion 1", "Tipificacion 2", "Tipificacion 3", "TSJ", "Estado Jira", "ID de la Cita", "Especialidad", "Fecha y hora de la cita", "Nombre completo del medico", "Codigo del medico", "Modelo Dispositivo", "Version APP", "Tipo de Error", "Orden de estudio", "ID de la receta" ], Ut = [ [ "Nombre del usuario", [ "Nombre del paciente", "Nombre del solicitante" ] ], [ "Teléfono", [ "Telefono de contacto del paciente", "Telefono del solicitante", "Telefono origen" ] ], [ "Documento (DUI)", [ "Numero de documento del paciente", "Numero de documento del solicitante" ] ] ], Vt = [ "Estado", "Prioridad", "Técnico", "Grupo", "Nivel", "Fuente", "Modo", "Sitio", "Departamento", "Tipificacion 1", "Tipificacion 2", "Tipificacion 3", "Categoría", "Subcategoría", "Solicitante", "Tipo de solicitante", "Nombre del solicitante", "Numero de documento del solicitante", "Telefono del solicitante", "Fecha de nacimiento del solicitante", "ID de la interaccion", "Canal de origen", "Agente ATU", "Nombre del paciente", "Edad del paciente", "Numero de documento del paciente", "Tipo de documento del paciente", "Telefono de contacto del paciente", "Telefono origen", "Sexo", "Resumen del caso", "Comentario de cierre del ticket", "TSJ", "Estado Jira", "Modelo Dispositivo", "Version APP", "Tipo de Error", "Proveedor ISP", "EMBRACE ID", "ID de la Cita", "Especialidad", "Fecha y hora de la cita", "Fecha de solicitud de la cita", "Queja Aplica", "Orden de estudio", "ID de la receta", "Nombre completo del medico", "Codigo del medico", "Medico Gestor", "¿Se resolvio en llamada?", "Relacionado a programa cronico", "Derivación a especialidad", "Fecha de creación", "Fecha de vencimiento" ], Ft = [ "Descripción", "Descripcion", "Description", "Conversaciones", "Conversación", "Notas" ], Jt = e => Vt.some(t => fe(t) === fe(e).replace(/\s*[:*]+\s*$/, "")), Gt = () => {
    const e = new Set(Vt.concat(Ft).map(e => fe(e))), t = {};
    for (const o of be()) for (const a of o.querySelectorAll("h1,h2,h3,h4,h5,h6,label,legend,b,strong,span,div,td,th,a,p")) {
      if (a.children.length > 1) continue;
      const o = a.textContent;
      if (o.length > 400) continue;
      const n = fe(o).replace(/\s*[:*]+\s*$/, "");
      !n || n.length > 60 || !e.has(n) || (t[n] = t[n] || []).length < 4 && t[n].push(a);
    }
    return t;
  }, Qt = (e, t) => {
    for (const o of t) {
      const t = e[fe(o).replace(/\s*[:*]+\s*$/, "")];
      if (t) {
        const e = t.find(ve) || t[0];
        if (e) return e;
      }
    }
    return null;
  }, Wt = e => {
    const t = e => {
      const t = Bt(e);
      return !t || t.length >= 300 || /^(editar|asignar|acciones|respuesta)$/i.test(t) || Jt(t.split("\n")[0]) ? "" : t;
    };
    let o = e.nextElementSibling;
    for (;o; ) {
      const e = t(o);
      if (e) return e;
      o = o.nextElementSibling;
    }
    let a = e.parentElement;
    for (let o = 0; o < 3 && a; o++, a = a.parentElement) {
      let o = a.nextElementSibling;
      for (;o; ) {
        const e = t(o);
        if (e) return e;
        o = o.nextElementSibling;
      }
      const n = Bt(a).replace(new RegExp("^\\s*" + Ot(W(e.textContent)) + "\\s*[:*]*\\s*"), "");
      if (n && n !== Bt(a) && n.length < 300 && !Jt(n.split("\n")[0])) return n;
    }
    return "";
  }, Xt = (e, t, o, a, n) => {
    if (!e) return "";
    const i = W(e.textContent);
    let s = e;
    for (let e = 0; e < 8 && s.parentElement; e++) {
      s = s.parentElement;
      let e = Bt(s);
      if (!(e.length < i.length + 25)) {
        e = e.replace(new RegExp("^[\\s\\S]{0,80}?" + Ot(i) + "\\s*"), "");
        for (const o of t) {
          const t = e.search(new RegExp("(^|\\n)[ \\t]*" + Ot(o), "i"));
          t > 0 && (e = e.slice(0, t));
        }
        if (e = zt(n ? n(e) : e), e.length >= (a || 1)) return e.length > (o || 6e3) ? e.slice(0, o || 6e3) + "\n\n…(recortado)" : e;
      }
    }
    return "";
  }, Yt = () => {
    const e = new URLSearchParams(location.search).get("woID") || ze().sdp || "", t = [], o = {}, a = (e, a) => {
      o[fe(e)] || (o[fe(e)] = 1, t.push([ e, W(a) ]));
    }, n = Pt(1, 4e3);
    n.campos.forEach(e => {
      const t = W(e.etiqueta);
      t && t.length <= 70 && !/^(subject|title)$/.test(e.name) && a(t, e.valor);
    });
    const i = t.filter(e => !$t(e[1])).length, s = Gt();
    i < 5 && Vt.forEach(e => {
      const t = Qt(s, [ e ]);
      t && a(e, Wt(t));
    });
    let r = "";
    be().forEach(e => {
      if (e !== document && !r && ("on" === e.designMode || e.body && e.body.isContentEditable)) {
        const t = e.defaultView.frameElement;
        t && ve(t) && (r = Bt(e.body));
      }
    }), r || be().forEach(e => e.querySelectorAll('[contenteditable="true"]').forEach(e => {
      r || !ve(e) || e.parentElement && e.parentElement.closest('[contenteditable="true"]') || (r = Bt(e));
    })), r || (r = Xt(Qt(s, [ "Descripción", "Descripcion", "Description" ]), [ "Archivos adjuntos", "Examinar archivos", "Responder a todos", "Conversaciones", "Agregar notas" ], 8e3, 25));
    const l = Xt(Qt(s, [ "Conversaciones", "Conversación", "Notas" ]), [ "Examinar archivos", "Arrastre los archivos" ], 12e3, 40, e => e.replace(/Correo electr[o\xf3]nico\s*Notificaciones del sistema\s*Notas\s*(?:Agregar notas)?/gi, "").replace(/^[ \t]*(Correo electr[o\xf3]nico|Notificaciones del sistema|Notas|Agregar notas|Respuesta|Reenviar|Responder a todos)[ \t]*$/gim, ""));
    let c = "";
    const d = ke([ 'input[name="subject"]', 'input[name="title"]' ], /^titulo( de la solicitud)?$|^asunto$/, "input");
    if (d && W(d.value) && (c = W(d.value)), !c && e) for (const t of be()) {
      const o = [ ...t.querySelectorAll("h1,h2,h3,h4,span,a") ].find(t => t.children.length <= 1 && ve(t) && new RegExp("^#?\\s*" + e + "\\b").test(W(t.textContent)) && W(t.textContent).length > String(e).length + 4);
      if (o) {
        c = W(o.textContent);
        break;
      }
    }
    return c || (c = W(document.title)), c = zt(c).split("\n")[0].replace(new RegExp("^#?\\s*" + (e || "\\d{6,}") + "[\\s:–-]*"), "").split(/\s*(?:Fecha de vencimiento|Vencimiento antes|Solicitante\s*:|Due by|Requester\s*:)\s*/)[0].replace(/\s*[|\xb7-]\s*ServiceDesk.*$/i, "").trim(), 
    {
      num: e,
      asunto: c,
      campos: t,
      desc: r,
      notas: l,
      total: n.campos.length,
      vista: i < 5
    };
  }, Kt = (e, t, o) => {
    const a = /^(nombre|tel[e\xe9]fono|documento|numero de documento|correo|direcci|fecha de nacimiento)/i, n = t => {
      const o = e.campos.find(e => fe(e[0]) === fe(t));
      return o ? o[1] : "";
    }, i = (e, t) => "- **" + e + ":** " + (o && a.test(e) ? "(oculto)" : t), s = o ? e.campos.filter(([e, t]) => /^nombre/i.test(e) && W(t).length > 5 && /\s/.test(W(t))).map(([, e]) => new RegExp(W(e).replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+"), "gi")) : [], r = e => {
      if (!o || !e) return e;
      let t = String(e);
      return s.forEach(e => {
        t = t.replace(e, "(nombre oculto)");
      }), t.replace(/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "(correo oculto)").replace(/(?<!\d)\d{8}-\d(?!\d)/g, "(documento oculto)").replace(/(?<!\d)(?:\+?503[\s-]?)?[267]\d{3}[\s-]?\d{4}(?!\d)/g, "(teléfono oculto)");
    }, l = [], c = [], d = {};
    t ? e.campos.forEach(([e, t]) => {
      $t(t) || (It.includes(fe(e)) ? c.push([ e, t ]) : l.push(i(e, t)));
    }) : (Ht.forEach(e => {
      const t = n(e);
      $t(t) || (d[fe(e)] = 1, l.push(i(e, t)));
    }), Ut.forEach(([e, t]) => {
      const o = t.find(e => !$t(n(e)));
      o && l.push(i(e, n(o)));
    }), [ "Resumen del caso", "Comentario de cierre del ticket" ].forEach(e => {
      const t = n(e);
      $t(t) || c.push([ e, t ]);
    }));
    const p = [ "# Ticket SDP" + (e.num ? " #" + e.num : ""), "" ];
    e.asunto && p.push("**Asunto:** " + r(e.asunto), ""), p.push("> Exportado el " + I() + " " + z() + " desde " + location.hostname + (e.num ? " · " + location.origin + location.pathname + "?woMode=viewWO&woID=" + e.num : ""), ""), 
    l.length && p.push("## Datos del caso", "", ...l, "");
    const u = e => {
      const t = It.indexOf(fe(e));
      return t < 0 ? 99 : t;
    };
    return c.sort((e, t) => u(e[0]) - u(t[0])).forEach(([e, t]) => p.push("## " + e, "", r(zt(t)), "")), 
    e.desc && p.push("## Descripción", "", r(e.desc), ""), e.notas && p.push("## Notas y conversaciones", "", r(e.notas), ""), 
    {
      md: p.join("\n").replace(/\n{3,}/g, "\n\n").trim() + "\n",
      puestos: l.length + c.length
    };
  };
  const Zt = {
    res: "PRUEBA DEL SCRIPT - no es un caso real. Este texto es solo para comprobar que el llenado automatico funciona; debe cambiarse por el resumen real antes de guardar el ticket.",
    mod: "PRUEBA-SM-A057M",
    ver: "0.0.0-PRUEBA"
  };
  const eo = {};
  const to = e => Array.isArray(e) ? !e.some(e => Array.isArray(e) ? e.some(e => W(e)) : W(e)) : !W(String(null == e ? "" : e));
  const oo = () => {
    if (nt = et.contentDocument, it = et.contentWindow, nt && nt.body) {
      Ze && (nt.documentElement.className = "dark");
      try {
        const e = new it.CSSStyleSheet;
        e.replaceSync(st), nt.adoptedStyleSheets = [ e ];
      } catch (e) {
        const t = nt.createElement("style");
        t.textContent = st, nt.head.appendChild(t);
      }
      if (dt = lt("header"), pt = lt("main"), ut = lt("div", {
        cls: "foot"
      }), mt = lt("div", {
        cls: "toast"
      }), nt.body.append(dt, pt, ut, mt), dt.addEventListener("pointerdown", Ct), nt.body.classList.toggle("min", !!i.min), 
      At) try {
        return void Lt(At);
      } catch (e) {}
      const tabPagina = tabDeLaPagina();
      tabPagina && (i.tab = tabPagina), Nt();
    }
  };
  et.addEventListener("load", () => {
    !ot && et.contentDocument && et.contentDocument !== nt && oo();
  }), oo();
  const ao = setInterval(() => {
    if (!ot && window.__n1kitId === tt) return et.isConnected ? void (et.contentDocument === nt && nt.body && nt.body.firstChild || oo()) : (at(), 
    void document.body.appendChild(et));
    clearInterval(ao);
  }, 1500);
})();