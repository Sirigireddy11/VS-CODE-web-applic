// Shared helpers: store metadata, cart (localStorage), product loading, nav.

const STORE_META = [
  { id: "balayya", field: "balayya", name: "Balayya", area: "Anna Nagar, Chennai", lat: 13.085, lng: 80.2101 },
  { id: "sairam", field: "sai RAM", name: "Sai RAM", area: "T Nagar, Chennai", lat: 13.0418, lng: 80.2341 },
  { id: "mediumbazzer", field: "medium Bazzer", name: "Medium Bazzer", area: "Vadapalani, Chennai", lat: 13.0524, lng: 80.212 },
];

const STORE_FIELDS = STORE_META.map((s) => s.field);

// ---- Cart (persisted in localStorage) ----
const CART_KEY = "sgpc_cart";

function getCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
  } catch {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(item) {
  const cart = getCart();
  const existing = cart.find((c) => c.name === item.name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  saveCart(cart);
}

function removeFromCart(name) {
  saveCart(getCart().filter((c) => c.name !== name));
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function cartCount() {
  return getCart().reduce((n, c) => n + c.qty, 0);
}

function updateCartBadge() {
  document.querySelectorAll(".cart-badge").forEach((b) => {
    const count = cartCount();
    b.textContent = count;
    b.style.display = count ? "inline-block" : "none";
  });
}

// ---- Product loading (Firestore first, sample fallback) ----
async function loadGroceries() {
  if (typeof db !== "undefined" && db) {
    try {
      const snap = await db.collection("groceries").get();
      if (!snap.empty) {
        return snap.docs.map((d) => d.data());
      }
    } catch (e) {
      console.warn("Firestore read failed, using sample data.", e);
    }
  }
  const res = await fetch("/api/groceries");
  return res.json();
}

// Normalize a raw product into { name, category, prices: {field: number} }
function normalizeProduct(raw) {
  const prices = {};
  STORE_FIELDS.forEach((f) => {
    const v = Number(raw[f]);
    if (!isNaN(v) && v > 0) prices[f] = v;
  });
  return {
    name: raw.Name || raw.name || "Unnamed",
    category: raw.category || "Other",
    prices,
  };
}

function cheapestStore(prices) {
  let best = null;
  Object.entries(prices).forEach(([field, price]) => {
    if (best === null || price < best.price) best = { field, price };
  });
  return best;
}

function highestPrice(prices) {
  return Math.max(...Object.values(prices));
}

function storeByField(field) {
  return STORE_META.find((s) => s.field === field);
}

// ---- Toast ----
function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 2200);
}

// ---- Navbar (rendered consistently across pages) ----
function renderNav(active, user) {
  const links = [
    { href: "/home.html", label: "Home", key: "home" },
    { href: "/compare.html", label: "Compare", key: "compare" },
    { href: "/cart.html", label: "Cart", key: "cart" },
    { href: "/stores.html", label: "Stores", key: "stores" },
  ];
  const linksHtml = links
    .map(
      (l) =>
        `<a href="${l.href}" class="${l.key === active ? "active" : ""}">${l.label}${
          l.key === "cart" ? ' <span class="cart-badge"></span>' : ""
        }</a>`
    )
    .join("");

  const photo = user && user.photoURL ? `<img src="${user.photoURL}" alt="avatar">` : "";
  const name = user ? user.displayName || user.email : "";

  return `
    <nav class="navbar">
      <a href="/home.html" class="brand">🛒 Grocery Price Comparator</a>
      <div class="nav-links">${linksHtml}</div>
      <div class="nav-user">
        ${photo}<span>${name}</span>
        <button class="btn btn-outline" style="padding:6px 12px" onclick="signOut()">Logout</button>
      </div>
    </nav>`;
}

function mountNav(active, user) {
  const holder = document.getElementById("nav");
  if (holder) holder.innerHTML = renderNav(active, user);
  updateCartBadge();
}
