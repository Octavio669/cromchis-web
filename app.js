/* Cromchis · lógica de tienda (catálogo, carrito, pedido por WhatsApp) */
(() => {
  "use strict";

  const WHATSAPP = "584123418039";
  const TZ = "America/Caracas";
  // Horario: [abre, cierra] en horas 24h por día (0 = domingo)
  const SCHEDULE = { 0: null, 1: [10, 19], 2: [10, 19], 3: [10, 19], 4: [10, 19], 5: [10, 19], 6: [10, 16] };
  const STORE_KEY = "cromchis-cart-v2";

  const $ = (s, r = document) => r.querySelector(s);
  const money = (n) => {
    const v = n.toFixed(CURRENCY.decimals).replace(".", CURRENCY.decimalSep || ".");
    return CURRENCY.position === "after" ? `${v} ${CURRENCY.symbol}` : CURRENCY.symbol + v;
  };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // cart keys: "id" or "id::sabor"
  const SEP = "::";
  const keyOf = (id, flavor) => (flavor ? id + SEP + flavor : id);
  const parseKey = (k) => { const i = k.indexOf(SEP); return i < 0 ? { id: k, flavor: "" } : { id: k.slice(0, i), flavor: k.slice(i + SEP.length) }; };
  const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));

  /* ---------- state ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (_) { cart = {}; }
  // drop items no longer in the catalog
  Object.keys(cart).forEach((k) => { const p = byId[parseKey(k).id]; if (!p || !p.available) delete cart[k]; });
  let activeCat = "all";

  const save = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (_) {} };
  const count = () => Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = () => Object.entries(cart).reduce((a, [k, q]) => a + byId[parseKey(k).id].price * q, 0);
  const qtyOf = (id) => Object.entries(cart).reduce((a, [k, q]) => a + (parseKey(k).id === id ? q : 0), 0);

  /* ---------- catalog ---------- */
  const filters = $("#filters");
  const grid = $("#grid");

  CATEGORIES.forEach((c) => {
    if (c.id !== "all" && !PRODUCTS.some((p) => p.category === c.id)) return;
    const b = document.createElement("button");
    b.className = "chip";
    b.type = "button";
    b.role = "tab";
    b.textContent = c.label;
    b.dataset.cat = c.id;
    b.setAttribute("aria-selected", c.id === activeCat);
    b.addEventListener("click", () => {
      activeCat = c.id;
      filters.querySelectorAll(".chip").forEach((x) => x.setAttribute("aria-selected", x === b));
      renderGrid();
    });
    filters.appendChild(b);
  });

  function cardHTML(p) {
    const hasFlavors = Array.isArray(p.flavors) && p.flavors.length > 0;
    const qty = hasFlavors ? qtyOf(p.id) : cart[p.id] || 0;
    const media = p.img
      ? `<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" />`
      : `<div class="card__ph" aria-hidden="true"><img src="assets/img/logo.png" alt="" /></div>`;
    const action = !p.available
      ? `<button class="add" disabled>Agotado</button>`
      : hasFlavors
        ? `<label class="flavor"><span class="sr">Sabor</span>
             <select data-flavor-for="${p.id}">${p.flavors.map((f) => `<option>${esc(f)}</option>`).join("")}</select>
           </label>
           <button type="button" class="add" data-add-flavor="${p.id}">+ Agregar${qty ? ` (${qty})` : ""}</button>`
      : qty
        ? `<div class="stepper" aria-label="Cantidad de ${p.name}">
             <button type="button" data-dec="${p.id}" aria-label="Quitar uno">−</button>
             <span>${qty}</span>
             <button type="button" data-inc="${p.id}" aria-label="Agregar uno">+</button>
           </div>`
        : `<button type="button" class="add" data-inc="${p.id}">+ Agregar</button>`;
    return `<article class="card${p.available ? "" : " is-out"}" data-id="${p.id}">
      <div class="card__media">${media}${p.tag ? `<span class="card__tag">${p.tag}</span>` : ""}</div>
      <div class="card__body">
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="card__foot${hasFlavors ? " card__foot--flavor" : ""}"><span class="price">${money(p.price)}</span>${action}</div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const list = PRODUCTS.filter((p) => activeCat === "all" || p.category === activeCat);
    grid.innerHTML = list.map(cardHTML).join("");
  }

  function refreshCard(id) {
    const el = grid.querySelector(`[data-id="${id}"]`);
    if (!el) return;
    const sel = el.querySelector("select");
    const keep = sel ? sel.value : null;
    el.outerHTML = cardHTML(byId[id]);
    const fresh = grid.querySelector(`[data-id="${id}"]`);
    fresh.style.animation = "none";
    if (keep !== null) { const s = fresh.querySelector("select"); if (s) s.value = keep; }
  }

  /* ---------- cart ---------- */
  const drawer = $("#drawer"), overlay = $("#overlay");
  const listEl = $("#cartList"), emptyEl = $("#cartEmpty"), form = $("#checkout"), foot = $("#drawerFoot");
  const fab = $("#fab");

  function setQty(key, q, fromCard) {
    const { id, flavor } = parseKey(key);
    const p = byId[id];
    if (!p || !p.available) return;
    const prev = cart[key] || 0;
    if (q <= 0) delete cart[key]; else cart[key] = Math.min(q, 99);
    save();
    refreshCard(id);
    renderCart();
    if (fromCard && q > prev) { toast(`${p.name}${flavor ? " (" + flavor + ")" : ""} agregado 🍪`); bump(); }
  }

  function renderCart() {
    const entries = Object.entries(cart);
    listEl.innerHTML = entries.map(([key, q]) => {
      const { id, flavor } = parseKey(key);
      const p = byId[id];
      return `<li class="line">
        <div class="line__img">${p.img ? `<img src="${p.img}" alt="" />` : `<img src="assets/img/logo.png" alt="" />`}</div>
        <div class="line__info">
          <strong>${esc(p.name)}</strong>
          ${flavor ? `<em class="line__flavor">${esc(flavor)}</em>` : ""}
          <small>${money(p.price)} c/u</small>
          <div class="stepper stepper--sm">
            <button type="button" data-dec="${esc(key)}" aria-label="Quitar uno">−</button>
            <span>${q}</span>
            <button type="button" data-inc="${esc(key)}" aria-label="Agregar uno">+</button>
          </div>
        </div>
        <div class="line__end">
          <b>${money(p.price * q)}</b>
          <button type="button" class="link" data-del="${esc(key)}">Eliminar</button>
        </div>
      </li>`;
    }).join("");

    const n = count(), total = money(subtotal());
    const empty = n === 0;
    emptyEl.hidden = !empty;
    form.hidden = empty;
    foot.hidden = empty;
    $("#cartCount").textContent = n;
    $("#cartCount").classList.toggle("is-on", n > 0);
    $("#subtotal").textContent = total;
    $("#fabCount").textContent = n;
    $("#fabTotal").textContent = total;
    fab.hidden = empty;
  }

  function bump() {
    const b = $("#cartOpen");
    b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
    fab.classList.remove("bump"); void fab.offsetWidth; fab.classList.add("bump");
  }

  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    $("#toast").classList.remove("is-on");
    overlay.hidden = false;
    requestAnimationFrame(() => { drawer.classList.add("is-open"); overlay.classList.add("is-on"); });
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("lock");
    drawer.focus();
  }
  function closeCart() {
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-on");
    drawer.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lock");
    setTimeout(() => { overlay.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  }

  // delegated clicks for steppers everywhere
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-inc],[data-dec],[data-del],[data-close],[data-add-flavor]");
    if (!t) return;
    if (t.dataset.addFlavor) {
      const id = t.dataset.addFlavor;
      const sel = grid.querySelector(`[data-flavor-for="${id}"]`);
      const k = keyOf(id, sel ? sel.value : "");
      setQty(k, (cart[k] || 0) + 1, true);
      return;
    }
    const inCard = !!t.closest(".card");
    if (t.dataset.inc) setQty(t.dataset.inc, (cart[t.dataset.inc] || 0) + 1, inCard);
    else if (t.dataset.dec) setQty(t.dataset.dec, (cart[t.dataset.dec] || 0) - 1);
    else if (t.dataset.del) setQty(t.dataset.del, 0);
    else if (t.hasAttribute("data-close")) closeCart();
  });

  $("#cartOpen").addEventListener("click", openCart);
  fab.addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  overlay.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) closeCart(); });

  /* ---------- checkout ---------- */
  const addrField = $("#addressField");
  form.addEventListener("change", (e) => {
    if (e.target.name === "mode") {
      const isDel = e.target.value === "Delivery";
      addrField.hidden = !isDel;
      $("#deliveryHint").hidden = !isDel;
    }
  });
  $("#deliveryHint").hidden = true;

  // remember name between visits
  try { $("#custName").value = localStorage.getItem("cromchis-name") || ""; } catch (_) {}

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#formError");
    const data = new FormData(form);
    const name = (data.get("name") || "").trim();
    const mode = data.get("mode");
    const address = (data.get("address") || "").trim();
    const note = (data.get("note") || "").trim();

    if (!count()) return;
    if (!name) { err.textContent = "Escribe tu nombre para el pedido."; $("#custName").focus(); return; }
    if (mode === "Delivery" && !address) { err.textContent = "Indica la dirección de entrega."; $("#custAddress").focus(); return; }
    err.textContent = "";
    try { localStorage.setItem("cromchis-name", name); } catch (_) {}

    const lines = Object.entries(cart).map(([k, q]) => {
      const { id, flavor } = parseKey(k);
      return `• ${q} x ${byId[id].name}${flavor ? ` (${flavor})` : ""} — ${money(byId[id].price * q)}`;
    });
    const msg = [
      "¡Hola Cromchis! 🍪 Quiero hacer este pedido:",
      "",
      ...lines,
      "",
      `*Subtotal:* ${money(subtotal())}`,
      `*Modalidad:* ${mode === "Delivery" ? "🛵 Delivery" : "🏪 Pickup"}`,
      mode === "Delivery" ? `*Dirección:* ${address}` : null,
      `*Nombre:* ${name}`,
      note ? `*Nota:* ${note}` : null,
      "",
      "¿Me confirman disponibilidad y forma de pago? ¡Gracias!",
    ].filter((l) => l !== null).join("\n");

    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
    const fb = $("#waFallback");
    fb.href = url;
    let w = null;
    try { w = window.open(url, "_blank"); } catch (_) { w = null; }
    // if the browser blocked the new window, show a plain link the customer can tap
    fb.hidden = !!w;
  });

  /* ---------- open / closed status (hora de Venezuela) ---------- */
  function nowInCaracas() {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short", hour: "numeric", minute: "numeric", hour12: false }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t).value;
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    const h = (+get("hour") % 24) + (+get("minute")) / 60;
    return { day, h };
  }
  const fmtH = (h) => `${((h + 11) % 12) + 1}:00 ${h < 12 ? "AM" : "PM"}`;

  function updateStatus() {
    const { day, h } = nowInCaracas();
    const s = SCHEDULE[day];
    const open = !!s && h >= s[0] && h < s[1];
    let text;
    if (open) text = `Abierto ahora · hasta las ${fmtH(s[1])}`;
    else {
      // find next opening
      let d = day, label = "";
      if (s && h < s[0]) label = `hoy a las ${fmtH(s[0])}`;
      else {
        for (let i = 1; i <= 7; i++) {
          d = (day + i) % 7;
          if (SCHEDULE[d]) { label = `${i === 1 ? "mañana" : ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"][d]} a las ${fmtH(SCHEDULE[d][0])}`; break; }
        }
      }
      text = `Cerrado · abrimos ${label}`;
    }
    const st = $("#openStatus");
    st.classList.toggle("is-open", open);
    st.querySelector("span:last-child").textContent = text;
    $("#hoursNow").textContent = open ? "🟢 " + text : "🔴 " + text + ". Igual puedes dejarnos tu pedido por WhatsApp.";
    document.querySelectorAll("#hoursList li").forEach((li) => li.classList.toggle("is-today", li.dataset.days.split(",").includes(String(day))));
  }
  updateStatus();
  setInterval(updateStatus, 60_000);

  /* ---------- misc ---------- */
  let tId;
  function toast(t) {
    const el = $("#toast");
    el.textContent = t;
    el.classList.add("is-on");
    clearTimeout(tId);
    tId = setTimeout(() => el.classList.remove("is-on"), 1800);
  }

  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-solid", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // make sure the hero video plays on iOS low-power edge cases
  const v = $(".hero__video");
  if (v) {
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();
    document.addEventListener("touchstart", tryPlay, { once: true, passive: true });
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) v.pause();
  }

  $("#year").textContent = new Date().getFullYear();

  renderGrid();
  renderCart();
})();
