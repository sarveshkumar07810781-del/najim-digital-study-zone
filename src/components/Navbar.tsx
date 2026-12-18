import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { buildWhatsAppUrl, LIBRARY_CONFIG } from '../config/libraryConfig';

const NAV_LINKS = [
  { label: 'Amenities', href: '#amenities' },
  { label: 'Plans', href: '#plans' },
  { label: 'Night Stay', href: '#night-stay' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Reserve', href: '#reserve' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${LIBRARY_CONFIG.libraryName}, I would like to book a study seat and check available shifts.`
  );

  return (
    <header className="sticky top-0 z-50 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E0DDD5]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark + Emblem */}
        <a
          href="#top"
          className="flex items-center gap-2.5 shrink-0 min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14243B] rounded-lg"
          aria-label={LIBRARY_CONFIG.navbarBrand}
        >
          <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />
          <span className="font-display font-semibold text-[13px] sm:text-[15px] tracking-[0.04em] text-[#14243B] whitespace-nowrap shrink-0">
            {LIBRARY_CONFIG.navbarBrand}
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#3B4B5F]"
          aria-label="Primary Navigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 hover:text-[#14243B] transition-colors py-1 border-b border-transparent hover:border-[#C28A2B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14243B] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary WhatsApp CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7E4A]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Book Your Seat</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E0DDD5] text-[#14243B] hover:bg-[#F3F1EC] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14243B]"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-[#FAF9F6] border-b border-[#E0DDD5] px-4 pt-3 pb-5">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-base font-medium text-[#14243B] rounded-lg hover:bg-[#F3F1EC] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
            <span>Book Your Seat</span>
          </a>
        </div>
      )}
    </header>
  );
}
