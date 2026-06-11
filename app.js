const WHATSAPP_NUMBER = "573001112233";
const DELIVERY_THRESHOLD = 120000;
const DELIVERY_FEE = 9000;

const products = [
  {
    id: "queso-azul-reserva",
    name: "Queso Azul Reserva Risitos",
    category: "quesos",
    price: 38900,
    image: "./assets/queso-azul.jpeg",
    description: "Queso azul artesanal, intenso y cremoso para tablas, regalos o bocados especiales.",
    badges: ["Novedad"],
    featured: true,
  },
  {
    id: "jamon-cordero-curado",
    name: "Jamón de Cordero Curado (2 meses)",
    category: "bocados",
    price: 78900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Pieza entera de cordero curado de forma tradicional durante dos meses.",
    badges: ["Más vendido"],
    featured: true,
  },
  {
    id: "tabla-regalo-risitos",
    name: "Caja de Regalo Risitos",
    category: "regalos",
    price: 129000,
    image: "./assets/hero-board.jpeg",
    description: "Tabla armada con quesos finos, cordero curado, frutos secos y una nota personalizada.",
    badges: ["Regalo"],
    featured: true,
  },
  {
    id: "vino-casa-risitos",
    name: "Vino de la Casa Risitos",
    category: "bebidas",
    price: 56900,
    image: "./assets/hero-board.jpeg",
    description: "Botella seleccionada para acompañar quesos maduros, tablas y cenas especiales.",
    badges: ["Maridaje"],
    featured: false,
  },
  {
    id: "cervezas-artesanales",
    name: "Pack de Cervezas Artesanales",
    category: "bebidas",
    price: 42900,
    image: "./assets/hero-board.jpeg",
    description: "Selección de cervezas para acompañar bocados de cordero y quesos intensos.",
    badges: ["Nuevo"],
    featured: false,
  },
  {
    id: "sandwich-cordero-cebolla-azul",
    name: "Sándwich Cordero y Cebolla Caramelizada",
    category: "bocados",
    price: 28900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Láminas de pierna de cordero, queso azul desmoronado y cebolla blanca sofrita lentamente.",
    badges: ["Queso azul"],
    featured: true,
  },
  {
    id: "sandwich-pera-azul",
    name: "Sándwich Pera y Azul",
    category: "bocados",
    price: 29900,
    image: "./assets/queso-azul.jpeg",
    description: "Cordero, queso azul y láminas muy finas de pera fresca para un toque dulce y crocante.",
    badges: ["Recetario"],
    featured: false,
  },
  {
    id: "sandwich-espinaca-ajo",
    name: "Sándwich Cordero con Espinaca al Ajo",
    category: "bocados",
    price: 27900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Cordero, queso azul y hojas de espinaca salteadas brevemente con un toque de ajo.",
    badges: ["Recetario"],
    featured: false,
  },
  {
    id: "sandwich-clasico-tomate",
    name: "Sándwich Clásico con Tomate",
    category: "bocados",
    price: 26900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Cordero, lonchas de Camembert y rodajas de tomate fresco con un toque de orégano.",
    badges: ["Camembert"],
    featured: false,
  },
  {
    id: "sandwich-frutos-rojos",
    name: "Sándwich Cordero con Mermelada de Frutos Rojos",
    category: "bocados",
    price: 29900,
    image: "./assets/hero-board.jpeg",
    description: "Cordero, Camembert fundido y una capa fina de mermelada de frutos rojos.",
    badges: ["Camembert"],
    featured: false,
  },
  {
    id: "sandwich-camembert-manzana",
    name: "Sándwich Camembert y Manzana",
    category: "bocados",
    price: 28900,
    image: "./assets/hero-board.jpeg",
    description: "Cordero, queso Camembert y rodajas de manzana verde.",
    badges: ["Recetario"],
    featured: false,
  },
  {
    id: "sandwich-hierbas",
    name: "Sándwich Hierbas",
    category: "bocados",
    price: 26900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Cordero, Camembert y una pizca de romero fresco o seco sobre pan tostado.",
    badges: ["Recetario"],
    featured: false,
  },
  {
    id: "sandwich-picosito-cebolla",
    name: "Sándwich Picosito y Cebolla Morada",
    category: "bocados",
    price: 27900,
    image: "./assets/jamon-cordero.jpeg",
    description: "Cordero, Pepper Jack derretido y aros de cebolla morada cruda.",
    badges: ["Pepper Jack"],
    featured: false,
  },
  {
    id: "sandwich-mayonesa-cilantro",
    name: "Sándwich de Cordero y Mayonesa de Cilantro",
    category: "bocados",
    price: 27900,
    image: "./assets/hero-board.jpeg",
    description: "Cordero, Pepper Jack y una salsa simple de mayonesa mezclada con cilantro picadito.",
    badges: ["Pepper Jack"],
    featured: false,
  },
  {
    id: "sandwich-crunchy-pepper",
    name: "Sándwich Crunchy Pepper",
    category: "bocados",
    price: 26900,
    image: "./assets/queso-azul.jpeg",
    description: "Cordero, Pepper Jack y hojas de lechuga romana bien crujientes.",
    badges: ["Recetario"],
    featured: false,
  },
];

