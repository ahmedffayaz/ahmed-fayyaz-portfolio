import { MessageCircle } from "lucide-react";

export function WhatsAppFloat({ href }: { href: string }) {
  return (
    <a
      aria-label="Chat with me on WhatsApp"
      className="whatsapp-float"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle aria-hidden="true" className="size-6" />
      <span>WhatsApp</span>
    </a>
  );
}
