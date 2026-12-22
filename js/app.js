{
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => document.querySelectorAll(s);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const pesos = (n) => "$" + Number(n).toLocaleString("es-AR");
  const simple = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const buscarProducto = (id) => PRODUCTOS.find((p) => p.id === id);

  /* ---------- Dibujo de los frascos ---------- */

  const FORMAS = {
    recto: { cuerpo: "M56 88h88a12 12 0 0 1 12 12v106a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12V100a12 12 0 0 1 12-12Z", tapa: [74, 26, 52, 48, 5], nivel: 112, y: 160 },
    redondo: { cuerpo: "M100 84c42 0 70 30 70 68 0 30-16 52-36 66H66c-20-14-36-36-36-66 0-38 28-68 70-68Z", tapa: [77, 24, 46, 46, 23], nivel: 118, y: 160 },
    alto: { cuerpo: "M72 82h56a8 8 0 0 1 8 8v120a8 8 0 0 1-8 8H72a8 8 0 0 1-8-8V90a8 8 0 0 1 8-8Z", tapa: [80, 14, 40, 54, 4], nivel: 104, y: 158 },
    facetado: { cuerpo: "M74 86h52l34 32-10 100H50L40 118Z", tapa: [78, 32, 44, 40, 2], nivel: 116, y: 162 },
  };
  let serie = 0;

  const frasco = (p) => {
    const f = FORMAS[p.frasco] || FORMAS.recto;
    const id = "f" + ++serie;
    const [x, y, w, h, r] = f.tapa;
    const c = /^#[0-9a-f]{6}$/i.test(p.color) ? p.color : "#e0558a";
    return `<svg viewBox="0 0 200 236" aria-hidden="true">
      <defs>
        <clipPath id="${id}c"><path d="${f.cuerpo}"/></clipPath>
        <linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity=".72"/><stop offset="1" stop-color="${c}"/></linearGradient>
        <linearGradient id="${id}t"><stop stop-color="#7d2a3c"/><stop offset=".3" stop-color="#a9546a"/><stop offset=".55" stop-color="#4a0d1c"/><stop offset="1" stop-color="#2e0711"/></linearGradient>
      </defs>
      <ellipse cx="112" cy="219" rx="78" ry="9" fill="#2b0a12" opacity=".22"/>
      <rect x="86" y="${y + h - 2}" width="28" height="${90 - y - h + 4}" fill="#d8bfae"/>
      <path d="M86 ${y + h + 6}h28" stroke="#fff" stroke-width="2" opacity=".6"/>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#${id}t)"/>
      <path d="${f.cuerpo}" fill="#fff" opacity=".9"/>
      <g clip-path="url(#${id}c)">
        <rect y="${f.nivel}" width="200" height="120" fill="url(#${id}l)"/>
        <ellipse cx="100" cy="${f.nivel}" rx="76" ry="4" fill="#fff" opacity=".45"/>
        <path d="M100 84v110" stroke="#fff" stroke-width="2" opacity=".5"/>
        <path d="M200 70v160H122q26-70 14-160Z" fill="#2b0a12" opacity=".13"/>
        <path d="${f.cuerpo}" fill="none" stroke="#fff" stroke-width="11" opacity=".5"/>
      </g>
      <path d="${f.cuerpo}" fill="none" stroke="#2b0a12" stroke-width="1.2" opacity=".28"/>
      <rect x="74" y="${f.y - 19}" width="52" height="38" rx="2" fill="#fff"/>
      <path d="M84 ${f.y - 5}h32M90 ${f.y + 5}h20" stroke="#4a0d1c" stroke-width="3"/>
    </svg>`;
  };

  const imagen = (p) => `<span class="foto" style="--tono:${esc(p.color)}">${
    p.foto ? `<img src="${esc(p.foto)}" alt="${esc(p.nombre)}" loading="lazy">` : frasco(p)
  }</span>`;

  /* ---------- Datos de la tienda ---------- */

  $$("[data-tienda]").forEach((el) => { el.textContent = TIENDA[el.dataset.tienda] || ""; });
  document.title = `${TIENDA.nombre} ${TIENDA.rubro}`;
  $("#aviso-demo").hidden = !TIENDA.demo;
  $("#portada-frascos").innerHTML = PRODUCTOS.slice(0, 3).map(frasco).join("");
  const contacto = [];
  if (TIENDA.whatsapp) contacto.push(`<a href="https://wa.me/${esc(TIENDA.whatsapp)}">WhatsApp</a>`);
  if (TIENDA.instagram) contacto.push(`<a href="https://instagram.com/${esc(TIENDA.instagram)}">Instagram</a>`);
  $("#contacto").innerHTML = contacto.join("");

  /* ---------- Catálogo y filtros ---------- */

  const filtro = { texto: "", genero: "Todos", familia: "" };
  const familias = [...new Set(PRODUCTOS.map((p) => p.familia))].sort((a, b) => a.localeCompare(b, "es"));

  $("#generos").innerHTML = ["Todos", "Para ella", "Para él", "Unisex"]
    .map((g) => `<button type="button" data-genero="${g}">${g}</button>`).join("");
  $("#familia").innerHTML = `<option value="">Todos los aromas</option>` +
    familias.map((f) => `<option>${esc(f)}</option>`).join("");

  const tarjeta = (p) => {
    const desde = Math.min(...p.tamanos.map((t) => t.precio));
    const precio = !p.stock ? "Agotado" : (p.tamanos.length > 1 ? "Desde " : "") + pesos(desde);
    return `<button type="button" class="producto${p.stock ? "" : " agotado"}" data-producto="${esc(p.id)}">
      ${imagen(p)}<h3>${esc(p.nombre)}</h3>
      <span class="aroma">${esc(p.familia)} · ${esc(p.genero)}</span>
      <span class="precio">${precio}</span></button>`;
  };

  const mostrarCatalogo = () => {
    const texto = simple(filtro.texto.trim());
    const lista = PRODUCTOS.filter((p) =>
      (filtro.genero === "Todos" || p.genero === filtro.genero) &&
      (!filtro.familia || p.familia === filtro.familia) &&
      simple([p.nombre, p.familia, p.texto, p.salida, p.corazon, p.fondo].join(" ")).includes(texto));
    $$("[data-genero]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.genero === filtro.genero));
    $("#resultado").textContent = lista.length === 1 ? "1 perfume" : `${lista.length} perfumes`;
    $("#grilla").innerHTML = lista.map(tarjeta).join("") ||
      `<div class="sin-resultados"><p>No encontramos perfumes con esa búsqueda.</p>
       <button class="boton" type="button" id="limpiar">Ver todos</button></div>`;
  };

  $("#buscar").addEventListener("input", (e) => { filtro.texto = e.target.value; mostrarCatalogo(); });
  $("#familia").addEventListener("change", (e) => { filtro.familia = e.target.value; mostrarCatalogo(); });

  /* ---------- Ficha del perfume ---------- */

  const abrirFicha = (p) => {
    $("#ficha-cuerpo").innerHTML = `<form class="ficha" data-id="${esc(p.id)}">
      <button class="cerrar" type="button" data-cerrar aria-label="Cerrar">×</button>
      ${imagen(p)}
      <div>
        <h2 id="ficha-nombre">${esc(p.nombre)}</h2>
        <p class="aroma">${esc(p.familia)} · ${esc(p.genero)}</p>
        <p class="texto">${esc(p.texto)}</p>
        <dl class="notas">
          <div><dt>Al ponértelo</dt><dd>${esc(p.salida)}</dd></div>
          <div><dt>Después</dt><dd>${esc(p.corazon)}</dd></div>
          <div><dt>Al final</dt><dd>${esc(p.fondo)}</dd></div>
        </dl>
        <fieldset><legend>Tamaño</legend><div class="opciones">${p.tamanos.map((t, i) =>
          `<label><input type="radio" name="ml" value="${Number(t.ml)}"${i ? "" : " checked"}>
           <span>${Number(t.ml)} ml</span><strong>${pesos(t.precio)}</strong></label>`).join("")}</div></fieldset>
        <button class="boton" type="submit"${p.stock ? "" : " disabled"}>${p.stock ? "Agregar al pedido" : "Agotado"}</button>
      </div></form>`;
    $("#ficha").showModal();
    $("#ficha").scrollTop = 0;
  };

  $("#ficha").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = e.target.dataset.id;
    cambiar(id, Number(new FormData(e.target).get("ml")), 1);
    $("#ficha").close();
  });

  /* ---------- Pedido ---------- */

  const CLAVE = "pedido-perfumes";
  let pedido = [];
  try { pedido = JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { /* sin guardado previo */ }

  // Los precios salen siempre del catálogo: si cambian, el pedido guardado se actualiza.
  const lineas = () => pedido.flatMap((l) => {
    const p = buscarProducto(l.id);
    const t = p && p.stock && p.tamanos.find((x) => x.ml === l.ml);
    return t ? [{ ...l, nombre: p.nombre, precio: t.precio, subtotal: t.precio * l.cantidad }] : [];
  });
  const total = () => lineas().reduce((s, l) => s + l.subtotal, 0);

  const cambiar = (id, ml, delta) => {
    const l = pedido.find((x) => x.id === id && x.ml === ml);
    if (l) l.cantidad += delta; else pedido.push({ id, ml, cantidad: delta });
    pedido = pedido.filter((x) => x.cantidad > 0);
    try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch { /* navegación privada */ }
    mostrarPedido();
  };

  const mostrarPedido = () => {
    const ls = lineas();
    const cantidad = ls.reduce((s, l) => s + l.cantidad, 0);
    $$("[data-cantidad]").forEach((el) => { el.textContent = cantidad; });
    $$("[data-total]").forEach((el) => { el.textContent = pesos(total()); });
    $("#barra-pedido").hidden = !cantidad;
    $("#pedido-vacio").hidden = !!cantidad;
    $("#pedido-form").hidden = !cantidad;
    $("#lineas").innerHTML = ls.map((l) => `<li>
      <div>${esc(l.nombre)}<small>${l.ml} ml · ${pesos(l.subtotal)}</small></div>
      <div class="cantidad" data-id="${esc(l.id)}" data-ml="${l.ml}">
        <button type="button" data-delta="-1" aria-label="Quitar uno de ${esc(l.nombre)}">−</button>
        <span>${l.cantidad}</span>
        <button type="button" data-delta="1" aria-label="Agregar uno de ${esc(l.nombre)}">+</button>
      </div></li>`).join("");
  };

  const radios = (nombre, valores) => valores.map((v, i) =>
    `<label><input type="radio" name="${nombre}" value="${esc(v)}"${i ? "" : " checked"}><span>${esc(v)}</span></label>`).join("");
  $("#entregas").innerHTML = radios("entrega", TIENDA.entregas.map((e) => e.nombre));
  $("#pagos").innerHTML = radios("pago", TIENDA.pagos);

  const entregaElegida = () => TIENDA.entregas.find((e) => e.nombre === $("[name=entrega]:checked").value);
  const verDireccion = () => { $("#zona-envio").hidden = !entregaElegida().pideDireccion; };
  $("#entregas").addEventListener("change", verDireccion);

  const validar = (campo, mensaje) => {
    const mal = !campo.value.trim();
    campo.setAttribute("aria-invalid", mal);
    $("#error-" + campo.id).textContent = mal ? mensaje : "";
    return !mal;
  };

  const mensajePedido = () => {
    const direccion = entregaElegida().pideDireccion ? ` (${$("#direccion").value.trim()})` : "";
    return [
      `Hola! Quiero hacer un pedido en ${TIENDA.nombre}:`, "",
      ...lineas().map((l) => `• ${l.cantidad} x ${l.nombre} ${l.ml} ml: ${pesos(l.subtotal)}`), "",
      `*Total: ${pesos(total())}*`, "",
      `Nombre: ${$("#cliente").value.trim()}`,
      `Entrega: ${entregaElegida().nombre}${direccion}`,
      `Pago: ${$("[name=pago]:checked").value}`,
    ].join("\n");
  };

  $("#pedido-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nombreOk = validar($("#cliente"), "Escribí tu nombre para el pedido.");
    const direccionOk = !entregaElegida().pideDireccion ||
      validar($("#direccion"), "Escribí a dónde lo enviamos.");
    if (!nombreOk) return $("#cliente").focus();
    if (!direccionOk) return $("#direccion").focus();
    window.open(`https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent(mensajePedido())}`, "_blank", "noopener");
  });

  /* ---------- Clics ---------- */

  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (e.target.matches("dialog")) return e.target.close(); // toque fuera de la hoja
    if (!b) return;
    if (b.dataset.producto) abrirFicha(buscarProducto(b.dataset.producto));
    else if (b.dataset.genero) { filtro.genero = b.dataset.genero; mostrarCatalogo(); }
    else if (b.id === "limpiar") {
      Object.assign(filtro, { texto: "", genero: "Todos", familia: "" });
      $("#buscar").value = ""; $("#familia").value = "";
      mostrarCatalogo();
    }
    else if (b.dataset.delta) {
      const { id, ml } = b.parentElement.dataset;
      cambiar(id, Number(ml), Number(b.dataset.delta));
    }
    else if ("abrirPedido" in b.dataset) $("#pedido").showModal();
    else if ("cerrar" in b.dataset) b.closest("dialog").close();
  });

  mostrarCatalogo();
  mostrarPedido();
  verDireccion();
}
