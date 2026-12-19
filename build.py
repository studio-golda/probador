#!/usr/bin/env python3
"""Arma gp.js (el probador de la tienda) a partir de probador.html + src/tienda.js.

Uso:  python3 build.py
Necesita esbuild para achicar el resultado (npx esbuild). Si no está, deja gp.js sin achicar.
"""
import os, re, subprocess, sys, json, shutil

AQUI = os.path.dirname(os.path.abspath(__file__))
html = open(os.path.join(AQUI, "probador.html"), encoding="utf-8").read()
cascara = open(os.path.join(AQUI, "src", "tienda.js"), encoding="utf-8").read()

# ---------- CSS: estilos de probador.html con todo dentro de #gp ----------
BASE = (
    "#gp{position:fixed;inset:0;z-index:100000;overflow:auto;-webkit-overflow-scrolling:touch;color:#1d1c1c;font-family:inherit;"
    "font-size:15px;line-height:1.5;background:radial-gradient(ellipse at 40% 30%,#c9c9cc,#9a9a9e 70%,#8a8a8e);--ink:#1d1c1c;"
    "--soft:#5d5a58;--line:rgba(0,0,0,.12);--glass:rgba(255,255,255,.42);--ok:#5f9c74;--tight:#c8614a;--loose:#5d7fb8;"
    "text-transform:none;letter-spacing:normal}"
    "#gp[hidden]{display:none}#gp *{box-sizing:border-box;min-width:0}"
    "#gp button,#gp input{font:inherit;color:inherit;text-transform:none;letter-spacing:normal}"
    "#gp :focus-visible{outline:2px solid #1d1c1c;outline-offset:2px}"
    "#gp .gp-x{width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.55);font-size:24px;line-height:1;cursor:pointer}"
    "#gp .elegir{width:100%;margin-top:10px;border:1.5px solid #2b2a2a;border-radius:99px;background:transparent;padding:13px;font-size:15px;cursor:pointer;min-height:50px}"
    "#gp h1{color:#1d1c1c}"
    "@media (prefers-reduced-motion:reduce){#gp *{transition:none!important;animation:none!important}}"
)

def sin_comentarios(css):
    return re.sub(r"/\*.*?\*/", "", css, flags=re.S)

def bloques(css):
    """Parte el CSS en (cabecera, cuerpo) de primer nivel."""
    out, i, n = [], 0, len(css)
    while i < n:
        j = css.find("{", i)
        if j < 0:
            break
        head = css[i:j].strip()
        depth, k = 1, j + 1
        while k < n and depth:
            if css[k] == "{": depth += 1
            elif css[k] == "}": depth -= 1
            k += 1
        out.append((head, css[j + 1:k - 1]))
        i = k
    return out

def prefijar(sel):
    sel = sel.strip()
    sel = re.sub(r"#([A-Za-z][\w-]*)", r"#gp-\1", sel)   # los id llevan gp- en la tienda
    if sel in ("body", "html", ":root"):
        return "#gp"
    return "#gp " + sel

def convertir(css):
    r = []
    for head, body in bloques(css):
        if head.startswith("@keyframes"):
            r.append(head + "{" + body + "}")
        elif head.startswith("@media") or head.startswith("@supports"):
            r.append(head + "{" + convertir(body) + "}")
        elif head.startswith("@"):
            continue
        else:
            r.append(",".join(prefijar(s) for s in head.split(",")) + "{" + body.strip() + "}")
    return "".join(r)

estilos = re.findall(r"<style>(.*?)</style>", html, flags=re.S)
css = BASE + convertir(sin_comentarios("".join(estilos[1:])))  # el primero es el de la página (fondo, fuentes)
css = re.sub(r"\s*\n\s*", "", css)

# ---------- dibujo: el script de probador.html hasta los controles ----------
m = re.search(r"<script>\n\{\n(.*?)/\* ---------- controles ---------- \*/", html, flags=re.S)
if not m:
    sys.exit("no encontré el script del probador en probador.html")
core = m.group(1)
def cambiar(viejo, nuevo):
    global core
    if viejo not in core:
        sys.exit("no encontré en probador.html: " + viejo)
    core = core.replace(viejo, nuevo)
cambiar("const $=i=>document.getElementById(i);", 'const $=i=>document.getElementById("gp-"+i);')
cambiar("let P=PRENDAS.sexty;", "let P=PRENDAS[PID];")
cambiar('document.querySelectorAll("#talles button")', 'document.querySelectorAll("#gp-talles button")')

src = cascara.replace('/*@@CSS@@*/""', json.dumps(css, ensure_ascii=False)).replace("/*@@CORE@@*/", core)
open(os.path.join(AQUI, "src", "gp.armado.js"), "w", encoding="utf-8").write(src)

# ---------- achicar ----------
esb = os.environ.get("ESBUILD") or shutil.which("esbuild")
salida = os.path.join(AQUI, "gp.js")
if esb:
    subprocess.run([esb, os.path.join(AQUI, "src", "gp.armado.js"), "--minify", "--target=es2017", "--charset=utf8",
                    "--outfile=" + salida, "--log-level=warning"], check=True)
else:
    shutil.copy(os.path.join(AQUI, "src", "gp.armado.js"), salida)
    print("esbuild no está: gp.js queda sin achicar")
os.remove(os.path.join(AQUI, "src", "gp.armado.js"))
print("gp.js listo:", os.path.getsize(salida), "bytes")
