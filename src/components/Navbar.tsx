import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const NAV_LINKS = [
  { href: '#hikayemiz', label: 'Hikayemiz' },
  { href: '#qr-menu', label: 'QR Menü' },
  { href: '#vip-salon', label: 'Mekân & VIP' },
  { href: '#galeri', label: 'Galeri' },
  { href: '#iletisim', label: 'İletişim' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const updateProgress = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);
      setIsScrolled(scrollTop > 16);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#0B2239]/10 bg-[#F8FAFC]/95 backdrop-blur-md transition-shadow duration-200 ${
        isScrolled ? 'shadow-sm shadow-[#0B2239]/5' : ''
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark (single-line wordmark with circular restaurant logo) */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] rounded-full pr-1"
        >
          <img
            src={RESTAURANT_INFO.logo}
            alt="İşliyen Balık Evi logosu"
            className="h-10 w-10 rounded-full object-cover ring-1 ring-[#0B2239]/15"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-lg font-semibold tracking-tight text-[#0B2239] sm:text-xl">
            {RESTAURANT_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Ana navigasyon"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#0B2239]/75 underline-offset-8 transition-colors hover:text-[#0B2239] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary CTA button + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#rezervasyon"
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0B2239] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#133252] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E0983A] focus-visible:ring-offset-2"
          >
            Rezervasyon Yap
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#0B2239]/15 text-[#0B2239] transition-colors hover:bg-[#0B2239]/5 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mavi dolan kaydırma çubuğu (scroll progress bar) */}
      <div
        aria-hidden="true"
        className="relative h-[3px] w-full overflow-hidden bg-[#0B2239]/8"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#0B2239] via-[#0E7488] to-[#22A3C4] transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0B2239]/10 bg-[#F8FAFC] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobil navigasyon">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#0B2239] transition-colors hover:bg-[#0B2239]/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rezervasyon"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0B2239] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#133252]"
            >
              Rezervasyon Yap
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
