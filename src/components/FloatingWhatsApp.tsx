import { CAFE_CONTACT } from '../data/cafeData';

export function FloatingWhatsApp() {
  return (
    <a
      href={CAFE_CONTACT.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MB's Cafe on WhatsApp"
      className="whatsapp-pulse fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-teal-blue text-on-teal-blue font-label text-label-lg font-semibold shadow-xl transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-1 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden-amber"
    >
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        chat
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
