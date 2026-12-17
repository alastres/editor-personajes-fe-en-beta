// acciones-actuacion.js — acciones de la biblioteca común (acciones/*.json) pulidas con los principios de animación (15 nov 2026):
//   ANTICIPACIÓN (un gesto pequeño al contrario antes del grande), GOLPE con REBOTE (se pasa y vuelve), ASENTAMIENTO,
//   ESPERA VIVA (nunca quieto: deriva lenta del peso y la cabeza), la MIRADA Y EL PARPADEO por delante del cuerpo
//   (un parpadeo al cambiar de idea: claves en «parpadeos»), y ARCOS en las manos (claves intermedias fuera de la línea recta).
// Pensadas para contar la historia en los shorts: reacciones claras en el primer medio segundo, legibles en el móvil.
// Uso: node editor-personajes/generadores/acciones-actuacion.js   (sobrescribe los JSON que define; el servidor rehace acciones/todas.js)
const fs = require("fs"), path = require("path");
const DIR = path.join(__dirname, "..", "..", "acciones");
const k = (t, pose, curva) => Object.assign({ t, pose }, curva ? { curva } : {});
// espera viva: a partir de t0, pequeñas derivas alrededor de la pose base hasta el final (sin repetirse)
function esperaViva(t0, fin, base, amp = 1) { const out = [], pasos = [[1.5, 1.4, 0.012, 0.03], [3.1, -1.1, -0.008, -0.02], [4.8, 1.7, 0.016, 0.04], [6.4, -0.8, -0.004, -0.01]];
  for (const [dt, lad, inc, fr] of pasos) { const t = t0 + dt * amp; if (t >= fin - 0.2) break;
    const p = JSON.parse(JSON.stringify(base)); p.ladeo = (p.ladeo || 0) + lad; p.inclina = (p.inclina || 0) + inc;
    for (const L of ["Der", "Izq"]) if (p["b" + L + "K"]) p["b" + L + "Frente"] = (p["b" + L + "Frente"] || 0) + fr;
    out.push(k(t, p)); }
  out.push(k(fin, JSON.parse(JSON.stringify(base)))); return out; }
const brazos = (L, lado, frente, codo, hacia, mano, palma, K = 1) => Object.assign({ ["b" + L + "K"]: K, ["b" + L + "Lado"]: lado, ["b" + L + "Frente"]: frente, ["b" + L + "Codo"]: codo, ["b" + L + "Hacia"]: hacia, ["m" + L]: mano }, palma ? { ["p" + L]: palma } : {});

const A = {};
// ASOMBRO: se encoge un instante (anticipación, parpadeo), da un respingo hacia atrás con las manos abiertas (se pasa) y se asienta
{ const golpe = Object.assign({ estira: 0.07, inclina: -0.07, hombros: 10, miraY: -0.35, cabeza: -4, cara: { sorpresa: 1.15 } },
    brazos("Der", 0.55, 0.8, 2.0, -0.2, { abierta: 1 }, "adelante"), brazos("Izq", 0.55, 0.8, 2.0, -0.2, { abierta: 1 }, "adelante"));
  const asienta = Object.assign({ estira: 0.015, inclina: -0.035, hombros: 5, miraY: -0.25, cabeza: -2, cara: { sorpresa: 1 } },
    brazos("Der", 0.48, 0.66, 1.85, -0.2, { abierta: 0.8, relajada: 0.2 }, "adelante"), brazos("Izq", 0.48, 0.66, 1.85, -0.2, { abierta: 0.8, relajada: 0.2 }, "adelante"));
  A.asombro = { id: "asombro", nombre: "Asombro (respingo y asombro)", duracion: 8, bucle: false, retraso: 0.5, locomocion: { amp: 0 }, parpadeos: [0.1],
    notas: "anticipación 0,1 s · respingo con rebote a 0,3 s · asentado a 0,6 s · espera viva",
    claves: [k(0, {}), k(0.12, { agacha: 0.07, hombros: -3, inclina: 0.02, cara: { miedo: 0.25 } }, "frena"), k(0.3, golpe, "suave"), k(0.6, asienta), ...esperaViva(0.6, 8, asienta)] }; }

// ASENTIR (sí): la cabeza baja y sube dos veces, la segunda más corta; leve sonrisa y parpadeo al empezar
A.asentir = { id: "asentir", nombre: "Asentir (sí con la cabeza)", duracion: 1.4, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.05], notas: "dos cabeceos, el segundo más corto; se queda con la cabeza un poco baja",
  claves: [k(0, { cara: { alegre: 0.15 } }), k(0.08, { miraY: -0.12, ladeo: 1 }, "frena"), k(0.3, { miraY: 0.55, inclina: 0.015, ladeo: 2, cara: { alegre: 0.35 } }, "suave"),
    k(0.55, { miraY: 0.05, ladeo: 1, cara: { alegre: 0.35 } }, "suave"), k(0.78, { miraY: 0.4, inclina: 0.01, ladeo: 2, cara: { alegre: 0.4 } }, "suave"), k(1.05, { miraY: 0.12, ladeo: 1.5, cara: { alegre: 0.4 } }), k(1.4, { miraY: 0.15, ladeo: 1.5, cara: { alegre: 0.35 } })] };
