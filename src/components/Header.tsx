import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/cafeData';
import { CafeEmblem } from './CafeEmblem';

interface HeaderProps {
  activeSection: string;
  isScrolled: boolean;
  scrollProgress: number;
}

export function Header({ activeSection, isScrolled, scrollProgress }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-tab-switch ease-tab-switch text-on-espresso backdrop-blur-md border-b border-on-espresso/10 ${
        isScrolled ? 'site-header-scrolled' : 'bg-espresso/85'
      }`}
    >
      <div
        className="scroll-progress-bar"
        aria-hidden="true"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#hero"
          className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden-amber rounded-full pr-2 whitespace-nowrap shrink-0"
        >
          <CafeEmblem size="lg" />
          <div className="flex flex-col">
            <span className="font-headline text-title-md leading-tight text-on-espresso">
              MB&#39;s Cafe
            </span>
            <span className="font-label text-label-sm text-golden-amber leading-none">
              Chakan, Pune
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`nav-link font-label text-label-lg text-on-espresso/90 hover:text-on-espresso transition-colors duration-micro-hover whitespace-nowrap shrink-0 ${
                activeSection === link.id ? 'is-active text-on-espresso' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-cta-orange text-on-cta-orange font-label text-label-lg shadow-sm transition-transform duration-micro-hover ease-micro-hover hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-golden-amber whitespace-nowrap shrink-0"
          >
            <span>Reserve a Table</span>
          </a>

          <button
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu-drawer"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className={`lg:hidden inline-flex flex-col items-center justify-center w-11 h-11 rounded-full bg-on-espresso/10 text-on-espresso gap-1.5 transition-colors duration-micro-hover hover:bg-on-espresso/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-golden-amber ${
              mobileMenuOpen ? 'menu-open' : ''
            }`}
          >
            <span className="hamburger-line hamburger-line-1 w-5 h-0.5 bg-current rounded-full" />
            <span className="hamburger-line hamburger-line-2 w-5 h-0.5 bg-current rounded-full" />
            <span className="hamburger-line hamburger-line-3 w-5 h-0.5 bg-current rounded-full" />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="mobile-drawer-open lg:hidden bg-espresso border-t border-on-espresso/10 px-6 py-5"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-espresso py-1 hover:text-golden-amber transition-colors"
              >
                {link.mobileLabel}
              </a>
            ))}
            <a
              href="#reserve"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-cta-orange text-on-cta-orange font-label text-label-lg"
            >
              Reserve a Table
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
