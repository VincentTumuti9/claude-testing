const MANAGER_PIN = "1234"; // Change this to your preferred manager PIN
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80";

const products = [
  {
    id: 1,
    name: "Hass Avocados (Pack of 4)",
    category: "produce",
    unit: "600g • Nyeri Highland Harvest",
    price: 180,
    oldPrice: 220,
    rating: 4.9,
    tag: "18% OFF",
    desc: "Creamy, export-grade Hass avocados harvested from local Nyeri farms every morning.",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Fresh Pasteurized Whole Milk",
    category: "dairy",
    unit: "1 Litre Pouch",
    price: 135,
    oldPrice: null,
    rating: 4.8,
    tag: "Daily Fresh",
    desc: "Rich, farm-fresh whole milk chilled and delivered straight to Chieni Supermarket Nyeri daily.",
    image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Chieni Bakery Wholemeal Loaf",
    category: "bakery",
    unit: "400g • Baked Fresh 6 AM",
    price: 80,
    oldPrice: null,
    rating: 4.9,
    tag: "Hot Oven",
    desc: "Soft, fiber-rich brown bread baked in-house at our Nyeri Town bakery oven.",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Kienyeji Yellow-Yolk Eggs",
    category: "dairy",
    unit: "Tray of 15 Eggs",
    price: 340,
    oldPrice: 390,
    rating: 5.0,
    tag: "Best Seller",
    desc: "Free-range kienyeji eggs with rich golden yolks from trusted Central Kenya poultry farmers.",
    image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "Sweet Red Vine Tomatoes",
    category: "produce",
    unit: "1 kg Fresh Pack",
    price: 120,
    oldPrice: null,
    rating: 4.7,
    tag: "",
    desc: "Firm, juicy red tomatoes ideal for stews, kachumbari, and everyday cooking.",
    image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "Mwea Pishori Aromatic Rice",
    category: "pantry",
    unit: "2 kg Sealed Bag",
    price: 490,
    oldPrice: 560,
    rating: 4.9,
    tag: "Save KES 70",
    desc: "Long-grain aromatic Mwea Pishori rice that cooks fluffy and fragrant every time.",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "Fresh Pressed Orange Juice",
    category: "beverages",
    unit: "1 Litre Chilled Bottle",
    price: 260,
    oldPrice: null,
    rating: 4.8,
    tag: "100% Pure",
    desc: "Cold-pressed Valencia orange juice packed with natural Vitamin C and zero added sugar.",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "Flaky Butter Croissants (4 Pack)",
    category: "bakery",
    unit: "240g Bakery Box",
    price: 290,
    oldPrice: 340,
    rating: 4.8,
    tag: "Morning Treat",
    desc: "Golden, layered butter croissants baked each morning—perfect with Kenyan coffee or tea.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "Pure Sunflower Cooking Oil",
    category: "pantry",
    unit: "2 Litre Jerrycan",
    price: 640,
    oldPrice: 710,
    rating: 4.9,
    tag: "Family Value",
    desc: "Cholesterol-free, triple-refined sunflower cooking oil for light and healthy family meals.",
    image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "Kenyan Highland Black Tea",
    category: "beverages",
    unit: "500g Loose Leaf Pack",
    price: 245,
    oldPrice: null,
    rating: 4.9,
    tag: "Local Pride",
    desc: "Rich, full-bodied Kenyan highland tea leaves picked from lush Mount Kenya estates.",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "Sweet Ripe Highland Bananas",
    category: "produce",
    unit: "1 Bunch (Approx. 1.2kg)",
    price: 100,
    oldPrice: null,
    rating: 4.8,
    tag: "Farm Pick",
    desc: "Naturally ripened sweet bananas sourced directly from Nyeri County smallholder farmers.",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "Lemon Dishwashing Liquid",
    category: "household",
    unit: "1.5 Litre Value Bottle",
    price: 230,
    oldPrice: 280,
    rating: 4.7,
    tag: "18% OFF",
    desc: "Tough on grease, gentle on hands, with a crisp natural lemon scent.",
    image: "https://images.unsplash.com/photo-1585421514284-efb74c2b69ba?auto=format&fit=crop&w=600&q=80"
  },
  {
    id:13,
    name:"Regular Tampons(pack of 20)",
    category:"20 Tampons periodcare",
    unit:"Tampons",
    price:350,
    rating: 4.8,
    tag:"Essentials",
    desc:"Comfortable, leak-prof tampons with a smooth applicator for reliable protection",
    image:"https://img.oaks.delivery/cdn-cgi/image/width=1600,fit=scale-down,format=auto/products/alko7393/08621d03dfa3-640.webp"
  },
]