// NEGAR (no): la cabeza gira a un lado y al otro, cada vez menos; los ojos se cierran un instante al empezar
A.negar = { id: "negar", nombre: "Negar (no con la cabeza)", duracion: 1.6, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.05], notas: "tres giros que se apagan (18°, 14°, 7°) con la mirada un poco baja",
  claves: [k(0, {}), k(0.12, { cabeza: -6, miraY: 0.1, cara: { triste: 0.2 } }, "frena"), k(0.36, { cabeza: 18, miraY: 0.2, ladeo: -1.5, cara: { triste: 0.35, pensativo: 0.2 } }, "suave"),
    k(0.66, { cabeza: -14, miraY: 0.22, ladeo: 1.5, cara: { triste: 0.4, pensativo: 0.2 } }, "suave"), k(0.95, { cabeza: 7, miraY: 0.2, cara: { triste: 0.4, pensativo: 0.2 } }, "suave"),
    k(1.25, { cabeza: 0, miraY: 0.25, cara: { triste: 0.35, pensativo: 0.25 } }), k(1.6, { cabeza: 0, miraY: 0.25, cara: { triste: 0.3, pensativo: 0.25 } })] };
// ¡YA LO ENTIENDO! (idea): se queda pensando, parpadea, un pequeño hundimiento y sube el índice junto a la cara con una sonrisa que se abre
{ const arriba = Object.assign({ estira: 0.05, inclina: -0.03, hombros: 4, miraY: -0.2, cabeza: 4, cara: { sorpresa: 0.45, alegre: 0.8 } }, brazos("Der", 0.3, 0.9, 2.35, 0.3, { senala: 1 }, "adelante"));
  const asienta = Object.assign({ estira: 0.01, inclina: -0.015, hombros: 2, miraY: -0.15, cabeza: 3, cara: { sorpresa: 0.2, alegre: 0.9 } }, brazos("Der", 0.28, 0.84, 2.25, 0.3, { senala: 1 }, "adelante"));
  A.idea = { id: "idea", nombre: "¡Ya lo entiendo! (idea)", duracion: 4, bucle: false, retraso: 0.4, locomocion: { amp: 0 }, parpadeos: [0.42],
    notas: "pensando 0,4 s · parpadeo · hundimiento · índice arriba con rebote a 0,75 s",
    claves: [k(0, { miraY: -0.25, cabeza: -5, cara: { pensativo: 0.7 } }), k(0.4, { miraY: -0.3, cabeza: -6, cara: { pensativo: 0.8 } }), k(0.5, { agacha: 0.05, miraY: 0.05, cara: { pensativo: 0.3, sorpresa: 0.2 } }, "frena"),
      k(0.75, arriba, "suave"), k(1.05, asienta), ...esperaViva(1.05, 4, asienta, 0.6)] }; }
// MANO AL PECHO (emoción, gratitud): la mano baja un poco antes de subir en arco hasta el pecho, la cabeza se inclina y los ojos se entornan
{ const pecho = Object.assign({ inclina: 0.035, ladeo: 4, miraY: 0.3, hombros: -2, cara: { alegre: 0.35, triste: 0.15 }, formas: {} }, brazos("Der", 0.12, 0.55, 2.05, 0.3, { abierta: 1 }, null));
  A["mano-pecho"] = { id: "mano-pecho", nombre: "Mano en el pecho (emoción)", duracion: 8, bucle: false, retraso: 0.5, locomocion: { amp: 0 }, parpadeos: [0.15],
    notas: "anticipación (la mano baja) · arco hasta el pecho con rebote · cabeza inclinada · respira",
    claves: [k(0, {}), k(0.15, Object.assign({ hombros: -2 }, brazos("Der", 0.34, 0.02, 0.15, 0.3, { relajada: 1 }, null)), "frena"),
      k(0.4, Object.assign({}, pecho, brazos("Der", 0.3, 0.45, 1.5, 0.3, { abierta: 0.8 }, null)), "suave"), k(0.62, Object.assign({}, pecho, brazos("Der", 0.1, 0.6, 2.12, 0.3, { abierta: 1 }, null)), "suave"),
      k(0.9, pecho), ...esperaViva(0.9, 8, pecho)] }; }
// EXPLICAR (gestos al hablar): golpes de mano en los acentos, cada uno con su anticipación (sube) y su caída; la cabeza acompaña
{ const g = (lado, fr, codo, mano, extra = {}) => Object.assign(brazos("Der", lado, fr, codo, -0.2, mano, "arriba"), extra);
  A.explicar = { id: "explicar", nombre: "Explicar (gestos al hablar)", duracion: 4, bucle: true, retraso: 0.35, locomocion: { amp: 0 }, notas: "tres acentos por bucle (0,5 · 1,7 · 2,9 s): sube, cae con rebote, se queda vivo",
    claves: [k(0, g(0.45, 0.55, 1.35, { relajada: 0.4, abierta: 0.6 }, { ladeo: 1, cara: { alegre: 0.25 } })),
      k(0.35, g(0.5, 0.75, 1.55, { abierta: 1 }, { ladeo: -1, miraY: -0.1, cara: { alegre: 0.3 } }), "frena"), k(0.5, g(0.55, 0.5, 1.15, { abierta: 1 }, { ladeo: 2, miraY: 0.12, cabeza: 4, cara: { alegre: 0.35 } }), "suave"),
      k(0.75, g(0.52, 0.56, 1.25, { abierta: 0.8, relajada: 0.2 }, { ladeo: 1.5, miraY: 0.05, cabeza: 3, cara: { alegre: 0.3 } })),
      k(1.5, Object.assign(g(0.4, 0.5, 1.4, { relajada: 0.6, abierta: 0.4 }), brazos("Izq", 0.35, 0.65, 1.5, -0.2, { abierta: 0.8 }, "arriba", 0.8), { ladeo: -1, cabeza: -3, cara: { alegre: 0.25 } }), "frena"),
      k(1.7, Object.assign(g(0.38, 0.45, 1.4, { relajada: 0.7, abierta: 0.3 }), brazos("Izq", 0.42, 0.45, 1.15, -0.2, { abierta: 1 }, "arriba", 0.8), { ladeo: -2.5, miraY: 0.12, cabeza: -6, cara: { alegre: 0.35 } }), "suave"),
      k(2.0, Object.assign(g(0.4, 0.48, 1.4, { relajada: 0.7, abierta: 0.3 }), brazos("Izq", 0.4, 0.5, 1.25, -0.2, { abierta: 0.8 }, "arriba", 0.6), { ladeo: -1.5, cabeza: -4, cara: { alegre: 0.3 } })),
      k(2.7, g(0.5, 0.78, 1.6, { abierta: 1 }, { ladeo: 0, miraY: -0.12, cara: { alegre: 0.3, sorpresa: 0.15 } }), "frena"), k(2.9, g(0.58, 0.48, 1.1, { abierta: 1 }, { ladeo: 2, miraY: 0.15, cabeza: 2, cara: { alegre: 0.4 } }), "suave"),
      k(3.2, g(0.52, 0.55, 1.25, { abierta: 0.8, relajada: 0.2 }, { ladeo: 1.5, cabeza: 1, cara: { alegre: 0.3 } })), k(4, g(0.45, 0.55, 1.35, { relajada: 0.4, abierta: 0.6 }, { ladeo: 1, cara: { alegre: 0.25 } }))] }; }

