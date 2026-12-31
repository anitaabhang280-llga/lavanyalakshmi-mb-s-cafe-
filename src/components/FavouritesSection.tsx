import { POPULAR_FAVOURITES } from '../data/cafeData';
import { CafeImage } from './CafeImage';

export function FavouritesSection() {
  return (
    <section id="favourites" className="scroll-mt-16 py-16 lg:py-24 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section flex flex-col gap-2 mb-10">
          <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
            Popular Favourites
          </span>
          <h2 className="font-headline text-headline-lg text-on-surface">
            Straight From Our Kitchen
          </h2>
        </div>

        <div className="reveal-stagger grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {POPULAR_FAVOURITES.map((item) => (
            <article
              key={item.id}
              className="group rounded-xl bg-surface-container-lowest border border-outline-variant/60 overflow-hidden shadow-sm transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-1 flex flex-col"
            >
              <div className="photo-sheen overflow-hidden aspect-[4/3] bg-surface-container">
                <CafeImage
                  src={item.image}
                  alt={item.alt}
                  fallbackIcon="local_pizza"
                  className="w-full h-full object-cover transition-transform duration-image-zoom ease-image-zoom group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col gap-2 flex-1">
                <header className="flex items-baseline justify-between gap-3">
                  <h3 className="font-headline text-title-lg text-on-surface">{item.title}</h3>
                  <span className="font-title text-title-md text-walnut-brown tabular-nums shrink-0">
                    {item.price}
                  </span>
                </header>
                <p className="font-body text-body-md text-on-surface-variant">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
