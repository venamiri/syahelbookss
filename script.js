// ==================================================
// SYAHEL BOOKS — PENGATURAN TOKO
// ==================================================

const STORE = {
  whatsapp: "628979913196",
  instagram: "https://instagram.com/",
  email: "syahelbooks@gmail.com"
};

// ==================================================
// DATA PRODUK
// FOTO LANGSUNG DARI ROOT REPOSITORY
// ==================================================

const products = [
  {
    id: 1,
    title: "Laut Bercerita",
    author: "Leila S. Chudori",
    category: "Klasik",
    price: 89000,
    tag: "BESTSELLER",
    image: "buku-01.jpg"
  },
  {
    id: 2,
    title: "Atomic Habits",
    author: "James Clear",
    category: "Pengembangan Diri",
    price: 98000,
    tag: "EDITOR'S PICK",
    image: "buku-02.jpg"
  },
  {
    id: 3,
    title: "Filosofi Teras",
    author: "Henry Manampiring",
    category: "Klasik",
    price: 76000,
    tag: "TIMELESS",
    image: "buku-03.jpg"
  },
  {
    id: 4,
    title: "Bumi",
    author: "Tere Liye",
    category: "Fiksi",
    price: 115000,
    tag: "READER'S FAVE",
    image: "buku-04.jpg"
  },
  {
    id: 5,
    title: "Matematika Kelas X",
    author: "Dicky Susanto",
    category: "Pengembangan Diri",
    price: 92000,
    tag: "GROWTH NOTES",
    image: "buku-05.jpg"
  },
  {
    id: 6,
    title: "One Piece Vol 1",
    author: "Eiichiro Oda",
    category: "Pendidikan",
    price: 105000,
    tag: "LEARN MORE",
    image: "buku-06.jpg"
  }
];

// ==================================================
// PENGATURAN DASAR
// ==================================================

const $ = id => document.getElementById(id);

const rupiah = value =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(value);

let activeCategory = "Semua";

// ==================================================
// PENYIMPANAN KERANJANG
// ==================================================

function loadCart() {
  try {
    const saved = JSON.parse(
      localStorage.getItem("syahelBooksCart") || "[]"
    );

    return Array.isArray(saved)
      ? saved.filter(item =>
          products.some(p => p.id === item.id) &&
          Number.isInteger(item.qty) &&
          item.qty > 0
        )
      : [];

  } catch {
    return [];
  }
}

let cart = loadCart();

// ==================================================
// MENAMPILKAN PRODUK
// ==================================================

function renderProducts() {

  let list = products.filter(product =>
    activeCategory === "Semua" ||
    product.category === activeCategory
  );

  const keyword = $("searchInput")
    .value.toLowerCase().trim();

  list = list.filter(product =>
    `${product.title} ${product.author} ${product.category}`
      .toLowerCase()
      .includes(keyword)
  );

  const sort = $("sortSelect").value;

  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  $("productGrid").innerHTML = list.length
    ? list.map(product => `

      <article class="product-card">

        <div class="product-cover">

          <span class="product-tag">
            ${product.tag}
          </span>

          <div class="image-placeholder">
            <b>Syahel Books</b>
            <small>Foto: ${product.image}</small>
          </div>

          <img
            src="${product.image}"
            alt="Cover buku ${product.title}"
            loading="lazy"
            onload="this.previousElementSibling.hidden=true"
            onerror="this.hidden=true"
          >

          <button
            class="quick-add"
            onclick="addToCart(${product.id})"
          >
            + Tambahkan ke keranjang
          </button>

        </div>

        <div class="product-info">

          <span class="product-category">
            ${product.category}
          </span>

          <h3>${product.title}</h3>

          <div class="product-author">
            ${product.author}
          </div>

          <div class="product-price">
            ${rupiah(product.price)}
          </div>

          <button
            class="mobile-add"
            onclick="addToCart(${product.id})"
          >
            + Tambah ke keranjang
          </button>

        </div>

      </article>

    `).join("")

    : `
      <p class="no-results">
        Buku belum ditemukan. Coba kata kunci lain.
      </p>
    `;

  $("productCount").textContent =
    `${list.length} BOOKS`;

}