// ======================= TANDA 2 (15 nov 2026): emociones fuertes con el cuerpo entero =======================
// temblor: claves rápidas alrededor de una pose, cada vez más pequeñas (miedo, llanto contenido)
function temblor(t0, t1, base, campo, amp, paso = 0.07) { const out = []; let i = 0; for (let t = t0; t < t1 - 1e-6; t += paso, i++) { const p = JSON.parse(JSON.stringify(base)), f = 1 - (t - t0) / (t1 - t0);
    p[campo] = (p[campo] || 0) + (i % 2 ? amp : -amp) * (0.4 + 0.6 * f); out.push(k(+t.toFixed(3), p, "lineal")); } return out; }
// ALEGRE: la sonrisa llega con un pequeño bote del cuerpo y los hombros; los ojos se entornan. Sin brazos (se combina con otros gestos)
{ const b = { cara: { alegre: 0.85 }, estira: 0.01, hombros: 2, ladeo: 2, miraY: -0.08 };
  A.alegre = { id: "alegre", nombre: "Alegre (sonrisa con bote)", duracion: 8, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.08], notas: "la sonrisa sube con un bote (0,35 s) y se queda viva",
    claves: [k(0, {}), k(0.12, { agacha: 0.03, cara: { alegre: 0.3 } }, "frena"), k(0.35, { estira: 0.045, hombros: 5, ladeo: 3, miraY: -0.15, cara: { alegre: 1, risa: 0.15 } }, "suave"), k(0.65, b), ...esperaViva(0.65, 8, b)] }; }
// TRISTE: suspiro (los hombros suben y caen), se hunde, la cabeza baja despacio y la mirada se pierde
{ const b = { cara: { triste: 1 }, miraY: 0.45, inclina: 0.09, hombros: -6, agacha: 0.03, ladeo: -2, cabeza: -6 };
  A.triste = { id: "triste", nombre: "Triste (suspiro y hundirse)", duracion: 8, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.9, 2.6], notas: "suspiro (sube 0,5 s, cae hasta 1,4 s) · cabeza baja · espera lenta",
    claves: [k(0, {}), k(0.5, { hombros: 6, estira: 0.02, miraY: -0.05, cara: { triste: 0.5 } }, "suave"), k(1.4, b, "frena"), ...esperaViva(1.4, 8, b, 1.3)] }; }
// ENFADO CONTENIDO: los puños se cierran, los hombros suben, se inclina hacia delante y respira fuerte (los hombros laten)
{ const b = Object.assign({ cara: { enfado: 1 }, inclina: 0.06, hombros: 7, miraY: 0.12, cabeza: -3, mDer: { puno: 1 }, mIzq: { puno: 1 } });
  A.enfado = { id: "enfado", nombre: "Enfado contenido (puños y respiración)", duracion: 8, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.1],
    notas: "ceño y puños en 0,4 s · respiración fuerte: los hombros suben y bajan cada 0,9 s",
    claves: [k(0, {}), k(0.12, { cara: { enfado: 0.4 }, miraY: 0.05 }, "frena"), k(0.4, Object.assign({}, b, { inclina: 0.08, hombros: 9 }), "suave"), k(0.7, b),
      ...[1.15, 2.05, 2.95, 3.85, 4.75, 5.65, 6.55, 7.45].map((t, i) => k(t, Object.assign({}, b, { hombros: i % 2 ? 7 : 11, estira: i % 2 ? 0 : 0.012 }), "suave")), k(8, b)] }; }
// MIEDO: respingo hacia atrás con las manos delante para protegerse, hombros arriba y temblor que se apaga
{ const b = Object.assign({ cara: { miedo: 1 }, inclina: -0.05, hombros: 9, agacha: 0.04, miraY: 0.05, cabeza: -8 },
    brazos("Der", 0.35, 0.72, 2.0, 0.1, { abierta: 0.8, relajada: 0.2 }, "adelante"), brazos("Izq", 0.35, 0.6, 2.1, 0.1, { abierta: 0.7, relajada: 0.3 }, "adelante"));
  A.miedo = { id: "miedo", nombre: "Miedo (retroceder y protegerse)", duracion: 8, bucle: false, retraso: 0.35, locomocion: { amp: 0 }, parpadeos: [0.06],
    notas: "respingo atrás a 0,25 s con las manos de escudo · temblor 0,5–1,8 s · se queda encogido",
    claves: [k(0, {}), k(0.08, { estira: 0.03, cara: { sorpresa: 0.6 } }, "frena"), k(0.25, Object.assign({}, b, { inclina: -0.08, hombros: 12 }), "suave"), k(0.5, b),
      ...temblor(0.55, 1.8, b, "ladeo", 1.6), k(1.8, b), ...esperaViva(1.8, 8, b, 0.8)] }; }
