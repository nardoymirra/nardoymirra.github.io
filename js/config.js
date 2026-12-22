// Datos de la tienda. Es lo primero que hay que completar.
const TIENDA = {
  nombre: "Nardo & Mirra",
  rubro: "Perfumería",
  bajada: "Mirá a qué huele cada uno, elegí el tamaño y mandá tu pedido en un minuto.",
  zona: "Entregas a coordinar por WhatsApp",

  // Con código de país y sin signos. Argentina: 549 + área + número.
  // Si queda vacío, WhatsApp pregunta a qué contacto enviar el pedido.
  whatsapp: "",

  // Usuario de Instagram sin @. Vacío = no se muestra.
  instagram: "nardoymirra_",

  // pideDireccion: true hace que el cliente tenga que escribir dónde recibirlo.
  entregas: [
    { nombre: "Retiro en persona", pideDireccion: false },
    { nombre: "Envío", pideDireccion: true },
  ],
  pagos: ["Efectivo", "Transferencia"],

  // Muestra el aviso "Catálogo de ejemplo". Poner false al publicar la tienda real.
  demo: true,
};
