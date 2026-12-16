// =========================================================
// BUMDes Bondalem Mart - Main Application Logic
// =========================================================

const STORAGE_KEYS = {
  PRODUCTS: "bumdes_mart_products_v1",
  SETTINGS: "bumdes_mart_settings_v1",
  CART: "bumdes_mart_cart_v1",
  ORDERS: "bumdes_mart_orders_v1",
  BUYER_PROFILE: "bumdes_mart_buyer_v1"
};

let state = {
  products: [],
  settings: {},
  cart: [],
  orders: [],
  buyerProfile: {
    name: "",
    phone: "",
    method: "delivery",
    address: "",
    notes: ""
  },
  activeNav: "catalog", // catalog | promo | history | info
  activeCategory: "Semua",
  searchQuery: "",
  sortBy: "default",
  selectedProduct: null,
  modalUnitType: "base", // base | bulk
  modalQty: 1,
  settingsTab: "store" // store | products
};

// ---------------- Initialization ----------------
document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateScheduleHeader();
  renderCategories();
  renderProducts();
  renderCart();
  renderHistory();
  renderStoreInfo();
  if (window.lucide) {
    lucide.createIcons();
  }
});

function loadState() {
  try {
    const savedProducts = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    state.products = savedProducts ? JSON.parse(savedProducts) : [...DEFAULT_PRODUCTS];

    const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    state.settings = savedSettings
      ? { ...DEFAULT_STORE_SETTINGS, ...JSON.parse(savedSettings) }
      : { ...DEFAULT_STORE_SETTINGS };

    const savedCart = localStorage.getItem(STORAGE_KEYS.CART);
    state.cart = savedCart ? JSON.parse(savedCart) : [];

    const savedOrders = localStorage.getItem(STORAGE_KEYS.ORDERS);
    state.orders = savedOrders ? JSON.parse(savedOrders) : [];

    const savedBuyer = localStorage.getItem(STORAGE_KEYS.BUYER_PROFILE);
    if (savedBuyer) {
      state.buyerProfile = { ...state.buyerProfile, ...JSON.parse(savedBuyer) };
    }
  } catch (e) {
    console.error("Gagal memuat localStorage:", e);
    state.products = [...DEFAULT_PRODUCTS];
    state.settings = { ...DEFAULT_STORE_SETTINGS };
  }
}

function saveProducts() {
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(state.products));
}

function saveSettingsData() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(state.settings));
}

function saveCart() {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(state.cart));
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(state.orders));
}

// ---------------- Formatting Helpers ----------------
function formatRupiah(num) {
  return "Rp " + Number(num || 0).toLocaleString("id-ID");
}

function updateScheduleHeader() {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const now = new Date();
  const todayName = days[now.getDay()];
  const tomorrow = new Date(now);
  tomorrow.setDate(now.getDate() + 1);
  const deliveryDayName = now.getHours() < 14 ? `${todayName} (Sore)` : `${days[tomorrow.getDay()]} (Pagi)`;

  const orderDayEl = document.getElementById("header-order-day");
  const deliveryDayEl = document.getElementById("header-delivery-day");
  const storeTitleEl = document.getElementById("header-store-name");

  if (orderDayEl) orderDayEl.textContent = todayName;
  if (deliveryDayEl) deliveryDayEl.textContent = deliveryDayName;
  if (storeTitleEl) storeTitleEl.textContent = state.settings.storeName;
}

function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  const bgClass =
    type === "error"
      ? "bg-red-600 text-white"
      : type === "warning"
      ? "bg-amber-600 text-white"
      : "bg-gray-900 text-white";

  toast.className = `toast-enter flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${bgClass}`;
  toast.innerHTML = `
    <i data-lucide="${type === "error" ? "alert-circle" : "check-circle-2"}" class="w-4 h-4 text-emerald-400 shrink-0"></i>
    <span>${message}</span>
  `;
  container.appendChild(toast);
  if (window.lucide) lucide.createIcons();

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.2s ease";
    setTimeout(() => toast.remove(), 220);
  }, 2600);
}

// ---------------- Navigation Switching ----------------
function switchNav(navName) {
  state.activeNav = navName;

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.nav === navName);
  });

  const sections = ["catalog", "history", "info"];
  sections.forEach((sec) => {
    const el = document.getElementById(`view-${sec}`);
    if (el) el.classList.add("hidden");
  });

  if (navName === "catalog" || navName === "promo") {
    document.getElementById("view-catalog").classList.remove("hidden");
    if (navName === "promo") {
      state.activeCategory = "Paket Hemat";
    } else if (state.activeCategory === "Paket Hemat") {
      state.activeCategory = "Semua";
    }
    renderCategories();
    renderProducts();
  } else if (navName === "history") {
    document.getElementById("view-history").classList.remove("hidden");
    renderHistory();
  } else if (navName === "info") {
    document.getElementById("view-info").classList.remove("hidden");
    renderStoreInfo();
  }
}

