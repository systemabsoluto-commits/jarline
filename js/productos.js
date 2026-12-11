/*
  CATÁLOGO DE LA TIENDA JARLINE
  ------------------------------------------------------------
  Para agregar o cambiar productos, edite esta lista.
  - id:        texto único, sin espacios (ej. "arnes-petzl-newton")
  - nombre:    nombre que ve el cliente
  - categoria: debe coincidir con una de CATEGORIAS (abajo)
  - marca:     opcional
  - precio:    número en pesos colombianos SIN puntos (ej. 450000).
               Use null para mostrar "Precio a consultar".
  - imagen:    ruta de la foto (ej. "img/productos/arnes.jpg"), o "" si no hay
  - descripcion: una o dos líneas

  ⚠ Los productos de abajo son EJEMPLOS para mostrar el diseño.
    Reemplácelos por el catálogo real de Jarline.
*/
const CATEGORIAS = [
  "Arneses",
  "Conectores y mosquetones",
  "Eslingas y absorbedores",
  "Líneas de vida y anclajes",
  "Cascos y protección",
  "Cuerdas y descensores",
  "Rescate"
];

const PRODUCTOS = [
  { id:"arnes-cuerpo-completo", nombre:"Arnés de cuerpo completo 4 argollas", categoria:"Arneses", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Arnés certificado para trabajo en alturas con argollas dorsal, pectoral y laterales." },
  { id:"arnes-posicionamiento", nombre:"Arnés con cinturón de posicionamiento", categoria:"Arneses", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Para trabajos de posicionamiento y restricción con cinturón acolchado." },
  { id:"mosqueton-acero", nombre:"Mosquetón de acero con seguro automático", categoria:"Conectores y mosquetones", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Conector de acero, cierre de doble acción." },
  { id:"mosqueton-aluminio", nombre:"Mosquetón de aluminio tipo D", categoria:"Conectores y mosquetones", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Liviano, ideal para kits de rescate y ascenso." },
  { id:"eslinga-doble", nombre:"Eslinga doble con absorbedor de impacto", categoria:"Eslingas y absorbedores", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Eslinga en Y con ganchos de gran apertura y absorbedor." },
  { id:"eslinga-posicionamiento", nombre:"Eslinga de posicionamiento regulable", categoria:"Eslingas y absorbedores", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Longitud ajustable para trabajo en postes y estructuras." },
  { id:"linea-vida-horizontal", nombre:"Kit línea de vida horizontal portátil", categoria:"Líneas de vida y anclajes", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Sistema temporal con tensor, para cubiertas y estructuras." },
  { id:"anclaje-portatil", nombre:"Punto de anclaje portátil (cinta)", categoria:"Líneas de vida y anclajes", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Cinta de anclaje para vigas y estructuras." },
  { id:"casco-dielectrico", nombre:"Casco de seguridad con barbuquejo", categoria:"Cascos y protección", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Casco para trabajo en alturas con barbuquejo de 3 puntos." },
  { id:"cuerda-semiestatica", nombre:"Cuerda semiestática 11 mm (metro)", categoria:"Cuerdas y descensores", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Cuerda para acceso por cuerdas y rescate." },
  { id:"descendedor", nombre:"Descendedor autoblocante", categoria:"Cuerdas y descensores", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Control de descenso con función antipánico." },
  { id:"kit-rescate", nombre:"Kit de rescate industrial", categoria:"Rescate", marca:"Ejemplo", precio:null, imagen:"",
    descripcion:"Kit completo para rescate en alturas y espacios confinados." }
];
