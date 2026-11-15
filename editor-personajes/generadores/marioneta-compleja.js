// marioneta-compleja.js — genera dos marionetas libres complejas (15 nov 2026):
//   personajes/eliab-pastor.json  pastor en 8 vistas (pastor-vistas.js) con 63 huesos: columna en 3 tramos, cuello, hombros (clavículas), dedos con
//                                 falanges, tobillo y dedos del pie, cara con 17 formas clave (párpados, cejas en 3 puntos,
//                                 mejillas, boca y barbilla) que se mueven solas con la voz y las emociones, ropa por capas
//                                 con física (faja, zurrón, cinta del pelo), cayado como variante y diales Smart Bones (puño, señalar).
//   personajes/oveja-libre.json   oveja en 8 vistas (oveja-vistas.js) con 22 huesos: patas de tres tramos, mandíbula que bala, orejas y cola con física
//                                 y un dial «pacer» que baja el cuello.
// Uso:  node editor-personajes/generadores/marioneta-compleja.js      (desde Videos/shorts-flow). Sobrescribe los dos JSON.
const fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "..", "..", "personajes");
const r1 = (v) => Math.round(v * 10) / 10, P = (p) => `${r1(p[0])} ${r1(p[1])}`;

// ---------------------------------------------------------------- geometría (solo M L C Z absolutos: lo que entiende rig2d.js)
// Catmull-Rom cerrada o abierta muestreada a polígono denso: formas orgánicas que se doblan bien con los huesos
function catmull(pts, cerrado = true, n = 4) {
  const out = [], N = pts.length, g = (i) => (cerrado ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]);
  const segs = cerrado ? N : N - 1;
  for (let i = 0; i < segs; i++) { const p0 = g(i - 1), p1 = g(i), p2 = g(i + 1), p3 = g(i + 2);
    for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t;
      out.push([0, 1].map((c) => 0.5 * (2 * p1[c] + (-p0[c] + p2[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (-p0[c] + 3 * p1[c] - 3 * p2[c] + p3[c]) * t3))); } }
  if (!cerrado) out.push(pts[N - 1]);
  return out;
}
const poli = (pts, cerrado = true) => "M " + pts.map(P).join(" L ") + (cerrado ? " Z" : "");
const forma = (pts, n = 4) => poli(catmull(pts, true, n));
const linea = (pts, n = 4) => poli(catmull(pts, false, n), false);
function elipse(cx, cy, rx, ry) { const k = 0.5523, a = rx * k, b = ry * k;
  return `M ${P([cx + rx, cy])} C ${P([cx + rx, cy + b])} ${P([cx + a, cy + ry])} ${P([cx, cy + ry])} C ${P([cx - a, cy + ry])} ${P([cx - rx, cy + b])} ${P([cx - rx, cy])} C ${P([cx - rx, cy - b])} ${P([cx - a, cy - ry])} ${P([cx, cy - ry])} C ${P([cx + a, cy - ry])} ${P([cx + rx, cy - b])} ${P([cx + rx, cy])} Z`; }
// tubo: línea central [[x, y, ancho]…] → contorno cerrado con puntas redondas, con un punto cada `paso` (se dobla suave);
// paso negativo = ese número fijo de puntos por tramo (las formas clave necesitan el mismo número de puntos en todas)
function tubo(cs, paso = 7) {
  const d = []; for (let i = 0; i < cs.length - 1; i++) { const a = cs[i], b = cs[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = paso < 0 ? -paso : Math.max(1, Math.round(L / paso));
    for (let k = 0; k < n; k++) { const t = k / n; d.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]); } }
  d.push(cs[cs.length - 1]);
  const nor = d.map((p, i) => { const a = d[Math.max(0, i - 1)], b = d[Math.min(d.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; });
  const izq = d.map((p, i) => [p[0] + nor[i][0] * p[2] / 2, p[1] + nor[i][1] * p[2] / 2]), der = d.map((p, i) => [p[0] - nor[i][0] * p[2] / 2, p[1] - nor[i][1] * p[2] / 2]);
  const tapa = (p, nr, sg) => { const r = p[2] / 2, a0 = Math.atan2(nr[1], nr[0]), o = []; for (let k = 1; k < 6; k++) { const a = a0 + sg * Math.PI * k / 6; o.push([p[0] + Math.cos(a) * r, p[1] + Math.sin(a) * r]); } return o; };
  const fin = tapa(d[d.length - 1], nor[nor.length - 1], -1), ini = tapa(d[0], [-nor[0][0], -nor[0][1]], -1);
  return poli([...izq, ...fin, ...der.reverse(), ...ini]);
}
const mix = (a, b, t) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
const path_ = (d, fill, extra = "") => `<path d="${d}" fill="${fill}"${extra}/>`;
const trazo = (d, color, w, extra = "") => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
const grupo = (attrs, s) => `<g ${attrs}>${s}</g>`;

// ---------------------------------------------------------------- paleta (personajes cálidos sobre entornos fríos)
const C = { piel: "#c8784e", pielS: "#8c4448", pielL: "#f2a874", nariz: "#b0604c", boca: "#3a1424", labio: "#b4584e", mejilla: "#e07a6a",
  pelo: "#3a2420", peloS: "#24161a", peloL: "#6a4a40", barba: "#4a2e24", ojo: "#fbf4e8", pupila: "#1a1418",
  ropa: "#c98a3a", ropaS: "#8a4e2a", ropaL: "#ffd08a", cenefa: "#7a3a2c", faja: "#b8433a", fajaS: "#7a2a30", fajaL: "#f08070",
  cinta: "#efe2c4", cintaS: "#b8a284", cuero: "#7a4a2a", cueroS: "#4e2e1e", cueroL: "#a8744a", madera: "#8a5a34", maderaL: "#c08a54", sandalia: "#5a3424" };

// ================================================================= ELIAB, EL PASTOR: en pastor-vistas.js (8 vistas desde un modelo 3D sencillo)

// ================================================================= LA OVEJA: en oveja-vistas.js (8 vistas; la principal, de perfil)

const U = { catmull, poli, forma, linea, elipse, tubo, mix, path_, trazo, grupo, r1, P };
for (const j of [require("./pastor-vistas.js")(U), require("./oveja-vistas.js")(U)]) {
  const f = path.join(DIR, j.id + ".json");
  fs.writeFileSync(f, JSON.stringify(j, null, 1) + "\n");
  console.log(`${j.id}: ${j.libre.huesos.length} huesos, ${j.libre.capas.length} capas, ${j.libre.capas.reduce((s, c) => s + (c.formasClave || []).length, 0)} formas clave, ${j.libre.huesos.filter((h) => h.fisica).length} con física, ${j.acciones.length} acciones → ${path.relative(process.cwd(), f)}`);
}
