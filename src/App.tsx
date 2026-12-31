import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AmbienceSection } from './components/AmbienceSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { FavouritesSection } from './components/FavouritesSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { ReservationSection } from './components/ReservationSection';
import { ReviewsSection } from './components/ReviewsSection';
import { NAV_LINKS } from './data/cafeData';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

      setScrollProgress(progress);
      setIsScrolled(scrollY > 40);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealNodes = document.querySelectorAll('.reveal-section, .reveal-stagger');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealNodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' },
    );

    revealNodes.forEach((el) => revealObserver.observe(el));

    return () => revealObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null,
    );

    if (sections.length === 0) return;

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0, rootMargin: '-25% 0px -55% 0px' },
    );

    sections.forEach((sec) => navObserver.observe(sec));

    return () => navObserver.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-surface text-on-surface overflow-x-hidden">
      <Header
        activeSection={activeSection}
        isScrolled={isScrolled}
        scrollProgress={scrollProgress}
      />

      <main className="min-h-screen">
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <FavouritesSection />
        <AmbienceSection />
        <CelebrationsSection />
        <ReviewsSection />
        <ReservationSection />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
