# PRD -- Dapur Bu Rina: Katalog Digital dengan AI Chatbot

## 1. Product Overview

Dapur Bu Rina merupakan website katalog digital yang membantu pelanggan
mendapatkan informasi produk, harga, ketentuan pemesanan, pembayaran,
dan pengiriman tanpa harus selalu bertanya kepada admin melalui
WhatsApp.

Website dilengkapi dengan AI chatbot bernama **Dina AI** yang dapat
menjawab pertanyaan pelanggan menggunakan informasi resmi Dapur Bu Rina.

Pelanggan tetap dapat menghubungi admin melalui WhatsApp untuk
pemesanan, konfirmasi stok, dan pertanyaan lebih lanjut.

## 2. Problem Statement

Bu Rina dan Dina mengalami kesulitan melayani pertanyaan pelanggan yang
berulang, terutama mengenai harga produk, menu, biaya pengiriman, dan
ketersediaan produk.

Sebagian pesan masuk pada malam hari ketika admin tidak aktif.
Akibatnya, pelanggan harus menunggu lama untuk mendapatkan informasi dan
berisiko membeli dari penjual lain.

Website ini dibuat untuk menyediakan informasi secara mandiri dan
membantu menjawab pertanyaan pelanggan secara otomatis.

## 3. Product Goals

1.  Memudahkan pelanggan melihat katalog produk dan harga.
2.  Mengurangi pertanyaan berulang melalui WhatsApp.
3.  Menyediakan jawaban otomatis melalui AI chatbot.
4.  Memudahkan pelanggan menghubungi admin untuk melakukan pemesanan.
5.  Menyediakan website yang responsif untuk handphone dan komputer.

## 4. Target Users

### Pelanggan

-   Melihat katalog dan harga produk.
-   Mendapatkan informasi pemesanan dan pengiriman.
-   Bertanya kepada Dina AI.
-   Menghubungi admin melalui WhatsApp.

### Bu Rina dan Dina

-   Menyediakan informasi produk yang jelas.
-   Menerima pertanyaan dan pesanan melalui WhatsApp.
-   Melakukan konfirmasi stok dan pembayaran secara manual.

## 5. Scope of Project

### In Scope

-   Website katalog digital.
-   Daftar produk dan harga.
-   Detail informasi produk.
-   AI chatbot menggunakan Gemini API.
-   FAQ dan informasi pemesanan.
-   Integrasi tombol WhatsApp.
-   Responsive design untuk mobile dan desktop.

### Out of Scope

-   Sistem checkout otomatis.
-   Pembayaran otomatis dan integrasi bank.
-   Pengelolaan stok secara real-time.
-   Sistem login pelanggan.
-   Dashboard admin.
-   AI chatbot yang dapat melakukan transaksi atau mengonfirmasi
    pesanan.
-   Penyimpanan riwayat percakapan pelanggan.

## 6. Business Information

Informasi berikut menjadi sumber utama untuk katalog dan jawaban
chatbot.

  ------------------------------------------------------------------------
  Produk                                       Harga Informasi
  --------------------- ---------------------------- ---------------------
  Custom Birthday Cake               Mulai Rp250.000 Pesan minimal H-3

  Bolu                           Rp85.000--Rp120.000 Biasanya tersedia
                                                     setiap hari

  Cookies / Kue Kering           Rp75.000 per toples Biasanya tersedia
                                                     setiap hari

  Hampers                       Rp150.000--Rp450.000 Harga tergantung
                                                     pilihan hampers
  ------------------------------------------------------------------------

### Payment Information

-   DP sebesar 50%.
-   Pembayaran melalui transfer BCA atau BRI.
-   Pesanan dikonfirmasi setelah DP diterima.

### Delivery Information

-   Ambil sendiri di toko.
-   Instant courier dengan ongkos kirim ditanggung pembeli.
-   Kurir toko untuk jarak di bawah 5 km dengan biaya Rp15.000.

**Catatan:** Ketersediaan produk harus dikonfirmasi melalui WhatsApp.
Jangan membuat informasi rekening, nomor WhatsApp, varian produk, jam
operasional, atau promosi yang belum diberikan.

## 7. Functional Requirements

### FR-01: Landing Page

Website menampilkan:

-   Nama dan identitas Dapur Bu Rina.
-   Hero section dengan foto produk.
-   Deskripsi singkat bisnis.
-   Tombol untuk melihat katalog.
-   Tombol WhatsApp.

### FR-02: Product Catalog

Website menampilkan produk dalam bentuk card yang berisi:

-   Foto produk.
-   Nama produk.
-   Harga.
-   Deskripsi singkat.
-   Tombol untuk melihat detail atau memesan melalui WhatsApp.