// ---------------- Categories & Search ----------------
function renderCategories() {
  const container = document.getElementById("category-pills");
  if (!container) return;

  container.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "Semua"
        ? state.products.length
        : state.products.filter((p) => p.category === cat.id).length;

    const isActive = state.activeCategory === cat.id;
    return `
      <button
        onclick="selectCategory('${cat.id}')"
        class="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all border ${
          isActive
            ? "bg-emerald-600 text-white border-emerald-600 shadow-sm shadow-emerald-600/20"
            : "bg-white text-gray-600 border-gray-200/80 hover:border-emerald-300 hover:text-emerald-700"
        }"
      >
        <i data-lucide="${cat.icon}" class="w-4 h-4"></i>
        <span>${cat.label}</span>
        <span class="text-xs px-1.5 py-0.5 rounded-md ${
          isActive ? "bg-emerald-700 text-emerald-100" : "bg-gray-100 text-gray-500"
        }">${count}</span>
      </button>
    `;
  }).join("");

  if (window.lucide) lucide.createIcons();
}

function selectCategory(catId) {
  state.activeCategory = catId;
  renderCategories();
  renderProducts();
}

function handleSearchInput(val) {
  state.searchQuery = val.trim();
  renderProducts();
}

function handleSearchKeydown(e) {
  if (e.key === "Enter" && state.searchQuery.includes("*")) {
    const parts = state.searchQuery.split("*");
    const qty = parseInt(parts[0], 10);
    const code = (parts[1] || "").trim().toLowerCase();

    if (!isNaN(qty) && qty > 0 && code) {
      const found = state.products.find(
        (p) => p.code.toLowerCase() === code || p.id.toLowerCase() === code
      );
      if (found) {
        addToCartDirect(found.id, "base", qty);
        document.getElementById("search-input").value = "";
        state.searchQuery = "";
        renderProducts();
        return;
      }
    }
  }
}

function handleSortChange(val) {
  state.sortBy = val;
  renderProducts();
}

// ---------------- Product Grid Rendering ----------------
function renderProducts() {
  const grid = document.getElementById("product-grid");
  const countEl = document.getElementById("product-count-label");
  if (!grid) return;

  let filtered = [...state.products];

  if (state.activeCategory !== "Semua") {
    filtered = filtered.filter((p) => p.category === state.activeCategory);
  }

  if (state.searchQuery) {
    const q = state.searchQuery.includes("*")
      ? state.searchQuery.split("*")[1]?.toLowerCase() || ""
      : state.searchQuery.toLowerCase();

    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q))
    );
  }

  if (state.sortBy === "price-asc") {
    filtered.sort((a, b) => a.priceBase - b.priceBase);
  } else if (state.sortBy === "price-desc") {
    filtered.sort((a, b) => b.priceBase - a.priceBase);
  } else if (state.sortBy === "name-asc") {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  if (countEl) {
    countEl.textContent = `Menampilkan ${filtered.length} produk`;
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full flex flex-col items-center justify-center py-16 px-4 bg-white rounded-2xl border border-dashed border-gray-200 text-center">
        <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
          <i data-lucide="search-x" class="w-7 h-7"></i>
        </div>
        <h3 class="text-base font-bold text-gray-900">Produk tidak ditemukan</h3>
        <p class="text-sm text-gray-500 mt-1 max-w-sm">Coba kata kunci lain atau pilih kategori "Semua Produk" untuk melihat seluruh katalog.</p>
        <button onclick="resetFilters()" class="mt-4 px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-xl hover:bg-emerald-700 transition">
          Tampilkan Semua Produk
        </button>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  grid.innerHTML = filtered
    .map((p) => {
      const hasBulk = p.unitBulk && p.priceBulk > 0;
      return `
        <div
          onclick="openUnitModal('${p.id}')"
          class="product-card group bg-white rounded-2xl p-3.5 border border-gray-200/80 cursor-pointer flex flex-col justify-between relative"
        >
          <div>
            <!-- Product Image Box -->
            <div class="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-gray-100 mb-3">
              <img
                src="${p.image}"
                alt="${p.name}"
                loading="lazy"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              ${
                p.isPromo
                  ? `<span class="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold shadow-sm">HEMAT</span>`
                  : ""
              }
              <!-- Quick Add Button (top-right inside image) -->
              <button
                type="button"
                onclick="event.stopPropagation(); quickAddBase('${p.id}')"
                title="Tambah cepat 1 ${p.unitBase}"
                class="absolute top-2.5 right-2.5 w-9 h-9 rounded-xl bg-white/95 hover:bg-emerald-600 text-emerald-600 hover:text-white shadow-md flex items-center justify-center transition-colors"
              >
                <i data-lucide="shopping-bag" class="w-4 h-4"></i>
              </button>
            </div>

            <!-- Code & Title -->
            <div class="text-[11px] font-medium text-gray-400 tracking-wide mb-0.5">${p.code}</div>
            <h3 class="text-sm font-bold text-gray-900 line-clamp-2 leading-snug group-hover:text-emerald-700 transition-colors">
              ${p.name}
            </h3>
            <p class="text-xs text-gray-500 line-clamp-2 mt-1 leading-relaxed">
              ${p.description || ""}
            </p>
          </div>

          <!-- Pricing & Order Rules -->
          <div class="mt-3 pt-2.5 border-t border-gray-100">
            <div class="flex items-baseline gap-1">
              <span class="text-base font-extrabold text-emerald-600">${formatRupiah(p.priceBase)}</span>
              <span class="text-xs font-medium text-gray-400">/ ${p.unitBase}</span>
            </div>
            ${
              hasBulk
                ? `<div class="text-xs font-semibold text-gray-600 mt-0.5">
                     ${formatRupiah(p.priceBulk)} <span class="font-normal text-gray-400">/ ${p.unitBulk} (${p.bulkQty} ${p.unitBase})</span>
                   </div>`
                : ""
            }
            ${
              p.minOrder > 1
                ? `<div class="inline-flex items-center gap-1 mt-1.5 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[11px] font-semibold">
                     Min. Order ${p.minOrder} ${p.unitBase}
                   </div>`
                : ""
            }
          </div>
        </div>
      `;
    })
    .join("");

  if (window.lucide) lucide.createIcons();
}

function resetFilters() {
  state.activeCategory = "Semua";
  state.searchQuery = "";
  state.sortBy = "default";
  const input = document.getElementById("search-input");
  if (input) input.value = "";
  renderCategories();
  renderProducts();
}

// ---------------- Unit Selection Modal ----------------
function openUnitModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  state.selectedProduct = product;
  state.modalUnitType = "base";
  state.modalQty = product.minOrder || 1;

  document.getElementById("unit-modal-title").textContent = product.name;
  document.getElementById("unit-modal-code").textContent = `Kode: ${product.code} • ${product.category}`;
  document.getElementById("unit-base-name").textContent = product.unitBase;
  document.getElementById("unit-base-price").textContent = formatRupiah(product.priceBase);

  const bulkOptionEl = document.getElementById("unit-option-bulk");
  if (product.unitBulk && product.priceBulk > 0) {
    bulkOptionEl.classList.remove("hidden");
    document.getElementById("unit-bulk-name").textContent = product.unitBulk;
    document.getElementById("unit-bulk-sub").textContent = `1 ${product.unitBulk} = ${product.bulkQty} ${product.unitBase}`;
    document.getElementById("unit-bulk-price").textContent = formatRupiah(product.priceBulk);
  } else {
    bulkOptionEl.classList.add("hidden");
  }

  updateUnitModalUI();
  document.getElementById("unit-modal").classList.remove("hidden");
}

