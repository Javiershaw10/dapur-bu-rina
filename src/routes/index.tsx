import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Cake, Menu, X, Truck, Store, Bike, Wallet, CalendarClock, Heart } from "lucide-react";
import hero from "@/assets/hero.jpg.asset.json";
import { products, faqs, waLink, type Product } from "@/lib/business";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { DinaChat } from "@/components/DinaChat";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dapur Bu Rina – Kue Rumahan & Hampers" },
      { name: "description", content: "Katalog Custom Birthday Cake, Bolu, Kue Kering, dan Hampers dari Dapur Bu Rina. Tanya Dina AI atau pesan via WhatsApp." },
      { property: "og:title", content: "Dapur Bu Rina – Kue Rumahan & Hampers" },
      { property: "og:description", content: "Katalog kue rumahan dengan asisten Dina AI dan pemesanan via WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const productMsg = (p: Product) => `Halo, saya ingin bertanya dan memesan ${p.name}. Bisa dibantu?`;
const generalMsg = "Halo, saya ingin bertanya tentang produk Dapur Bu Rina. Bisa dibantu?";

const navItems = [
  { href: "#katalog", label: "Katalog" },
  { href: "#info", label: "Info Pemesanan" },
  { href: "#faq", label: "FAQ" },
];

function WaButton({ message, label, className = "" }: { message: string; label: string; className?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 font-semibold text-whatsapp-foreground transition-transform hover:scale-[1.03] ${className}`}
    >
      <WhatsAppIcon className="size-5" /> {label}
    </a>
  );
}

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selected, setSelected] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2">
            <span className="grid size-10 place-items-center rounded-2xl bg-secondary text-secondary-foreground">
              <Cake className="size-5" />
            </span>
            <span className="text-lg font-extrabold tracking-tight">Dapur Bu Rina</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="text-sm font-medium text-muted-foreground hover:text-foreground">
                {n.label}
              </a>
            ))}
            <WaButton message={generalMsg} label="WhatsApp" className="px-4 py-2 text-sm" />
          </nav>
          <button className="grid size-11 place-items-center rounded-full md:hidden" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <nav className="flex flex-col gap-1 border-t border-border px-4 pb-4 pt-2 md:hidden">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenuOpen(false)} className="rounded-xl px-3 py-3 font-medium hover:bg-muted">
                {n.label}
              </a>
            ))}
            <WaButton message={generalMsg} label="Chat WhatsApp" className="mt-2" />
          </nav>
        )}
      </header>

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-semibold text-accent-foreground">
              <Heart className="size-4 fill-current" /> Kue rumahan, dibuat dengan cinta
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Manisnya momen spesial dari <span className="text-primary">Dapur Bu Rina</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg text-muted-foreground">
              Custom birthday cake, bolu, kue kering, dan hampers. Lihat harga di katalog, tanya Dina AI kapan saja, lalu pesan lewat WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#katalog" className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]">
                Lihat Katalog
              </a>
              <WaButton message={generalMsg} label="Pesan via WhatsApp" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 -rotate-2 rounded-[2.5rem] bg-secondary" aria-hidden="true" />
            <img
              src={hero.url}
              alt="Aneka kue Dapur Bu Rina: birthday cake, bolu, kue kering, dan hampers"
              width={1792}
              height={1008}
              fetchPriority="high"
              className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-soft"
            />
            <div className="absolute -bottom-5 left-5 rounded-2xl bg-card px-4 py-3 shadow-soft">
              <p className="text-xs text-muted-foreground">Birthday cake</p>
              <p className="font-bold">Mulai Rp250.000</p>
            </div>
          </div>
        </section>

        {/* Catalog */}
        <section id="katalog" className="scroll-mt-20 bg-muted py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-xl">
              <p className="font-semibold text-primary">Katalog</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Pilih kue favoritmu</h2>
              <p className="mt-3 text-muted-foreground">Ketersediaan produk dikonfirmasi oleh admin melalui WhatsApp.</p>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <article key={p.id} className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-xs transition-shadow hover:shadow-soft">
                  <button onClick={() => setSelected(p)} className="relative overflow-hidden text-left" aria-label={`Detail ${p.name}`}>
                    <img src={p.image} alt={p.name} loading="lazy" width={1472} height={1104} className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold">{p.badge}</span>
                  </button>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold">{p.name}</h3>
                    <p className="mt-1 text-lg font-extrabold text-primary">{p.price}</p>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{p.description}</p>
                    <p className="mt-3 text-xs font-medium text-secondary-foreground">
                      <span className="rounded-full bg-accent px-2.5 py-1">{p.note}</span>
                    </p>
                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button onClick={() => setSelected(p)} className="rounded-full border border-border px-3 py-2.5 text-sm font-semibold hover:bg-muted">
                        Detail
                      </button>
                      <WaButton message={productMsg(p)} label="Pesan" className="px-3 py-2.5 text-sm" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Info */}
        <section id="info" className="scroll-mt-20 py-16 md:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="font-semibold text-primary">Info Pemesanan</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Cara pesan, bayar & kirim</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-accent p-6">
                <CalendarClock className="size-8 text-primary" />
                <h3 className="mt-4 text-xl font-bold">Pemesanan</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>• Birthday cake pesan minimal H-3</li>
                  <li>• Bolu & kue kering biasanya tersedia setiap hari</li>
                  <li>• Stok dikonfirmasi via WhatsApp</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-muted p-6">
                <Wallet className="size-8 text-primary" />
                <h3 className="mt-4 text-xl font-bold">Pembayaran</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  <li>• DP sebesar 50%</li>
                  <li>• Transfer BCA atau BRI</li>
                  <li>• Pesanan dikonfirmasi setelah DP diterima</li>
                </ul>
              </div>
              <div className="rounded-3xl bg-secondary p-6 text-secondary-foreground">
                <Truck className="size-8" />
                <h3 className="mt-4 text-xl font-bold">Pengiriman</h3>
                <ul className="mt-3 space-y-3 text-sm">
                  <li className="flex gap-2"><Store className="size-4 shrink-0" /> Ambil sendiri di toko</li>
                  <li className="flex gap-2"><Bike className="size-4 shrink-0" /> Instant courier, ongkir ditanggung pembeli</li>
                  <li className="flex gap-2"><Truck className="size-4 shrink-0" /> Kurir toko &lt; 5 km: Rp15.000</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20 bg-muted py-16 md:py-24">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <p className="text-center font-semibold text-primary">FAQ</p>
            <h2 className="mt-2 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">Pertanyaan yang sering ditanya</h2>
            <Accordion type="single" collapsible className="mt-10 space-y-3">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`f${i}`} className="rounded-2xl border-none bg-card px-5">
                  <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <div className="rounded-[2rem] bg-primary px-6 py-12 text-center text-primary-foreground sm:px-12">
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Siap pesan kue untuk momen spesialmu?</h2>
              <p className="mx-auto mt-3 max-w-lg opacity-85">Hubungi admin untuk konfirmasi stok dan pemesanan.</p>
              <WaButton message={generalMsg} label="Chat Admin di WhatsApp" className="mt-7" />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Dapur Bu Rina · Kue rumahan dengan cinta
      </footer>

      <Dialog open={selected !== null} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="overflow-hidden rounded-3xl p-0 sm:max-w-lg">
          {selected && (
            <>
              <img src={selected.image} alt={selected.name} className="aspect-[4/3] w-full object-cover" />
              <div className="p-6 pt-2">
                <DialogHeader className="text-left">
                  <DialogTitle className="text-2xl font-extrabold">{selected.name}</DialogTitle>
                  <DialogDescription>{selected.description}</DialogDescription>
                </DialogHeader>
                <p className="mt-4 text-2xl font-extrabold text-primary">{selected.price}</p>
                <ul className="mt-4 space-y-1.5 text-sm">
                  <li>• {selected.note}</li>
                  <li>• DP 50% via transfer BCA atau BRI</li>
                  <li>• Ketersediaan dikonfirmasi admin via WhatsApp</li>
                </ul>
                <WaButton message={productMsg(selected)} label="Pesan via WhatsApp" className="mt-6 w-full" />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <DinaChat />
    </div>
  );
}
