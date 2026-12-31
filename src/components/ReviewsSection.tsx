import { type TouchEvent, useRef, useState } from 'react';
import { REVIEWS } from '../data/cafeData';

export function ReviewsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [highlightTick, setHighlightTick] = useState(0);
  const touchStartX = useRef(0);

  const selectReview = (idx: number) => {
    setActiveIdx((idx + REVIEWS.length) % REVIEWS.length);
    setHighlightTick((prev) => prev + 1);
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0].screenX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    const delta = e.changedTouches[0].screenX - touchStartX.current;
    if (Math.abs(delta) > 40) {
      selectReview(delta < 0 ? activeIdx + 1 : activeIdx - 1);
    }
  };

  return (
    <section id="reviews" className="scroll-mt-16 py-16 lg:py-24 bg-surface text-on-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
              Guest Highlights
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Shared by Our Guests on Google Maps
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Previous guest highlight"
              onClick={() => selectReview(activeIdx - 1)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface transition-transform duration-micro-hover hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-walnut-brown"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <button
              type="button"
              aria-label="Next guest highlight"
              onClick={() => selectReview(activeIdx + 1)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface transition-transform duration-micro-hover hover:-translate-y-0.5 active:scale-95 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-walnut-brown"
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </div>

        <div
          id="reviews-track"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="reveal-section grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {REVIEWS.map((review, idx) => {
            const isActive = idx === activeIdx;
            return (
              <article
                key={`${review.id}-${isActive ? highlightTick : 0}`}
                onClick={() => selectReview(idx)}
                className={`review-card rounded-xl bg-surface-container-lowest border border-outline-variant/60 p-6 flex flex-col justify-between gap-4 shadow-sm transition-transform duration-micro-hover hover:-translate-y-1 cursor-pointer ${
                  isActive && highlightTick > 0 ? 'ring-2 ring-walnut-brown is-highlighted' : ''
                }`}
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-golden-amber" aria-label="5 star guest highlight">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <span
                        key={starIdx}
                        className="material-symbols-outlined text-title-md"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                        aria-hidden="true"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="font-body text-body-md text-on-surface-variant">{review.text}</p>
                </div>
                <footer className="pt-3 border-t border-outline-variant/40 flex items-center justify-between gap-2">
                  <span className="font-headline text-title-md text-on-surface">
                    {review.author}
                  </span>
                  <span className="font-label text-label-sm text-on-surface-variant text-right">
                    {review.category}
                  </span>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
