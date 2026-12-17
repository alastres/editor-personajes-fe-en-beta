// proyectos.js — PROYECTOS del editor: botón en la barra de arriba con el proyecto abierto, y ventana para crear uno nuevo, abrir otro,
// ver los recientes o volver a la biblioteca común. Un proyecto es una carpeta en cualquier sitio (servidor.js, «PROYECTOS»): sus
// personajes, escenas, shorts y láminas van dentro; lo común (acciones, andares, personajes de base) sigue en la biblioteca.
// Para elegir carpeta: en la app de escritorio, la ventana de Windows; en el navegador, un explorador de carpetas propio.
// Va después de herramientas.js e interfaz.js. Expone window.Proyectos = { abrirVentana, elegirCarpeta, estado }.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const h = (tag, at = {}, ...hijos) => { const e = document.createElement(tag); for (const k in at) k === "class" ? (e.className = at[k]) : k.startsWith("on") ? e.addEventListener(k.slice(2), at[k]) : e.setAttribute(k, at[k]); hijos.forEach((c) => c != null && e.append(c)); return e; };
  const post = async (url, b) => { const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b || {}) }); const j = await r.json().catch(() => ({})); if (!r.ok || j.error) throw new Error(j.error || "No se pudo"); return j; };
  const D = window.Dialogo;
  let estado = { activo: null, recientes: [], biblioteca: "" };
  const cargar = async () => { try { estado = await (await fetch("/api/proyecto")).json(); } catch {} pintarBoton(); return estado; };

  // ---- botón de la barra
  const ICO = '<path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>';
  const boton = h("button", { class: "proyecto-btn", title: "Proyecto: crear, abrir o cambiar de proyecto" });
  boton.innerHTML = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${ICO}</svg><span></span>`;
  boton.addEventListener("click", () => abrirVentana());
  function pintarBoton() { boton.querySelector("span").textContent = estado.activo ? estado.activo.nombre : "Biblioteca común";
    boton.classList.toggle("sin-proyecto", !estado.activo); boton.title = estado.activo ? `Proyecto «${estado.activo.nombre}»\n${estado.activo.ruta}\nClic: cambiar de proyecto` : "Sin proyecto: estás en la biblioteca común. Clic: crear o abrir un proyecto"; }
  const ponerBoton = () => { const marca = $("header.barra .marca"); if (marca && !boton.isConnected) marca.after(boton); };
  ponerBoton(); setTimeout(ponerBoton, 0);

  // ---- al cambiar de proyecto (aquí o en otra pestaña), la página se recarga con lo del proyecto nuevo
  try { const es = new EventSource("/api/eventos"); es.onmessage = (ev) => { try { if (JSON.parse(ev.data).tipo === "proyecto") setTimeout(() => location.reload(), 150); } catch {} }; } catch {}

  // ---- ventana de proyectos
  async function abrirVentana() { await cargar(); const a = estado.activo;
    const err = h("p", { class: "proy-error", hidden: "" }), fallo = (e) => { err.hidden = false; err.textContent = String(e.message || e); };
    const actual = a ? h("div", { class: "proy-actual" }, h("div", {}, h("b", {}, a.nombre), h("div", { class: "tenue proy-ruta" }, a.ruta)),
        h("div", { class: "proy-botones" }, h("button", { onclick: () => post("/api/proyecto/mostrar").catch(fallo) }, "Mostrar la carpeta"), h("button", { onclick: () => post("/api/proyecto/cerrar").catch(fallo), title: "Cierra el proyecto y vuelve a la biblioteca común (lo de siempre)" }, "Volver a la biblioteca")))
      : h("div", { class: "proy-actual" }, h("div", {}, h("b", {}, "Biblioteca común"), h("div", { class: "tenue" }, "No hay ningún proyecto abierto: lo que crees va a la biblioteca, que comparten todos.")));
    const recientes = h("ul", { class: "proy-recientes" });
    if (!estado.recientes.length) recientes.append(h("li", { class: "vacio tenue" }, "Aún no hay proyectos recientes."));
    for (const r of estado.recientes) recientes.append(h("li", { class: r.existe ? "" : "falta" },
      h("button", { class: "proy-abrir", disabled: r.existe ? null : "", title: r.ruta, onclick: () => post("/api/proyecto/abrir", { ruta: r.ruta }).catch(fallo) }, h("b", {}, r.nombre), h("span", { class: "tenue proy-ruta" }, r.existe ? r.ruta : "No se encuentra: " + r.ruta)),
      h("button", { class: "proy-olvidar", title: "Quitar de la lista (no borra nada)", onclick: async (ev) => { ev.stopPropagation(); await post("/api/proyecto/olvidar", { ruta: r.ruta }).catch(fallo); abrirVentana(); } }, "✕")));
    recientes.querySelectorAll("[disabled]").forEach((b) => b.getAttribute("disabled") === "null" && b.removeAttribute("disabled"));
    const nuevo = h("button", { class: "primario", onclick: () => nuevoProyecto().catch(fallo) }, "＋ Nuevo proyecto…");
    const abrir = h("button", { onclick: async () => { const r = await elegirCarpeta({ titulo: "Abrir un proyecto", abrir: true }); if (r) post("/api/proyecto/abrir", { ruta: r }).catch(fallo); } }, "Abrir proyecto…");
    D.modal("Proyectos", h("div", { class: "hm-cuerpo proy" }, actual, h("div", { class: "proy-acciones" }, nuevo, abrir), err, h("h4", {}, "Recientes"), recientes,
      h("p", { class: "ayuda" }, "Cada proyecto es una carpeta donde tú quieras, con sus personajes, escenas, shorts, láminas y renders. Las acciones, los andares y los personajes de base están en la biblioteca común y se ven en todos.")), []); }

  async function nuevoProyecto() { const nombre = D ? await D.pedir("Nuevo proyecto", { ayuda: "Por ejemplo: «Largo 18 · El hijo pródigo» o «Shorts de Navidad». Después eliges en qué carpeta guardarlo.", aceptar: "Elegir carpeta…", marcador: "Nombre del proyecto" }) : prompt("Nombre del proyecto");
    if (!nombre || !nombre.trim()) return; const carpeta = await elegirCarpeta({ titulo: `¿Dónde guardo «${nombre.trim()}»?`, guardar: true }); if (!carpeta) return;
    await post("/api/proyecto/nuevo", { carpeta, nombre: nombre.trim() }); }

  // ---- elegir una carpeta: la ventana del sistema en la app de escritorio; si no, un explorador propio (servidor: /api/carpetas)
  async function elegirCarpeta({ titulo = "Elegir carpeta", abrir = false, guardar = false } = {}) {
    if (window.feApp?.elegirCarpeta) { const r = await window.feApp.elegirCarpeta({ titulo }); return r || null; }
    return new Promise((ok) => { let fin = false, actualR = ""; const acabar = (v) => { if (fin) return; fin = true; ok(v); D.cerrar(); };
      const ruta = h("div", { class: "proy-ruta-actual" }), lista = h("ul", { class: "proy-carpetas" }), sitios = h("div", { class: "proy-sitios" }), aviso = h("p", { class: "proy-error", hidden: "" });
      const elegir = h("button", { class: "primario", onclick: () => actualR && acabar(actualR) }, guardar ? "Guardar aquí" : "Elegir esta carpeta");
      const subir = h("button", { title: "Carpeta de arriba" }, "↑ Subir");
      async function ir(r) { let j; try { j = await (await fetch("/api/carpetas?ruta=" + encodeURIComponent(r || ""))).json(); } catch { j = { error: "No responde el servidor" }; }
        if (j.error) { aviso.hidden = false; aviso.textContent = j.error; return; } aviso.hidden = true; actualR = j.ruta;
        ruta.textContent = j.ruta || "Unidades"; elegir.disabled = !j.ruta || (abrir && !j.proyecto); elegir.textContent = abrir ? (j.proyecto ? "Abrir este proyecto" : "Elige una carpeta de proyecto") : guardar ? "Guardar aquí" : "Elegir esta carpeta";
        subir.disabled = j.padre == null; subir.onclick = () => ir(j.padre || "");
        sitios.replaceChildren(...(j.sitios || []).map((s) => h("button", { class: "mini", onclick: () => ir(s.ruta) }, s.nombre)));
        lista.replaceChildren(); if (!j.carpetas.length) lista.append(h("li", { class: "vacio tenue" }, "No hay carpetas dentro."));
        for (const c of j.carpetas) lista.append(h("li", { class: c.proyecto ? "es-proyecto" : "", title: c.ruta, onclick: () => (abrir && c.proyecto ? acabar(c.ruta) : ir(c.ruta)) }, h("span", {}, c.proyecto ? "🎬" : "📁"), h("span", {}, c.nombre), c.proyecto ? h("span", { class: "tenue" }, abrir ? "abrir" : "proyecto") : null)); }
      // carpeta nueva dentro de la actual (una fila con su nombre, sin otra ventana encima)
      const nomNueva = h("input", { type: "text", placeholder: "Nombre de la carpeta nueva" }), filaNueva = h("div", { class: "proy-nueva", hidden: "" }, nomNueva,
        h("button", { onclick: async () => { const n = nomNueva.value.trim(); if (!n) return; try { const j = await post("/api/carpetas/nueva", { ruta: actualR, nombre: n }); filaNueva.hidden = true; nomNueva.value = ""; ir(j.ruta); } catch (e) { aviso.hidden = false; aviso.textContent = e.message; } } }, "Crear"));
      nomNueva.addEventListener("keydown", (ev) => { if (ev.key === "Enter") { ev.preventDefault(); filaNueva.querySelector("button").click(); } });
      const nueva = guardar ? h("button", { onclick: () => { filaNueva.hidden = !filaNueva.hidden; if (!filaNueva.hidden) nomNueva.focus(); } }, "Carpeta nueva") : null;
      const caja = D.modal(titulo, h("div", { class: "hm-cuerpo proy" }, sitios, h("div", { class: "proy-nav" }, subir, ruta), filaNueva, lista, aviso), [nueva, h("button", { onclick: () => acabar(null) }, "Cancelar"), elegir].filter(Boolean));
      caja.parentNode._alCerrar = () => { if (!fin) { fin = true; ok(null); } };
      ir(estado.activo ? estado.activo.ruta.replace(/[\\/][^\\/]+$/, "") : estado.biblioteca ? estado.biblioteca.replace(/[\\/][^\\/]+$/, "") : ""); }); }

  cargar();
  window.Proyectos = { abrirVentana, elegirCarpeta, estado: () => estado, cargar };
})();
