import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, Send, X, Sparkles } from "lucide-react";
import { waLink } from "@/lib/business";
import { WhatsAppIcon } from "./WhatsAppIcon";

type Msg = { role: "user" | "assistant"; content: string; wa?: boolean };

const WELCOME =
  "Halo! Aku Dina AI, asisten Dapur Bu Rina. Ada yang ingin kamu tanyakan tentang produk atau pemesanan kami? 😊";

const SUGGESTIONS = [
  "Harga birthday cake mulai dari berapa?",
  "Apakah bisa bayar DP dulu?",
  "Ada stok bolu hari ini?",
];

export function DinaChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([{ role: "assistant", content: WELCOME }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  function send(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setMessages((m) => [...m, { role: "user", content: q }]);
    setInput("");
    setLoading(true);
    // Design preview: the AI connection is added in a later step.
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          content:
            "Maaf, Dina AI sedang belum bisa menjawab saat ini. Silakan hubungi admin kami lewat WhatsApp ya 🙏",
          wa: true,
        },
      ]);
      setLoading(false);
    }, 1200);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label="Dina AI – Asisten Dapur Bu Rina"
          className="fixed inset-x-3 bottom-24 z-50 flex h-[min(70vh,560px)] flex-col overflow-hidden rounded-3xl border border-border bg-card shadow-soft sm:inset-x-auto sm:right-6 sm:w-[380px]"
        >
          <div className="flex items-center gap-3 bg-primary px-4 py-3 text-primary-foreground">
            <div className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground">
              <Sparkles className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">Dina AI</p>
              <p className="truncate text-xs opacity-80">Asisten Dapur Bu Rina</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Tutup chat"
              className="grid size-10 place-items-center rounded-full hover:bg-primary-foreground/15"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-muted px-4 py-4">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-2.5 text-sm text-primary-foreground"
                      : "max-w-[85%] rounded-2xl rounded-bl-md bg-card px-4 py-2.5 text-sm text-card-foreground shadow-xs"
                  }
                >
                  <p className="whitespace-pre-wrap">{m.content}</p>
                  {m.wa && (
                    <a
                      href={waLink("Halo, saya ingin bertanya tentang produk Dapur Bu Rina. Bisa dibantu?")}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-whatsapp px-3 py-1.5 text-xs font-semibold text-whatsapp-foreground"
                    >
                      <WhatsAppIcon className="size-4" /> Chat Admin
                    </a>
                  )}
                </div>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="rounded-full border border-secondary bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            {loading && (
              <div className="flex justify-start" aria-label="Dina AI sedang mengetik">
                <div className="flex gap-1 rounded-2xl rounded-bl-md bg-card px-4 py-3 shadow-xs">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="size-2 animate-bounce rounded-full bg-secondary" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={onSubmit} className="flex gap-2 border-t border-border bg-card p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pertanyaanmu..."
              aria-label="Pesan"
              className="min-w-0 flex-1 rounded-full border border-input bg-background px-4 py-2.5 text-sm outline-hidden focus:border-primary"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label="Kirim"
              className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground disabled:opacity-50"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Tutup Dina AI" : "Tanya Dina AI"}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-primary px-5 py-4 font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-105 sm:right-6"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? "Tutup" : "Tanya Dina AI"}</span>
      </button>
    </>
  );
}