// RISA: la cabeza va atrás, los hombros botan tres veces (ja, ja, ja) y la mano va a la barriga; se calma
{ const b = Object.assign({ cara: { risa: 1 }, inclina: -0.04, miraY: -0.25, cabeza: 4 }, brazos("Der", 0.2, 0.42, 1.7, 0.3, { abierta: 0.8 }, "cuerpo"));
  const ja = (t, i) => k(t, Object.assign({}, b, { hombros: i % 2 ? 2 : 9, estira: i % 2 ? 0 : 0.025, ladeo: i % 2 ? 1 : 3 }), "suave");
  A.risa = { id: "risa", nombre: "Risa (ja, ja, ja)", duracion: 3.2, bucle: false, retraso: 0.3, locomocion: { amp: 0 }, parpadeos: [0.05],
    notas: "anticipación · tres botes de hombros (0,35–1,6 s) · se calma con una sonrisa",
    claves: [k(0, {}), k(0.12, { agacha: 0.04, cara: { alegre: 0.8 } }, "frena"), ...[0.35, 0.55, 0.75, 0.95, 1.15, 1.35, 1.6].map(ja),
      k(2.2, Object.assign({}, b, { cara: { alegre: 1, risa: 0.3 }, inclina: -0.01, miraY: -0.05, hombros: 3 })), k(3.2, { cara: { alegre: 0.9 }, hombros: 2, ladeo: 2, miraY: -0.05 })] }; }
// LLORAR: la cabeza cae, las manos suben a la cara y los hombros sollozan a golpes irregulares
{ const b = Object.assign({ cara: { triste: 1 }, inclina: 0.1, miraY: 0.6, agacha: 0.05, hombros: -2, cabeza: -4 },
    brazos("Der", 0.2, 1.8, 1.7, -0.5, { abierta: 1 }, "cuerpo"), brazos("Izq", -0.1, 1.8, 1.7, -0.8, { abierta: 1 }, "cuerpo"));   // manos sobre la cara (buscado con manoFK)
  const sollozo = (t, f) => k(t, Object.assign({}, b, { hombros: 6 * f, estira: 0.015 * f, formas: {} }), "frena");
  A.llorar = { id: "llorar", nombre: "Llorar (manos a la cara, sollozos)", duracion: 8, bucle: false, retraso: 0.45, locomocion: { amp: 0 }, parpadeos: [0.3],
    notas: "la cabeza cae (0,6 s) · manos a la cara (1 s) · sollozos irregulares",
    claves: [k(0, {}), k(0.6, { cara: { triste: 1 }, miraY: 0.5, inclina: 0.06, hombros: -3 }, "suave"), k(1.0, b),
      ...[[1.5, 1], [1.75, 0], [2.0, 0.8], [2.25, 0], [3.1, 1], [3.35, 0], [3.55, 0.6], [3.8, 0], [4.9, 1], [5.15, 0], [6.4, 0.9], [6.65, 0]].map(([t, f]) => sollozo(t, f)), k(8, b)] }; }
// SEÑALAR: los ojos y la cabeza van primero, el brazo se recoge un instante y sale disparado con rebote; luego mira a la cámara
{ const apunta = Object.assign({ cabeza: 22, miraY: -0.05, inclina: 0.02, cara: { sorpresa: 0.25, alegre: 0.2 } }, brazos("Izq", 0.95, 0.75, 0.15, -0.3, { senala: 1 }, "adelante"));
  A.senalar = { id: "senalar", nombre: "Señalar (¡mirad allí!)", duracion: 4, bucle: false, retraso: 0.25, locomocion: { amp: 0 }, parpadeos: [0.05, 1.7],
    notas: "mirada primero (0,15 s) · brazo se recoge (0,3) · sale con rebote (0,5) · mira a la cámara (1,7 s) sin bajar el brazo",
    claves: [k(0, {}), k(0.15, { cabeza: 18, miraY: -0.05, cara: { sorpresa: 0.3 } }, "frena"),
      k(0.3, Object.assign({ cabeza: 20 }, brazos("Izq", 0.4, 0.3, 2.2, -0.3, { puno: 0.6, senala: 0.4 }, null)), "frena"),
      k(0.5, Object.assign({}, apunta, brazos("Izq", 1.0, 0.8, 0.05, -0.3, { senala: 1 }, "adelante")), "suave"), k(0.7, apunta),
      k(1.5, Object.assign({}, apunta, { cabeza: 20 })), k(1.8, Object.assign({}, apunta, { cabeza: 0, cara: { alegre: 0.6 } }), "suave"), k(4, Object.assign({}, apunta, { cabeza: -2, ladeo: 2, cara: { alegre: 0.6 } }))] }; }

