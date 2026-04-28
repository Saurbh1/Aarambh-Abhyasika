import { MessageCircle } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/917020667423?text=" +
  encodeURIComponent("Hello, I want inquiry about आरंभ अभ्यासिका study library.");

export const WhatsAppFloat = () => (
  <a
    href={WHATSAPP_URL}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat on WhatsApp"
    className="fixed bottom-6 right-6 z-50 group"
  >
    <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    <span className="relative flex items-center gap-2 bg-[#25D366] text-white pl-3 pr-4 py-3 rounded-full shadow-2xl hover:scale-105 transition-all duration-300">
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline text-sm font-medium">Chat with us</span>
    </span>
  </a>
);
