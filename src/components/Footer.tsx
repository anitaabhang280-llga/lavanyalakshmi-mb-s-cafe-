import { CAFE_CONTACT } from '../data/cafeData';
import { CafeEmblem } from './CafeEmblem';

export function Footer() {
  return (
    <footer className="bg-espresso text-on-espresso border-t border-on-espresso/10 pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <CafeEmblem size="md" />
          <span className="font-body text-body-md text-on-espresso/85">
            MB&#39;s Cafe Chakan • {CAFE_CONTACT.addressLine1}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href="#menu"
            className="font-label text-label-lg text-on-espresso/80 hover:text-on-espresso transition-colors duration-micro-hover"
          >
            Menu
          </a>
          <a
            href="#ambience"
            className="font-label text-label-lg text-on-espresso/80 hover:text-on-espresso transition-colors duration-micro-hover"
          >
            Ambience
          </a>
          <a
            href="#reserve"
            className="font-label text-label-lg text-on-espresso/80 hover:text-on-espresso transition-colors duration-micro-hover"
          >
            Reserve
          </a>
          <a
            href={CAFE_CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label text-label-lg text-golden-amber hover:underline"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
}
