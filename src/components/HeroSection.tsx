import { CAFE_IMAGES } from '../data/cafeData';
import { CafeEmblem } from './CafeEmblem';
import { CafeImage } from './CafeImage';

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-espresso text-on-espresso"
    >
      <div className="absolute inset-0 overflow-hidden">
        <CafeImage
          src={CAFE_IMAGES.ambienceArches}
          alt="MB's Cafe Chakan warm backlit arches and turquoise banquette seating"
          loading="eager"
          fallbackIcon="storefront"
          className="hero-bg-anim w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/90 to-espresso/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/30 to-espresso/60" />
      </div>

      <div
        aria-hidden="true"
        className="hero-orb-float pointer-events-none absolute -right-24 top-1/4 w-96 h-96 rounded-full bg-golden-amber/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-orb-float-reverse pointer-events-none absolute -left-24 bottom-10 w-80 h-80 rounded-full bg-cafe-orange/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
        <div className="max-w-2xl flex flex-col gap-6">
          <div className="hero-logo-anim inline-flex items-center gap-3 self-start px-4 py-2 rounded-full bg-espresso/90 border border-on-espresso/20 backdrop-blur-sm">
            <CafeEmblem size="sm" />
            <span className="font-marathi text-label-lg text-golden-amber">
              चाकण मधील आवडतं कॅफे • Manik Chowk
            </span>
          </div>

          <h1 className="hero-title-anim font-display text-display-lg-mobile md:text-display-lg text-on-espresso text-balance">
            Warm Hospitality, Cheesy Pizzas &amp; Signature Cold Coffee.
          </h1>

          <p className="hero-sub-anim font-body text-body-lg text-on-espresso max-w-prose text-pretty">
            Step into illuminated warm arches, turquoise seating, and freshly baked flavours at
            MB&#39;s Cafe Chakan—crafted for everyday hangouts, family dinners, and birthday
            celebrations.
          </p>

          <div className="hero-cta-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-cta-orange text-on-cta-orange font-label text-label-lg shadow-lg transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden-amber whitespace-nowrap shrink-0"
            >
              <span>Explore Our Menu</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restaurant_menu
              </span>
            </a>

            <a
              href="#reserve"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-on-espresso/10 text-on-espresso border border-on-espresso/25 font-label text-label-lg backdrop-blur-sm transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-0.5 hover:bg-on-espresso/20 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden-amber whitespace-nowrap shrink-0"
            >
              <span
                className="material-symbols-outlined text-title-lg text-golden-amber"
                aria-hidden="true"
              >
                event_seat
              </span>
              <span>Reserve a Table</span>
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to Our Story"
        className="scroll-cue hidden sm:inline-flex items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 rounded-full text-on-espresso/80 hover:text-golden-amber font-label text-label-sm transition-colors"
      >
        <span>Scroll to explore</span>
        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
          keyboard_arrow_down
        </span>
      </a>
    </section>
  );
}
