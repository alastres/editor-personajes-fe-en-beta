"""repartir-proyectos.py · Reparte lo que había en la biblioteca del editor (shorts-flow/personajes, escenas, shorts, ilustraciones) en
PROYECTOS, uno por vídeo: <carpeta del vídeo>/proyecto-editor/ (con proyecto.feb.json, como los que crea el editor).

  python repartir-proyectos.py            → solo dice qué haría (no toca nada)
  python repartir-proyectos.py --hacer    → lo mueve (no borra nada) y registra los proyectos para el editor

Reglas:
- Cada cosa va al proyecto de su prefijo (f15- → filipos, lu16- → lujuria-ultima-vez, n4-/n5- → largo-navidad-pagana…).
- Un personaje o una lámina que usan escenas de MÁS DE UN proyecto se queda en la biblioteca común (los comparten).
- Una lámina que solo usa un proyecto va con él; las que no usa nadie se quedan en la biblioteca (salvo las de prefijo de un vídeo).
- Su historial de versiones (.historial) va con cada cosa.
- Los vídeos siguen leyendo shorts-flow/personajes/todos.js: el editor lo rehace con la biblioteca + todos los proyectos registrados.
"""
import json, os, shutil, sys, re
from pathlib import Path

SF = Path(__file__).resolve().parent.parent          # shorts-flow (la biblioteca)
V = SF.parent                                         # Videos
HACER = "--hacer" in sys.argv

# proyecto: carpeta del vídeo → (nombre, prefijos de personajes, prefijos de escenas, shorts)
P = {
    V / "filipos": ("Vídeo 15 · Filipos y el carcelero", ["f15"], ["f15", "filipos"], ["f15-bloque1", "f15-bloque2", "f15-bloque3", "f15-bloque4", "f15-storyboard", "filipos-gancho"]),
    V / "lujuria-ultima-vez": ("Largo 16 · Lujuria: la última vez", ["lu16"], ["lu16"], []),
    V / "pensamientos-intrusivos": ("Vídeo 17 · Pensamientos intrusivos", ["v17"], ["v17"], []),
    V / "largo-navidad-pagana": ("Largo · ¿La Navidad es pagana?", ["n4", "n5"], [], []),
    V / "oraciones-de-una-frase": ("Shorts · Oraciones de una frase", [], ["oraciones"], ["oraciones-prueba-de-montaje"]),
    SF / "navidad-1": ("Short Navidad 1", ["n1"], [], []),
    SF / "navidad-2": ("Short Navidad 2", ["n2"], [], []),
    SF / "navidad-6": ("Short Navidad 6 · Papá Noel", ["n6"], [], []),
    SF / "silla-vacia": ("Short · La silla vacía", ["silla"], [], []),
    SF / "bendicion-plata": ("Short · La bendición de plata", ["bendicion"], [], []),
    SF / "tu-estas-ahi-1": ("Short · Tú estás ahí 1", ["tu1"], [], []),
    SF / "frase-reves-1": ("Short · La frase al revés 1", ["fr1"], [], []),
    SF / "ysi2-evidencia": ("Short · ¿Y si…? 2 (evidencia)", [], ["ysi2"], ["ysi2-evidencia"]),
    SF / "parche-4-5-storyboard": ("Shorts · Parche de seguridad 4 y 5", [], ["pq"], []),
    SF / "_pruebas-editor": ("Pruebas del editor", ["demo", "gusano", "lol", "lolo", "test", "eliab", "oveja"], ["banco", "prueba", "atrezo", "encuentro", "fisica", "fondo", "saluda"], []),
}
COMUN_PJ = {"pedro", "pablo", "pedro-vectorial", "maria-magdalena", "mujer-2", "discipulo-1", "discipulo-2", "tu"}

def pref(i): return i.split("-")[0]
def proyecto_de(i, campo):
    for d, (n, ppj, pesc, psh) in P.items():
        lista = {"pj": ppj, "esc": pesc}[campo]
        if pref(i) in lista or i in lista: return d
    return None

leer = lambda f: json.loads(Path(f).read_text(encoding="utf-8"))
escenas = {f.stem: leer(f) for f in (SF / "escenas").glob("*.json")}
pj_ids = [f.stem for f in (SF / "personajes").glob("*.json")]
shorts = [f.stem for f in (SF / "shorts").glob("*.json")]
laminas = [d.name for d in (SF / "ilustraciones").iterdir() if (d / "lamina.json").exists()]

esc_p = {i: proyecto_de(i, "esc") for i in escenas}
# los shorts: los que se nombran, y si no, el proyecto de sus escenas
sh_p = {}
for s in shorts:
    d = next((d for d, x in P.items() if s in x[3]), None)
    if not d:
        try: clips = leer(SF / "shorts" / (s + ".json")).get("clips", [])
        except Exception: clips = []
        ps = {esc_p.get(c.get("escena")) for c in clips} - {None}
        d = ps.pop() if len(ps) == 1 else None
    sh_p[s] = d

