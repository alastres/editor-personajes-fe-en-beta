// pastor-vistas.js — Eliab, el pastor, en 8 VISTAS (0, ±45, ±90, ±135, 180°) sacadas de un modelo 3D sencillo (15 nov 2026).
// Cada parte tiene una posición (x, y, z) en la vista de frente (z hacia la cámara) y se proyecta con el giro θ:
//   X = x·cosθ + z·senθ      profundidad = −x·senθ + z·cosθ   (θ > 0: mira a la derecha de la pantalla)
// Todas las vistas tienen LOS MISMOS HUESOS (mismos nombres), así una pose, una acción o una forma clave sirve en cualquiera.
// Las capas de la cabeza llevan parte: "cabeza", para que la cabeza pueda girar aparte del cuerpo (comun/libre.js, vistas).
// Lo usa marioneta-compleja.js: module.exports = (helpers) → personaje.
module.exports = function (U) {
  const { catmull, poli, forma, linea, elipse, tubo, mix, path_, trazo, grupo, r1, P } = U;
  const C = { piel: "#c8784e", pielS: "#8c4448", pielL: "#f2a874", nariz: "#b0604c", boca: "#3a1424", labio: "#b4584e", mejilla: "#e07a6a",
    pelo: "#3a2420", peloS: "#24161a", peloL: "#6a4a40", barba: "#4a2e24", ojo: "#fbf4e8", pupila: "#1a1418",
    ropa: "#c98a3a", ropaS: "#8a4e2a", ropaL: "#ffd08a", cenefa: "#7a3a2c", faja: "#b8433a", fajaS: "#7a2a30", fajaL: "#f08070",
    cinta: "#efe2c4", cintaS: "#b8a284", cuero: "#7a4a2a", cueroS: "#4e2e1e", cueroL: "#a8744a", madera: "#8a5a34", maderaL: "#c08a54", sandalia: "#5a3424" };
  const LADOS = [["Der", -1], ["Izq", 1]];
  // dedos: [nombre, largos de las falanges, desplazamiento en la mano, ancho, altura de la base, oscurecido (los de detrás)]
  const DEDOS = [["menique", [11, 8, 7], 8, 7, -214, 0.34], ["anular", [14, 10, 8], 4, 8, -212, 0.22], ["corazon", [15, 11, 9], 0, 8.5, -211, 0.1], ["indice", [14, 10, 8], -4, 8.5, -212, 0]];
  const lerp = (a, b, t) => a + (b - a) * t, cl = (x, a, b) => Math.max(a, Math.min(b, x));

  function vista(th) {
    const R = Math.PI / 180, c = Math.cos(th * R), s = Math.sin(th * R), sg = s >= 0 ? 1 : -1;
    const X = (x, z = 0) => x * c + z * s, Z = (x, z = 0) => -x * s + z * c, P3 = (x, y, z = 0) => [r1(X(x, z)), r1(y)];
    const E = (W, D) => Math.sqrt((W * c) ** 2 + (D * s) ** 2);   // media anchura vista de una sección elíptica
    // ------------------------------------------------ huesos
    const H = [], hueso = (nombre, padre, o, e, extra = {}) => H.push(Object.assign({ nombre, padre, o, e }, extra));
    hueso("cadera", null, [0, -262], [0, -318]); hueso("vientre", "cadera", [0, -318], [0, -372]); hueso("pecho", "vientre", [0, -372], [0, -432]);
    hueso("cuello", "pecho", [0, -432], [0, -458]); hueso("cabeza", "cuello", [0, -458], [0, -600]);
    const ps = (sx) => -sx;   // hacia dónde mira la palma en la pantalla (fijo por mano en todas las vistas: las poses valen en todas)
    const MUN = {};
    for (const [L, sx] of LADOS) { const p = ps(sx);
      hueso("clav" + L, "pecho", P3(sx * 14, -428, -20), P3(sx * 80, -424));
      hueso("brazo" + L, "clav" + L, P3(sx * 80, -424), P3(sx * 96, -334));
      hueso("antebrazo" + L, "brazo" + L, P3(sx * 96, -334), P3(sx * 104, -248));
      const W0 = X(sx * 104); MUN[L] = W0;
      hueso("mano" + L, "antebrazo" + L, [r1(W0), -248], [r1(W0 - p * 2), -212]);
      for (const [nm, largos, dx, , y0] of DEDOS) { let o = [W0 - p * (2 + dx), y0], padre = "mano" + L; const dl = Math.hypot(0.08, 1);
        largos.forEach((lg, k) => { const e = [o[0] + (p * 0.08) / dl * lg, o[1] + lg / dl]; hueso(nm + L + (k + 1), padre, o.map(r1), e.map(r1)); padre = nm + L + (k + 1); o = e; }); }
      hueso("pulgar" + L + "1", "mano" + L, [r1(W0 + p * 7), -242], [r1(W0 + p * 12), -226]);
      hueso("pulgar" + L + "2", "pulgar" + L + "1", [r1(W0 + p * 12), -226], [r1(W0 + p * 13), -213]);
      hueso("muslo" + L, "cadera", P3(sx * 30, -262), P3(sx * 32, -142));
      hueso("pierna" + L, "muslo" + L, P3(sx * 32, -142), P3(sx * 33, -32));
      hueso("pie" + L, "pierna" + L, P3(sx * 33, -32), P3(sx * 43, -12, 20));
      hueso("dedosPie" + L, "pie" + L, P3(sx * 43, -12, 20), P3(sx * 48, -6, 32));
    }
    const fis = (rig, peso = 1, colgar = true) => ({ fisica: { rigidez: rig, amortiguacion: 0.3, peso, colgar } });
    hueso("fajaA1", "cadera", P3(46, -312, 34), P3(50, -272, 34), fis(0.35, 1.2)); hueso("fajaA2", "fajaA1", P3(50, -272, 34), P3(54, -238, 34), fis(0.3, 1, false));
    hueso("fajaB1", "cadera", P3(54, -312, 30), P3(64, -278, 30), fis(0.4, 1.1)); hueso("fajaB2", "fajaB1", P3(64, -278, 30), P3(72, -246, 30), fis(0.3, 1, false));
    hueso("bolsa", "cadera", P3(-60, -298, 34), P3(-60, -242, 34), fis(0.3, 1.6));
    hueso("cintaA1", "cabeza", P3(58, -570, -22), P3(80, -550, -34), fis(0.3, 0.8)); hueso("cintaA2", "cintaA1", P3(80, -550, -34), P3(96, -524, -44), fis(0.25, 0.8, false));
    hueso("cintaB1", "cabeza", P3(54, -566, -24), P3(70, -540, -36), fis(0.35, 0.8)); hueso("cintaB2", "cintaB1", P3(70, -540, -36), P3(78, -512, -44), fis(0.25, 0.8, false));
    hueso("cayado", "manoIzq", P3(112, -228, 4), P3(112, -570, 4));
    for (const [L, sx] of LADOS) {
      const curl = (pulgar, menos = []) => { const hs = {}; for (const [nm] of DEDOS) if (!menos.includes(nm)) Object.assign(hs, { [nm + L + "1"]: sx * 70, [nm + L + "2"]: sx * 85, [nm + L + "3"]: sx * 55 });
        if (pulgar) Object.assign(hs, { ["pulgar" + L + "1"]: -sx * 20, ["pulgar" + L + "2"]: -sx * 35 }); return hs; };
      hueso("puno" + L, "mano" + L, [r1(MUN[L] + sx * 26), -240], [r1(MUN[L] + sx * 46), -240], { dial: true, smart: { claves: [{ ang: 90, curva: "suave", huesos: curl(true) }] } });
      hueso("senala" + L, "mano" + L, [r1(MUN[L] + sx * 26), -220], [r1(MUN[L] + sx * 46), -220], { dial: true, smart: { claves: [{ ang: 90, curva: "suave", huesos: curl(true, ["indice"]) }] } });
    }

    // ------------------------------------------------ capas (cada una con su profundidad z; al final se ordenan)
    const capas = [], capa = (z, id, nombre, svg, extra = {}) => { if (svg) capas.push(Object.assign({ z, id, nombre, svg }, extra)); };
    const dBrazo = (sx) => Z(sx * 80), zBrazo = (sx) => (dBrazo(sx) < -20 ? -30 + dBrazo(sx) * 0.01 : 20 + dBrazo(sx) * 0.1);
    // ---- piernas y pies (el pie se ve detrás de la pierna cuando la punta se aleja)
    for (const [L, sx] of LADOS) { const hs = `muslo${L},pierna${L},pie${L}`, ax = X(sx * 33);
      const pierna = grupo(`data-huesos="${hs}"`, path_(tubo([[X(sx * 30), -250, 32], [X(sx * 32), -142, 26], [ax, -40, 19], [ax, -26, 18]]), C.piel) +
        trazo(linea([[X(sx * 32) + 8, -130], [X(sx * 33) + 9, -80], [ax + 7, -44]]), C.pielS, 3, ' opacity="0.5"'));
      const hx = X(sx * 33, -8), tx = X(sx * 44, 30), fw = 13 + 13 * Math.abs(c);
      const pie = grupo(`data-huesos="pie${L},dedosPie${L}"`, path_(tubo([[hx, -3, 9], [tx, -3, 9]]), C.sandalia) + path_(tubo([[hx, -12, fw], [tx, -10, fw * 0.85]]), C.piel) +
        trazo(linea([[lerp(hx, tx, 0.3), -21], [lerp(hx, tx, 0.65), -16]]), C.sandalia, 4) + trazo(linea([[ax - 9, -34], [ax, -36], [ax + 9, -34]]), C.sandalia, 4) +
        path_(elipse(tx, -9, 4, 3), C.pielL, ' opacity="0.6"'));
      capa(-50 + Z(sx * 30) * 0.1, "pierna" + L, `Pierna ${L === "Der" ? "derecha" : "izquierda"} y sandalia`, c < -0.2 ? pie + pierna : pierna + pie);
    }
    // ---- cuello
    const nw = E(21, 20);
    capa(-2, "cuello", "Cuello", path_(forma([[-nw, -474], [nw, -474], [nw + 2, -430], [nw + 5, -404], [0, -398], [-nw - 5, -404], [-nw - 2, -430]]), C.piel) +
      path_(forma([[-nw, -474], [nw, -474], [nw + 1, -452], [0, -446], [-nw - 1, -452]]), C.pielS, ' opacity="0.55"'), { huesos: ["cabeza", "cuello", "pecho"] });
    // ---- túnica (secciones elípticas: anchura W de frente, fondo D de lado)
    const FILAS = [[-408, 86, 44], [-392, 76, 46], [-360, 68, 46], [-322, 61, 44], [-280, 64, 46], [-220, 70, 50], [-170, 76, 54], [-132, 80, 56]];
    const Esh = E(84, 40), En = E(28, 26), dip = 18 * Math.max(0, c), xc = 26 * s;
    const lado = FILAS.map(([y, W, D]) => [E(W, D), y]), Eh = lado[lado.length - 1][0];
    const der = [[lerp(xc, En, 0.55), -430 + dip * 0.25], [En, -431], [lerp(En, Esh, 0.35), -434], [lerp(En, Esh, 0.75), -432], [Esh, -424], ...lado];
    const tunica = [[xc, -430 + dip], ...der, [Eh * 0.5, -126], [0, -124], [-Eh * 0.5, -126], ...der.slice().reverse().map(([x, y]) => [-x, y])].map(([x, y], i, a) => [x, y]);
    // la izquierda de la túnica en el escote: con giro, el centro del escote se desplaza (xc) y los lados siguen siendo ±En
    const sombraT = [...lado.slice(1).map(([x, y]) => [x, y]), [Eh - 24, -128], ...lado.slice(1).reverse().map(([x, y]) => [x - 22, y])];
    let tun = path_(forma(tunica), C.ropa) + path_(forma(sombraT), C.ropaS, ' opacity="0.55"') +
      path_(forma([[-Eh + 1, -150], [0, -144], [Eh - 1, -150], [Eh, -132], [Eh * 0.5, -126], [0, -124], [-Eh * 0.5, -126], [-Eh, -132]]), C.cenefa) +
      trazo(linea([[-Eh + 2, -141], [0, -135], [Eh - 2, -141]]), C.ropaL, 2.5, ' stroke-dasharray="6 7" opacity="0.8"') +
      trazo(linea([[-Esh, -420], [-lerp(En, Esh, 0.75), -428], [-lerp(En, Esh, 0.35), -432]]), C.ropaL, 3, ' opacity="0.7"');
    if (Math.abs(s) < 0.8) tun += trazo(linea([[34 * s, -300], [34 * s + 1, -220], [36 * s, -150]]), C.ropaS, 4, ' opacity="0.6"');
    if (c > 0.3) tun += trazo(linea([[-En, -431], [lerp(xc, -En, 0.55), -430 + dip * 0.25], [xc, -430 + dip], [lerp(xc, En, 0.55), -430 + dip * 0.25], [En, -431]]), C.ropaS, 5);
    else if (c < -0.3) tun += trazo(linea([[-En, -431], [0, -428], [En, -431]]), C.ropaS, 5);
    else tun += trazo(linea([[sg * (En - 14), -431], [xc, -430 + dip], [sg * En, -433]]), C.ropaS, 5);
    capa(0, "tunica", "Túnica", tun, { huesos: ["pecho", "vientre", "cadera", "clavDer", "clavIzq", "musloDer", "musloIzq"] });
    // ---- faja (se ve el nudo y sus colas solo si están de cara)
    const Eb = E(63, 46), dNudo = Z(46, 34);
    let faja = grupo('data-huesos="vientre,cadera"', path_(forma([[-Eb, -332], [0, -337], [Eb, -332], [Eb + 2, -318], [Eb + 1, -304], [0, -299], [-Eb - 1, -304], [-Eb - 2, -318]]), C.faja) +
      trazo(linea([[-Eb + 1, -318], [0, -320], [Eb - 1, -318]]), C.fajaL, 3, ' opacity="0.7"'));
    if (dNudo > -5) { const K = P3(46, -316, 34);
      faja += grupo('data-huesos="fajaB1,fajaB2"', path_(tubo([[...P3(54, -312, 30), 10], [...P3(64, -278, 30), 9], [...P3(72, -246, 30), 8]]), C.fajaS)) +
        grupo('data-huesos="fajaA1,fajaA2"', path_(tubo([[...P3(46, -312, 34), 11], [...P3(50, -272, 34), 10], [...P3(54, -238, 34), 9]]), C.faja)) +
        grupo('data-hueso="cadera"', path_(elipse(K[0], K[1], 6 + 3 * Math.abs(c), 8), C.fajaS)); }
    capa(1, "faja", "Faja y nudo", faja);
    // ---- correa del zurrón: por delante o por la espalda
    const zc = c >= 0 ? 1 : -1, cor = [[64, -432, 20 * zc], [10, -372, 46 * zc], [-56, -294, 40 * zc]].map(([x, y, z]) => [...P3(x, y, z), 7]);
    capa(1.5, "correa", "Correa del zurrón", path_(tubo(cor), C.cueroS), { huesos: ["clavIzq", "pecho", "vientre", "cadera"] });
    const bx = X(-60, 34), dB = Z(-60, 34), B = (pts) => pts.map(([x, y]) => [x + 60 + bx, y]);
    capa(dB < -5 ? -45 : 2, "zurron", "Zurrón", path_(forma(B([[-84, -298], [-36, -298], [-30, -270], [-40, -242], [-80, -242], [-90, -270]])), C.cuero) +
      path_(forma(B([[-82, -258], [-38, -258], [-40, -244], [-80, -244]])), C.cueroS, ' opacity="0.5"') +
      (dB > 0 ? path_(forma(B([[-86, -298], [-34, -298], [-38, -278], [-60, -272], [-82, -278]])), C.cueroS) + path_(elipse(bx, -276, 4, 4), C.cueroL) : ""), { hueso: "bolsa" });
    // ---- cayado (variante), justo detrás del brazo izquierdo
    const xs = X(112, 4), oc = 34 * c + 34 * s;
    capa(zBrazo(1) - 0.5, "con-cayado", "Cayado", trazo(`M ${r1(xs)} -8 L ${r1(xs)} -556 C ${r1(xs)} -598 ${r1(xs + oc)} -600 ${r1(xs + oc)} -560`, C.madera, 11) +
      trazo(`M ${r1(xs - 3)} -40 L ${r1(xs - 3)} -550 C ${r1(xs - 2)} -588 ${r1(xs + oc * 0.9)} -592 ${r1(xs + oc * 0.95)} -566`, C.maderaL, 3, ' opacity="0.7"'), { hueso: "cayado", grupo: "cayado" });
    capas.push({ z: -999, id: "sin-cayado", nombre: "Sin cayado", svg: "", grupo: "cayado" });
    // ---- brazos: manga, antebrazo, palma y dedos (cada falange rígida a su hueso; el contorno oscuro separa un dedo de otro)
    for (const [L, sx] of LADOS) { const p = ps(sx), W0 = MUN[L], u = (pts) => pts.map(([uu, y]) => [W0 - p * uu, y]);
      const S0 = X(sx * 80), A2 = X(sx * 92);
      let b = grupo(`data-huesos="brazo${L},antebrazo${L},mano${L}"`, path_(tubo([[X(sx * 95), -362, 22], [X(sx * 97), -334, 21], [W0, -250, 17]]), C.piel) +
        trazo(linea([[X(sx * 97) + 7, -320], [lerp(X(sx * 97), W0, 0.5) + 6, -280], [W0 + 5, -258]]), C.pielS, 3, ' opacity="0.45"'));
      b += grupo(`data-huesos="clav${L},brazo${L}"`, path_(tubo([[S0, -428, 30], [lerp(S0, A2, 0.5), -388, 34], [A2, -352, 32]], 6), C.ropa) +
        path_(tubo([[S0 + 6, -420, 16], [lerp(S0, A2, 0.5) + 9, -388, 16], [A2 + 9, -356, 14]], 6), C.ropaS, ' opacity="0.45"') +
        trazo(linea([[A2 - 15, -350], [A2, -345], [A2 + 15, -350]]), C.cenefa, 5));
      b += grupo(`data-hueso="mano${L}"`, path_(forma(u([[-8, -252], [8, -252], [14, -236], [12, -211], [-8, -209], [-11, -232]])), C.piel));
      for (const [nm, , , w, , osc] of DEDOS) { const fs = H.filter((h) => new RegExp(`^${nm}${L}\\d$`).test(h.nombre)), col = mix(C.piel, C.pielS, osc);
        b += fs.map((h) => grupo(`data-hueso="${h.nombre}"`, trazo(`M ${P(h.o)} L ${P(h.e)}`, C.pielS, w + 2.6))).join("") + fs.map((h) => grupo(`data-hueso="${h.nombre}"`, trazo(`M ${P(h.o)} L ${P(h.e)}`, col, w))).join(""); }
      const pul = H.filter((h) => h.nombre.startsWith("pulgar" + L));
      b += pul.map((h) => grupo(`data-hueso="${h.nombre}"`, trazo(`M ${P(h.o)} L ${P(h.e)}`, C.pielS, 11.6))).join("") + pul.map((h) => grupo(`data-hueso="${h.nombre}"`, trazo(`M ${P(h.o)} L ${P(h.e)}`, C.piel, 9))).join("");
      capa(zBrazo(sx), "brazo" + L, `Brazo ${L === "Der" ? "derecho" : "izquierdo"} (manga, mano y dedos)`, b);
    }

    // ------------------------------------------------ CABEZA (parte: "cabeza")
    const hw = E(64, 60), cab = (x0, y0, x1, y1, r) => `M ${P([x0 + r, y0])} L ${P([x1 - r, y0])} C ${P([x1 - r * 0.45, y0])} ${P([x1, y0 + r * 0.45])} ${P([x1, y0 + r])} L ${P([x1, y1 - r])} C ${P([x1, y1 - r * 0.45])} ${P([x1 - r * 0.45, y1])} ${P([x1 - r, y1])} L ${P([x0 + r, y1])} C ${P([x0 + r * 0.45, y1])} ${P([x0, y1 - r * 0.45])} ${P([x0, y1 - r])} L ${P([x0, y0 + r])} C ${P([x0, y0 + r * 0.45])} ${P([x0 + r * 0.45, y0])} ${P([x0 + r, y0])} Z`;
    const sup = (phi, ka = 64, kb = 60) => { const x = ka * Math.sin(phi * R), z = kb * Math.cos(phi * R); return { X: X(x, z), d: Z(x, z) / kb }; };   // punto del cráneo a φ grados
    const tramos = (desde, hasta, paso, ok) => { const out = []; let cur = null; for (let f = desde; f <= hasta + 1e-6; f += paso) { if (ok(f)) { (cur = cur || []).push(f); } else if (cur) { out.push(cur); cur = null; } } if (cur) out.push(cur); return out; };
    const cabeza = { parte: "cabeza" };
    // colas de la cinta: delante de la cabeza si su nudo mira a la cámara (de espaldas)
    const dCinta = Z(58, -22);
    capa(dCinta < 0 ? -70 : 7, "cinta-colas", "Cinta del pelo · colas",
      grupo('data-huesos="cintaB1,cintaB2"', path_(tubo([[...P3(54, -566, -24), 9], [...P3(70, -540, -36), 8], [...P3(78, -512, -44), 6]]), C.cintaS)) +
      grupo('data-huesos="cintaA1,cintaA2"', path_(tubo([[...P3(58, -570, -22), 10], [...P3(80, -550, -34), 9], [...P3(96, -524, -44), 7]]), C.cinta) + trazo(linea([P3(60, -568, -22), P3(80, -550, -34), P3(94, -526, -44)]), C.faja, 2.5)), cabeza);
    if (c > 0.2) capa(-60, "pelo-detras", "Pelo de detrás", path_(forma([[-hw - 6, -560], [-hw - 8, -596], [-hw * 0.78, -616], [0, -622], [hw * 0.78, -616], [hw + 8, -596], [hw + 6, -560], [hw + 2, -526], [-hw - 2, -526]]), C.peloS), Object.assign({ hueso: "cabeza" }, cabeza));
    // cabeza y orejas
    let cb = ""; const orejas = LADOS.map(([, sx]) => { const x = sx * 64, z = -4; return { X: X(x, z), d: Z(x, z), rx: 7 + 3 * Math.abs(s) }; }).filter((o) => o.d > -20);
    const oreja = (o) => path_(elipse(o.X, -518, o.rx, 14), C.piel) + path_(elipse(o.X, -518, o.rx * 0.55, 9), C.pielS, ' opacity="0.6"');
    cb += orejas.filter((o) => Math.abs(o.X) >= hw - 6).map(oreja).join("");
    cb += path_(cab(-hw, -600, hw, -448, Math.min(56, hw - 2)), C.piel) + path_(forma([[hw, -560], [hw, -500], [hw - 12, -462], [hw - 28, -452], [hw - 14, -500], [hw - 10, -556]]), C.pielS, ' opacity="0.35"');
    cb += orejas.filter((o) => Math.abs(o.X) < hw - 6).map(oreja).join("");
    capa(5, "cabeza", "Cabeza y orejas", cb, Object.assign({ hueso: "cabeza" }, cabeza));
    // CARA: rasgos colocados sobre el cráneo según el giro; cada forma clave es la misma cara con otros parámetros
    const C0 = { lid: [0.12, 0.12], low: [0, 0], cejaIn: 0, cejaMed: 0, cejaExt: 0, cejaInD: 0, mw: 15, esq: 0, abre: 0, dientes: 0, px: 0, py: 0, ojoK: 1, rubor: 0, barbilla: 0, ladoBoca: 0 };
    const ojosV = [[-22, 0, -1], [22, 1, 1]].map(([phi, i, se]) => ({ ...sup(phi), i, se })).filter((o) => o.d > 0.12);
    const conCaraFrente = c > -0.2;
    function cara(q) {
      let out = "";
      // barba: tramos visibles del cráneo de φ = −105° a 105°, entre la línea de las mejillas y la quijada (que baja con la barbilla)
      const bb = q.barbilla;
      for (const tr of tramos(-105, 105, 7.5, (f) => sup(f).d > -0.03)) { if (tr.length < 2) continue;
        const top = tr.map((f) => { const a = Math.abs(f); return [sup(f).X, -497 + bb * 0.3 * Math.max(0, 1 - a / 40) - 48 * Math.pow(cl((a - 72) / 33, 0, 1), 1.2) - 6 * cl((a - 30) / 42, 0, 1)]; });
        const bot = tr.slice().reverse().map((f) => { const a = Math.abs(f); return [sup(f, 69, 65).X, -436 + bb * Math.max(0, 1 - a / 60) - 34 * Math.pow(a / 105, 2)]; });
        out += path_(poli([...top, ...bot]), C.barba); }
      if (!conCaraFrente) return out;
      const ojos = ojosV.map((o) => ({ cx: o.X, cy: -528, k: cl(o.d * 1.15, 0.45, 1), rx: 10 * q.ojoK * cl(o.d * 1.15, 0.45, 1), ry: 12 * q.ojoK, lid: q.lid[o.i], low: q.low[o.i], se: o.se }));
      const mx = 3 * s;   // las pupilas miran hacia donde gira
      for (const o of ojos) out += path_(elipse(o.cx, o.cy, o.rx, o.ry), C.ojo);
      for (const o of ojos) { const pr = 6 * q.ojoK * Math.min(1, o.k + 0.2); out += path_(elipse(o.cx + (q.px + mx) * o.k, o.cy + 1 + q.py, pr, 6.5 * q.ojoK), C.pupila) + path_(elipse(o.cx + (q.px + mx) * o.k + 2.2 * o.k, o.cy - 2.5 + q.py, 2, 2), "#ffffff"); }
      for (const o of ojos) { const top = o.cy - o.ry - 16, ys = o.cy - o.ry * 0.25 + o.lid * o.ry * 1.25, yc = o.cy - o.ry - 1 + o.lid * (2 * o.ry + 2);
        const borde = [[o.cx - o.rx - 3, ys], [o.cx - o.rx * 0.55, (ys + yc) / 2 - 1.5], [o.cx, yc], [o.cx + o.rx * 0.55, (ys + yc) / 2 - 1.5], [o.cx + o.rx + 3, ys]];
        out += path_(poli([[o.cx - o.rx - 4, top], [o.cx + o.rx + 4, top], ...catmull([...borde].reverse(), false, 3)]), C.piel) + trazo(linea(borde, 3), C.peloS, 2.6); }
      for (const o of ojos) { const bot = o.cy + o.ry + 12, ys = o.cy + o.ry * 0.3, yc = o.cy + o.ry + 1 - o.low * o.ry * 0.9;
        out += path_(poli([[o.cx + o.rx + 4, bot], [o.cx - o.rx - 4, bot], ...catmull([[o.cx - o.rx - 3, ys], [o.cx, yc], [o.cx + o.rx + 3, ys]], false, 3)]), C.piel); }
      for (const o of ojos) { const y = -548, h = -o.se * o.k;   // h: hacia el interior (la nariz)
        out += path_(tubo([[o.cx + h * 13, y + q.cejaIn + q.cejaInD, 7.5], [o.cx, y - 4 + q.cejaMed, 7], [o.cx - h * 13, y + q.cejaExt, 4.5]], -4), C.pelo); }
      // nariz: de frente, un triángulo redondeado; girada, de perfil (sale del contorno en perfil)
      const Xb = X(0, 60), Xt = X(0, 72);
      if (Math.abs(s) < 0.5) out += path_(forma([[Xb - 4, -524], [Xb - 9, -509], [Xb - 6, -503], [Xb, -501], [Xb + 6, -503], [Xb + 9, -509], [Xb + 4, -524]], 3), C.nariz) + path_(elipse(Xb - 2, -517, 2, 4), C.pielL, ' opacity="0.5"');
      else out += path_(forma([[Xb - sg * 3, -527], [Xt, -510], [Xt - sg * 3, -503], [Xb, -500], [Xb - sg * 5, -510]], 3), C.nariz);
      for (const phi of [-48, 48]) { const m = sup(phi); if (m.d > 0.2) out += path_(elipse(m.X, -498, 0.2 + 12 * q.rubor * m.d, 0.2 + 7 * q.rubor), C.mejilla, ' opacity="0.55"'); }
      // boca: centrada en la cara girada y estrechada por el giro
      const my = -484, fm = Math.max(0.42, c), Xm = X(0, 52), mw = q.mw * fm, ab = q.abre, esq = q.esq, lb = q.ladoBoca * fm;
      const supB = (t) => my - 1 - ab * 0.22 * Math.sqrt(Math.max(0, 1 - t * t)) + esq * Math.pow(Math.abs(t), 3) * 0.9;
      const infB = (t) => my + 1.5 + ab * Math.pow(Math.max(0, 1 - t * t), 0.6) - esq * (1 - t * t) * 0.35 + esq * Math.pow(Math.abs(t), 3) * 0.9;
      const T = [-1, -0.6, -0.25, 0.25, 0.6, 1], XB = (t) => Xm + t * mw + lb;
      const borde = [[XB(-1), supB(-1)], ...[-0.6, -0.25, 0.25, 0.6].map((t) => [XB(t), supB(t)]), [XB(1), supB(1)], ...[0.6, 0.25, -0.25, -0.6].map((t) => [XB(t), infB(t)])];
      out += path_(forma(borde, 3), C.boca);
      const dh = q.dientes * Math.min(ab * 0.5, 6);
      out += path_(poli([...T.slice(1, 5).map((t) => [XB(t * 0.85), supB(t) + 0.5]), ...T.slice(1, 5).reverse().map((t) => [XB(t * 0.85), supB(t) + 0.5 + dh])]), "#f4ece0");
      out += path_(forma([[XB(-0.6), infB(-0.6) + 1.5], [XB(0), infB(0) + 1.5], [XB(0.6), infB(0.6) + 1.5], [XB(0.4), infB(0.4) + 5], [XB(0), infB(0) + 6], [XB(-0.4), infB(-0.4) + 5]], 3), C.labio);
      out += path_(forma([[XB(-1) - 7 * fm, supB(-1) + 2], [XB(-0.5), my - 8], [Xm + lb, my - 7], [XB(0.5), my - 8], [XB(1) + 7 * fm, supB(1) + 2], [XB(0.55), my - 3], [Xm + lb, my - 3.5], [XB(-0.55), my - 3]], 3), C.peloS);
      return out;
    }
    const conCara = (cambios) => { const q = JSON.parse(JSON.stringify(C0)); for (const [k, v] of Object.entries(cambios)) q[k] = Array.isArray(v) ? v : typeof q[k] === "number" ? q[k] + v : v; return cara(q); };
    const CLAVES = [
      ["parpadeo", "Parpadeo (solo)", { lid: [1, 1] }], ["abre", "Boca abierta (voz)", { abre: 14, barbilla: 9 }],
      ["ancha", "Boca ancha (fonemas)", { mw: 5, abre: 1 }], ["estrecha", "Boca estrecha (fonemas)", { mw: -6, abre: 2 }], ["dientes", "Dientes (fonemas)", { dientes: 1, abre: 3 }],
      ["alegre", "Alegre", { esq: -9, low: [0.5, 0.5], cejaIn: -2, cejaMed: -2, cejaExt: -1, rubor: 0.5, mw: 3, abre: 1.5 }],
      ["risa", "Risa", { esq: -7, abre: 12, mw: 5, low: [0.75, 0.75], cejaIn: -4, cejaMed: -4, rubor: 0.8, dientes: 0.8, barbilla: 6 }],
      ["triste", "Triste", { esq: 6, cejaIn: -6, cejaExt: 3, lid: [0.3, 0.3], mw: -2, py: 2 }],
      ["enfado", "Enfado", { cejaIn: 7, cejaExt: -3, lid: [0.35, 0.35], esq: 4, mw: -2, cejaMed: 1 }],
      ["sorpresa", "Sorpresa", { cejaIn: -9, cejaMed: -9, cejaExt: -8, ojoK: 0.15, abre: 12, mw: -7, barbilla: 6, lid: [0, 0] }],
      ["miedo", "Miedo", { cejaIn: -10, cejaMed: -6, cejaExt: -2, ojoK: 0.1, abre: 6, mw: -2, esq: 3, lid: [0, 0] }],
      ["pensativo", "Pensativo", { cejaIn: 2, cejaExt: -3, lid: [0.25, 0.25], mw: -4, esq: 1, py: -3, px: 3, ladoBoca: 3 }],
      ["verguenza", "Vergüenza", { rubor: 1, lid: [0.35, 0.35], esq: -2, mw: -4, py: 3, cejaIn: -3 }],
      ["guino", "Guiño (ojo izquierdo)", { lid: [0.12, 1], low: [0, 0.3], esq: -3, ladoBoca: 2 }],
      ["mira-izq", "Mira a la izquierda", { px: -4 }], ["mira-der", "Mira a la derecha", { px: 4 }],
      ["mira-arriba", "Mira arriba", { py: -3.5 }], ["mira-abajo", "Mira abajo", { py: 3.5, lid: [0.25, 0.25] }],
    ];
    const caraSvg = cara(C0);
    if (caraSvg) capa(5.1, "cara", "Cara (formas clave)", caraSvg, Object.assign({ hueso: "cabeza" }, cabeza, conCaraFrente ? { formasClave: CLAVES.map(([id, nombre, cc]) => ({ id, nombre, svg: conCara(cc) })) } : {}));
    // PELO: el casquete de rizos por arriba y, por abajo, la línea del pelo de la parte del cráneo que se ve (en la nuca baja hasta −494)
    const yPelo = (f) => { const a = Math.abs(f); return a < 55 ? -575 : a < 100 ? lerp(-575, -532, (a - 55) / 45) : lerp(-532, -468, ((t) => t * t * (3 - 2 * t))((a - 100) / 80)); };
    const vis = tramos(-180, 180, 10, (f) => sup(f).d > 0).flat().map((f) => [sup(f).X, yPelo(f)]).sort((a, b) => a[0] - b[0]);
    const bucles = []; for (let i = 0; i <= 10; i++) { const a = Math.PI * (1 - i / 10); bucles.push([Math.cos(a) * (hw + 6) - 8 * s * Math.sin(a), -566 - Math.sin(a) * 52 + (i % 2 ? -5 : 3)]); }
    const pv = vis.length ? vis : [[-hw, -540], [hw, -540]];
    let pelo = path_(forma([[pv[0][0] - 4, pv[0][1]], ...bucles, [pv[pv.length - 1][0] + 4, pv[pv.length - 1][1]], ...pv.slice().reverse()], 3), C.pelo) +
      trazo(linea([[-40 - 8 * s, -604], [-24 - 8 * s, -612], [-8 - 8 * s, -606]]), C.peloL, 3, ' opacity="0.8"') + trazo(linea([[10 - 8 * s, -610], [28 - 8 * s, -614], [42 - 8 * s, -606]]), C.peloL, 3, ' opacity="0.6"');
    const cv = tramos(-180, 180, 10, (f) => sup(f).d > -0.05).flat().map((f) => ({ X: sup(f, 67, 63).X, d: sup(f).d })).sort((a, b) => a.X - b.X);
    if (cv.length > 1) pelo += path_(poli([...cv.map((p) => [p.X, -585 - 7 * Math.max(0, p.d)]), ...cv.slice().reverse().map((p) => [p.X, -571 - 7 * Math.max(0, p.d)])]), C.cinta) +
      trazo(poli(cv.map((p) => [p.X, -578 - 7 * Math.max(0, p.d)]), false), C.faja, 2.5);
    capa(5.2, "pelo", "Pelo y cinta", pelo, Object.assign({ hueso: "cabeza" }, cabeza));

    capas.sort((a, b) => a.z - b.z);
    return { giro: th, huesos: H, capas: capas.map(({ z, ...c }) => c) };
  }

  // ------------------------------------------------ acciones (una pose vale en todas las vistas)
  const clave = (t, huesos = {}, extra = {}) => ({ t, pose: Object.assign({ huesos }, extra) });
  const puno = (L, sx, k = 1, menos = []) => { const o = {}; for (const [nm] of DEDOS) if (!menos.includes(nm)) Object.assign(o, { [nm + L + "1"]: sx * 70 * k, [nm + L + "2"]: sx * 85 * k, [nm + L + "3"]: sx * 55 * k }); return o; };
  const paso = (a, lD, lI, brazo, y = 0) => ({ musloDer: -a, musloIzq: a, piernaDer: lD, piernaIzq: lI, brazoDer: brazo, brazoIzq: -brazo, antebrazoDer: -10, antebrazoIzq: -10, __y: y });
  const acciones = [
    { id: "espera", nombre: "Esperar (peso y mirada)", duracion: 4, bucle: true, locomocion: { amp: 0 }, claves: [
      clave(0, { pecho: 0, cabeza: 0, brazoDer: 2, brazoIzq: -2 }), clave(2, { pecho: -1.5, cabeza: 2, cuello: -1, brazoDer: 3, brazoIzq: -3, vientre: 1 }, { cara: { pensativo: 0.15 }, formas: { "cara/mira-der": 0.6 } })] },
    { id: "andar", nombre: "Andar", duracion: 1, bucle: true, retraso: 0.3, locomocion: { amp: 0 }, claves: [
      clave(0, paso(22, 4, 10, 16)), clave(0.25, paso(-2, 0, 42, 0, -5)), clave(0.5, paso(-22, 10, 4, -16)), clave(0.75, paso(2, 42, 0, 0, -5))] },
    { id: "correr", nombre: "Correr", duracion: 0.6, bucle: true, retraso: 0.2, locomocion: { amp: 0 }, claves: [
      clave(0, Object.assign(paso(36, 10, 30, 46), { antebrazoDer: -92, antebrazoIzq: -92, pecho: 7, cuello: -4 })), clave(0.15, Object.assign(paso(0, 0, 85, 0, -12), { antebrazoDer: -92, antebrazoIzq: -92, pecho: 7, cuello: -4 })),
      clave(0.3, Object.assign(paso(-36, 30, 10, -46), { antebrazoDer: -92, antebrazoIzq: -92, pecho: 7, cuello: -4 })), clave(0.45, Object.assign(paso(0, 85, 0, 0, -12), { antebrazoDer: -92, antebrazoIzq: -92, pecho: 7, cuello: -4 }))] },
    { id: "girarse", nombre: "Girarse (cabeza primero)", duracion: 1.6, bucle: false, locomocion: { amp: 0 }, claves: [
      { t: 0, pose: { torso: 0, cabeza: 0, huesos: {} } }, { t: 0.4, pose: { torso: 0, cabeza: 50, huesos: {} } }, { t: 0.8, pose: { torso: 45, cabeza: 45, huesos: {} } },
      { t: 1.2, pose: { torso: 90, cabeza: 0, huesos: {} } }, { t: 1.6, pose: { torso: 90, cabeza: 0, huesos: {} } }] },
    { id: "saludo", nombre: "Saludar con la mano", duracion: 2, bucle: true, retraso: 0.4, locomocion: { amp: 0 }, claves: [
      clave(0, { brazoIzq: -118, antebrazoIzq: -40, manoIzq: -10, clavIzq: -8, cabeza: 4, pecho: -2 }, { cara: { alegre: 0.85 } }),
      clave(0.5, { brazoIzq: -122, antebrazoIzq: -8, manoIzq: 14, clavIzq: -10, cabeza: 6, pecho: -3 }, { cara: { alegre: 0.95 } }),
      clave(1, { brazoIzq: -118, antebrazoIzq: -42, manoIzq: -12, clavIzq: -8, cabeza: 4, pecho: -2 }, { cara: { alegre: 0.85 } }),
      clave(1.5, { brazoIzq: -122, antebrazoIzq: -8, manoIzq: 14, clavIzq: -10, cabeza: 6, pecho: -3 }, { cara: { risa: 0.4, alegre: 0.6 } })] },
    { id: "contar", nombre: "Contar con los dedos", duracion: 4.4, bucle: false, locomocion: { amp: 0 }, claves: (() => { const base = { brazoDer: 25, antebrazoDer: 155, manoDer: -6, cabeza: -6, pecho: 2, clavDer: 4 };
      const orden = ["indice", "corazon", "anular", "menique"], ks = [clave(0, Object.assign({}, base, puno("Der", -1), { pulgarDer1: 20, pulgarDer2: 35 }), { cara: { pensativo: 0.6 } })];
      orden.forEach((nm, i) => ks.push(clave(0.8 + i * 0.7, Object.assign({}, base, puno("Der", -1, 1, orden.slice(0, i + 1)), { pulgarDer1: 20, pulgarDer2: 35 }), { cara: { pensativo: 0.4 - i * 0.1, alegre: i * 0.15 } })));
      ks.push(clave(3.6, Object.assign({}, base, { pulgarDer1: 0, pulgarDer2: 0 }), { cara: { alegre: 0.8 } })); return ks; })() },
    { id: "orar", nombre: "Orar (manos juntas, ojos cerrados)", duracion: 3, bucle: false, locomocion: { amp: 0 }, claves: [
      clave(0, {}, {}), clave(0.7, { brazoDer: -12, antebrazoDer: -142, manoDer: 6, brazoIzq: 12, antebrazoIzq: 142, manoIzq: -6, clavDer: -3, clavIzq: 3 }, { formas: { "cara/parpadeo": 0.85, "cara/mira-abajo": 0.6 }, cara: { triste: 0.15 } }),
      clave(3, { brazoDer: -12, antebrazoDer: -142, manoDer: 6, brazoIzq: 12, antebrazoIzq: 142, manoIzq: -6, clavDer: -3, clavIzq: 3 }, { formas: { "cara/parpadeo": 0.85, "cara/mira-abajo": 0.6 }, cara: { triste: 0.15 } })] },
    { id: "pensar", nombre: "Pensar (mano a la barbilla)", duracion: 2.6, bucle: false, locomocion: { amp: 0 }, claves: [
      clave(0, {}, {}), clave(0.7, { brazoDer: -6, antebrazoDer: -150, manoDer: 25, punoDer: 55, cabeza: 3 }, { cara: { pensativo: 0.9 }, formas: { "cara/mira-arriba": 0.6 } }),
      clave(2.6, { brazoDer: -6, antebrazoDer: -152, manoDer: 22, punoDer: 55, cabeza: 4 }, { cara: { pensativo: 1 }, formas: { "cara/mira-arriba": 0.7, "cara/mira-izq": 0.4 } })] },
    { id: "nose", nombre: "Encogerse de hombros (no sé)", duracion: 1.8, bucle: false, locomocion: { amp: 0 }, claves: [
      clave(0, {}, { cara: {} }),
      clave(0.45, { clavDer: 14, clavIzq: -14, brazoDer: 40, brazoIzq: -40, antebrazoDer: 70, antebrazoIzq: -70, manoDer: 20, manoIzq: -20, cabeza: 8, cuello: 4 }, { cara: { pensativo: 0.5, triste: 0.25 } }),
      clave(1.2, { clavDer: 14, clavIzq: -14, brazoDer: 40, brazoIzq: -40, antebrazoDer: 70, antebrazoIzq: -70, manoDer: 20, manoIzq: -20, cabeza: 8, cuello: 4 }, { cara: { pensativo: 0.5, triste: 0.25 } }),
      clave(1.8, {}, { cara: {} })] },
    { id: "senalar", nombre: "Señalar a lo lejos", duracion: 2.4, bucle: false, locomocion: { amp: 0 }, claves: [
      clave(0, {}, {}),
      clave(0.6, { brazoIzq: -85, antebrazoIzq: -12, manoIzq: -6, senalaIzq: 90, clavIzq: -6, pecho: -4, vientre: -2, cabeza: -3 }, { cara: { sorpresa: 0.3, alegre: 0.3 }, formas: { "cara/mira-der": 1 } }),
      clave(1.9, { brazoIzq: -88, antebrazoIzq: -10, manoIzq: -4, senalaIzq: 90, clavIzq: -6, pecho: -4, vientre: -2, cabeza: -3 }, { cara: { alegre: 0.5 }, formas: { "cara/mira-der": 1 } }),
      clave(2.4, {}, {})] },
  ];
  const [principal, ...otras] = [0, 45, 90, 135, 180, -45, -90, -135].map(vista);
  return { id: "eliab-pastor", nombre: "Eliab, pastor (marioneta compleja)", tipo: "libre",
    libre: { giro: 0, huesos: principal.huesos, capas: principal.capas, vistas: otras, respira: { hueso: "clavDer", grados: 1.6, periodo: 3.6, tambien: { clavIzq: -1, cuello: -0.4 } } },
    acciones, opciones: {}, colores: { auto: {} },
    notas: "Generado por editor-personajes/generadores/marioneta-compleja.js + pastor-vistas.js (15 nov 2026). 8 vistas (0, ±45, ±90, ±135, 180°) con los mismos 63 huesos: la vista sale del giro y la cabeza gira aparte (cabeza de la pose). Diales punoDer/Izq y senalaDer/Izq. Física: faja, zurrón, colas de la cinta. Respira solo. Cara con formas clave automáticas. Variante «cayado». Acciones: andar, correr, girarse, orar, pensar…",
    piezas: [], variantes: { cayado: "sin-cayado" }, controles: [] };
};
