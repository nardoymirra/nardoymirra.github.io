# Tienda de perfumes

Catálogo para celular con pedido por WhatsApp. Es HTML, CSS y JavaScript, sin instalación ni servidor: se abre `index.html` y funciona.

## Qué se edita

| Qué | Dónde |
| --- | --- |
| Nombre, WhatsApp, Instagram, entregas y pagos | `js/config.js` |
| Perfumes, precios, tamaños y stock | `js/productos.js` |
| Fotos | carpeta `img/`, y el nombre del archivo en `foto` |
| Colores | primeras líneas de `css/estilos.css` |

## Antes de publicar la tienda real

1. Completar `whatsapp` en `js/config.js`, por ejemplo `5491122223333`.
2. Cambiar los perfumes de ejemplo por los reales.
3. Poner `demo: false` para sacar el aviso de catálogo de ejemplo.

## Publicar

**Demo, con GitHub Pages:** en el repositorio, **Settings > Pages > Deploy from a branch**, rama `main`, carpeta `/ (root)`.

**Tienda real:** las condiciones de GitHub Pages no permiten usarlo como hosting de un comercio. Conviene conectar este mismo repositorio a otro hosting de sitios estáticos que admita uso comercial.

## Cómo funciona el pedido

El pedido se guarda en el navegador de quien compra. Al enviarlo se abre WhatsApp con el mensaje escrito. La página no cobra ni guarda datos: el pago y la entrega se coordinan por el chat.
