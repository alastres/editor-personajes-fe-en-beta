// oveja-vistas.js — la oveja en 8 VISTAS (de perfil es la principal, 90°) desde un modelo 3D sencillo (15 nov 2026).
// Coordenadas 3D: x = de lado (− es su derecha), y = altura, z = hacia delante (el hocico). Se proyecta como en pastor-vistas.js:
//   X = x·cosθ + z·senθ, profundidad = −x·senθ + z·cosθ. Mismos huesos en todas las vistas.
// Ojo: los giros de hueso son en el plano de la pantalla; las patas y el cuello se leen bien de perfil y de 3/4, no de frente.
module.exports = function (U) {
  const { catmull, poli, forma, linea, elipse, tubo, mix, path_, trazo, grupo, r1, P } = U;
  const O = { lana: "#f2e8d8", lanaS: "#c9b8ac", lanaL: "#fffaf0", cara: "#4a3434", caraL: "#6e5048", caraS: "#2e2024", pata: "#4a3434", pezuna: "#22181c", rosa: "#d07a78" };
  const cl = (x, a, b) => Math.max(a, Math.min(b, x));
  const nube = (cx, cy, rx, ry, n, bulto) => { const pts = []; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]); }
    let d = `M ${P(pts[0])}`; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], v = [m[0] - cx, m[1] - cy], l = Math.hypot(v[0], v[1]) || 1, nn = [v[0] / l, v[1] / l];
      d += ` C ${P([a[0] + nn[0] * bulto, a[1] + nn[1] * bulto])} ${P([b[0] + nn[0] * bulto, b[1] + nn[1] * bulto])} ${P(b)}`; } return d + " Z"; };
  const PATAS = [["DelDer", -20, 50], ["DelIzq", 20, 58], ["TrasDer", -20, -46], ["TrasIzq", 20, -38]];

  function vista(th) {
    const R = Math.PI / 180, c = Math.cos(th * R), s = Math.sin(th * R);
    const X = (x, z = 0) => x * c + z * s, Z = (x, z = 0) => -x * s + z * c, P3 = (x, y, z = 0) => [r1(X(x, z)), r1(y)], E = (W, D) => Math.sqrt((W * c) ** 2 + (D * s) ** 2);
    const H = [], hueso = (nombre, padre, o, e, extra = {}) => H.push(Object.assign({ nombre, padre, o, e }, extra));
    const fis = (rig, peso = 1, colgar = false) => ({ fisica: { rigidez: rig, amortiguacion: 0.3, peso, colgar } });
    hueso("lomoAtras", null, P3(0, -138, -60), P3(0, -146, 0));
    hueso("lomoDelante", "lomoAtras", P3(0, -146, 0), P3(0, -144, 58));
    hueso("cuello", "lomoDelante", P3(0, -144, 58), P3(0, -184, 100));
    hueso("cabeza", "cuello", P3(0, -184, 100), P3(0, -171, 165));
    hueso("mandibula", "cabeza", P3(0, -162, 123), P3(0, -152, 165), { habla: 16 });
    for (const [L, sx] of [["Der", -1], ["Izq", 1]]) hueso("oreja" + L, "cabeza", P3(sx * 16, -194, 112), P3(sx * 38, -182, 96), fis(0.42, 0.7));
    hueso("cola1", "lomoAtras", P3(0, -150, -64), P3(0, -138, -84), fis(0.35, 0.9));
    hueso("cola2", "cola1", P3(0, -138, -84), P3(0, -120, -94), fis(0.3, 0.9));
    for (const [n, x, z] of PATAS) { const padre = n.startsWith("Del") ? "lomoDelante" : "lomoAtras";
      hueso("muslo" + n, padre, P3(x, -98, z), P3(x, -55, z)); hueso("cana" + n, "muslo" + n, P3(x, -55, z), P3(x, -14, z)); hueso("pezuna" + n, "cana" + n, P3(x, -14, z), P3(x, -2, z + 7)); }
    hueso("pacer", "lomoDelante", [0, -232], [30, -232], { dial: true, smart: { claves: [{ ang: 90, curva: "suave", huesos: { cuello: 58, cabeza: 22 } }] } });

    const capas = [], capa = (z, id, nombre, svg, extra = {}) => { if (svg) capas.push(Object.assign({ z, id, nombre, svg }, extra)); };
    for (const [n, x, z] of PATAS) { const d = Z(x, z), X0 = X(x, z), col = d < -4 ? O.caraS : O.pata;
      capa(d < -4 ? -20 + d * 0.01 : 20 + d * 0.01, "pata" + n, "Pata " + n, grupo(`data-huesos="muslo${n},cana${n}"`, path_(tubo([[X0, -104, 19], [X0, -55, 15], [X0, -14, 12]], 6), col)) +
        grupo(`data-hueso="pezuna${n}"`, path_(tubo([[X0, -9, 15], [X(x, z + 7), -6, 13]], 4), O.pezuna))); }
    const dCola = Z(0, -88);
    capa(dCola < 0 ? -10 : 10, "cola", "Cola", path_(tubo([[...P3(0, -152, -62), 22], [...P3(0, -138, -84), 18], [...P3(0, -118, -96), 12]], 5), O.lanaS) +
      path_(tubo([[...P3(0, -154, -64), 14], [...P3(0, -140, -84), 11], [...P3(0, -123, -93), 7]], 5), O.lana), { huesos: ["cola1", "cola2"] });
    const rx = E(54, 90), K = rx / 90;
    capa(0, "cuerpo", "Cuerpo de lana", path_(nube(0, -122, rx, 50, 16, 13), O.lanaS) + path_(nube(-3 * s, -128, rx - 6, 46, 15, 12), O.lana) +
      [[-40, -148], [-6, -154], [30, -146], [-24, -120], [14, -122], [46, -128]].map(([z, y]) => path_(nube(z * K, y, 12, 8, 6, 5), O.lanaL, ' opacity="0.8"')).join(""), { huesos: ["lomoAtras", "lomoDelante"] });
    const dCab = Z(0, 128), zc = dCab >= 0 ? 2 : -2;
    capa(dCab >= 0 ? 1 : -1, "cuello-lana", "Lana del cuello", path_(tubo([[...P3(0, -146, 40), 64], [...P3(0, -162, 72), 50], [...P3(0, -180, 100), 36]], 6), O.lana), { huesos: ["lomoDelante", "cuello"] });
    capa(zc - 0.1, "mandibula", "Mandíbula", path_(tubo([[...P3(0, -160, 122), 12], [...P3(0, -156, 152), 9]], 4), O.caraS), { hueso: "mandibula" });
    capa(zc, "cabeza", "Cabeza", path_(tubo([[...P3(0, -186, 104), 40], [...P3(0, -182, 128), 38], [...P3(0, -170, 156), 24]], 6), O.cara) +
      path_(tubo([[...P3(0, -172, 146), 18], [...P3(0, -168, 158), 12]], 4), O.caraL, ' opacity="0.7"') +
      (Z(0, 160) > 0 ? [-1, 1].map((sx) => path_(elipse(X(sx * 4, 162), -169, 1.6 + 0.6 * Math.abs(c), 1.6), O.caraS)).join("") : "") +
      path_(nube(X(0, 110), -204, E(14, 16), 9, 7, 6), O.lana), { hueso: "cabeza" });
    for (const [L, sx] of [["Der", -1], ["Izq", 1]]) { const d = Z(sx * 26, 104);
      capa(zc + (d > Z(0, 120) ? 0.5 : -0.5), "oreja" + L, "Oreja " + L, path_(tubo([[...P3(sx * 16, -194, 112), 13], [...P3(sx * 38, -182, 96), 10], [...P3(sx * 46, -176, 90), 6]], 4), d < 0 ? O.caraS : O.cara) +
        path_(tubo([[...P3(sx * 18, -192, 110), 6], [...P3(sx * 34, -183, 98), 4]], 4), O.rosa, ' opacity="0.7"'), { hueso: "oreja" + L }); }
    // ojos con formas clave (los que se ven en esta vista)
    const ojos = [-1, 1].map((sx) => ({ X: X(sx * 15, 140), f: cl(Z(sx * 15, 140) / 30, 0, 1), sx })).filter((o) => o.f > 0.15);
    const C0 = { lid: 0, low: 0, ceja: 0, cejaIn: 0, k: 1, rubor: 0, px: 0 };
    const ojo = (q) => ojos.map((o) => { const cx = o.X, cy = -186, rx = 6.5 * q.k * cl(o.f, 0.5, 1), ry = 6.2 * q.k, h = -o.sx;   // h: hacia el hocico (de frente, el centro)
      let t = path_(elipse(cx, cy, rx, ry), "#fbf4e8") + path_(elipse(cx + (0.5 * s + q.px) * o.f, cy, 3.6 * cl(o.f, 0.6, 1), 2.2), "#1a1418");
      const top = cy - ry - 8, ys = cy - ry * 0.2 + q.lid * ry * 1.2, yc = cy - ry - 1 + q.lid * (2 * ry + 2), b = [[cx - rx - 2, ys], [cx, yc], [cx + rx + 2, ys]];
      t += path_(poli([[cx - rx - 3, top], [cx + rx + 3, top], ...catmull([...b].reverse(), false, 3)]), O.cara) + trazo(linea(b, 3), O.caraS, 1.8);
      const bot = cy + ry + 7, yb = cy + ry + 1 - q.low * ry; t += path_(poli([[cx + rx + 3, bot], [cx - rx - 3, bot], ...catmull([[cx - rx - 2, cy + ry * 0.3], [cx, yb], [cx + rx + 2, cy + ry * 0.3]], false, 3)]), O.cara);
      const dir = Math.abs(s) > 0.3 ? -Math.sign(s) : h;   // la ceja sube hacia atrás de perfil y hacia fuera de frente
      t += path_(tubo([[cx + dir * 8, cy - 11 + q.ceja - q.cejaIn, 4], [cx, cy - 13 + q.ceja, 3.5], [cx - dir * 8, cy - 11 + q.ceja + q.cejaIn, 2.5]], -4), O.lanaS);
      t += path_(elipse(cx + 4 * Math.sign(s || 1), cy + 10, 0.2 + 6 * q.rubor, 0.2 + 3.5 * q.rubor), O.rosa, ' opacity="0.6"'); return t; }).join("");
    const con = (cc) => { const q = Object.assign({}, C0); for (const [k, v] of Object.entries(cc)) q[k] += v; return ojo(q); };
    if (ojos.length) capa(zc + 0.2, "ojo", "Ojos (formas clave)", ojo(C0), { hueso: "cabeza", formasClave: [["parpadeo", "Parpadeo (solo)", { lid: 1 }], ["alegre", "Alegre", { low: 0.5, ceja: -2, rubor: 1 }],
      ["triste", "Triste", { lid: 0.35, cejaIn: -3 }], ["sorpresa", "Sorpresa", { k: 0.2, ceja: -4 }], ["miedo", "Miedo", { k: 0.15, ceja: -3, cejaIn: -2 }],
      ["enfado", "Enfado", { lid: 0.3, cejaIn: 3, ceja: 1 }], ["pensativo", "Pensativo", { lid: 0.3, px: -1.5 }]].map(([id, nombre, cc]) => ({ id, nombre, svg: con(cc) })) });
    capas.sort((a, b) => a.z - b.z);
    return { giro: th, huesos: H, capas: capas.map(({ z, ...cc }) => cc) };
  }
  const k = (t, huesos, extra = {}) => ({ t, pose: Object.assign({ huesos }, extra) });
  const paso = (a, lA, lB) => ({ musloDelDer: -a, musloTrasIzq: -a * 0.9, canaDelDer: lA, canaTrasIzq: lA, musloDelIzq: a, musloTrasDer: a * 0.9, canaDelIzq: lB, canaTrasDer: lB });
  const acciones = [
    { id: "andar", nombre: "Andar (al trote corto)", duracion: 1, bucle: true, locomocion: { amp: 0 }, claves: [
      k(0, Object.assign(paso(18, 0, 0), { cuello: -2 })), k(0.25, Object.assign(paso(0, 0, 28), { cuello: 2, lomoAtras: -1, __y: -3 })),
      k(0.5, Object.assign(paso(-18, 0, 0), { cuello: -2 })), k(0.75, Object.assign(paso(0, 28, 0), { cuello: 2, lomoAtras: 1, __y: -3 }))] },
    { id: "pacer", nombre: "Pacer", duracion: 3.4, bucle: true, locomocion: { amp: 0 }, claves: [
      k(0, { pacer: 0 }), k(0.8, { pacer: 90, mandibula: 0 }), k(1.1, { pacer: 90, mandibula: 9 }), k(1.4, { pacer: 90, mandibula: 0 }), k(1.7, { pacer: 90, mandibula: 9 }),
      k(2.0, { pacer: 90, mandibula: 0 }), k(2.3, { pacer: 90, mandibula: 9 }), k(2.6, { pacer: 90, mandibula: 0 }), k(3.4, { pacer: 0 })] },
    { id: "balar", nombre: "Balar", duracion: 1.8, bucle: false, locomocion: { amp: 0 }, claves: [
      k(0, {}, { cara: {} }), k(0.35, { cuello: -16, cabeza: -10, mandibula: 22, lomoDelante: -2 }, { cara: { sorpresa: 0.3 } }),
      k(0.6, { cuello: -18, cabeza: -12, mandibula: 18, lomoDelante: -2 }, { cara: { sorpresa: 0.3 } }), k(0.85, { cuello: -16, cabeza: -10, mandibula: 24, lomoDelante: -2 }, { cara: { alegre: 0.3 } }),
      k(1.3, { cuello: -4, cabeza: -2, mandibula: 0 }, { cara: { alegre: 0.6 } }), k(1.8, {}, { cara: {} })] },
    { id: "mirar", nombre: "Mirar a la cámara (cuando mira a la derecha; a la izquierda, cabeza +90)", duracion: 2, bucle: false, locomocion: { amp: 0 }, claves: [
      { t: 0, pose: { cabeza: 0, huesos: {} } }, { t: 0.5, pose: { cabeza: -90, huesos: {}, cara: { alegre: 0.4 } } }, { t: 1.6, pose: { cabeza: -90, huesos: {}, cara: { alegre: 0.6 } } }, { t: 2, pose: { cabeza: 0, huesos: {} } }] },
  ];
  const [principal, ...otras] = [90, 45, 0, 135, 180, -45, -90, -135].map(vista);
  return { id: "oveja-libre", nombre: "Oveja (marioneta libre compleja)", tipo: "libre",
    libre: { giro: 90, huesos: principal.huesos, capas: principal.capas, vistas: otras, clavados: [], respira: { hueso: "lomoDelante", grados: 0.8, periodo: 2.6 } }, acciones, opciones: {}, colores: { auto: {} },
    notas: "Generado por marioneta-compleja.js + oveja-vistas.js (15 nov 2026). 8 vistas; la principal es de perfil (giro 90 = mira a la derecha). 22 huesos: patas de tres tramos, mandíbula que bala con la voz, orejas y cola con física, dial «pacer». Respira sola.",
    piezas: [], variantes: {}, controles: [] };
};