let customProducts = JSON.parse(localStorage.getItem("chieni_custom_products")) || [];
let isManagerUnlocked = sessionStorage.getItem("chieni_manager_auth") === "true";
let cart = JSON.parse(localStorage.getItem("chieni_flagship_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("chieni_wishlist")) || [];
let selectedCategory = "all";
let onlyWishlist = false;
const FREE_DELIVERY_THRESHOLD = 2500;

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartBackdrop = document.getElementById("cartBackdrop");
const quickViewModal = document.getElementById("quickViewModal");
const checkoutModal = document.getElementById("checkoutModal");
const managerLoginModal = document.getElementById("managerLoginModal");
const addProductModal = document.getElementById("addProductModal");
const openAddProductBtn = document.getElementById("openAddProductBtn");
const managerModeBtn = document.getElementById("managerModeBtn");
const toastEl = document.getElementById("toast");

function getAllProducts() {
  return [...products, ...customProducts];
}

// Manager Access UI
function syncManagerUI() {
  const lockIcon = document.getElementById("managerLockIcon");
  const modeLabel = document.getElementById("managerModeLabel");

  if (isManagerUnlocked) {
    openAddProductBtn.classList.remove("hidden");
    managerModeBtn.classList.add("unlocked");
    lockIcon.textContent = "🔓";
    modeLabel.textContent = "Manager ON";
  } else {
    openAddProductBtn.classList.add("hidden");
    managerModeBtn.classList.remove("unlocked");
    lockIcon.textContent = "🔒";
    modeLabel.textContent = "Manager";
  }
}

managerModeBtn.addEventListener("click", () => {
  if (isManagerUnlocked) {
    isManagerUnlocked = false;
    sessionStorage.removeItem("chieni_manager_auth");
    syncManagerUI();
    showToast("Manager Mode locked");
  } else {
    managerLoginModal.classList.add("open");
    document.getElementById("managerPinInput").focus();
  }
});

document.getElementById("closeManagerLoginModal").addEventListener("click", () => {
  managerLoginModal.classList.remove("open");
});

document.getElementById("managerLoginForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const pin = document.getElementById("managerPinInput").value.trim();

  if (pin === MANAGER_PIN) {
    isManagerUnlocked = true;
    sessionStorage.setItem("chieni_manager_auth", "true");
    e.target.reset();
    managerLoginModal.classList.remove("open");
    syncManagerUI();
    showToast("Manager Mode unlocked 🔓");
  } else {
    showToast("Incorrect Manager PIN");
  }
});

// Add Product Modal (Manager Only)
openAddProductBtn.addEventListener("click", () => {
  if (!isManagerUnlocked) {
    showToast("Manager login required");
    return;
  }
  addProductModal.classList.add("open");
});

document.getElementById("closeAddProductModal").addEventListener("click", () => {
  addProductModal.classList.remove("open");
});

document.getElementById("addProductForm").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!isManagerUnlocked) return;

  const name = document.getElementById("newProdName").value.trim();
  const category = document.getElementById("newProdCategory").value;
  const unit = document.getElementById("newProdUnit").value.trim();
  const price = Number(document.getElementById("newProdPrice").value);
  const imageInput = document.getElementById("newProdImage").value.trim();
  const descInput = document.getElementById("newProdDesc").value.trim();

  if (!name || !unit || price <= 0) return;

  customProducts.push({
    id: Date.now(),
    name,
    category,
    unit,
    price,
    oldPrice: null,
    rating: 4.9,
    tag: "New Stock",
    desc: descInput || `${name} stocked at Chieni Supermarket in Nyeri Town.`,
    image: imageInput || DEFAULT_IMAGE
  });

  localStorage.setItem("chieni_custom_products", JSON.stringify(customProducts));
  e.target.reset();
  addProductModal.classList.remove("open");
  renderProducts();
  showToast(`Added "${name}" to Chieni catalog`);
});

// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const savedTheme = localStorage.getItem("chieni_theme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
themeIcon.textContent = savedTheme === "dark" ? "☀️" : "🌙";