function closeUnitModal() {
  document.getElementById("unit-modal").classList.add("hidden");
  state.selectedProduct = null;
}

function selectModalUnit(unitType) {
  state.modalUnitType = unitType;
  if (unitType === "base" && state.selectedProduct) {
    state.modalQty = Math.max(state.modalQty, state.selectedProduct.minOrder || 1);
  } else {
    state.modalQty = 1;
  }
  updateUnitModalUI();
}

function changeModalQty(delta) {
  const p = state.selectedProduct;
  if (!p) return;
  const min = state.modalUnitType === "base" ? p.minOrder || 1 : 1;
  const max = p.maxOrder || 999;
  const next = state.modalQty + delta;
  if (next >= min && next <= max) {
    state.modalQty = next;
    updateUnitModalUI();
  }
}

function setModalQtyManual(val) {
  const p = state.selectedProduct;
  if (!p) return;
  const parsed = parseInt(val, 10);
  if (!isNaN(parsed) && parsed > 0) {
    state.modalQty = parsed;
    updateUnitModalUI();
  }
}

function updateUnitModalUI() {
  const p = state.selectedProduct;
  if (!p) return;

  const baseBox = document.getElementById("unit-option-base");
  const bulkBox = document.getElementById("unit-option-bulk");

  if (state.modalUnitType === "base") {
    baseBox.className =
      "flex items-center justify-between p-3.5 rounded-xl border-2 border-emerald-600 bg-emerald-50/60 cursor-pointer transition";
    bulkBox.className =
      "flex items-center justify-between p-3.5 rounded-xl border border-gray-200 hover:border-emerald-300 bg-white cursor-pointer transition" +
      (p.unitBulk ? "" : " hidden");
  } else {
    baseBox.className =
      "flex items-center justify-between p-3.5 rounded-xl border border-gray-200 hover:border-emerald-300 bg-white cursor-pointer transition";
    bulkBox.className =
      "flex items-center justify-between p-3.5 rounded-xl border-2 border-emerald-600 bg-emerald-50/60 cursor-pointer transition";
  }

  document.getElementById("unit-qty-input").value = state.modalQty;

  const unitPrice = state.modalUnitType === "base" ? p.priceBase : p.priceBulk;
  const subtotal = unitPrice * state.modalQty;
  document.getElementById("unit-modal-subtotal").textContent = formatRupiah(subtotal);

  const ruleText =
    state.modalUnitType === "base"
      ? `Min. order ${p.minOrder || 1} ${p.unitBase}${p.maxOrder ? ` • Maks. ${p.maxOrder}` : ""}`
      : `Pembelian grosir per ${p.unitBulk}`;
  document.getElementById("unit-modal-rule").textContent = ruleText;
}

