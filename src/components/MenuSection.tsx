import { type KeyboardEvent, useRef, useState } from 'react';
import { MENU_CATEGORIES } from '../data/cafeData';

export function MenuSection() {
  const [activeTabId, setActiveTabId] = useState(MENU_CATEGORIES[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activeCategory =
    MENU_CATEGORIES.find((category) => category.id === activeTabId) ?? MENU_CATEGORIES[0];

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') nextIndex = (index + 1) % MENU_CATEGORIES.length;
    else if (e.key === 'ArrowLeft')
      nextIndex = (index - 1 + MENU_CATEGORIES.length) % MENU_CATEGORIES.length;
    else if (e.key === 'Home') nextIndex = 0;
    else if (e.key === 'End') nextIndex = MENU_CATEGORIES.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      setActiveTabId(MENU_CATEGORIES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="menu"
      className="scroll-mt-16 py-16 lg:py-24 bg-surface-container-low/50 text-on-surface border-y border-outline-variant/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="reveal-section flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-lg text-cta-orange uppercase tracking-wider">
              Approved Café Menu
            </span>
            <h2 className="font-headline text-headline-lg text-on-surface">
              Freshly Made to Order
            </h2>
          </div>
          <p className="font-body text-body-md text-on-surface-variant max-w-md">
            Switch categories to browse our 8-inch pizzas, burgers, grill sandwiches, momos, cold
            coffees, mastani, and value combos.
          </p>
        </div>

        <div className="reveal-section">
          <div
            role="tablist"
            aria-label="Food and drink menu categories"
            className="flex flex-wrap items-center gap-2 border-b border-outline-variant pb-4 mb-8"
          >
            {MENU_CATEGORIES.map((category, index) => {
              const isSelected = category.id === activeTabId;
              return (
                <button
                  key={category.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  role="tab"
                  id={`tab-${category.id}`}
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={`panel-${category.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveTabId(category.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`px-5 py-2.5 rounded-full font-label text-label-lg transition-colors duration-tab-switch ease-tab-switch whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-walnut-brown ${
                    isSelected
                      ? 'bg-walnut-brown text-on-walnut-brown'
                      : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/60 hover:bg-surface-container'
                  }`}
                >
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          <div
            key={activeCategory.id}
            role="tabpanel"
            id={`panel-${activeCategory.id}`}
            aria-labelledby={`tab-${activeCategory.id}`}
            tabIndex={0}
            className="panel-animate"
          >
            <div className="menu-grid grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCategory.items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg bg-surface-container-lowest border border-outline-variant/60 p-4 flex items-center justify-between gap-4 transition-transform duration-micro-hover hover:-translate-y-0.5 hover:border-walnut-brown"
                >
                  <div>
                    <h3 className="font-marathi text-marathi-title text-on-surface">
                      {item.marathiName}{' '}
                      {item.subtitle && (
                        <span
                          className={`font-body text-body-md ${
                            item.subtitleTone === 'spicy'
                              ? 'text-cta-orange'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {item.subtitle}
                        </span>
                      )}
                    </h3>
                    <p className="font-body text-body-md text-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`font-title text-title-md tabular-nums shrink-0 ${
                      item.priceTone === 'orange' ? 'text-cta-orange' : 'text-walnut-brown'
                    }`}
                  >
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