### FR-03: Product Information

Pelanggan dapat melihat informasi harga dan ketentuan produk.

Informasi harus menggunakan data bisnis yang telah diberikan. Jangan
membuat harga atau informasi produk sendiri.

### FR-04: Dina AI Chatbot

Website menyediakan chatbot bernama **Dina AI -- Asisten Dapur Bu
Rina**.

Fitur chatbot:

-   Pelanggan dapat mengetik pertanyaan dengan bahasa sehari-hari.
-   Chatbot dapat memahami variasi pertanyaan.
-   Chatbot menjawab berdasarkan informasi resmi Dapur Bu Rina.
-   Chatbot dapat menjawab pertanyaan tentang produk, harga, DP,
    pembayaran, pengiriman, dan ketentuan pemesanan.
-   Chatbot memberikan arahan untuk menghubungi WhatsApp jika pertanyaan
    membutuhkan konfirmasi admin.

Contoh pertanyaan:

-   "Harga birthday cake mulai dari berapa?"
-   "Kalau mau pesan kue ulang tahun besok bisa?"
-   "Berapa biaya pengiriman kalau rumah saya dekat toko?"
-   "Apakah bisa bayar DP dulu?"
-   "Ada stok bolu hari ini?"

### FR-05: AI Chatbot Rules

Dina AI harus mengikuti aturan berikut:

1.  Hanya menjawab berdasarkan informasi bisnis yang disediakan.
2.  Tidak boleh mengarang harga, stok, varian produk, rekening, nomor
    telepon, atau kebijakan toko.
3.  Jika pelanggan bertanya tentang stok hari ini, arahkan untuk
    menghubungi admin melalui WhatsApp.
4.  Jika informasi tidak tersedia, sampaikan bahwa informasi tersebut
    perlu dikonfirmasi kepada admin.
5.  Tidak boleh mengklaim bahwa pesanan telah dibuat atau dikonfirmasi.
6.  Tidak boleh meminta informasi sensitif seperti PIN, password, atau
    kode OTP.
7.  Gunakan bahasa Indonesia yang ramah, singkat, dan mudah dipahami.
8.  Jawaban harus relevan dengan bisnis Dapur Bu Rina.

### FR-06: Gemini API Integration

-   Menggunakan Gemini API untuk menghasilkan jawaban chatbot.
-   API dipanggil melalui backend/serverless function, bukan langsung
    dari frontend.
-   API key disimpan menggunakan environment variable.
-   Informasi bisnis diberikan kepada model sebagai konteks pada setiap
    permintaan.
-   Backend memproses pertanyaan dan mengembalikan jawaban kepada
    frontend.
-   Jika API mengalami gangguan, tampilkan pesan bahwa chatbot sedang
    tidak dapat digunakan dan arahkan pelanggan ke WhatsApp.

### FR-07: WhatsApp Integration

Tombol WhatsApp tersedia pada:

-   Landing page.
-   Setiap card produk.
-   Detail produk.
-   Chatbot ketika pelanggan perlu menghubungi admin.

Tombol produk menggunakan pesan awal yang sesuai dengan produk yang
dipilih.

Contoh:

"Halo, saya ingin bertanya dan memesan Birthday Cake. Bisa dibantu?"

Nomor WhatsApp menggunakan placeholder sampai nomor resmi diberikan.

### FR-08: FAQ

Website menyediakan FAQ untuk pertanyaan umum seperti:

-   Berapa minimal pemesanan birthday cake?
-   Berapa DP untuk melakukan pemesanan?
-   Apa saja metode pembayaran?
-   Bagaimana pilihan pengiriman?
-   Bagaimana cara memastikan ketersediaan produk?

## 8. UI/UX Design

### Design Style

-   Modern.
-   Playful.
-   Friendly.
-   Clean.
-   Memiliki nuansa bakery yang hangat.

### Color Palette

-   Soft Pink: #F2B8C6
-   Cream: #FFF7EC
-   Brown: #8B5E3C
-   White: #FFFFFF
-   Dark Brown: #4A3025
-   WhatsApp Green: #25D366

### Typography

Menggunakan Poppins atau Nunito Sans.

### Chatbot Interface

-   Tombol chatbot mengambang di bagian kanan bawah website.
-   Chatbot terbuka dalam panel percakapan.
-   Memiliki nama dan identitas Dina AI.
-   Menampilkan pesan sambutan.
-   Menyediakan input pesan dan tombol kirim.
-   Menampilkan indikator ketika AI sedang memproses jawaban.
-   Dapat ditutup dan dibuka kembali.