function confirmAddFromModal() {
  const p = state.selectedProduct;
  if (!p) return;

  const min = state.modalUnitType === "base" ? p.minOrder || 1 : 1;
  if (state.modalQty < min) {
    showToast(`Minimal pembelian ${min} ${p.unitBase}`, "error");
    return;
  }

  addToCartDirect(p.id, state.modalUnitType, state.modalQty);
  closeUnitModal();
}

function quickAddBase(productId) {
  const p = state.products.find((item) => item.id === productId);
  if (!p) return;
  const qty = p.minOrder || 1;
  addToCartDirect(p.id, "base", qty);
}

// ---------------- Cart Management ----------------
function addToCartDirect(productId, unitType, qty) {
  const p = state.products.find((item) => item.id === productId);
  if (!p) return;

  const unitLabel = unitType === "base" ? p.unitBase : p.unitBulk;
  const price = unitType === "base" ? p.priceBase : p.priceBulk;
  const key = `${p.id}__${unitType}`;

  const existing = state.cart.find((item) => item.key === key);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({
      key,
      productId: p.id,
      code: p.code,
      name: p.name,
      image: p.image,
      unitType,
      unitLabel,
      price,
      qty,
      minOrder: unitType === "base" ? p.minOrder || 1 : 1
    });
  }

  saveCart();
  renderCart();
  showToast(`${p.name} (${qty} ${unitLabel}) ditambahkan`);
}

function updateCartItemQty(key, delta) {
  const idx = state.cart.findIndex((item) => item.key === key);
  if (idx === -1) return;

  const item = state.cart[idx];
  const nextQty = item.qty + delta;

  if (nextQty <= 0) {
    state.cart.splice(idx, 1);
  } else {
    item.qty = nextQty;
  }

  saveCart();
  renderCart();
}

function clearCart() {
  if (state.cart.length === 0) return;
  state.cart = [];
  saveCart();
  renderCart();
  showToast("Keranjang dikosongkan");
}

function getCartTotals() {
  const totalItems = state.cart.length;
  const totalQty = state.cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return { totalItems, totalQty, subtotal };
}