// ==================================================
// MENAMBAHKAN PRODUK KE KERANJANG
// ==================================================

function addToCart(id) {

  const item = cart.find(entry => entry.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({
      id: id,
      qty: 1
    });
  }

  saveCart();

  showToast("Ditambahkan ke keranjang ✳");

}

// ==================================================
// MENYIMPAN KERANJANG
// ==================================================

function saveCart() {

  localStorage.setItem(
    "syahelBooksCart",
    JSON.stringify(cart)
  );

  renderCart();

}

// ==================================================
// MENGUBAH JUMLAH PRODUK
// ==================================================

function changeQty(id, amount) {

  const item = cart.find(entry => entry.id === id);

  if (!item) return;

  item.qty += amount;

  if (item.qty <= 0) {
    cart = cart.filter(entry => entry.id !== id);
  }

  saveCart();

}

// ==================================================
// MENGHAPUS PRODUK
// ==================================================

function removeItem(id) {

  cart = cart.filter(entry => entry.id !== id);

  saveCart();

}

// ==================================================
// MENGHITUNG TOTAL BELANJA
// ==================================================

function cartTotal() {

  return cart.reduce((sum, item) => {

    const product = products.find(
      entry => entry.id === item.id
    );

    return sum + item.qty * product.price;

  }, 0);

}

// ==================================================
// MENAMPILKAN KERANJANG
// ==================================================

function renderCart() {

  const count = cart.reduce(
    (sum, item) => sum + item.qty,
    0
  );

  $("cartCount").textContent = count;

  $("cartSubtotal").textContent =
    rupiah(cartTotal());

  $("checkoutTotal").textContent =
    rupiah(cartTotal());

  $("cartSummary").hidden = cart.length === 0;

  $("cartItems").innerHTML = cart.length

    ? cart.map(item => {

        const product = products.find(
          entry => entry.id === item.id
        );

        return `

          <div class="cart-row">

            <img
              src="${product.image}"
              alt="${product.title}"
              onerror="this.style.visibility='hidden'"
            >

            <div>

              <h4>${product.title}</h4>

              <small>${rupiah(product.price)}</small>

              <div class="quantity">

                <button
                  onclick="changeQty(${product.id},-1)"
                  aria-label="Kurangi jumlah"
                >
                  −
                </button>

                <span>${item.qty}</span>

                <button
                  onclick="changeQty(${product.id},1)"
                  aria-label="Tambah jumlah"
                >
                  +
                </button>

              </div>

            </div>

            <div class="cart-row-right">

              ${rupiah(product.price * item.qty)}

              <button
                class="remove-item"
                onclick="removeItem(${product.id})"
              >
                Hapus
              </button>

            </div>

          </div>

        `;

      }).join("")

    : `

      <div class="empty-cart">

        <span>✳</span>

        <h4>Keranjangmu masih kosong.</h4>

        <p>
          Temukan buku yang ingin kamu bawa pulang.
        </p>

        <button class="button-primary" id="continueShopping">
          Jelajahi buku
        </button>

      </div>

    `;

  const continueButton = $("continueShopping");

  if (continueButton) {
    continueButton.addEventListener("click", closeCart);
  }

}

// ==================================================
// MEMBUKA DAN MENUTUP KERANJANG
// ==================================================

function openCart() {

  $("cartDrawer").classList.add("open");

  $("overlay").classList.add("show");

}

function closeCart() {

  $("cartDrawer").classList.remove("open");

  if (!$("checkoutModal").classList.contains("open")) {
    $("overlay").classList.remove("show");
  }

}

// ==================================================
// CHECKOUT
// ==================================================

function openCheckout() {

  if (!cart.length) return;

  $("checkoutModal").classList.add("open");

  $("overlay").classList.add("show");

}

