// Catálogo. Cada bloque { ... } es un perfume.
//
// id        único, sin espacios ni acentos
// genero    "Para ella", "Para él" o "Unisex"
// familia   tipo de aroma; el filtro se arma solo con las que existan
// tamanos   uno o más; precio en pesos, sin puntos
// stock     false = se muestra como agotado
// foto      "img/nombre.jpg"; si queda vacío se dibuja un frasco
// frasco    dibujo: "recto", "redondo", "alto" o "facetado"
// color     color del perfume en el dibujo y en el fondo
const PRODUCTOS = [
  {
    id: "jazmin-de-noche", nombre: "Jazmín de Noche", genero: "Para ella", familia: "Floral",
    texto: "Floral intenso y cálido, para salir de noche.",
    salida: "Pera y bergamota", corazon: "Jazmín y azahar", fondo: "Vainilla y almizcle",
    tamanos: [{ ml: 50, precio: 32000 }, { ml: 100, precio: 48000 }],
    stock: true, foto: "", frasco: "redondo", color: "#e0558a",
  },
  {
    id: "cedro-norte", nombre: "Cedro Norte", genero: "Para él", familia: "Amaderado",
    texto: "Madera seca con un toque de pimienta. Sobrio y duradero.",
    salida: "Pimienta y pomelo", corazon: "Cedro y salvia", fondo: "Vetiver y ámbar",
    tamanos: [{ ml: 50, precio: 34000 }, { ml: 100, precio: 52000 }],
    stock: true, foto: "", frasco: "recto", color: "#a8642f",
  },
  {
    id: "brisa-citrica", nombre: "Brisa Cítrica", genero: "Unisex", familia: "Cítrico",
    texto: "Fresco y liviano, para usar todos los días.",
    salida: "Limón y mandarina", corazon: "Té verde", fondo: "Almizcle blanco",
    tamanos: [{ ml: 50, precio: 28000 }, { ml: 100, precio: 42000 }],
    stock: true, foto: "", frasco: "alto", color: "#f0a81c",
  },
  {
    id: "vainilla-real", nombre: "Vainilla Real", genero: "Para ella", familia: "Dulce",
    texto: "Dulce y envolvente, con fondo de caramelo.",
    salida: "Frutos rojos", corazon: "Flor de vainilla", fondo: "Caramelo y sándalo",
    tamanos: [{ ml: 50, precio: 33000 }, { ml: 100, precio: 49000 }],
    stock: true, foto: "", frasco: "facetado", color: "#ee8450",
  },
  {
    id: "azul-profundo", nombre: "Azul Profundo", genero: "Para él", familia: "Fresco",
    texto: "Marino y limpio, como recién salido de la ducha.",
    salida: "Notas marinas y menta", corazon: "Lavanda", fondo: "Madera clara",
    tamanos: [{ ml: 100, precio: 46000 }],
    stock: true, foto: "", frasco: "recto", color: "#2f6fc4",
  },
  {
    id: "rosa-clara", nombre: "Rosa Clara", genero: "Para ella", familia: "Floral",
    texto: "Rosa suave y luminosa. Ideal para regalar.",
    salida: "Lichi", corazon: "Rosa y peonía", fondo: "Almizcle blanco",
    tamanos: [{ ml: 30, precio: 24000 }, { ml: 50, precio: 32000 }],
    stock: true, foto: "", frasco: "alto", color: "#f07f97",
  },
  {
    id: "ambar-oriental", nombre: "Ámbar Oriental", genero: "Unisex", familia: "Amaderado",
    texto: "Especiado y profundo, de los que dejan estela.",
    salida: "Azafrán y canela", corazon: "Rosa oscura", fondo: "Ámbar y oud",
    tamanos: [{ ml: 100, precio: 58000 }],
    stock: true, foto: "", frasco: "facetado", color: "#b3392f",
  },
  {
    id: "lavanda-gris", nombre: "Lavanda Gris", genero: "Para él", familia: "Fresco",
    texto: "Lavanda clásica con un final suave y empolvado.",
    salida: "Bergamota", corazon: "Lavanda y geranio", fondo: "Haba tonka",
    tamanos: [{ ml: 50, precio: 30000 }],
    stock: false, foto: "", frasco: "redondo", color: "#8a78c2",
  },
];