const paymentLabels = {
  card: "Tarjeta de crédito",
  pse: "PSE",
  nequi: "Nequi",
  daviplata: "Daviplata",
  bancolombia: "Bancolombia a la Mano",
};

const state = {
  audience: "personas",
  cart: loadJSON("risitos-cart", []),
  users: loadJSON("risitos-users", []),
  currentUserEmail: localStorage.getItem("risitos-current-user") || "",
  filter: "todos",
  search: "",
};

const dom = {
  featuredGrid: document.querySelector("#featuredGrid"),
  productGrid: document.querySelector("#productGrid"),
  emptyState: document.querySelector("#emptyState"),
  searchInput: document.querySelector("#searchInput"),
  cartButton: document.querySelector("#cartButton"),
  cartDrawer: document.querySelector("#cartDrawer"),
  closeCart: document.querySelector("#closeCart"),
  cartCount: document.querySelector("#cartCount"),
  cartItems: document.querySelector("#cartItems"),
  subtotalText: document.querySelector("#subtotalText"),
  deliveryText: document.querySelector("#deliveryText"),
  totalText: document.querySelector("#totalText"),
  checkoutButton: document.querySelector("#checkoutButton"),
  accountButton: document.querySelector("#accountButton"),
  accountModal: document.querySelector("#accountModal"),
  checkoutModal: document.querySelector("#checkoutModal"),
  loginForm: document.querySelector("#loginForm"),
  registerForm: document.querySelector("#registerForm"),
  currentUserText: document.querySelector("#currentUserText"),
  logoutButton: document.querySelector("#logoutButton"),
  checkoutForm: document.querySelector("#checkoutForm"),
  checkoutItems: document.querySelector("#checkoutItems"),
  checkoutSubtotal: document.querySelector("#checkoutSubtotal"),
  checkoutDelivery: document.querySelector("#checkoutDelivery"),
  checkoutTotal: document.querySelector("#checkoutTotal"),
  successBox: document.querySelector("#successBox"),
  whatsappFloat: document.querySelector("#whatsappFloat"),
};

function loadJSON(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatMoney(value) {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
  }).format(value);
}

function getProduct(id) {
  return products.find((product) => product.id === id);
}

function currentUser() {
  return state.users.find((user) => user.email === state.currentUserEmail);
}

function cartLines() {
  return state.cart
    .map((item) => ({ ...item, product: getProduct(item.id) }))
    .filter((item) => item.product);
}

function totals() {
  const subtotal = cartLines().reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const delivery = subtotal === 0 || subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  return { subtotal, delivery, total: subtotal + delivery };
}

