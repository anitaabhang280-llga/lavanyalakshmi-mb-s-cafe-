import { ABOUT_HIGHLIGHTS, CAFE_CONTACT } from '../data/cafeData';

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 py-16 lg:py-24 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="relative rounded-xl overflow-hidden shadow-md border border-outline-variant/60 aspect-[3/4] bg-gradient-to-b from-espresso via-walnut-brown to-espresso text-on-espresso p-8 flex flex-col items-center justify-between text-center">
              <div
                aria-hidden="true"
                className="w-full h-full absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(213,163,76,0.22),transparent_58%)] pointer-events-none"
              />
              <span className="relative z-10 font-label text-label-sm uppercase tracking-widest text-golden-amber">
                Manik Chowk • Chakan
              </span>

              <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-[260px] aspect-[3/4] rounded-t-full border-2 border-golden-amber/70 bg-espresso/60 px-6 pt-12 pb-8 shadow-inner">
                <div className="w-20 h-20 rounded-full bg-surface-container-lowest border-2 border-walnut-brown flex flex-col items-center justify-center shadow-lg mb-5">
                  <span className="font-headline font-bold text-cafe-orange leading-none text-2xl tracking-tight">
                    MB&#39;s
                  </span>
                  <span className="font-marathi text-espresso leading-none text-xs font-semibold mt-0.5">
                    — कॅफे —
                  </span>
                </div>
                <p className="font-headline text-headline-md text-on-espresso leading-tight">
                  MB&#39;s Cafe
                </p>
                <p className="font-marathi text-body-md text-golden-amber mt-1">
                  चाकण मधील आवडतं कॅफे
                </p>
                <div className="w-12 h-px bg-golden-amber/50 my-4" aria-hidden="true" />
                <p className="font-body text-body-md text-on-espresso/80">
                  {CAFE_CONTACT.addressLine1}
                </p>
              </div>

              <p className="relative z-10 font-label text-label-sm text-on-espresso/75 tabular-nums">
                {CAFE_CONTACT.phoneDisplay}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
              Our Story • आमची ओळख
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface text-balance">
              A Contemporary Neighbourhood Café in the Heart of Chakan
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              Located at Aditya Vardhan, Manik Chowk, MB&#39;s Cafe brings together rich
              espresso-toned warmth, playful turquoise seating, and a menu made for sharing.
              Whether it&#39;s a thick cold coffee after college, an 8-inch cheesy paneer pizza
              with friends, or a surprise birthday dinner, every table is set for memorable
              moments.
            </p>
            <p className="font-marathi text-marathi-body text-walnut-brown bg-surface-container-low/70 border border-outline-variant/60 rounded-lg px-5 py-3.5">
              “MB&#39;s मध्ये आलात आणि पिझ्झा नाही खाल्लात तर कसं चालेल..??” — चाकण मधील सर्वात
              जास्त चीज़ी पिझ्झा आणि स्पेशल कोल्ड कॉफी.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 reveal-stagger">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className={`rounded-lg bg-surface-container-lowest border border-outline-variant/60 p-4 ${
                    item.spanClass ?? ''
                  }`}
                >
                  <p className="font-headline text-title-lg text-walnut-brown">{item.title}</p>
                  <p className="font-body text-body-md text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
