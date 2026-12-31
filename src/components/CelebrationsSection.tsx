export function CelebrationsSection() {
  return (
    <section id="celebrations" className="scroll-mt-16 py-16 lg:py-24 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="relative rounded-xl overflow-hidden border border-outline-variant/60 aspect-[3/4] bg-gradient-to-b from-espresso via-espresso/95 to-walnut-brown text-on-espresso p-7 flex flex-col justify-between shadow-sm">
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(213,163,76,0.28),transparent_60%)] pointer-events-none"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="font-label text-label-sm uppercase tracking-wider text-golden-amber">
                  Birthday Corner
                </span>
                <span
                  className="material-symbols-outlined text-golden-amber text-2xl"
                  aria-hidden="true"
                >
                  celebration
                </span>
              </div>
              <div className="relative z-10 flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-espresso leading-tight">
                  Fairy Lights &amp; Custom Balloon Arches
                </h3>
                <p className="font-body text-body-md text-on-espresso/80">
                  Dedicated decorated seating for surprise birthdays, anniversaries, and intimate
                  toasts.
                </p>
              </div>
              <div className="relative z-10 border-t border-on-espresso/15 pt-4 flex items-center justify-between text-label-sm font-label text-golden-amber">
                <span>Custom Setup</span>
                <span className="tabular-nums">Up to 30 Guests</span>
              </div>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-outline-variant/60 aspect-[3/4] bg-gradient-to-b from-surface-container-low via-surface-container-lowest to-surface-container-low text-on-surface p-7 flex flex-col justify-between shadow-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase tracking-wider text-cta-orange">
                  Evening Feasts
                </span>
                <span
                  className="material-symbols-outlined text-cta-orange text-2xl"
                  aria-hidden="true"
                >
                  groups
                </span>
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="font-headline text-headline-md text-on-surface leading-tight">
                  Group Platters Made to Share
                </h3>
                <ul className="font-body text-body-md text-on-surface-variant flex flex-col gap-2 mt-1">
                  <li className="flex items-baseline justify-between border-b border-outline-variant/50 pb-1.5">
                    <span>8&#34; Cheesy Pizzas</span>
                    <span className="tabular-nums font-title text-walnut-brown">₹130–₹250</span>
                  </li>
                  <li className="flex items-baseline justify-between border-b border-outline-variant/50 pb-1.5">
                    <span>Crispy Momos &amp; Fries</span>
                    <span className="tabular-nums font-title text-walnut-brown">₹90–₹140</span>
                  </li>
                  <li className="flex items-baseline justify-between border-b border-outline-variant/50 pb-1.5">
                    <span>Combo Offers</span>
                    <span className="tabular-nums font-title text-cta-orange">From ₹309</span>
                  </li>
                </ul>
              </div>
              <div className="border-t border-outline-variant/60 pt-4 flex items-center justify-between text-label-sm font-label text-walnut-brown">
                <span>Freshly Prepared</span>
                <span>Manik Chowk</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
              Celebrations &amp; Gatherings
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              Birthdays, Reunions &amp; Evening Feasts
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Celebrate with warm fairy-light backdrops, custom balloon arches, and group tables
              loaded with crispy momos, fries bowls, grill sandwiches, and cheesy pizzas.
            </p>
            <article className="rounded-xl bg-surface-container-lowest border border-outline-variant/60 p-6 flex flex-col gap-3 shadow-sm">
              <h3 className="font-headline text-title-lg text-on-surface">Host Your Celebration</h3>
              <p className="font-body text-body-md text-on-surface-variant">
                Let us know your guest count and preferred date to reserve a decorated corner.
              </p>
              <footer className="pt-1">
                <a
                  href="#reserve"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-cta-orange hover:underline"
                >
                  <span>Request a Celebration Table</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>
              </footer>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
