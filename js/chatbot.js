/* =========================================================
   chatbot.js — tampilan Dina AI & komunikasi ke backend
   Alur: pelanggan mengetik → dikirim ke /api/chat →
         backend memanggil Gemini → jawaban ditampilkan.
   API key TIDAK ada di sini; hanya ada di server (Vercel).
   Riwayat chat hanya disimpan sementara di memori browser
   (hilang saat halaman dimuat ulang), sesuai PRD.
   ========================================================= */

const WELCOME_MESSAGE =
  "Halo! Aku Dina AI, asisten Dapur Bu Rina. Ada yang ingin kamu tanyakan tentang produk atau pemesanan kami? 😊";

const ERROR_MESSAGE =
  "Maaf, Dina AI sedang tidak dapat digunakan saat ini. Silakan hubungi admin kami lewat WhatsApp ya 🙏";

const SUGGESTIONS = [
  "Harga birthday cake mulai dari berapa?",
  "Apakah bisa bayar DP dulu?",
  "Ada stok bolu hari ini?",
];

const MAX_HISTORY = 10;        // jumlah pesan terakhir yang dikirim sebagai konteks
const REQUEST_TIMEOUT = 25000; // 25 detik

// Elemen-elemen chatbot
const chatToggle = document.getElementById("chatToggle");
const chatPanel = document.getElementById("chatPanel");
const chatClose = document.getElementById("chatClose");
const chatMessages = document.getElementById("chatMessages");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatSend = document.getElementById("chatSend");

// Riwayat percakapan (tanpa pesan sambutan)
let chatHistory = [];
let isLoading = false;

/* ---------- Buka / tutup panel ---------- */
function setChatOpen(open) {
  chatPanel.hidden = !open;
  chatToggle.setAttribute("aria-expanded", String(open));
  chatToggle.setAttribute("aria-label", open ? "Tutup Dina AI" : "Tanya Dina AI");
  chatToggle.querySelector(".chat-toggle__label").textContent = open ? "Tutup" : "Tanya Dina AI";
  if (open) {
    chatInput.focus();
    scrollToBottom();
  }
}

chatToggle.addEventListener("click", function () {
  setChatOpen(chatPanel.hidden);
});
chatClose.addEventListener("click", function () {
  setChatOpen(false);
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
});

/* ---------- Menampilkan pesan ---------- */
function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// role: "user" atau "bot". showWa: tampilkan tombol "Chat Admin"
function addMessage(role, text, showWa) {
  const row = document.createElement("div");
  row.className = "chat-row chat-row--" + role;

  const bubble = document.createElement("div");
  bubble.className = "bubble bubble--" + role;

  const content = document.createElement("p");
  content.textContent = text; // textContent = aman dari kode HTML berbahaya
  bubble.appendChild(content);

  if (showWa) {
    const waButton = document.createElement("a");
    waButton.className = "bubble__wa";
    waButton.href = waLink(CONFIG.GENERAL_MESSAGE);
    waButton.target = "_blank";
    waButton.rel = "noopener";
    waButton.innerHTML = WA_ICON + " Chat Admin";
    bubble.appendChild(waButton);
  }

  row.appendChild(bubble);
  chatMessages.appendChild(row);
  scrollToBottom();
}

function showSuggestions() {
  const wrapper = document.createElement("div");
  wrapper.className = "chat-suggestions";
  wrapper.id = "chatSuggestions";

  SUGGESTIONS.forEach(function (text) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chat-suggestion";
    button.textContent = text;
    button.addEventListener("click", function () {
      sendMessage(text);
    });
    wrapper.appendChild(button);
  });

  chatMessages.appendChild(wrapper);
}

function removeSuggestions() {
  const suggestions = document.getElementById("chatSuggestions");
  if (suggestions) suggestions.remove();
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "chat-row chat-row--bot";
  row.id = "typingIndicator";
  row.setAttribute("aria-label", "Dina AI sedang mengetik");
  row.innerHTML = '<div class="bubble bubble--bot typing"><span></span><span></span><span></span></div>';
  chatMessages.appendChild(row);
  scrollToBottom();
}

function hideTyping() {
  const typing = document.getElementById("typingIndicator");
  if (typing) typing.remove();
}

// Gemini kadang membalas dengan format markdown (**tebal**, * daftar).
// Bersihkan agar tampil rapi sebagai teks biasa.
function cleanReply(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/^\s*[\*\-]\s+/gm, "• ")
    .trim();
}

function setLoading(loading) {
  isLoading = loading;
  chatInput.disabled = loading;
  chatSend.disabled = loading || chatInput.value.trim() === "";
}

/* ---------- Mengirim pertanyaan ke backend ---------- */
async function sendMessage(text) {
  const question = text.trim();
  if (!question || isLoading) return;

  removeSuggestions();
  addMessage("user", question, false);
  chatInput.value = "";
  setLoading(true);
  showTyping();

  // Batalkan permintaan jika terlalu lama
  const controller = new AbortController();
  const timer = setTimeout(function () {
    controller.abort();
  }, REQUEST_TIMEOUT);

  try {
    const response = await fetch(CONFIG.CHAT_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: question,
        history: chatHistory.slice(-MAX_HISTORY),
      }),
      signal: controller.signal,
    });

    const data = await response.json();
    if (!response.ok || !data.reply) {
      throw new Error(data.error || "Jawaban kosong dari server");
    }

    const reply = cleanReply(data.reply);
    // Tampilkan tombol WhatsApp jika Dina mengarahkan ke admin/WhatsApp
    const needsAdmin = /whatsapp|admin/i.test(reply);

    hideTyping();
    addMessage("bot", reply, needsAdmin);

    chatHistory.push({ role: "user", content: question });
    chatHistory.push({ role: "assistant", content: reply });
  } catch (error) {
    console.error("Dina AI error:", error);
    hideTyping();
    addMessage("bot", ERROR_MESSAGE, true);
  } finally {
    clearTimeout(timer);
    setLoading(false);
    chatInput.focus();
  }
}

/* ---------- Form input ---------- */
chatInput.addEventListener("input", function () {
  chatSend.disabled = isLoading || chatInput.value.trim() === "";
});

chatForm.addEventListener("submit", function (event) {
  event.preventDefault();
  sendMessage(chatInput.value);
});

/* ---------- Mulai: pesan sambutan + saran pertanyaan ---------- */
addMessage("bot", WELCOME_MESSAGE, false);
showSuggestions();