themeToggle.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("chieni_theme", next);
  themeIcon.textContent = next === "dark" ? "☀️" : "🌙";
});

// Countdown Timer
let secondsLeft = 4 * 3600 + 59 * 60 + 59;
setInterval(() => {
  if (secondsLeft > 0) secondsLeft--;
  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, "0");
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  document.getElementById("countdown").textContent = `${hrs}:${mins}:${secs}`;
}, 1000);

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  setTimeout(() => toastEl.classList.remove("show"), 2300);
}

// Render Products
function renderProducts() {
  const query = searchInput.value.toLowerCase().trim();
  const catalog = getAllProducts();

  let list = catalog.filter(p => {
    const matchCat = selectedCategory === "all" || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(query) || p.category.includes(query);
    const matchWish = !onlyWishlist || wishlist.includes(p.id);
    return matchCat && matchSearch && matchWish;
  });

  const sortMode = sortSelect.value;
  if (sortMode === "price-low") list.sort((a, b) => a.price - b.price);
  if (sortMode === "price-high") list.sort((a, b) => b.price - a.price);
  if (sortMode === "rating") list.sort((a, b) => b.rating - a.rating);

  document.getElementById("wishCount").textContent = wishlist.length;

  if (list.length === 0) {
    productGrid.innerHTML = `<p style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--muted);">No matching items found at Chieni Supermarket.</p>`;
    return;
  }

  productGrid.innerHTML = list.map(item => {
    const isWished = wishlist.includes(item.id);
    return `
      <article class="product-card">
        <div class="card-media" onclick="openQuickView(${item.id})">
          ${item.tag ? `<span class="card-tag">${item.tag}</span>` : ""}
          <button class="wish-btn" onclick="event.stopPropagation(); toggleWish(${item.id})" aria-label="Save item">
            ${isWished ? "❤️" : "🤍"}
          </button>
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="card-content">
          <div class="card-meta">
            <span>${item.category}</span>
            <span class="rating">★ ${item.rating}</span>
          </div>
          <h3 onclick="openQuickView(${item.id})">${item.name}</h3>
          <p class="card-unit">${item.unit}</p>
          <div class="card-actions">
            <div class="price-group">
              <span class="price-tag">KES ${item.price}</span>
              ${item.oldPrice ? `<span class="strike-price">KES ${item.oldPrice}</span>` : ""}
            </div>
            <button class="add-cart-btn" onclick="addToCart(${item.id})">+ Add</button>
          </div>
        </div>
      </article>
    `;
  }).join("");
}

function toggleWish(id) {
  if (wishlist.includes(id)) {
    wishlist = wishlist.filter(w => w !== id);
    showToast("Removed from saved items");
  } else {
    wishlist.push(id);
    showToast("Saved to your Chieni favorites ❤️");
  }
  localStorage.setItem("chieni_wishlist", JSON.stringify(wishlist));
  renderProducts();
}

document.getElementById("wishlistFilterBtn").addEventListener("click", () => {
  onlyWishlist = !onlyWishlist;
  showToast(onlyWishlist ? "Showing saved favorites" : "Showing all Chieni items");
  renderProducts();
});

function openQuickView(id) {
  const item = getAllProducts().find(p => p.id === id);
  if (!item) return;

  document.getElementById("quickViewContent").innerHTML = `
    <div class="qv-grid">
      <img src="${item.image}" alt="${item.name}" />
      <div>
        <span class="eyebrow">${item.category.toUpperCase()}</span>
        <h2 style="margin-bottom:0.35rem;">${item.name}</h2>
        <p style="color:var(--muted); font-size:0.85rem; margin-bottom:0.75rem;">${item.unit} • ★ ${item.rating}</p>
        <p style="font-size:0.92rem; margin-bottom:1.25rem;">${item.desc}</p>
        <div style="display:flex; align-items:center; justify-content:space-between; gap:1rem;">
          <strong style="font-size:1.35rem;">KES ${item.price}</strong>
          <button class="btn-solid" style="border:none; cursor:pointer;" onclick="addToCart(${item.id}); quickViewModal.classList.remove('open');">
            Add to Basket
          </button>
        </div>
      </div>
    </div>
  `;
  quickViewModal.classList.add("open");
}

document.getElementById("closeQuickView").addEventListener("click", () => {
  quickViewModal.classList.remove("open");
});

