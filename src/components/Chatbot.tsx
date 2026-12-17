import { FormEvent, useEffect, useRef, useState } from "react";
import { business } from "../data/businessData";
import { checkChatbotHealth, ChatbotApiError, sendChatMessage, type ChatHistoryItem, type ChatStatus } from "../services/chatbotApi";
import Icon from "./Icon";
import { imageUrls } from "../data/imageUrls";

type DisplayMessage = ChatHistoryItem & { id: number; status?: ChatStatus };

const quickQuestions = [
  "Apa saja layanan yang tersedia?",
  "Di mana lokasi bengkel?",
  "Berapa biaya servis mobil?",
  "Apakah bisa langsung datang?",
  "Apakah tersedia garansi servis?",
];

const welcome: DisplayMessage = {
  id: 1,
  role: "assistant",
  content: "Halo, saya Trust Auto Assistant. Saya dapat membantu menjawab informasi layanan, lokasi, prosedur, dan garansi bengkel. Ada yang bisa saya bantu?",
};

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [online, setOnline] = useState<boolean | null>(null);
  const [messages, setMessages] = useState<DisplayMessage[]>([welcome]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ message: string; retryable: boolean } | null>(null);
  const [failedText, setFailedText] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    checkChatbotHealth().then(() => setOnline(true)).catch(() => setOnline(false));
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // `base` adalah percakapan sebelum pesan yang sedang dikirim; welcome message tidak dikirim sebagai history.
  async function requestReply(text: string, base: DisplayMessage[]) {
    const history = base.filter((message) => message.id !== welcome.id).map(({ role, content }) => ({ role, content }));
    setError(null);
    setFailedText("");
    setLoading(true);
    try {
      const result = await sendChatMessage(text, history);
      setMessages((current) => [...current, { id: Date.now() + 1, role: "assistant", content: result.reply, status: result.status }]);
      setOnline(true);
    } catch (requestError) {
      const known = requestError instanceof ChatbotApiError ? requestError : null;
      if (known?.kind !== "validation") setOnline(false);
      setError({ message: known?.message ?? "Chatbot tidak dapat diakses saat ini.", retryable: known?.retryable ?? true });
      setFailedText(known?.retryable === false ? "" : text);
    } finally {
      setLoading(false);
    }
  }

  async function submitMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;
    const base = messages;
    setMessages((current) => [...current, { id: Date.now(), role: "user", content: clean }]);
    setInput("");
    await requestReply(clean, base);
  }

  function retryLast() {
    if (!failedText || loading) return;
    // Pesan pengguna yang gagal sudah tampil di layar, jadi tidak ditambahkan lagi.
    void requestReply(failedText, messages.slice(0, -1));
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void submitMessage(input);
  }

  return (
    <div className="fixed bottom-5 right-4 z-[70] sm:bottom-6 sm:right-6">
      {open && (
        <section className="mb-3 flex h-[min(620px,calc(100vh-110px))] w-[min(390px,calc(100vw-32px))] flex-col overflow-hidden rounded-[22px] border border-black/10 bg-white shadow-[0_24px_80px_rgba(0,0,0,.28)]" aria-label="Trust Auto Assistant">
          <header className="flex items-center justify-between bg-[#151517] p-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-white">
                <img
                  src={imageUrls.chatbotLogo}
                  alt="Trust AI"
                  className="h-full w-full object-contain"
                />
              </span>
              <div><h2 className="font-heading text-sm font-bold">Trust Auto Assistant</h2><p className={`mt-0.5 text-[10px] ${online ? "text-green-400" : online === false ? "text-red-300" : "text-white/50"}`}>{online ? "● Terhubung" : online === false ? "● Koneksi terganggu" : "● Memeriksa koneksi..."}</p></div>
            </div>
            <button onClick={() => setOpen(false)} className="grid size-8 place-items-center rounded-lg bg-white/5 text-white/70" aria-label="Tutup chatbot"><Icon name="close" size={18} /></button>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#F7F7F7] p-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-5 ${message.role === "user" ? "rounded-br-sm bg-[#FF6B35] text-white" : "rounded-bl-sm border border-black/5 bg-white text-[#444]"}`}>
                  <p className="whitespace-pre-line">{message.content}</p>
                  {message.status === "needs_human" && (
                    <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FF6B35] px-3 py-1.5 text-[10px] font-semibold text-white">
                      <Icon name="whatsapp" size={14} /> Hubungi admin via WhatsApp
                    </a>
                  )}
                </div>
              </div>
            ))}
            {loading && <div className="flex items-center gap-2 text-[11px] text-[#777]"><span className="typing-dots"><i /><i /><i /></span> Sedang memproses...</div>}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-[11px] leading-5 text-red-700" role="alert">
                {error.message}{" "}
                {error.retryable ? (
                  <>
                    <button onClick={retryLast} className="font-semibold underline">Coba lagi</button> atau{" "}
                  </>
                ) : (
                  "Ubah pertanyaan Anda, atau "
                )}
                <a href={business.whatsappUrl} target="_blank" rel="noreferrer" className="font-semibold underline">hubungi WhatsApp bengkel</a>.
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex gap-2 overflow-x-auto border-t border-black/5 bg-white px-3 py-2">
            {quickQuestions.map((question) => <button key={question} onClick={() => void submitMessage(question)} disabled={loading} className="shrink-0 rounded-full border border-[#FF6B35]/30 bg-[#FFF4EF] px-3 py-1.5 text-[10px] font-medium text-[#D84E1A] disabled:opacity-50">{question}</button>)}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-black/5 bg-white p-3">
            <input value={input} onChange={(event) => setInput(event.target.value)} maxLength={1500} placeholder="Tulis pertanyaan Anda..." className="min-w-0 flex-1 rounded-xl border border-black/10 bg-[#F7F7F7] px-3 text-xs outline-none focus:border-[#FF6B35]" />
            <button type="submit" disabled={!input.trim() || loading} className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#FF6B35] text-white transition hover:bg-[#E85D2A] disabled:opacity-40" aria-label="Kirim pesan"><Icon name="send" size={17} /></button>
          </form>
        </section>
      )}
      <button onClick={() => setOpen(!open)} className="ml-auto flex items-center gap-3 rounded-full bg-[#FF6B35] p-3 pr-5 text-white shadow-[0_14px_35px_rgba(255,107,53,.4)] transition hover:-translate-y-1 hover:bg-[#E85D2A]" aria-expanded={open}>
        <span className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-white">
          {open ? (
            <Icon name="close" />
          ) : (
            <img
              src={imageUrls.chatbotLogo}
              alt="Trust AI"
              className="h-full w-full object-contain p-1"
            />
          )}
          <i className={`absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white ${online ? "bg-green-400" : "bg-white/50"}`} />
        </span>
        <span className="text-left"><strong className="block font-heading text-xs">Tanya Trust AI</strong><small className="text-[9px] text-white/75">Customer service</small></span>
      </button>
    </div>
  );
}