// ======================= TANDA 3 (15 nov 2026): gestos entre dos personajes =======================
// En la escena se combinan con: mirar (a.mirar: [{ t, a: "otro" }]), agarrar (a.agarra: [{ t, mano, a: "otro.hombroIzq" }]) y objetos
// que pasan de mano en mano (ob.enMano: [{ t, a: "pedro.manoDer" }, { t, a: "maria.manoDer" }]).
// ESCUCHAR: atento al otro; cabeceos pequeños e irregulares, se inclina un poco hacia él, ladea la cabeza
A.escuchar = { id: "escuchar", nombre: "Escuchar atento (asiente a ratos)", duracion: 6, bucle: true, locomocion: { amp: 0 }, parpadeos: [1.3, 4.1],
  notas: "inclinado hacia quien habla · cabeceos en 1,0 · 2,9 · 4,6 s · ladeo lento",
  claves: [k(0, { inclina: 0.03, ladeo: 2, cara: { pensativo: 0.15 } }), k(0.9, { inclina: 0.03, ladeo: 2.5, miraY: 0.02 }), k(1.05, { inclina: 0.035, ladeo: 2.5, miraY: 0.25 }, "frena"), k(1.3, { inclina: 0.03, ladeo: 2.5, miraY: 0.02, cara: { alegre: 0.15 } }),
    k(2.8, { inclina: 0.04, ladeo: -1, miraY: 0, cara: { pensativo: 0.25 } }), k(2.95, { inclina: 0.04, ladeo: -1, miraY: 0.22 }, "frena"), k(3.2, { inclina: 0.04, ladeo: -1, miraY: 0.02 }),
    k(4.5, { inclina: 0.03, ladeo: 3, miraY: 0, cara: { alegre: 0.2 } }), k(4.65, { inclina: 0.035, ladeo: 3, miraY: 0.3 }, "frena"), k(4.9, { inclina: 0.03, ladeo: 3, miraY: 0.05, cara: { alegre: 0.25 } }), k(6, { inclina: 0.03, ladeo: 2, cara: { pensativo: 0.15 } })] };
// DAR: mira lo que da, recoge la mano un instante y la tiende con la palma arriba; espera a que lo cojan y la retira
{ const tiende = Object.assign({ inclina: 0.04, miraY: 0.15, cara: { alegre: 0.45 } }, brazos("Der", 0.35, 0.95, 0.55, -0.2, { agarra: 0.6, abierta: 0.4 }, "arriba"));
  A.dar = { id: "dar", nombre: "Dar algo (tender la mano)", duracion: 2.6, bucle: false, retraso: 0.3, locomocion: { amp: 0 }, parpadeos: [0.05],
    notas: "recoge (0,25) · tiende con rebote (0,6) · espera (hasta 1,6: aquí se lo cogen) · retira (2,2 s)",
    claves: [k(0, { miraY: 0.25 }), k(0.25, Object.assign({ miraY: 0.3 }, brazos("Der", 0.3, 0.45, 1.6, -0.2, { agarra: 1 }, "arriba")), "frena"),
      k(0.6, Object.assign({}, tiende, brazos("Der", 0.35, 1.0, 0.45, -0.2, { agarra: 0.6, abierta: 0.4 }, "arriba")), "suave"), k(0.8, tiende), k(1.6, Object.assign({}, tiende, { miraY: 0, cara: { alegre: 0.7 } })),
      k(2.2, { inclina: 0.01, cara: { alegre: 0.6 } }, "suave"), k(2.6, { cara: { alegre: 0.5 } })] }; }
// RECIBIR: tiende la mano abierta, la cierra al cogerlo (1,0 s) y lo lleva al pecho con cuidado; sonrisa agradecida
{ const tiende = Object.assign({ inclina: 0.035, miraY: 0.15, cara: { sorpresa: 0.25, alegre: 0.4 } }, brazos("Der", 0.35, 0.95, 0.5, -0.2, { abierta: 1 }, "arriba"));
  const pecho = Object.assign({ inclina: 0.02, ladeo: 3, miraY: 0.2, cara: { alegre: 0.85 } }, brazos("Der", 0.15, 0.6, 2.0, 0.3, { agarra: 1 }, "cuerpo"));
  A.recibir = { id: "recibir", nombre: "Recibir algo (y llevarlo al pecho)", duracion: 3, bucle: false, retraso: 0.3, locomocion: { amp: 0 }, parpadeos: [1.0],
    notas: "tiende la mano (0,5) · la cierra al cogerlo (1,0) · al pecho (1,7 s) · sonríe",
    claves: [k(0, {}), k(0.5, tiende, "suave"), k(0.95, tiende), k(1.1, Object.assign({}, tiende, brazos("Der", 0.35, 0.92, 0.6, -0.2, { agarra: 1 }, "arriba")), "frena"),
      k(1.7, pecho, "suave"), k(3, Object.assign({}, pecho, { ladeo: 2, cara: { alegre: 0.9 } }))] }; }
// CONSOLAR: el cuerpo de quien pone la mano en el hombro (la mano la pone la escena con agarra): se acerca, ladea la cabeza, sonrisa suave
A.consolar = { id: "consolar", nombre: "Consolar (cuerpo; la mano va con agarra)", duracion: 6, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.2, 2.4],
  notas: "se inclina hacia el otro (0,6 s) · ladea la cabeza · sonrisa suave que va y viene",
  claves: [k(0, {}), k(0.6, { inclina: 0.05, ladeo: 4, miraY: 0.15, cara: { triste: 0.25, alegre: 0.35 } }, "suave"), k(2.2, { inclina: 0.055, ladeo: 5, miraY: 0.18, cara: { triste: 0.2, alegre: 0.45 } }),
    k(4, { inclina: 0.05, ladeo: 3.5, miraY: 0.12, cara: { alegre: 0.5 } }), k(6, { inclina: 0.05, ladeo: 4, miraY: 0.15, cara: { alegre: 0.45 } })] };
