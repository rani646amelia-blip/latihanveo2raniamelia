const products = [
  {
    id: 1,
    name: "Kaos Basic Wanita",
    category: "wanita",
    price: 129000,
    description: "Kaos nyaman dengan bahan lembut cocok untuk gaya kasual.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Kemeja Pria Lengan Panjang",
    category: "pria",
    price: 189000,
    description: "Kemeja modern untuk acara formal dan kantor.",
    image: "https://images.unsplash.com/photo-1521335629791-ce4aec67ddcd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Dress Santai",
    category: "wanita",
    price: 239000,
    description: "Dress ringan cocok untuk hangout dan liburan.",
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Jaket Hoodie Pria",
    category: "pria",
    price: 269000,
    description: "Hoodie hangat dengan gaya streetwear.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 5,
    name: "Setelan Anak Perempuan",
    category: "anak",
    price: 159000,
    description: "Pakaian lucu dan nyaman untuk anak-anak.",
    image: "https://images.unsplash.com/photo-1530845642092-a43bdb248404?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 6,
    name: "Celana Chino Pria",
    category: "pria",
    price: 149000,
    description: "Celana chino fleksibel untuk aktivitas sehari-hari.",
    image: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=800&q=80"
  }
];

const state = {
  category: "semua",
  search: "",
  cart: []
};

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-button");
const cartCount = document.getElementById("cartCount");
const cartDrawer = document.getElementById("cartDrawer");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartToggle = document.getElementById("cartToggle");
const closeCart = document.getElementById("closeCart");
const pageOverlay = document.getElementById("pageOverlay");
const checkoutButton = document.getElementById("checkoutButton");

function formatPrice(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);
}

function filterProducts() {
  return products.filter((product) => {
    const matchesCategory = state.category === "semua" || product.category === state.category;
    const matchesSearch = product.name.toLowerCase().includes(state.search) || product.description.toLowerCase().includes(state.search);
    return matchesCategory && matchesSearch;
  });
}

function renderProducts() {
  const filteredProducts = filterProducts();
  productList.innerHTML = "";

  if (!filteredProducts.length) {
    productList.innerHTML = `<p class="empty-state">Tidak ada produk yang sesuai pencarian.</p>`;
    return;
  }

  filteredProducts.forEach((product) => {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <div class="product-content">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-footer">
          <span>${formatPrice(product.price)}</span>
          <button class="add-button" data-product-id="${product.id}">Tambah</button>
        </div>
      </div>
    `;
    productList.appendChild(card);
  });
}

function updateCartCount() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCount.textContent = totalItems;
}

function calculateTotal() {
  return state.cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
}

function renderCart() {
  cartItems.innerHTML = "";

  if (!state.cart.length) {
    cartItems.innerHTML = `<p class="empty-state">Keranjang kosong. Pilih produk favoritmu!</p>`;
    cartTotal.textContent = formatPrice(0);
    return;
  }

  state.cart.forEach((item) => {
    const element = document.createElement("div");
    element.className = "cart-item";
    element.innerHTML = `
      <h4>${item.name}</h4>
      <p>Harga: ${formatPrice(item.price)}</p>
      <p>Jumlah: ${item.quantity}</p>
      <p>Subtotal: ${formatPrice(item.price * item.quantity)}</p>
    `;
    cartItems.appendChild(element);
  });

  cartTotal.textContent = formatPrice(calculateTotal());
}

function addToCart(productId) {
  const product = products.find((item) => item.id === Number(productId));
  if (!product) return;

  const existingItem = state.cart.find((item) => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    state.cart.push({ ...product, quantity: 1 });
  }

  updateCartCount();
  renderCart();
  openCart();
}

function openCart() {
  cartDrawer.classList.add("open");
  pageOverlay.classList.remove("hidden");
}

function closeCartDrawer() {
  cartDrawer.classList.remove("open");
  pageOverlay.classList.add("hidden");
}

function initializeEvents() {
  searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.toLowerCase();
    renderProducts();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      categoryButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");
      state.category = button.dataset.category;
      renderProducts();
    });
  });

  productList.addEventListener("click", (event) => {
    if (event.target.matches(".add-button")) {
      addToCart(event.target.dataset.productId);
    }
  });

  cartToggle.addEventListener("click", openCart);
  closeCart.addEventListener("click", closeCartDrawer);
  pageOverlay.addEventListener("click", closeCartDrawer);

  checkoutButton.addEventListener("click", () => {
    if (!state.cart.length) {
      alert("Keranjang kosong. Tambahkan produk terlebih dahulu.");
      return;
    }
    alert(`Terima kasih! Pesananmu senilai ${formatPrice(calculateTotal())} telah dicatat.`);
    state.cart = [];
    updateCartCount();
    renderCart();
    closeCartDrawer();
  });
}

renderProducts();
initializeEvents();
renderCart();
updateCartCount();
