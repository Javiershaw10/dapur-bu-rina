import cake from "@/assets/cake.jpg.asset.json";
import bolu from "@/assets/bolu.jpg.asset.json";
import cookies from "@/assets/cookies.jpg.asset.json";
import hampers from "@/assets/hampers.jpg.asset.json";

// Official WhatsApp number: 089630140518 (wa.me format: 6289630140518).
export const WHATSAPP_NUMBER = "6289630140518";

export function waLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type Product = {
  id: string;
  name: string;
  price: string;
  note: string;
  description: string;
  image: string;
  badge: string;
};

export const products: Product[] = [
  {
    id: "birthday-cake",
    name: "Custom Birthday Cake",
    price: "Mulai Rp250.000",
    note: "Pesan minimal H-3",
    description: "Kue ulang tahun yang dibuat khusus sesuai pesananmu.",
    image: cake.url,
    badge: "Pre-order",
  },
  {
    id: "bolu",
    name: "Bolu",
    price: "Rp85.000–Rp120.000",
    note: "Biasanya tersedia setiap hari",
    description: "Bolu lembut buatan rumahan untuk teman minum teh.",
    image: bolu.url,
    badge: "Harian",
  },
  {
    id: "cookies",
    name: "Cookies / Kue Kering",
    price: "Rp75.000 per toples",
    note: "Biasanya tersedia setiap hari",
    description: "Kue kering renyah dalam toples, cocok untuk camilan atau suguhan.",
    image: cookies.url,
    badge: "Harian",
  },
  {
    id: "hampers",
    name: "Hampers",
    price: "Rp150.000–Rp450.000",
    note: "Harga tergantung pilihan hampers",
    description: "Paket hampers untuk hadiah keluarga, teman, atau rekan kerja.",
    image: hampers.url,
    badge: "Hadiah",
  },
];

export const faqs = [
  { q: "Berapa minimal pemesanan birthday cake?", a: "Custom Birthday Cake perlu dipesan minimal H-3 sebelum tanggal yang diinginkan." },
  { q: "Berapa DP untuk melakukan pemesanan?", a: "DP sebesar 50%. Pesanan dikonfirmasi setelah DP diterima." },
  { q: "Apa saja metode pembayaran?", a: "Pembayaran melalui transfer BCA atau BRI. Detail rekening akan diberikan oleh admin melalui WhatsApp." },
  { q: "Bagaimana pilihan pengiriman?", a: "Ambil sendiri di toko, instant courier (ongkir ditanggung pembeli), atau kurir toko untuk jarak di bawah 5 km dengan biaya Rp15.000." },
  { q: "Bagaimana cara memastikan ketersediaan produk?", a: "Ketersediaan produk perlu dikonfirmasi langsung ke admin melalui WhatsApp." },
];
