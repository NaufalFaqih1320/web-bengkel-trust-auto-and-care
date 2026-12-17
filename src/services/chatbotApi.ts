// Base URL dibaca dari environment variable (lihat .env.example); fallback ke deployment backend resmi.
const envBaseUrl = import.meta.env.VITE_API_BASE_URL as string | undefined;
export const CHATBOT_API_BASE_URL = (envBaseUrl?.trim() || "https://trust-auto-chatbot.vercel.app").replace(/\/+$/, "");

export type ChatHistoryItem = {
  role: "user" | "assistant";
  content: string;
};

export type ChatStatus = "answered" | "out_of_scope" | "needs_human" | "unclear";

export type ChatResponse = {
  reply: string;
  status: ChatStatus;
  source_ids?: string[];
};

export type ChatbotErrorKind = "validation" | "server" | "network";

/** Error dengan klasifikasi agar UI bisa menentukan pesan dan apakah tombol "Coba lagi" relevan. */
export class ChatbotApiError extends Error {
  kind: ChatbotErrorKind;
  retryable: boolean;

  constructor(kind: ChatbotErrorKind, message: string) {
    super(message);
    this.kind = kind;
    this.retryable = kind !== "validation";
  }
}

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${CHATBOT_API_BASE_URL}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...options?.headers },
    });
  } catch {
    // Gagal jaringan atau diblokir CORS (origin website belum terdaftar di FRONTEND_ORIGINS backend).
    throw new ChatbotApiError("network", "Tidak dapat terhubung ke server chatbot.");
  }

  if (!response.ok) {
    if (response.status === 422) {
      throw new ChatbotApiError("validation", "Pertanyaan tidak valid. Pastikan tidak kosong dan maksimal 1.500 karakter.");
    }
    if (response.status === 502) {
      throw new ChatbotApiError("server", "Chatbot sedang mengalami gangguan sementara.");
    }
    throw new ChatbotApiError("server", `Layanan chatbot merespons dengan status ${response.status}.`);
  }
  return response.json() as Promise<T>;
}

export async function checkChatbotHealth() {
  return request<{ status: string; service?: string }>("/health");
}

export async function sendChatMessage(message: string, history: ChatHistoryItem[] = []) {
  return request<ChatResponse>("/chat", {
    method: "POST",
    // history hanya berisi pesan sebelumnya (maks. 10); pesan terbaru dikirim lewat `message`.
    body: JSON.stringify({ message, history: history.slice(-10) }),
  });
}