// SER CONSOLADO: baja la cabeza, a mitad levanta la mirada y se le escapa una sonrisa
A["ser-consolado"] = { id: "ser-consolado", nombre: "Ser consolado (levanta la mirada)", duracion: 6, bucle: false, locomocion: { amp: 0 }, parpadeos: [1.8, 2.3],
  notas: "triste con la cabeza baja · al notar la mano (1,8 s) parpadea y levanta la mirada · sonrisa tímida",
  claves: [k(0, { cara: { triste: 0.9 }, miraY: 0.45, inclina: 0.06, hombros: -4 }), k(1.8, { cara: { triste: 0.9 }, miraY: 0.5, inclina: 0.07, hombros: -5 }),
    k(2.3, { cara: { triste: 0.4, sorpresa: 0.25 }, miraY: 0.05, inclina: 0.03, hombros: 0 }, "suave"), k(3.4, { cara: { alegre: 0.55, triste: 0.2 }, miraY: 0, inclina: 0.02, ladeo: 2 }, "suave"),
    k(6, { cara: { alegre: 0.6, triste: 0.15 }, miraY: 0.05, inclina: 0.02, ladeo: 3 })] };
// ABRAZAR: el cuerpo del abrazo (los brazos los pone la escena con agarra a los hombros del otro): se acerca, cierra los ojos, se mece
A.abrazar = { id: "abrazar", nombre: "Abrazar (cuerpo; brazos con agarra)", duracion: 4, bucle: false, locomocion: { amp: 0 },
  notas: "se inclina (0,5 s) · cierra los ojos y sonríe · se mece despacio",
  claves: [k(0, { cara: { alegre: 0.6 } }), k(0.5, { inclina: 0.08, ladeo: 6, hombros: 4, cara: { alegre: 0.9 }, formas: {} }, "suave"),
    k(1.6, { inclina: 0.085, ladeo: 8, hombros: 5, cara: { alegre: 1 } }), k(2.8, { inclina: 0.08, ladeo: 4, hombros: 4, cara: { alegre: 1 } }), k(4, { inclina: 0.08, ladeo: 7, hombros: 4, cara: { alegre: 0.95 } })] };

// ======================= TANDA 5 (16 nov 2026): sentarse, levantarse y arrodillarse con mecánica de cuerpo =======================
// Mirar dónde se sienta, contrapeso hacia delante al bajar (si no, se caería de espaldas), un pequeño hundimiento al tocar y asentarse.
{ // el títere ya inclina 0,22 × agacha (pensado para ponerse en cuclillas): sentado y de rodillas se compensa para que la espalda vaya casi recta
  const sentado = Object.assign({ agacha: 1.25, pieIzqFrente: 75, pieDerFrente: 75, inclina: -0.18, miraY: 0.05 },
    brazos("Der", 0.22, 0.5, 0.7, -0.2, { relajada: 1 }, null), brazos("Izq", 0.22, 0.5, 0.7, -0.2, { relajada: 1 }, null));   // manos sobre las rodillas
  A.sentarse = { id: "sentarse", nombre: "Sentarse (en una piedra o banco)", duracion: 8, bucle: false, retraso: 0.25, locomocion: { amp: 0 }, parpadeos: [0.15],
    notas: "mira atrás y abajo (0,25) · baja con contrapeso (0,6) · toca y se hunde (0,95) · se asienta (1,3) · espera viva",
    claves: [k(0, {}), k(0.25, { miraY: 0.35, cabeza: -12, agacha: 0.05 }, "suave"),
      k(0.6, Object.assign({ agacha: 0.7, inclina: 0.08, pieIzqFrente: 40, pieDerFrente: 40, miraY: 0.2 }, brazos("Der", 0.3, 0.35, 0.5, -0.2, { relajada: 1 }, null), brazos("Izq", 0.3, 0.35, 0.5, -0.2, { relajada: 1 }, null)), "acelera"),
      k(0.95, Object.assign({}, sentado, { agacha: 1.32, inclina: -0.1 }), "frena"), k(1.3, sentado, "suave"), ...esperaViva(1.3, 8, sentado, 0.9)] };
  // LEVANTARSE: desde sentado, se inclina mucho hacia delante (anticipación), empuja, sube y se estira un poco al llegar
  A.levantarse = { id: "levantarse", nombre: "Levantarse (de sentado)", duracion: 1.8, bucle: false, retraso: 0.25, locomocion: { amp: 0 }, parpadeos: [0.05],
    notas: "se inclina adelante (0,3) · empuja (0,7) · de pie con un leve estirón (1,0) · se asienta",
    claves: [k(0, sentado), k(0.3, Object.assign({}, sentado, { inclina: 0.05, agacha: 1.2, miraY: 0.15, pieIzqFrente: 55, pieDerFrente: 55 }, brazos("Der", 0.2, 0.55, 0.5, -0.2, { relajada: 1 }, null), brazos("Izq", 0.2, 0.55, 0.5, -0.2, { relajada: 1 }, null)), "acelera"),
      k(0.7, { agacha: 0.45, inclina: 0.15, pieIzqFrente: 15, pieDerFrente: 15, miraY: 0 }, "suave"), k(1.0, { agacha: 0, inclina: -0.02, estira: 0.02, miraY: -0.05 }, "frena"), k(1.4, { inclina: 0, estira: 0 }), k(1.8, {})] }; }
