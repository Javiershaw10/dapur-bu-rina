# Dapur Bu Rina — Katalog Digital + Dina AI

Website katalog kue Dapur Bu Rina dengan chatbot **Dina AI** (Google Gemini).
Dibuat dengan HTML, CSS, dan Vanilla JavaScript; backend chatbot memakai
Vercel Serverless Function (`api/chat.js`). Kebutuhan lengkap ada di `PRD.md`.

## Sebelum dipakai

1. **Nomor WhatsApp** — ganti `WHATSAPP_NUMBER` di `js/config.js`
   (format `62…`, tanpa `+` dan tanpa `0` di depan).
2. **Foto produk** — taruh di `assets/images/` (lihat `assets/images/README.md`).
3. **API key Gemini** — buat di <https://aistudio.google.com/apikey>.

## Menjalankan di komputer

Katalog saja: buka `index.html` di browser (chatbot akan menampilkan pesan error
karena backend tidak berjalan — ini normal).

Lengkap dengan chatbot (butuh Node.js 20+):

```bash
cp .env.example .env      # lalu isi GEMINI_API_KEY di file .env
npm run dev               # menjalankan "npx vercel dev"
```

Buka alamat yang ditampilkan (biasanya http://localhost:3000).

## Deploy ke Vercel

1. Push folder ini ke GitHub.
2. Di Vercel: **Add New → Project → Import** repository tersebut.
   Framework Preset: **Other**. Build Command & Output Directory dikosongkan.
3. **Settings → Environment Variables**: tambahkan `GEMINI_API_KEY`
   (dan `GEMINI_MODEL` jika ingin mengganti model).
4. Deploy. Setiap kali environment variable diubah, lakukan **Redeploy**.

## Struktur

```
index.html        struktur halaman
css/style.css     seluruh tampilan + responsive
js/config.js      nomor WhatsApp, data produk, FAQ (publik)
js/script.js      menu, katalog, popup detail, FAQ, tombol WhatsApp
js/chatbot.js     tampilan Dina AI & kirim pertanyaan ke /api/chat
api/chat.js       backend: system prompt + panggil Gemini API
```

Data bisnis ada di dua tempat: `js/config.js` (tampilan) dan `api/chat.js`
(pengetahuan Dina AI). Jika harga/ketentuan berubah, ubah keduanya.