function renderCart() {
  const listEl = document.getElementById("cart-items-list");
  const badgeEl = document.getElementById("cart-count-badge");
  const mobileBadgeEl = document.getElementById("mobile-cart-badge");
  const totalQtyEl = document.getElementById("cart-total-qty");
  const subtotalEl = document.getElementById("cart-subtotal");
  const grandTotalEl = document.getElementById("cart-grand-total");
  const checkoutBtn = document.getElementById("btn-open-checkout");

  const { totalItems, totalQty, subtotal } = getCartTotals();

  if (badgeEl) badgeEl.textContent = totalItems;
  if (mobileBadgeEl) mobileBadgeEl.textContent = totalQty;
  if (totalQtyEl) totalQtyEl.textContent = `${totalQty} item`;
  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
  if (grandTotalEl) grandTotalEl.textContent = formatRupiah(subtotal);

  if (checkoutBtn) {
    checkoutBtn.disabled = totalItems === 0;
  }

  if (!listEl) return;

  if (state.cart.length === 0) {
    listEl.innerHTML = `
      <div class="h-full flex flex-col items-center justify-center text-center py-12 px-4">
        <div class="w-16 h-16 rounded-2xl bg-gray-100 text-gray-400 flex items-center justify-center mb-3">
          <i data-lucide="shopping-cart" class="w-8 h-8"></i>
        </div>
        <p class="text-sm font-bold text-gray-700">Keranjang Masih Kosong</p>
        <p class="text-xs text-gray-400 mt-1 max-w-[210px]">Klik produk di katalog sebelah kiri untuk mulai memilih barang belanjaan.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  listEl.innerHTML = state.cart
    .map(
      (item) => `
      <div class="flex items-center gap-3 p-2.5 rounded-2xl bg-gray-50/90 border border-gray-100 hover:border-emerald-200 transition">
        <img
          src="${item.image}"
          alt="${item.name}"
          class="w-14 h-14 rounded-xl object-cover bg-white border border-gray-100 shrink-0"
        />
        <div class="flex-1 min-w-0">
          <h4 class="text-xs font-bold text-gray-900 truncate">${item.name}</h4>
          <div class="text-[11px] text-gray-500 mt-0.5">
            ${formatRupiah(item.price)} / <span class="font-semibold text-emerald-700">${item.unitLabel}</span>
          </div>
          <div class="flex items-center justify-between mt-2">
            <span class="text-xs font-extrabold text-gray-900">${formatRupiah(item.price * item.qty)}</span>
            <div class="flex items-center gap-1.5">
              <button
                onclick="updateCartItemQty('${item.key}', -1)"
                class="w-6 h-6 rounded-lg bg-white border border-gray-200 hover:border-emerald-500 text-gray-700 flex items-center justify-center text-xs font-bold transition"
              >-</button>
              <span class="text-xs font-bold text-gray-900 w-5 text-center">${item.qty}</span>
              <button
                onclick="updateCartItemQty('${item.key}', 1)"
                class="w-6 h-6 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center text-xs font-bold transition"
              >+</button>
            </div>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// ---------------- Checkout Modal (Data Pembeli) ----------------
function openCheckoutModal() {
  if (state.cart.length === 0) {
    showToast("Keranjang masih kosong", "warning");
    return;
  }

  document.getElementById("buyer-name").value = state.buyerProfile.name || "";
  document.getElementById("buyer-phone").value = state.buyerProfile.phone || "";
  document.getElementById("buyer-address").value = state.buyerProfile.address || "";
  document.getElementById("buyer-notes").value = "";

  setDeliveryMethod(state.buyerProfile.method || "delivery");

  const { totalQty, subtotal } = getCartTotals();
  document.getElementById("checkout-summary-items").innerHTML = state.cart
    .map(
      (item) => `
      <div class="flex justify-between text-xs py-1">
        <span class="text-gray-700 truncate pr-2">${item.name} <strong>(${item.qty} ${item.unitLabel})</strong></span>
        <span class="font-semibold text-gray-900 shrink-0">${formatRupiah(item.price * item.qty)}</span>
      </div>
    `
    )
    .join("");

  document.getElementById("checkout-modal-qty").textContent = `${totalQty} item`;
  document.getElementById("checkout-modal-total").textContent = formatRupiah(subtotal);

  document.getElementById("checkout-modal").classList.remove("hidden");
  if (window.lucide) lucide.createIcons();
}

function closeCheckoutModal() {
  document.getElementById("checkout-modal").classList.add("hidden");
}

function setDeliveryMethod(method) {
  state.buyerProfile.method = method;
  const btnDelivery = document.getElementById("method-btn-delivery");
  const btnPickup = document.getElementById("method-btn-pickup");
  const addressGroup = document.getElementById("buyer-address-group");

  if (method === "delivery") {
    btnDelivery.className =
      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-700 text-xs font-bold transition";
    btnPickup.className =
      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-gray-200 bg-white text-gray-600 text-xs font-semibold hover:border-emerald-300 transition";
    addressGroup.classList.remove("hidden");
  } else {
    btnPickup.className =
      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border-2 border-emerald-600 bg-emerald-50 text-emerald-700 text-xs font-bold transition";
    btnDelivery.className =
      "flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border border-gray-200 bg-white text-gray-600 text-xs font-semibold hover:border-emerald-300 transition";
    addressGroup.classList.add("hidden");
  }
}

function submitOrderToWhatsApp(e) {
  e.preventDefault();

  const name = document.getElementById("buyer-name").value.trim();
  const phone = document.getElementById("buyer-phone").value.trim();
  const method = state.buyerProfile.method || "delivery";
  const address = document.getElementById("buyer-address").value.trim();
  const notes = document.getElementById("buyer-notes").value.trim();
  const rememberProfile = document.getElementById("buyer-remember").checked;

  if (!name) {
    showToast("Mohon isi nama lengkap pemesan", "error");
    return;
  }

  if (method === "delivery" && !address) {
    showToast("Mohon isi alamat lengkap pengiriman", "error");
    return;
  }

  if (rememberProfile) {
    state.buyerProfile = { name, phone, method, address, notes: "" };
    localStorage.setItem(STORAGE_KEYS.BUYER_PROFILE, JSON.stringify(state.buyerProfile));
  }

  const { totalQty, subtotal } = getCartTotals();
  const orderId = "ORD-" + Date.now().toString().slice(-6);
  const nowStr = new Date().toLocaleString("id-ID", {
    dateStyle: "medium",
    timeStyle: "short"
  });

  const orderRecord = {
    orderId,
    date: nowStr,
    buyerName: name,
    buyerPhone: phone,
    method,
    address: method === "delivery" ? address : "Ambil Langsung di Toko BUMDes",
    notes,
    items: JSON.parse(JSON.stringify(state.cart)),
    totalQty,
    totalAmount: subtotal
  };

  state.orders.unshift(orderRecord);
  saveOrders();

  let waLines = [
    `*PESANAN BARU - ${state.settings.storeName.toUpperCase()}*`,
    `No. Order: *#${orderId}*`,
    `Waktu: ${nowStr}`,
    `--------------------------------`,
    `*DATA PEMESAN:*`,
    `• Nama: *${name}*`
  ];

  if (phone) waLines.push(`• No. HP/WA: ${phone}`);
  waLines.push(
    `• Metode: *${method === "delivery" ? "Diantar ke Alamat" : "Ambil di Toko BUMDes"}*`
  );
  if (method === "delivery") {
    waLines.push(`• Alamat: ${address}`);
  }
  if (notes) {
    waLines.push(`• Catatan: _${notes}_`);
  }

  waLines.push(`--------------------------------`);
  waLines.push(`*RINCIAN PESANAN (${totalQty} Item):*`);

  state.cart.forEach((item, idx) => {
    waLines.push(
      `${idx + 1}. ${item.name}\n   ${item.qty} ${item.unitLabel} x ${formatRupiah(item.price)} = *${formatRupiah(
        item.price * item.qty
      )}*`
    );
  });

  waLines.push(`--------------------------------`);
  waLines.push(`*ESTIMASI TOTAL: ${formatRupiah(subtotal)}*`);
  waLines.push(`\nMohon konfirmasi ketersediaan stok & total akhir. Terima kasih!`);

  const messageText = waLines.join("\n");
  const cleanWaNumber = (state.settings.whatsappNumber || "6281234567890").replace(/[^0-9]/g, "");
  const waUrl = `https://wa.me/${cleanWaNumber}?text=${encodeURIComponent(messageText)}`;

  state.cart = [];
  saveCart();
  renderCart();
  renderHistory();
  closeCheckoutModal();

  showToast("Mengarahkan ke WhatsApp...");
  window.open(waUrl, "_blank");
}

// ---------------- Order History & Store Info Views ----------------
function renderHistory() {
  const container = document.getElementById("history-list");
  if (!container) return;

  if (state.orders.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-2xl border border-dashed border-gray-200 p-12 text-center">
        <div class="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-3">
          <i data-lucide="receipt" class="w-7 h-7"></i>
        </div>
        <h3 class="text-base font-bold text-gray-900">Belum Ada Riwayat Pesanan</h3>
        <p class="text-sm text-gray-500 mt-1">Pesanan yang sudah kamu kirim ke WhatsApp akan tercatat otomatis di sini.</p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
    return;
  }

  container.innerHTML = state.orders
    .map(
      (ord) => `
      <div class="bg-white rounded-2xl p-5 border border-gray-200/80 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-gray-100">
          <div>
            <span class="text-xs font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">#${ord.orderId}</span>
            <span class="text-xs text-gray-400 ml-2">${ord.date}</span>
          </div>
          <span class="text-xs font-semibold px-2.5 py-1 rounded-lg bg-gray-100 text-gray-700">
            ${ord.method === "delivery" ? "Diantar ke Alamat" : "Ambil di Toko"}
          </span>
        </div>

        <div class="mt-3 text-xs text-gray-600 space-y-1">
          <div><strong>Pemesan:</strong> ${ord.buyerName} ${ord.buyerPhone ? `(${ord.buyerPhone})` : ""}</div>
          <div><strong>Alamat:</strong> ${ord.address}</div>
        </div>

        <div class="mt-3 pt-3 border-t border-dashed border-gray-200 space-y-1">
          ${ord.items
            .map(
              (it) => `
              <div class="flex justify-between text-xs text-gray-700">
                <span>${it.name} (${it.qty} ${it.unitLabel})</span>
                <span class="font-semibold">${formatRupiah(it.price * it.qty)}</span>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
          <div>
            <span class="text-xs text-gray-400">Total Belanja</span>
            <div class="text-base font-extrabold text-emerald-600">${formatRupiah(ord.totalAmount)}</div>
          </div>
          <button
            onclick="reorderItems('${ord.orderId}')"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition"
          >
            <i data-lucide="rotate-ccw" class="w-3.5 h-3.5"></i>
            <span>Pesan Lagi</span>
          </button>
        </div>
      </div>
    `
    )
    .join("");

  if (window.lucide) lucide.createIcons();
}

function reorderItems(orderId) {
  const order = state.orders.find((o) => o.orderId === orderId);
  if (!order) return;

  order.items.forEach((it) => {
    addToCartDirect(it.productId, it.unitType, it.qty);
  });

  switchNav("catalog");
  showToast("Item pesanan berhasil dimasukkan kembali ke keranjang");
}

function renderStoreInfo() {
  const container = document.getElementById("store-info-card");
  if (!container) return;

  container.innerHTML = `
    <div class="bg-white rounded-2xl p-6 border border-gray-200/80 space-y-5">
      <div class="flex items-center gap-4">
        <div class="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-md shadow-emerald-600/20">
          <i data-lucide="store" class="w-7 h-7"></i>
        </div>
        <div>
          <h2 class="text-lg font-extrabold text-gray-900">${state.settings.storeName}</h2>
          <p class="text-sm text-gray-500">${state.settings.tagline}</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
        <div class="p-4 rounded-xl bg-gray-50 border border-gray-100">
          <div class="text-xs font-bold text-gray-400 uppercase tracking-wider">Alamat Toko</div>
          <p class="text-sm font-semibold text-gray-800 mt-1">${state.settings.storeAddress}</p>
        </div>
        <div class="p-4 rounded-xl bg-gray-50 border border-gray-100">
          <div class="text-xs font-bold text-gray-400 uppercase tracking-wider">WhatsApp Admin Order</div>
          <p class="text-sm font-semibold text-emerald-700 mt-1">+${state.settings.whatsappNumber}</p>
        </div>
        <div class="p-4 rounded-xl bg-gray-50 border border-gray-100">
          <div class="text-xs font-bold text-gray-400 uppercase tracking-wider">Jam Operasional</div>
          <p class="text-sm font-semibold text-gray-800 mt-1">${state.settings.operationalHours}</p>
        </div>
        <div class="p-4 rounded-xl bg-gray-50 border border-gray-100">
          <div class="text-xs font-bold text-gray-400 uppercase tracking-wider">Jadwal Pengantaran</div>
          <p class="text-sm font-semibold text-gray-800 mt-1">${state.settings.deliveryNote}</p>
        </div>
      </div>
    </div>
  `;
  if (window.lucide) lucide.createIcons();
}

// ---------------- Admin Settings & Bulk CSV Importer ----------------
function openSettingsModal() {
  document.getElementById("set-store-name").value = state.settings.storeName;
  document.getElementById("set-wa-number").value = state.settings.whatsappNumber;
  document.getElementById("set-store-address").value = state.settings.storeAddress;
  document.getElementById("set-delivery-note").value = state.settings.deliveryNote;

  switchSettingsTab("store");
  renderAdminProductList();
  document.getElementById("settings-modal").classList.remove("hidden");
  if (window.lucide) lucide.createIcons();
}

function closeSettingsModal() {
  document.getElementById("settings-modal").classList.add("hidden");
}

function switchSettingsTab(tab) {
  state.settingsTab = tab;
  const tabStoreBtn = document.getElementById("tab-btn-store");
  const tabProdBtn = document.getElementById("tab-btn-products");
  const panelStore = document.getElementById("settings-panel-store");
  const panelProd = document.getElementById("settings-panel-products");

  if (tab === "store") {
    tabStoreBtn.className = "px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold";
    tabProdBtn.className = "px-4 py-2 rounded-xl bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200";
    panelStore.classList.remove("hidden");
    panelProd.classList.add("hidden");
  } else {
    tabProdBtn.className = "px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold";
    tabStoreBtn.className = "px-4 py-2 rounded-xl bg-gray-100 text-gray-600 text-xs font-bold hover:bg-gray-200";
    panelProd.classList.remove("hidden");
    panelStore.classList.add("hidden");
  }
}

function handleSaveStoreSettings(e) {
  e.preventDefault();
  state.settings.storeName = document.getElementById("set-store-name").value.trim() || DEFAULT_STORE_SETTINGS.storeName;
  state.settings.whatsappNumber = document.getElementById("set-wa-number").value.trim().replace(/[^0-9]/g, "");
  state.settings.storeAddress = document.getElementById("set-store-address").value.trim();
  state.settings.deliveryNote = document.getElementById("set-delivery-note").value.trim();

  saveSettingsData();
  updateScheduleHeader();
  renderStoreInfo();
  showToast("Pengaturan toko & WhatsApp berhasil disimpan");
  closeSettingsModal();
}

function renderAdminProductList() {
  const list = document.getElementById("admin-product-list");
  const countBadge = document.getElementById("admin-total-products");
  if (countBadge) countBadge.textContent = `${state.products.length} produk`;
  if (!list) return;

  list.innerHTML = state.products
    .map(
      (p) => `
      <div class="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-gray-100 bg-gray-50/70">
        <div class="min-w-0">
          <div class="text-xs font-bold text-gray-900 truncate">${p.name}</div>
          <div class="text-[11px] text-gray-500">
            ${p.code} • ${p.category} • <strong class="text-emerald-700">${formatRupiah(p.priceBase)}/${p.unitBase}</strong>
          </div>
        </div>
        <button
          onclick="deleteProduct('${p.id}')"
          class="p-1.5 rounded-lg text-red-500 hover:bg-red-50 transition shrink-0"
          title="Hapus produk"
        >
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    `
    )
    .join("");
  if (window.lucide) lucide.createIcons();
}

function handleAddProductManual(e) {
  e.preventDefault();
  const code = document.getElementById("new-prod-code").value.trim() || "SKU-" + Date.now().toString().slice(-5);
  const name = document.getElementById("new-prod-name").value.trim();
  const category = document.getElementById("new-prod-cat").value;
  const unitBase = document.getElementById("new-prod-unit-base").value.trim() || "Pcs";
  const priceBase = parseInt(document.getElementById("new-prod-price-base").value, 10) || 0;
  const unitBulk = document.getElementById("new-prod-unit-bulk").value.trim();
  const bulkQty = parseInt(document.getElementById("new-prod-bulk-qty").value, 10) || 1;
  const priceBulk = parseInt(document.getElementById("new-prod-price-bulk").value, 10) || 0;
  const minOrder = parseInt(document.getElementById("new-prod-min").value, 10) || 1;
  const imageUrl = document.getElementById("new-prod-img").value.trim();

  if (!name || priceBase <= 0) {
    showToast("Nama produk dan harga dasar wajib diisi", "error");
    return;
  }

  const shortLabel = name.split(" ").slice(0, 2).join(" ").toUpperCase();
  const newProd = {
    id: "PRD-" + Date.now(),
    code,
    name,
    description: `Produk ${category} tersedia di ${state.settings.storeName}.`,
    category,
    unitBase,
    priceBase,
    unitBulk: unitBulk || "",
    bulkQty,
    priceBulk,
    minOrder,
    maxOrder: 50,
    isPromo: category === "Paket Hemat",
    image: imageUrl || createProductSvg("#ecfdf5", "#d1fae5", "#059669", shortLabel, unitBase.toUpperCase())
  };

  state.products.unshift(newProd);
  saveProducts();
  renderCategories();
  renderProducts();
  renderAdminProductList();
  e.target.reset();
  showToast(`Produk "${name}" berhasil ditambahkan`);
}

function deleteProduct(prodId) {
  state.products = state.products.filter((p) => p.id !== prodId);
  saveProducts();
  renderCategories();
  renderProducts();
  renderAdminProductList();
  showToast("Produk dihapus");
}

function downloadCsvTemplate() {
  const headers = [
    "kode",
    "nama_produk",
    "kategori",
    "deskripsi",
    "satuan_dasar",
    "harga_dasar",
    "satuan_grosir",
    "isi_grosir",
    "harga_grosir",
    "min_order",
    "url_gambar"
  ];
  const sampleRows = [
    [
      "899100123456",
      "Minyak Goreng Tropical Botol 2L",
      "Minyak & Bumbu",
      "Minyak goreng 2x penyaringan kemasan botol 2 liter",
      "Botol",
      "42000",
      "Karton",
      "6",
      "246000",
      "1",
      ""
    ],
    [
      "899100654321",
      "Beras Pulen Raja Lele 10 Kg",
      "Sembako",
      "Beras putih pulen kemasan 10 kg",
      "Sak",
      "135000",
      "Bal",
      "5",
      "665000",
      "1",
      ""
    ]
  ];

  const csvContent =
    headers.join(",") +
    "\n" +
    sampleRows.map((r) => r.map((cell) => `"${cell}"`).join(",")).join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "template-produk-bumdes.csv";
  a.click();
  URL.revokeObjectURL(url);
}

function handleCsvUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const text = e.target.result;
    const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
    if (lines.length < 2) {
      showToast("File CSV kosong atau format tidak sesuai", "error");
      return;
    }

    const delimiter = lines[0].includes(";") ? ";" : ",";
    let importedCount = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = parseCsvLine(lines[i], delimiter);
      if (cols.length < 6) continue;

      const code = cols[0] || "CSV-" + i;
      const name = cols[1];
      const category = cols[2] || "Sembako";
      const description = cols[3] || "";
      const unitBase = cols[4] || "Pcs";
      const priceBase = parseInt((cols[5] || "0").replace(/[^0-9]/g, ""), 10);
      const unitBulk = cols[6] || "";
      const bulkQty = parseInt((cols[7] || "1").replace(/[^0-9]/g, ""), 10) || 1;
      const priceBulk = parseInt((cols[8] || "0").replace(/[^0-9]/g, ""), 10) || 0;
      const minOrder = parseInt((cols[9] || "1").replace(/[^0-9]/g, ""), 10) || 1;
      const imageUrl = cols[10] || "";

      if (!name || priceBase <= 0) continue;

      const shortLabel = name.split(" ").slice(0, 2).join(" ").toUpperCase();
      state.products.unshift({
        id: "PRD-CSV-" + Date.now() + "-" + i,
        code,
        name,
        description,
        category,
        unitBase,
        priceBase,
        unitBulk,
        bulkQty,
        priceBulk,
        minOrder,
        maxOrder: 100,
        isPromo: category === "Paket Hemat",
        image: imageUrl || createProductSvg("#ecfdf5", "#d1fae5", "#059669", shortLabel, unitBase.toUpperCase())
      });
      importedCount++;
    }

    if (importedCount > 0) {
      saveProducts();
      renderCategories();
      renderProducts();
      renderAdminProductList();
      showToast(`Berhasil mengimpor ${importedCount} produk dari CSV!`);
    } else {
      showToast("Tidak ada baris produk valid yang dapat diimpor", "error");
    }
    event.target.value = "";
  };
  reader.readAsText(file);
}

function parseCsvLine(line, delimiter) {
  const result = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === delimiter && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function resetDefaultProducts() {
  state.products = [...DEFAULT_PRODUCTS];
  saveProducts();
  renderCategories();
  renderProducts();
  renderAdminProductList();
  showToast("Katalog berhasil dikembalikan ke data awal");
}