# quién usa cada personaje y cada lámina
usa_pj, usa_lam = {}, {}
for i, e in escenas.items():
    for a in e.get("actores", []) or []: usa_pj.setdefault(a.get("personaje"), set()).add(esc_p[i])
    f = e.get("fondo") or {}
    if f.get("tipo") == "lamina" and f.get("lamina"): usa_lam.setdefault(f["lamina"], set()).add(esc_p[i])

plan, quedan = [], []   # (tipo, origen, destino_proyecto, nombre)
for i in pj_ids:
    d = None if i in COMUN_PJ else proyecto_de(i, "pj")
    otros = (usa_pj.get(i, set()) - {d})
    if d and otros: quedan.append(("personaje", i, "lo usan escenas de varios proyectos: " + ", ".join(sorted(str(x.name) if x else "biblioteca" for x in otros)))); continue
    if d: plan.append(("personajes", i, d))
for i in escenas:
    if esc_p[i]: plan.append(("escenas", i, esc_p[i]))
    else: quedan.append(("escena", i, "no es de ningún proyecto"))
for s, d in sh_p.items():
    if d: plan.append(("shorts", s, d))
    else: quedan.append(("short", s, "no es de ningún proyecto"))
for n in laminas:
    ps = usa_lam.get(n, set())
    d = None
    if len(ps) == 1: d = next(iter(ps))
    elif not ps:
        if n.startswith("lu16-"): d = V / "lujuria-ultima-vez"
    if d: plan.append(("ilustraciones", n, d))
    else: quedan.append(("lámina", n, "la usan varios proyectos" if len(ps) > 1 else "no la usa ninguna escena: queda como común"))

# resumen
from collections import Counter
cuenta = Counter((d, t) for t, _, d in plan)
for d, (n, *_) in P.items():
    c = {t: cuenta.get((d, t), 0) for t in ("personajes", "escenas", "shorts", "ilustraciones")}
    if any(c.values()): print(f"{n:42} → {d.relative_to(V)}\\proyecto-editor   " + " · ".join(f"{v} {k}" for k, v in c.items() if v))
print("\nSe quedan en la biblioteca común:")
for t, i, por in sorted(quedan): print(f"  {t:10} {i:28} {por}")

if not HACER:
    print("\n(Solo es el plan. Para hacerlo: python repartir-proyectos.py --hacer)"); sys.exit(0)

# mover
hist = SF / ".historial"
for d, (n, *_) in P.items():
    if not any(x[2] == d for x in plan): continue
    pd = d / "proyecto-editor"
    for c in ["personajes", "escenas", "shorts", "piezas", "ilustraciones", "renders", "audio", "imagenes"]: (pd / c).mkdir(parents=True, exist_ok=True)
    marca = pd / "proyecto.feb.json"
    if not marca.exists(): marca.write_text(json.dumps({"nombre": n, "creado": "2026-12-17T00:00:00Z", "editor": "Fe en Beta", "version": 1, "repartido": "desde la biblioteca de shorts-flow"}, ensure_ascii=False, indent=2), encoding="utf-8")
movidos = 0
for t, i, d in plan:
    pd = d / "proyecto-editor"
    if t == "ilustraciones": src, dst = SF / t / i, pd / t / i
    else: src, dst = SF / t / (i + ".json"), pd / t / (i + ".json")
    if dst.exists(): print("  ya existe, no lo piso:", dst); continue
    shutil.move(str(src), str(dst)); movidos += 1
    h = hist / t / i
    if h.exists(): (pd / ".historial" / t).mkdir(parents=True, exist_ok=True); shutil.move(str(h), str(pd / ".historial" / t / i))
# registrar los proyectos para el editor (recientes + conocidos: el todos.js global los incluye)
est_f = SF / ".editor-proyectos.json"
est = json.loads(est_f.read_text(encoding="utf-8")) if est_f.exists() else {"activo": None, "recientes": []}
nuevos = [str(d / "proyecto-editor") for d in P if (d / "proyecto-editor" / "proyecto.feb.json").exists()]
est["conocidos"] = sorted(set(est.get("conocidos", []) + nuevos))
est["recientes"] = (est.get("recientes", []) + [x for x in nuevos if x not in est.get("recientes", [])])[:40]
est_f.write_text(json.dumps(est, ensure_ascii=False, indent=2), encoding="utf-8")
print(f"\nMovidos {movidos}. Proyectos registrados: {len(nuevos)}. Abre el editor (o reinícialo) para que rehaga shorts-flow/personajes/todos.js.")
