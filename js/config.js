/* =========================================================
   config.js — konfigurasi PUBLIK & data bisnis untuk tampilan
   ---------------------------------------------------------
   File ini aman dilihat siapa saja (tidak ada rahasia di sini).
   JANGAN taruh API key di file ini.

   PENTING: data produk, pembayaran, dan pengiriman juga ada
   di api/chat.js (untuk Dina AI). Jika salah satu diubah,
   ubah juga yang lain supaya katalog, FAQ, dan chatbot konsisten.
   ========================================================= */

const CONFIG = {
  // Nomor WhatsApp admin dalam format internasional TANPA "+" dan TANPA "0" di depan.
  // Contoh: 0812-3456-7890  →  "6281234567890"
  // TODO: ganti placeholder ini dengan nomor resmi dari Bu Rina.
  WHATSAPP_NUMBER: "6289630140518",

  // Pesan awal untuk tombol WhatsApp umum (navbar, hero, CTA, chatbot)
  GENERAL_MESSAGE: "Halo, saya ingin bertanya tentang produk Dapur Bu Rina. Bisa dibantu?",

  // Alamat backend chatbot (Vercel Serverless Function di folder api/)
  CHAT_API_URL: "/api/chat",
};

// Daftar produk (harga & catatan sesuai PRD bagian 6).
// Foto: simpan file di assets/images/ dengan nama yang sama seperti di bawah.
// Jika foto belum ada, website otomatis menampilkan placeholder.
const PRODUCTS = [
  {
    id: "birthday-cake",
    name: "Custom Birthday Cake",
    price: "Mulai Rp250.000",
    note: "Pesan minimal H-3",
    description: "Kue ulang tahun yang dibuat khusus sesuai pesananmu.",
    image: "assets/images/cake.jpg",
    badge: "Pre-order",
    // Nama di pesan WhatsApp (contoh dari PRD FR-07)
    waName: "Birthday Cake",
  },
  {
    id: "bolu",
    name: "Bolu",
    price: "Rp85.000–Rp120.000",
    note: "Biasanya tersedia setiap hari",
    description: "Bolu lembut buatan rumahan untuk teman minum teh.",
    image: "assets/images/bolu.jpg",
    badge: "Harian",
    waName: "Bolu",
  },
  {
    id: "cookies",
    name: "Cookies / Kue Kering",
    price: "Rp75.000 per toples",
    note: "Biasanya tersedia setiap hari",
    description: "Kue kering renyah dalam toples, cocok untuk camilan atau suguhan.",
    image: "assets/images/cookies.jpg",
    badge: "Harian",
    waName: "Cookies / Kue Kering",
  },
  {
    id: "hampers",
    name: "Hampers",
    price: "Rp150.000–Rp450.000",
    note: "Harga tergantung pilihan hampers",
    description: "Paket hampers untuk hadiah keluarga, teman, atau rekan kerja.",
    image: "assets/images/hampers.jpg",
    badge: "Hadiah",
    waName: "Hampers",
  },
];

// Pertanyaan yang sering ditanya (PRD FR-08)
const FAQS = [
  {
    q: "Berapa minimal pemesanan birthday cake?",
    a: "Custom Birthday Cake perlu dipesan minimal H-3 sebelum tanggal yang diinginkan.",
  },
  {
    q: "Berapa DP untuk melakukan pemesanan?",
    a: "DP sebesar 50%. Pesanan dikonfirmasi setelah DP diterima.",
  },
  {
    q: "Apa saja metode pembayaran?",
    a: "Pembayaran melalui transfer BCA atau BRI. Detail rekening akan diberikan oleh admin melalui WhatsApp.",
  },
  {
    q: "Bagaimana pilihan pengiriman?",
    a: "Ambil sendiri di toko, instant courier (ongkir ditanggung pembeli), atau kurir toko untuk jarak di bawah 5 km dengan biaya Rp15.000.",
  },
  {
    q: "Bagaimana cara memastikan ketersediaan produk?",
    a: "Ketersediaan produk perlu dikonfirmasi langsung ke admin melalui WhatsApp.",
  },
];