function productCard(product) {
  const badges = product.badges
    .map((badge) => `<span class="badge ${badge === "Más vendido" ? "best" : ""}">${escapeHTML(badge)}</span>`)
    .join("");

  return `
    <article class="product-card">
      <div class="product-media">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy" />
        <div class="badge-row">${badges}</div>
      </div>
      <div class="product-info">
        <h3>${escapeHTML(product.name)}</h3>
        <p>${escapeHTML(product.description)}</p>
        <div class="price-row">
          <span class="price">${formatMoney(product.price)}</span>
          <button class="buy-button" type="button" data-add-to-cart="${product.id}">Comprar</button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts() {
  const term = state.search.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesFilter = state.filter === "todos" || product.category === state.filter;
    const haystack = `${product.name} ${product.description} ${product.category}`.toLowerCase();
    return matchesFilter && haystack.includes(term);
  });

  dom.featuredGrid.innerHTML = products
    .filter((product) => product.featured)
    .slice(0, 4)
    .map(productCard)
    .join("");

  dom.productGrid.innerHTML = filtered.map(productCard).join("");
  dom.emptyState.hidden = filtered.length > 0;
}

function renderCart() {
  const lines = cartLines();
  const total = totals();
  const count = lines.reduce((sum, item) => sum + item.qty, 0);

  dom.cartCount.textContent = count;
  dom.subtotalText.textContent = formatMoney(total.subtotal);
  dom.deliveryText.textContent = total.delivery === 0 ? "Gratis" : formatMoney(total.delivery);
  dom.totalText.textContent = formatMoney(total.total);
  dom.checkoutSubtotal.textContent = formatMoney(total.subtotal);
  dom.checkoutDelivery.textContent = total.delivery === 0 ? "Gratis" : formatMoney(total.delivery);
  dom.checkoutTotal.textContent = formatMoney(total.total);

  if (lines.length === 0) {
    dom.cartItems.innerHTML = `<p class="empty-state">Tu carrito está vacío. Agrega un producto para empezar.</p>`;
    dom.checkoutItems.innerHTML = `<p class="form-note">Aún no hay productos en tu pedido.</p>`;
    dom.checkoutButton.disabled = true;
    return;
  }

  dom.checkoutButton.disabled = false;
  dom.cartItems.innerHTML = lines
    .map(
      (item) => `
        <div class="cart-item">
          <img src="${item.product.image}" alt="${escapeHTML(item.product.name)}" />
          <div>
            <h3>${escapeHTML(item.product.name)}</h3>
            <p>${formatMoney(item.product.price)}</p>
          </div>
          <div class="quantity-controls" aria-label="Cantidad">
            <button type="button" data-change-qty="${item.id}" data-delta="-1">−</button>
            <strong>${item.qty}</strong>
            <button type="button" data-change-qty="${item.id}" data-delta="1">+</button>
          </div>
        </div>
      `
    )
    .join("");

  dom.checkoutItems.innerHTML = lines
    .map(
      (item) => `
        <div class="summary-line">
          <span>${escapeHTML(item.product.name)} x ${item.qty}</span>
          <strong>${formatMoney(item.product.price * item.qty)}</strong>
        </div>
      `
    )
    .join("");
}

function renderUser() {
  const user = currentUser();
  dom.currentUserText.textContent = user
    ? `Sesión activa: ${user.name} (${user.email})`
    : "Aún no has iniciado sesión.";
  dom.logoutButton.hidden = !user;
}

function addToCart(id, qty = 1) {
  const item = state.cart.find((line) => line.id === id);
  if (item) {
    item.qty += qty;
  } else {
    state.cart.push({ id, qty });
  }
  state.cart = state.cart.filter((line) => line.qty > 0);
  saveJSON("risitos-cart", state.cart);
  renderCart();
}

function setFilter(filter) {
  state.filter = filter;
  document.querySelectorAll(".filter-chip").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === filter);
  });
  renderProducts();
  document.querySelector("#catalogo").scrollIntoView({ behavior: "smooth", block: "start" });
}

function openModal(modal) {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal(modal) {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.open") && !dom.cartDrawer.classList.contains("open")) {
    document.body.classList.remove("modal-open");
  }
}

function openCart() {
  dom.cartDrawer.classList.add("open");
  dom.cartDrawer.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeCart() {
  dom.cartDrawer.classList.remove("open");
  dom.cartDrawer.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}

function selectAuthTab(tabName) {
  document.querySelectorAll(".modal-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.authTab === tabName);
  });
  dom.loginForm.classList.toggle("active", tabName === "login");
  dom.registerForm.classList.toggle("active", tabName === "register");
}

function normalizePhone(value) {
  return String(value).replace(/\D/g, "");
}

function assertColombianPhone(value, label) {
  const digits = normalizePhone(value);
  if (!/^3\d{9}$/.test(digits)) {
    throw new Error(`${label} debe ser un celular colombiano de 10 dígitos.`);
  }
  return digits;
}

function selectedPayment() {
  return new FormData(dom.checkoutForm).get("payment");
}

function updatePaymentDetail() {
  const payment = selectedPayment();
  document.querySelectorAll("[data-payment-detail]").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.paymentDetail === payment);
  });
}

function validatePayment(formData) {
  const method = formData.get("payment");

  if (method === "card") {
    const cardNumber = String(formData.get("cardNumber") || "").replace(/\D/g, "");
    const expiry = String(formData.get("cardExpiry") || "").trim();
    const cvv = String(formData.get("cardCvv") || "").replace(/\D/g, "");
    const cardName = String(formData.get("cardName") || "").trim();

    if (!cardName) throw new Error("Ingresa el nombre de la tarjeta.");
    if (!/^\d{13,19}$/.test(cardNumber)) throw new Error("Ingresa un número de tarjeta válido.");
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) throw new Error("La fecha de vencimiento debe estar en formato MM/AA.");
    if (!/^\d{3,4}$/.test(cvv)) throw new Error("Ingresa un CVV válido.");

    return {
      method,
      label: paymentLabels[method],
      detail: `Terminada en ${cardNumber.slice(-4)}`,
    };
  }

  if (method === "pse") {
    const bank = String(formData.get("pseBank") || "").trim();
    const documentNumber = String(formData.get("pseDocument") || "").replace(/\D/g, "");
    if (!bank) throw new Error("Selecciona el banco para PSE.");
    if (documentNumber.length < 6) throw new Error("Ingresa un documento válido para PSE.");
    return {
      method,
      label: paymentLabels[method],
      detail: bank,
    };
  }

  const field = `${method}Phone`;
  const phone = assertColombianPhone(formData.get(field), paymentLabels[method]);
  return {
    method,
    label: paymentLabels[method],
    detail: `Celular ${phone}`,
  };
}

function makeWhatsAppLink(order) {
  const lines = order.items.map((item) => `- ${item.name} x ${item.qty}: ${formatMoney(item.lineTotal)}`);
  const message = [
    `Hola Risitos, tengo una duda sobre el pedido ${order.id}.`,
    "",
    `Cliente: ${order.delivery.receiver}`,
    `Celular: ${order.delivery.phone}`,
    `Dirección: ${order.delivery.address}, ${order.delivery.city}`,
    `Fecha: ${order.delivery.date}`,
    "",
    "Productos:",
    ...lines,
    "",
    `Total: ${formatMoney(order.totals.total)}`,
    `Pago: ${order.payment.label} (${order.payment.detail})`,
    order.delivery.notes ? `Nota: ${order.delivery.notes}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function createOrder(formData, payment) {
  const total = totals();
  const user = currentUser();
  const order = {
    id: `RS-${Date.now().toString().slice(-7)}`,
    createdAt: new Date().toISOString(),
    audience: state.audience,
    userEmail: user.email,
    items: cartLines().map((item) => ({
      id: item.id,
      name: item.product.name,
      qty: item.qty,
      unitPrice: item.product.price,
      lineTotal: item.product.price * item.qty,
    })),
    totals: total,
    delivery: {
      receiver: String(formData.get("receiver")).trim(),
      phone: assertColombianPhone(formData.get("phone"), "El celular de entrega"),
      address: String(formData.get("address")).trim(),
      city: String(formData.get("city")).trim(),
      date: String(formData.get("date")).trim(),
      notes: String(formData.get("notes") || "").trim(),
    },
    payment,
    status: "Pedido recibido",
  };

  const orders = loadJSON("risitos-orders", []);
  orders.unshift(order);
  saveJSON("risitos-orders", orders);
  return order;
}

function finishOrder(order) {
  const whatsappLink = makeWhatsAppLink(order);
  dom.successBox.hidden = false;
  dom.successBox.innerHTML = `
    <strong>Pedido ${order.id} confirmado.</strong>
    <p>Guardamos el pedido en tu cuenta. Puedes escribir por WhatsApp para confirmar disponibilidad, horarios o ajustes.</p>
    <a href="${whatsappLink}" target="_blank" rel="noreferrer">Enviar resumen por WhatsApp</a>
  `;

  state.cart = [];
  saveJSON("risitos-cart", state.cart);
  renderCart();
  dom.checkoutForm.reset();
  setDefaultDate();
  updatePaymentDetail();
}

function setDefaultDate() {
  const dateInput = dom.checkoutForm.querySelector('input[name="date"]');
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().slice(0, 10);
  dateInput.value = tomorrow.toISOString().slice(0, 10);
}

function prefillCheckout() {
  const user = currentUser();
  if (!user) return;
  dom.checkoutForm.receiver.value = user.name;
  dom.checkoutForm.phone.value = user.phone;
}

function showAccountRequired() {
  selectAuthTab("register");
  openModal(dom.accountModal);
  dom.currentUserText.textContent = "Crea una cuenta o ingresa para finalizar el pedido.";
}

function handleDocumentClick(event) {
  const addButton = event.target.closest("[data-add-to-cart]");
  if (addButton) {
    addToCart(addButton.dataset.addToCart);
    openCart();
    return;
  }

  const buyNow = event.target.closest("[data-buy-now]");
  if (buyNow) {
    addToCart(buyNow.dataset.buyNow);
    openCart();
    return;
  }

  const category = event.target.closest("[data-filter]");
  if (category && (category.classList.contains("category-tile") || category.classList.contains("filter-chip") || category.closest(".gold-tabs"))) {
    event.preventDefault();
    setFilter(category.dataset.filter);
    return;
  }

  const qtyButton = event.target.closest("[data-change-qty]");
  if (qtyButton) {
    addToCart(qtyButton.dataset.changeQty, Number(qtyButton.dataset.delta));
  }
}

function bindEvents() {
  document.addEventListener("click", handleDocumentClick);

  dom.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderProducts();
  });

  document.querySelectorAll(".audience-option").forEach((button) => {
    button.addEventListener("click", () => {
      state.audience = button.dataset.audience;
      document.querySelectorAll(".audience-option").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
    });
  });

  dom.cartButton.addEventListener("click", openCart);
  dom.closeCart.addEventListener("click", closeCart);
  dom.cartDrawer.addEventListener("click", (event) => {
    if (event.target === dom.cartDrawer) closeCart();
  });

  dom.checkoutButton.addEventListener("click", () => {
    if (state.cart.length === 0) return;
    if (!currentUser()) {
      closeCart();
      showAccountRequired();
      return;
    }
    closeCart();
    dom.successBox.hidden = true;
    prefillCheckout();
    openModal(dom.checkoutModal);
  });

  dom.accountButton.addEventListener("click", () => {
    selectAuthTab("login");
    renderUser();
    openModal(dom.accountModal);
  });

  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => {
      closeModal(document.querySelector(`#${button.dataset.closeModal}`));
    });
  });

  document.querySelectorAll(".modal").forEach((modal) => {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal(modal);
    });
  });

  document.querySelectorAll("[data-auth-tab]").forEach((button) => {
    button.addEventListener("click", () => selectAuthTab(button.dataset.authTab));
  });

  dom.registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    try {
      const formData = new FormData(dom.registerForm);
      const email = String(formData.get("email")).trim().toLowerCase();
      if (state.users.some((user) => user.email === email)) {
        alert("Ya existe una cuenta con ese correo.");
        return;
      }

      const user = {
        name: String(formData.get("name")).trim(),
        phone: assertColombianPhone(formData.get("phone"), "El celular"),
        email,
        password: String(formData.get("password")),
        createdAt: new Date().toISOString(),
      };
      state.users.push(user);
      state.currentUserEmail = email;
      saveJSON("risitos-users", state.users);
      localStorage.setItem("risitos-current-user", email);
      renderUser();
      dom.registerForm.reset();
      closeModal(dom.accountModal);
      if (state.cart.length > 0) {
        prefillCheckout();
        openModal(dom.checkoutModal);
      }
    } catch (error) {
      alert(error.message);
    }
  });

  dom.loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(dom.loginForm);
    const email = String(formData.get("email")).trim().toLowerCase();
    const password = String(formData.get("password"));
    const user = state.users.find((item) => item.email === email && item.password === password);

    if (!user) {
      alert("No encontramos esa cuenta. Revisa el correo y la contraseña.");
      return;
    }

    state.currentUserEmail = email;
    localStorage.setItem("risitos-current-user", email);
    renderUser();
    dom.loginForm.reset();
    closeModal(dom.accountModal);
  });

  dom.logoutButton.addEventListener("click", () => {
    state.currentUserEmail = "";
    localStorage.removeItem("risitos-current-user");
    renderUser();
  });

  dom.checkoutForm.addEventListener("change", (event) => {
    if (event.target.name === "payment") updatePaymentDetail();
  });

  dom.checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (state.cart.length === 0) {
      alert("Agrega productos al carrito antes de confirmar.");
      return;
    }
    if (!currentUser()) {
      showAccountRequired();
      return;
    }

    try {
      const formData = new FormData(dom.checkoutForm);
      const payment = validatePayment(formData);
      const order = createOrder(formData, payment);
      finishOrder(order);
    } catch (error) {
      alert(error.message);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeCart();
    document.querySelectorAll(".modal.open").forEach(closeModal);
  });
}

function initWhatsApp() {
  const message = "Hola Risitos, tengo una duda sobre los productos y pedidos.";
  dom.whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function init() {
  renderProducts();
  renderCart();
  renderUser();
  setDefaultDate();
  updatePaymentDetail();
  initWhatsApp();
  bindEvents();
}

init();
