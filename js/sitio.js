/* ===== Configuración general ===== */
const WHATSAPP = "573118642007";   // número de WhatsApp de Jarline, con 57 y sin "+" ni espacios
const CLAVE_CARRITO = "jarline_carrito_v1";

const ICONO_WA = '<svg viewBox="0 0 32 32"><path d="M16 3C8.8 3 3 8.8 3 16c0 2.3.6 4.5 1.7 6.4L3 29l6.8-1.8c1.9 1 4 1.6 6.2 1.6 7.2 0 13-5.8 13-13S23.2 3 16 3zm0 23.6c-2 0-3.9-.5-5.6-1.5l-.4-.2-4 1.1 1.1-3.9-.3-.4c-1.1-1.8-1.7-3.8-1.7-5.8C5.1 10 10 5.2 16 5.2S26.9 10 26.9 16 22 26.6 16 26.6zm6-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.7-.4z"/></svg>';

function enlaceWhatsApp(texto){
  return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto);
}
function pesos(n){
  return "$" + Number(n).toLocaleString("es-CO") + " COP";
}

/* ===== Menú móvil ===== */
document.addEventListener("DOMContentLoaded", () => {
  const ham = document.querySelector(".hamburguesa");
  const menu = document.querySelector(".menu");
  if (ham) ham.addEventListener("click", () => menu.classList.toggle("abierto"));
  menu && menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("abierto")));

  // enlaces de WhatsApp con mensaje
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = enlaceWhatsApp(a.dataset.wa || "Hola Jarline Solutions, quisiera más información.");
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll(".ico-wa").forEach(e => e.innerHTML = ICONO_WA);

  Carrito.init();
  const año = document.getElementById("anio"); if (año) año.textContent = new Date().getFullYear();

  // formulario de cotización -> WhatsApp
  const f = document.getElementById("form-cotizacion");
  if (f) f.addEventListener("submit", e => {
    e.preventDefault();
    const d = new FormData(f);
    const txt = `Hola Jarline Solutions, quiero solicitar una cotización.\n\n` +
      `Nombre: ${d.get("nombre")}\nEmpresa: ${d.get("empresa") || "-"}\nTeléfono: ${d.get("telefono")}\n` +
      `Servicio: ${d.get("servicio")}\nDetalle: ${d.get("mensaje") || "-"}`;
    window.open(enlaceWhatsApp(txt), "_blank");
  });
});

/* ===== Carrito (guardado en el navegador) ===== */
const Carrito = {
  items: [],
  cargar(){ try { this.items = JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || []; } catch(e){ this.items = []; } },
  guardar(){ localStorage.setItem(CLAVE_CARRITO, JSON.stringify(this.items)); this.pintar(); },
  producto(id){ return (typeof PRODUCTOS !== "undefined") ? PRODUCTOS.find(p => p.id === id) : null; },
  agregar(id){
    const it = this.items.find(i => i.id === id);
    if (it) it.cant++; else {
      const p = this.producto(id); if (!p) return;
      this.items.push({ id, nombre:p.nombre, precio:p.precio, imagen:p.imagen, cant:1 });
    }
    this.guardar();
  },
  cambiar(id, delta){
    const it = this.items.find(i => i.id === id); if (!it) return;
    it.cant += delta; if (it.cant < 1) this.items = this.items.filter(i => i.id !== id);
    this.guardar();
  },
  quitar(id){ this.items = this.items.filter(i => i.id !== id); this.guardar(); },
  vaciar(){ this.items = []; this.guardar(); },
  totalUnidades(){ return this.items.reduce((s,i) => s + i.cant, 0); },
  total(){ return this.items.reduce((s,i) => s + (i.precio ? i.precio * i.cant : 0), 0); },
  hayConsultar(){ return this.items.some(i => !i.precio); },

  abrir(){ document.querySelector(".carrito")?.classList.add("abierto"); document.querySelector(".capa")?.classList.add("visible"); },
  cerrar(){ document.querySelector(".carrito")?.classList.remove("abierto"); document.querySelector(".capa")?.classList.remove("visible"); },

  init(){
    this.cargar();
    document.querySelectorAll(".btn-carrito").forEach(b => b.addEventListener("click", () => this.abrir()));
    document.querySelector(".capa")?.addEventListener("click", () => this.cerrar());
    document.querySelector(".carrito .cerrar")?.addEventListener("click", () => this.cerrar());
    document.getElementById("enviar-pedido")?.addEventListener("click", () => this.enviar());
    document.getElementById("vaciar")?.addEventListener("click", () => this.vaciar());
    this.pintar();
  },

  pintar(){
    const n = this.totalUnidades();
    document.querySelectorAll(".btn-carrito .contador").forEach(c => { c.textContent = n; c.dataset.n = n; });
    const cont = document.querySelector(".carrito .items"); if (!cont) return;
    if (!this.items.length) {
      cont.innerHTML = '<p class="vacio">Tu carrito está vacío.<br>Agrega equipos desde la tienda.</p>';
    } else {
      cont.innerHTML = this.items.map(i => `
        <div class="item">
          <div class="mini">${i.imagen ? `<img src="${i.imagen}" alt="">` : ""}</div>
          <div>
            <h4>${i.nombre}</h4>
            <small>${i.precio ? pesos(i.precio) + " c/u" : "Precio a consultar"}</small>
            <div class="cantidad">
              <button aria-label="Menos" onclick="Carrito.cambiar('${i.id}',-1)">−</button>
              <span>${i.cant}</span>
              <button aria-label="Más" onclick="Carrito.cambiar('${i.id}',1)">+</button>
            </div>
          </div>
          <button class="quitar" aria-label="Quitar" onclick="Carrito.quitar('${i.id}')">✕</button>
        </div>`).join("");
    }
    const t = document.querySelector(".carrito .total span:last-child");
    if (t) t.textContent = this.total() ? pesos(this.total()) + (this.hayConsultar() ? " + a consultar" : "") : (this.items.length ? "A consultar" : pesos(0));
    const b = document.getElementById("enviar-pedido"); if (b) b.disabled = !this.items.length;
  },

  enviar(){
    if (!this.items.length) return;
    const nombre = document.getElementById("pedido-nombre")?.value.trim();
    const ciudad = document.getElementById("pedido-ciudad")?.value.trim();
    const nota = document.getElementById("pedido-nota")?.value.trim();
    let txt = "Hola Jarline Solutions, quiero hacer este pedido desde la tienda web:\n\n";
    this.items.forEach(i => {
      txt += `• ${i.cant} x ${i.nombre}` + (i.precio ? ` — ${pesos(i.precio * i.cant)}` : " — precio a consultar") + "\n";
    });
    if (this.total()) txt += `\nSubtotal: ${pesos(this.total())}` + (this.hayConsultar() ? " (más productos a consultar)" : "") + "\n";
    if (nombre) txt += `\nNombre: ${nombre}`;
    if (ciudad) txt += `\nCiudad de entrega: ${ciudad}`;
    if (nota) txt += `\nNota: ${nota}`;
    txt += "\n\nQuedo atento(a) para confirmar disponibilidad, envío y forma de pago.";
    window.open(enlaceWhatsApp(txt), "_blank");
  }
};