// ARRODILLARSE (orar): un pie atrás, primera rodilla, segunda rodilla, se asienta, inclina la cabeza y junta las manos; los ojos se cierran
{ const orando = Object.assign({ agacha: 1.55, pieIzqFrente: -90, pieDerFrente: -90, miraY: 0.45, inclina: -0.25, formas: {} },
    brazos("Der", 0.15, 0.9, 1.9, 0, { abierta: 1 }, null), brazos("Izq", 0.15, 0.9, 1.9, 0, { abierta: 1 }, null));
  A.arrodillarse = { id: "arrodillarse", nombre: "Arrodillarse (orar)", duracion: 8, bucle: false, retraso: 0.3, locomocion: { amp: 0 }, parpadeos: [1.5],
    notas: "pie atrás (0,3) · primera rodilla (0,75) · segunda (1,15) · se asienta (1,4) · manos juntas y cabeza baja",
    claves: [k(0, {}), k(0.3, { agacha: 0.35, pieDerFrente: -45, inclina: 0.08, miraY: 0.25 }, "suave"),
      k(0.75, { agacha: 1.1, pieDerFrente: -90, pieIzqFrente: 35, inclina: -0.1, miraY: 0.3 }, "frena"),
      k(1.15, Object.assign({}, orando, { agacha: 1.62, inclina: -0.2, miraY: 0.35 }, brazos("Der", 0.2, 0.6, 1.4, 0, { relajada: 0.5, abierta: 0.5 }, null), brazos("Izq", 0.2, 0.6, 1.4, 0, { relajada: 0.5, abierta: 0.5 }, null)), "frena"),
      k(1.5, orando, "suave"), ...esperaViva(1.5, 8, orando, 1.2)] }; }
// RODILLA EN TIERRA: un pie atrás y baja una sola rodilla, con el contrapeso del cuerpo; la otra pierna queda en ángulo delante
{ const abajo = { agacha: 1.2, pieDerFrente: 70, pieIzqFrente: -85, inclina: -0.12, miraY: 0.15 };
  A["rodilla-en-tierra"] = { id: "rodilla-en-tierra", nombre: "Rodilla en tierra", duracion: 8, bucle: false, retraso: 0.25, locomocion: { amp: 0 }, parpadeos: [0.1],
    notas: "pie atrás (0,3) · baja con contrapeso (0,8) · se hunde y asienta (1,1)",
    claves: [k(0, {}), k(0.3, { agacha: 0.3, pieIzqFrente: -40, pieDerFrente: 20, inclina: 0.06 }, "suave"), k(0.8, Object.assign({}, abajo, { agacha: 1.28, inclina: -0.04 }), "frena"),
      k(1.1, abajo, "suave"), ...esperaViva(1.1, 8, abajo, 0.9)] }; }
// AGACHARSE: mira al suelo, baja con las rodillas abiertas y el cuerpo adelante, las manos van hacia las rodillas
{ const abajo = Object.assign({ agacha: 1.4, pieIzqLado: 25, pieDerLado: 25, inclina: -0.1, miraY: 0.45 }, brazos("Der", 0.3, 0.55, 0.7, -0.2, { relajada: 1 }, null), brazos("Izq", 0.3, 0.55, 0.7, -0.2, { relajada: 1 }, null));
  A.agacharse = { id: "agacharse", nombre: "Agacharse (en cuclillas)", duracion: 8, bucle: false, retraso: 0.25, locomocion: { amp: 0 }, parpadeos: [0.12],
    notas: "mira abajo (0,2) · baja (0,75) · se hunde un poco y se asienta (1,05)",
    claves: [k(0, {}), k(0.2, { miraY: 0.4, agacha: 0.08 }, "suave"), k(0.75, Object.assign({}, abajo, { agacha: 1.48, inclina: -0.05 }), "frena"), k(1.05, abajo, "suave"), ...esperaViva(1.05, 8, abajo, 0.9)] }; }

