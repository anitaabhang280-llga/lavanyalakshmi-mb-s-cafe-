import { useEffect, useRef } from 'react';
import { AMBIENCE_FEATURES, AMBIENCE_PHOTOS } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function AmbienceSection() {
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let ticking = false;
    const updateParallax = () => {
      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const centerOffset = rect.top + rect.height * 0.5 - window.innerHeight * 0.5;
        const speed = idx % 2 === 0 ? -0.04 : 0.04;
        const shift = Math.max(-18, Math.min(18, centerOffset * speed));
        card.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="ambience"
      className="scroll-mt-16 py-16 lg:py-24 bg-espresso text-on-espresso overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-lg text-golden-amber uppercase tracking-wider">
              Café Ambience
            </span>
            <h2 className="font-headline text-headline-lg text-on-espresso text-balance">
              Warm Arches, Turquoise Seating &amp; Golden Pendant Glow
            </h2>
            <p className="font-body text-body-lg text-on-espresso/85 text-pretty">
              Designed for unhurried conversations—our interior pairs backlit cream arches and
              walnut wood walls with vibrant teal-blue banquettes, patterned tabletops, and soft
              hanging pendant lights.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              {AMBIENCE_FEATURES.map((feat) => (
                <span
                  key={feat.label}
                  className={
                    feat.accent
                      ? 'px-4 py-2 rounded-full bg-teal-blue text-on-teal-blue font-label text-label-sm font-semibold'
                      : 'px-4 py-2 rounded-full bg-on-espresso/10 text-on-espresso font-label text-label-sm border border-on-espresso/15'
                  }
                >
                  {feat.label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pb-0 sm:pb-6">
            {AMBIENCE_PHOTOS.map((photo, idx) => (
              <div
                key={photo.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
              >
                <div className="photo-sheen group rounded-xl overflow-hidden border border-on-espresso/15 aspect-[3/4] bg-espresso shadow-lg">
                  <CafeImage
                    src={photo.image}
                    alt={photo.alt}
                    fallbackIcon="chair"
                    className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                  />
                </div>
              </div>
            ))}

            <div
              ref={(el) => {
                cardRefs.current[1] = el;
              }}
              className="sm:translate-y-6"
            >
              <div className="rounded-xl border border-on-espresso/15 aspect-[3/4] bg-gradient-to-br from-walnut-brown/85 via-espresso to-espresso p-7 flex flex-col justify-between shadow-lg">
                <div>
                  <span className="font-label text-label-sm uppercase tracking-wider text-golden-amber">
                    Interior Palette
                  </span>
                  <h3 className="font-headline text-headline-md text-on-espresso mt-2">
                    Crafted for Warmth &amp; Comfort
                  </h3>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-full bg-warm-cream border border-on-espresso/20 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-on-espresso">Backlit Cream</p>
                      <p className="font-body text-body-md text-on-espresso/75">
                        Soft glowing wall arches
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-full bg-teal-blue border border-on-espresso/20 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-on-espresso">Turquoise Teal</p>
                      <p className="font-body text-body-md text-on-espresso/75">
                        Plush banquette seating
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-full bg-golden-amber border border-on-espresso/20 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-title text-title-md text-on-espresso">Golden Amber</p>
                      <p className="font-body text-body-md text-on-espresso/75">
                        Warm hanging pendant lights
                      </p>
                    </div>
                  </div>
                </div>

                <p className="font-body text-body-md text-on-espresso/75 border-t border-on-espresso/15 pt-4">
                  Cosy window-side seating for everyday coffee dates and group hangouts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
