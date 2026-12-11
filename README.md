# Jarline Solutions — jarline.co

Sitio estático (GitHub Pages) de Jarline Solutions, Bogotá: trabajo seguro en alturas.

- Páginas: `index.html` (resumen con "Ver más"), `servicios.html`, `formacion.html`, `proyectos.html`, `tienda.html`, `contacto.html`
- **Los .html de la raíz se generan:** edite `src/<pagina>.html` (contenido) o `src/_layout.html` (menú, pie, carrito) y corra `python3 tools/build.py`
- `tienda.html` — catálogo con carrito; el pedido se finaliza por WhatsApp (sin pagos en línea)
- `js/productos.js` — **catálogo**: agregar/editar productos aquí (precio en COP, `null` = "Precio a consultar")
- `js/sitio.js` — número de WhatsApp (`WHATSAPP`) y lógica del carrito
- `img/productos/` — fotos de productos
- `CNAME` — dominio `jarline.co`

Mantenido por System Absoluto LLC.