function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  const product = getAllProducts().find(p => p.id === id);
  if (!product) return;

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  syncCart();
  showToast(`Added ${product.name}`);
}

function addBundleToCart(bundleName, bundlePrice) {
  const bundleId = bundleName.length * 1000;
  const existing = cart.find(i => i.id === bundleId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: bundleId,
      name: bundleName,
      price: bundlePrice,
      qty: 1,
      image: DEFAULT_IMAGE
    });
  }
  syncCart();
  showToast(`Added ${bundleName} to basket!`);
}

function updateQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
  syncCart();
}

function getTotals() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 150;
  return { count, subtotal, deliveryFee, grandTotal: subtotal + deliveryFee };
}

function syncCart() {
  localStorage.setItem("chieni_flagship_cart", JSON.stringify(cart));
  const { count, subtotal, deliveryFee, grandTotal } = getTotals();

  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerItemCount").textContent = `${count} item${count === 1 ? "" : "s"} selected`;
  document.getElementById("deliveryFeeText").textContent = deliveryFee === 0 ? "FREE" : `KES ${deliveryFee}`;
  document.getElementById("cartTotal").textContent = grandTotal.toLocaleString();

  const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const pct = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
  document.getElementById("progressFill").style.width = `${pct}%`;
  document.getElementById("deliveryText").innerHTML = remaining === 0
    ? `🎉 Unlocked <strong>FREE Nyeri Town Delivery!</strong>`
    : `Add <strong>KES ${remaining.toLocaleString()}</strong> more for FREE Nyeri delivery`;

  const cartItemsEl = document.getElementById("cartItems");
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `<p style="text-align:center; color:var(--muted); margin-top:3rem;">Your Chieni basket is empty.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => `
    <div class="basket-row">
      <img src="${item.image}" alt="${item.name}" />
      <div class="basket-meta">
        <h4>${item.name}</h4>
        <span>KES ${item.price} × ${item.qty}</span>
      </div>
      <div class="qty-stepper">
        <button onclick="updateQty(${item.id}, -1)">−</button>
        <strong>${item.qty}</strong>
        <button onclick="updateQty(${item.id}, 1)">+</button>
      </div>
    </div>
  `).join("");
}

document.getElementById("loyaltyForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const phone = document.getElementById("loyaltyPhone").value.trim();
  showToast(`Welcome to Chieni Rewards! 50 pts credited to ${phone}`);
  e.target.reset();
});

document.querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    selectedCategory = tab.dataset.category;
    onlyWishlist = false;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

document.getElementById("openCartBtn").addEventListener("click", () => cartBackdrop.classList.add("open"));
document.getElementById("closeCartBtn").addEventListener("click", () => cartBackdrop.classList.remove("open"));
cartBackdrop.addEventListener("click", (e) => {
  if (e.target === cartBackdrop) cartBackdrop.classList.remove("open");
});

document.getElementById("openCheckoutModalBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Add items to your basket first!");
    return;
  }
  const { grandTotal } = getTotals();
  document.getElementById("modalPayTotal").textContent = grandTotal.toLocaleString();
  cartBackdrop.classList.remove("open");
  checkoutModal.classList.add("open");
});

document.getElementById("closeCheckoutModal").addEventListener("click", () => {
  checkoutModal.classList.remove("open");
});

document.querySelectorAll('input[name="fulfillment"]').forEach(radio => {
  radio.addEventListener("change", (e) => {
    const isPickup = e.target.value === "pickup";
    document.getElementById("zoneGroup").style.display = isPickup ? "none" : "grid";
    const { subtotal, grandTotal } = getTotals();
    document.getElementById("modalPayTotal").textContent = (isPickup ? subtotal : grandTotal).toLocaleString();
  });
});

document.getElementById("checkoutForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("mpesaPhone").value.trim();
  const mode = document.querySelector('input[name="fulfillment"]:checked').value;
  const zone = document.getElementById("deliveryZone").value;

  checkoutModal.classList.remove("open");
  alert(
    `M-Pesa STK Push sent to ${phone}!\n\n` +
    `Thank you, ${name}. Your Chieni Supermarket order (${mode === "pickup" ? "Nyeri Town Branch Pickup" : "Delivery to " + zone}) is being packed.`
  );

  cart = [];
  syncCart();
});

syncManagerUI();
renderProducts();
syncCart();