function closeCheckout() {

  $("checkoutModal").classList.remove("open");

  if (!$("cartDrawer").classList.contains("open")) {
    $("overlay").classList.remove("show");
  }

}

// ==================================================
// TOMBOL KERANJANG
// ==================================================

$("openCart").addEventListener("click", openCart);

$("closeCart").addEventListener("click", closeCart);

// ==================================================
// TOMBOL CHECKOUT
// ==================================================

$("checkoutBtn").addEventListener(
  "click",
  openCheckout
);

$("closeCheckout").addEventListener(
  "click",
  closeCheckout
);

// ==================================================
// KLIK AREA LUAR UNTUK MENUTUP
// ==================================================

$("overlay").addEventListener("click", () => {

  closeCart();

  closeCheckout();

});

// ==================================================
// MENGIRIM PESAN CHECKOUT KE WHATSAPP
// ==================================================

$("checkoutForm").addEventListener("submit", event => {

  event.preventDefault();

  if (!cart.length) return;

  const whatsappNumber = STORE.whatsapp.replace(/\D/g, "");

  if (!whatsappNumber) {
    alert("Nomor WhatsApp belum diatur.");
    return;
  }

  const form = new FormData(event.currentTarget);

  const orderLines = cart.map(item => {

    const product = products.find(
      entry => entry.id === item.id
    );

    return `• ${product.title} (${item.qty} x ${rupiah(product.price)}) = ${rupiah(product.price * item.qty)}`;

  }).join("\n");

  const message = `Halo Syahel Books! Saya ingin memesan:

${orderLines}

*Total sementara: ${rupiah(cartTotal())}*

Nama: ${form.get("name")}
No. WhatsApp: ${form.get("phone")}
Alamat: ${form.get("address")}
Catatan: ${form.get("notes") || "-"}

Mohon konfirmasi ketersediaan dan ongkir. Terima kasih!`;

  const whatsappURL =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  // Navigasi langsung agar tidak terhalang pemblokir pop-up browser.
  window.location.href = whatsappURL;

});

// ==================================================
// FILTER KATEGORI
// ==================================================

$("categoryTabs").addEventListener("click", event => {

  const button = event.target.closest(
    "button[data-category]"
  );

  if (!button) return;

  activeCategory = button.dataset.category;

  document
    .querySelectorAll(".category-tabs button")
    .forEach(tab => {

      tab.classList.toggle(
        "active",
        tab === button
      );

    });

  renderProducts();

});

// ==================================================
// PENCARIAN DAN PENGURUTAN
// ==================================================

$("searchInput").addEventListener(
  "input",
  renderProducts
);

$("sortSelect").addEventListener(
  "change",
  renderProducts
);

// ==================================================
// MENU RESPONSIF HP
// ==================================================

$("menuTrigger").addEventListener("click", () => {

  $("mobileNav").classList.toggle("open");

});

document
  .querySelectorAll("#mobileNav a")
  .forEach(link => {

    link.addEventListener("click", () => {

      $("mobileNav").classList.remove("open");

    });

  });

// ==================================================
// NOTIFIKASI
// ==================================================

let toastTimer;

function showToast(message) {

  $("toast").textContent = message;

  $("toast").classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {

    $("toast").classList.remove("show");

  }, 1900);

}

// ==================================================
// KONTAK TOKO
// ==================================================

$("footerWhatsapp").href =
  `https://wa.me628979913196/${STORE.whatsapp}`;

$("instagramLink").href =
  STORE.instagram;

// Elemen email opsional agar tidak menyebabkan error
const footerEmail = $("footerEmail");

if (footerEmail) {
  footerEmail.href = `mailto:${STORE.email}`;
}

// ==================================================
// TAHUN OTOMATIS
// ==================================================

$("year").textContent = new Date().getFullYear();

// ==================================================
// MENJALANKAN WEBSITE
// ==================================================

renderProducts();

renderCart();