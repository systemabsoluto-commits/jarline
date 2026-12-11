"""Genera las páginas del sitio a partir de src/.

Uso (desde la raíz del repo):  python3 tools/build.py

- src/_layout.html  -> plantilla común (encabezado, menú, pie, carrito)
- src/<pagina>.html -> contenido de cada página. Empieza con un comentario:
    <!-- titulo: ...
         descripcion: ...
         imagen: img/...
         activo: inicio|servicios|formacion|proyectos|tienda|contacto -->
  Lo que vaya después de la línea "<!-- scripts -->" se agrega al final del body.
Cada src/<pagina>.html genera <pagina>.html en la raíz. No edite los .html de la raíz a mano.
"""
import pathlib
import re

RAIZ = pathlib.Path(__file__).resolve().parent.parent
SRC = RAIZ / "src"
MENU = ["inicio", "servicios", "formacion", "proyectos", "tienda", "contacto"]


def construir():
    layout = (SRC / "_layout.html").read_text(encoding="utf-8")
    for f in sorted(SRC.glob("*.html")):
        if f.name.startswith("_"):
            continue
        texto = f.read_text(encoding="utf-8")
        m = re.match(r"\s*<!--(.*?)-->\s*", texto, re.S)
        meta = {}
        for linea in m.group(1).strip().splitlines():
            k, _, v = linea.strip().partition(":")
            meta[k.strip()] = v.strip()
        cuerpo = texto[m.end():]
        cuerpo, _, scripts = cuerpo.partition("<!-- scripts -->")
        html = layout
        for k in ("titulo", "descripcion", "imagen"):
            html = html.replace("{{%s}}" % k, meta.get(k, ""))
        for item in MENU:
            html = html.replace("{{a_%s}}" % item, ' class="activo"' if meta.get("activo") == item else "")
        html = html.replace("{{contenido}}", cuerpo.strip()).replace("{{scripts}}", scripts.strip())
        (RAIZ / f.name).write_text(html, encoding="utf-8")
        print("ok", f.name)


if __name__ == "__main__":
    construir()
