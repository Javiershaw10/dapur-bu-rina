/* =========================================================
   script.js — interaksi utama website
   1. Fungsi bantu (link WhatsApp, ikon, placeholder foto)
   2. Menu HP
   3. Katalog produk + popup detail
   4. FAQ
   5. Tombol WhatsApp umum & tahun di footer
   Data diambil dari js/config.js (CONFIG, PRODUCTS, FAQS).
   ========================================================= */

/* ---------- 1. Fungsi bantu ---------- */

// Ikon WhatsApp (dipakai juga oleh chatbot.js)
const WA_ICON =
  '<svg class="icon icon--wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.43 9.43 0 1 1 7.99 4.42m8.02-17.45A11.3 11.3 0 0 0 12.05.72C5.8.72.7 5.8.7 12.06c0 2 .52 3.95 1.52 5.67L.6 23.28l5.68-1.49a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.03"/></svg>';

// Membuat link wa.me dengan pesan awal
function waLink(message) {
  return "https://wa.me/" + CONFIG.WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
}

// Pesan awal khusus produk (contoh dari PRD FR-07)
function productMessage(product) {
  return "Halo, saya ingin bertanya dan memesan " + product.waName + ". Bisa dibantu?";
}

// Jika foto gagal dimuat (belum diunggah), tampilkan placeholder
function setupImageFallback(img) {
  const wrapper = img.closest(".media");
  if (!wrapper) return;

  function showPlaceholder() {
    wrapper.classList.add("is-empty");
  }

  img.addEventListener("error", showPlaceholder);
  img.addEventListener("load", function () {
    wrapper.classList.remove("is-empty");
  });

  // Foto bisa saja sudah gagal sebelum script ini berjalan
  if (img.complete && img.naturalWidth === 0) showPlaceholder();
}

/* ---------- 2. Menu HP ---------- */
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");

function setMenu(open) {
  mobileMenu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
}

menuToggle.addEventListener("click", function () {
  setMenu(mobileMenu.hidden); // jika tersembunyi → buka
});

// Tutup menu setelah salah satu link diklik
mobileMenu.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});

/* ---------- 3. Katalog produk ---------- */
const productGrid = document.getElementById("productGrid");

function renderProducts() {
  productGrid.innerHTML = PRODUCTS.map(function (p) {
    return `
      <article class="product-card">
        <button class="product-card__media-btn" data-detail="${p.id}" aria-label="Lihat detail ${p.name}">
          <span class="product-card__badge">${p.badge}</span>
          <span class="media" data-label="${p.name}">
            <img src="${p.image}" alt="${p.name}" loading="lazy" width="1472" height="1104" />
          </span>
        </button>
        <div class="product-card__body">
          <h3 class="product-card__name">${p.name}</h3>
          <p class="product-card__price">${p.price}</p>
          <p class="product-card__desc">${p.description}</p>
          <span class="product-card__note">${p.note}</span>
          <div class="product-card__actions">
            <button class="btn btn--outline" data-detail="${p.id}">Detail</button>
            <a class="btn btn--wa" href="${waLink(productMessage(p))}" target="_blank" rel="noopener">
              ${WA_ICON} Pesan
            </a>
          </div>
        </div>
      </article>`;
  }).join("");

  productGrid.querySelectorAll("img").forEach(setupImageFallback);
}

/* ---------- Popup detail produk ---------- */
const modal = document.getElementById("productModal");
const modalMedia = document.getElementById("modalMedia");
const modalImage = document.getElementById("modalImage");

function openProductDetail(productId) {
  const p = PRODUCTS.find(function (item) {
    return item.id === productId;
  });
  if (!p) return;

  modalMedia.classList.remove("is-empty");
  modalMedia.setAttribute("data-label", p.name);
  modalImage.src = p.image;
  modalImage.alt = p.name;
  document.getElementById("modalTitle").textContent = p.name;
  document.getElementById("modalDesc").textContent = p.description;
  document.getElementById("modalPrice").textContent = p.price;
  document.getElementById("modalNote").textContent = p.note;

  const waButton = document.getElementById("modalWa");
  waButton.href = waLink(productMessage(p));
  waButton.innerHTML = WA_ICON + " Pesan via WhatsApp";

  modal.showModal();
}

// Satu listener untuk semua tombol "Detail" dan foto produk
productGrid.addEventListener("click", function (event) {
  const button = event.target.closest("[data-detail]");
  if (button) openProductDetail(button.dataset.detail);
});

document.getElementById("modalClose").addEventListener("click", function () {
  modal.close();
});

// Klik area gelap di luar popup untuk menutup
modal.addEventListener("click", function (event) {
  if (event.target === modal) modal.close();
});

setupImageFallback(modalImage);

/* ---------- 4. FAQ ---------- */
const CHEVRON_ICON =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

function renderFaqs() {
  const faqList = document.getElementById("faqList");

  faqList.innerHTML = FAQS.map(function (f) {
    return `
      <details class="faq-item">
        <summary>${f.q} ${CHEVRON_ICON}</summary>
        <p class="faq-item__answer">${f.a}</p>
      </details>`;
  }).join("");

  // Hanya satu jawaban terbuka dalam satu waktu (seperti desain Lovable)
  const items = faqList.querySelectorAll("details");
  items.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      items.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });
}

/* ---------- 5. Tombol WhatsApp umum & footer ---------- */
function setupGeneralWaButtons() {
  document.querySelectorAll('[data-wa="general"]').forEach(function (button) {
    button.href = waLink(CONFIG.GENERAL_MESSAGE);
    button.insertAdjacentHTML("afterbegin", WA_ICON);
  });
}

if (CONFIG.WHATSAPP_NUMBER.includes("X")) {
  console.warn("Nomor WhatsApp masih placeholder. Ganti di js/config.js.");
}

/* ---------- Jalankan semua ---------- */
renderProducts();
renderFaqs();
setupGeneralWaButtons();
document.querySelectorAll(".hero img").forEach(setupImageFallback);
document.getElementById("year").textContent = new Date().getFullYear();
