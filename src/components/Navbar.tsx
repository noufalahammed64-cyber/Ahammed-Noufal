import {Menu, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {BrandLogo} from './BrandLogo';

const NAV_LINKS = [
  {label: 'Story', href: '#story'},
  {label: 'Signatures', href: '#signatures'},
  {label: 'Menu', href: '#menu'},
  {label: 'Dining', href: '#dining'},
  {label: 'Location', href: '#location'},
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#10251F]/95 backdrop-blur-md border-b border-[#C6A46B]/20'
            : 'bg-gradient-to-b from-[#151614]/85 via-[#151614]/45 to-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:h-20 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B] whitespace-nowrap shrink-0"
            aria-label="LAYALI Home"
          >
            <BrandLogo size="md" />
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium tracking-wide text-[#F5F0E6]/85"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#C6A46B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#reservations"
              className="hidden sm:inline-flex items-center justify-center border border-[#C6A46B] bg-[#C6A46B]/10 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E6] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#C6A46B] hover:text-[#151614] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
            >
              Reserve Table
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center border border-[#C6A46B]/30 text-[#F5F0E6] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-[#C6A46B]/20 bg-[#10251F] px-6 py-5 md:hidden"
          >
            <div className="flex flex-col space-y-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-1.5 text-base font-medium tracking-wide text-[#F5F0E6] hover:text-[#C6A46B]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#reservations"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex min-h-[44px] items-center justify-center bg-[#C6A46B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614]"
              >
                Reserve Your Table
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Mobile Fixed Quick-Access Bottom Bar (compact height <= 56px, well within 15% mobile cap) */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center border-t border-[#C6A46B]/25 bg-[#10251F]/95 backdrop-blur-md md:hidden">
        <a
          href="#menu"
          className="flex h-full flex-1 items-center justify-center border-r border-[#C6A46B]/20 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F0E6] active:bg-[#16322A]"
        >
          Digital Menu
        </a>
        <a
          href="#reservations"
          className="flex h-full flex-1 items-center justify-center bg-[#C6A46B] text-xs font-semibold uppercase tracking-[0.16em] text-[#151614] active:bg-[#B89457]"
        >
          Reserve Table
        </a>
      </div>
    </>
  );
}