Contoh pesan sambutan:

"Halo! Aku Dina AI, asisten Dapur Bu Rina. Ada yang ingin kamu tanyakan
tentang produk atau pemesanan kami? 😊"

## 9. Responsive Design

Website harus menyesuaikan tampilan pada:

-   Mobile: 320--599 px.
-   Tablet: 600--1023 px.
-   Desktop: 1024 px ke atas.

Ketentuan:

-   Navbar menyesuaikan ukuran layar.
-   Katalog menggunakan grid responsif.
-   Chatbot menyesuaikan ukuran layar.
-   Pada mobile, panel chatbot tidak boleh menutupi seluruh konten
    secara tidak nyaman.
-   Semua tombol dan input mudah digunakan pada layar sentuh.

## 10. Technology Stack

### Frontend

-   HTML5
-   CSS3
-   Vanilla JavaScript

### Backend

-   Vercel Serverless Functions
-   JavaScript

### AI

-   Google Gemini API

### Deployment

-   Vercel

Tidak perlu menggunakan database atau framework frontend untuk versi
awal.

## 11. Project Structure

``` text
dapur-bu-rina/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── script.js
│   ├── chatbot.js
│   └── config.js
│
├── api/
│   └── chat.js
│
├── assets/
│   ├── images/
│   └── icons/
│
├── .env.example
├── .gitignore
├── package.json
└── PRD.md
```

Catatan:

-   `index.html`: struktur utama website.
-   `style.css`: seluruh styling dan responsive design.
-   `script.js`: interaksi utama website dan katalog.
-   `chatbot.js`: tampilan dan komunikasi chatbot dengan backend.
-   `config.js`: konfigurasi publik seperti placeholder nomor WhatsApp.
-   `api/chat.js`: backend untuk memproses pertanyaan melalui Gemini
    API.
-   `.env.example`: contoh nama environment variable tanpa API key asli.
-   `.gitignore`: mencegah file rahasia seperti `.env` masuk ke Git.

## 12. Non-Functional Requirements

-   Website mudah digunakan.
-   Tampilan responsif.
-   Navigasi mudah dipahami.
-   Chatbot memberikan jawaban yang relevan.
-   API key tidak boleh terekspos di frontend.
-   Website tetap dapat digunakan untuk melihat katalog jika layanan AI
    sedang bermasalah.
-   Informasi bisnis harus konsisten antara katalog, FAQ, dan chatbot.

## 13. Acceptance Criteria

Website dianggap selesai jika:

-   [ ] Landing page tampil dengan baik.
-   [ ] Katalog produk menampilkan informasi yang benar.
-   [ ] Website dapat digunakan di handphone dan komputer.
-   [ ] Tombol WhatsApp berfungsi dengan pesan awal yang sesuai.
-   [ ] Chatbot dapat menerima dan mengirim pertanyaan.
-   [ ] Gemini API berhasil memberikan jawaban.
-   [ ] Chatbot dapat menjawab pertanyaan berdasarkan informasi bisnis.
-   [ ] Chatbot tidak mengarang informasi stok atau kebijakan.
-   [ ] Chatbot mengarahkan pertanyaan yang tidak diketahui ke WhatsApp.
-   [ ] API key tersimpan dengan aman di environment variable.
-   [ ] Website tetap dapat menampilkan katalog ketika API chatbot
    bermasalah.

## 14. Development Priority

### Priority 1 -- Website Foundation

-   Membuat struktur proyek.
-   Membuat landing page.
-   Membuat navbar dan hero section.
-   Membuat responsive layout.

### Priority 2 -- Product Catalog

-   Membuat card produk.
-   Menampilkan harga dan deskripsi.
-   Menambahkan tombol WhatsApp.

### Priority 3 -- AI Chatbot

-   Membuat tampilan chatbot.
-   Membuat backend serverless function.
-   Menghubungkan Gemini API.
-   Menambahkan konteks informasi bisnis.
-   Mengatur aturan dan batasan jawaban AI.

### Priority 4 -- FAQ and Testing

-   Membuat FAQ.
-   Menguji chatbot dengan berbagai pertanyaan.
-   Memperbaiki tampilan mobile dan desktop.
-   Menguji keamanan konfigurasi API key.

## 15. Future Improvements

Fitur yang dapat dikembangkan di masa depan:

-   Dashboard admin untuk memperbarui produk.
-   Pengelolaan stok.
-   Riwayat percakapan chatbot.
-   Integrasi sistem pemesanan.
-   Integrasi pembayaran otomatis.

Fitur tersebut tidak termasuk dalam versi awal proyek.