// ======================= TANDA 6 (16 nov 2026): alabar, saltar de alegría y caer de rodillas =======================
// (las manos del títere llegan como mucho a la altura de la cabeza: los brazos «al cielo» van en V, hacia fuera y arriba)
{ const V = (lado = 2.4, fr = 0.4, codo = 0.3) => Object.assign(brazos("Der", lado, fr, codo, -0.3, { abierta: 1 }, "adelante"), brazos("Izq", lado, fr, codo, -0.3, { abierta: 1 }, "adelante"));
  const arriba = Object.assign({ miraY: -0.5, estira: 0.015, cara: { alegre: 0.8 } }, V());
  A.alabar = { id: "alabar", nombre: "Alabar (brazos al cielo)", duracion: 8, bucle: false, retraso: 0.3, locomocion: { amp: 0 }, parpadeos: [0.12],
    notas: "los brazos bajan un poco (0,2) · suben en V pasándose (0,55) · se asientan (0,85) · mirada arriba y mecerse",
    claves: [k(0, {}), k(0.2, Object.assign({ agacha: 0.06, miraY: 0.1 }, brazos("Der", 0.1, 0.15, 0.6, -0.3, { relajada: 1 }, null), brazos("Izq", 0.1, 0.15, 0.6, -0.3, { relajada: 1 }, null)), "frena"),
      k(0.55, Object.assign({}, arriba, { estira: 0.035, miraY: -0.6, cara: { alegre: 0.9 } }, V(2.55, 0.45, 0.2)), "suave"), k(0.85, arriba),
      k(2.2, Object.assign({}, arriba, { ladeo: 3 }, V(2.35, 0.42, 0.35))), k(3.6, Object.assign({}, arriba, { ladeo: -2 }, V(2.45, 0.38, 0.28))), k(5.0, Object.assign({}, arriba, { ladeo: 2.5 }, V(2.38, 0.44, 0.33))),
      k(6.5, Object.assign({}, arriba, { ladeo: -1.5 })), k(8, arriba)] };
  // SALTAR DE ALEGRÍA: se agacha con los brazos atrás, despega estirándose con los brazos en V, encoge los pies arriba, cae amortiguando y se asienta
  A["saltar-alegria"] = { id: "saltar-alegria", nombre: "Saltar de alegría", duracion: 2.55, bucle: false, retraso: 0.2, locomocion: { amp: 0 }, parpadeos: [0.05],
    notas: "se agacha (0,4; después de la mezcla de entrada) · despega (0,6) · arriba (0,85) · cae y se aplasta (1,1) · se asienta (1,4)",
    claves: [k(0, { cara: { alegre: 0.4 } }),
      k(0.4, Object.assign({ agacha: 0.8, inclina: 0.08, miraY: 0.05, cara: { alegre: 0.7 } }, brazos("Der", 0.35, -0.45, 0.3, -0.3, { relajada: 1 }, null), brazos("Izq", 0.35, -0.45, 0.3, -0.3, { relajada: 1 }, null)), "acelera"),
      k(0.6, Object.assign({ agacha: 0, estira: 0.09, altura: 35, miraY: -0.3, cara: { risa: 0.7, alegre: 0.5 } }, V(2.2, 0.35, 0.3)), "frena"),
      k(0.85, Object.assign({ altura: 115, estira: 0.02, pieIzqAlto: 28, pieDerAlto: 28, miraY: -0.35, cara: { risa: 0.9 } }, V(2.5, 0.4, 0.25)), "acelera"),
      k(1.1, Object.assign({ altura: 0, agacha: 0.45, estira: -0.05, inclina: 0.04, cara: { risa: 0.6, alegre: 0.6 } }, V(1.4, 0.45, 0.5)), "frena"),
      k(1.4, Object.assign({ agacha: 0.04, estira: 0, cara: { alegre: 1 } }, brazos("Der", 0.6, 0.3, 0.8, -0.3, { abierta: 0.6, relajada: 0.4 }, null), brazos("Izq", 0.6, 0.3, 0.8, -0.3, { abierta: 0.6, relajada: 0.4 }, null)), "suave"),
      k(2.55, { cara: { alegre: 0.9 }, ladeo: 2 })] }; }
// CAER DE RODILLAS (desesperación, rendirse): un respingo pequeño, cae con la gravedad, rebota un poco al tocar el suelo y se queda hundido
{ const abajo = Object.assign({ agacha: 1.55, pieIzqFrente: -90, pieDerFrente: -90, inclina: -0.04, miraY: 0.55, hombros: -7, cara: { triste: 1 } },
    brazos("Der", 0.3, 0.2, 0.4, -0.3, { relajada: 1 }, null), brazos("Izq", 0.3, 0.2, 0.4, -0.3, { relajada: 1 }, null));
  A["caer-rodillas"] = { id: "caer-rodillas", nombre: "Caer de rodillas (desesperación)", duracion: 8, bucle: false, retraso: 0.35, locomocion: { amp: 0 }, parpadeos: [0.1, 0.62],
    notas: "respingo (0,15) · cae acelerando (0,55) · rebota al tocar (0,7) · hundido, los hombros caídos",
    claves: [k(0, {}), k(0.15, { estira: 0.025, miraY: -0.1, cara: { sorpresa: 0.3, triste: 0.4 } }, "acelera"),
      k(0.55, Object.assign({}, abajo, { agacha: 1.66, inclina: 0.02, hombros: -3 }), "frena"), k(0.72, Object.assign({}, abajo, { agacha: 1.5 }), "suave"),
      k(1.0, abajo), ...esperaViva(1.0, 8, abajo, 1.3)] }; }

// MIRAR AL HIJO (10 dic 2026, final de navidad-6): de 3/4, la cabeza gira un poco más hacia el niño y baja; sonrisa tierna que crece.
// Dos sentidos: «-der» gira la cabeza hacia la derecha de la pantalla y «-izq» hacia la izquierda.
for (const [suf, sg] of [["der", 1], ["izq", -1]]) A["mirar-hijo-" + suf] = { id: "mirar-hijo-" + suf, nombre: "Mirar al hijo (" + (sg > 0 ? "derecha" : "izquierda") + "): cabeza hacia él y baja, sonrisa tierna", duracion: 6, bucle: false, locomocion: { amp: 0 }, parpadeos: [0.3, 3.1],
  notas: "gira la cabeza hacia el niño y baja la mirada (0,5 s) · ladea la cabeza · la sonrisa crece despacio",
  claves: [k(0, { cabeza: 14 * sg, miraY: 0.22, inclina: 0.02, ladeo: 2 * sg, cara: { alegre: 0.35 } }), k(0.5, { cabeza: 24 * sg, miraY: 0.32, inclina: 0.035, ladeo: 4 * sg, cara: { alegre: 0.45 } }, "suave"),
    k(2.4, { cabeza: 26 * sg, miraY: 0.34, inclina: 0.04, ladeo: 5 * sg, cara: { alegre: 0.6 } }), k(4.2, { cabeza: 23 * sg, miraY: 0.3, inclina: 0.035, ladeo: 3.5 * sg, cara: { alegre: 0.65 } }),
    k(6, { cabeza: 25 * sg, miraY: 0.32, inclina: 0.04, ladeo: 4.5 * sg, cara: { alegre: 0.6 } })] };
for (const a of Object.values(A)) { fs.writeFileSync(path.join(DIR, a.id + ".json"), JSON.stringify(a, null, 2) + "\n"); console.log("acción", a.id, a.claves.length, "claves"); }
