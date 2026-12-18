import { Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BrandMark } from './BrandMark';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  LIBRARY_CONFIG,
} from '../config/libraryConfig';

const FOOTER_LINKS = [
  { label: 'Amenities', href: '#amenities' },
  { label: 'Monthly Plans', href: '#plans' },
  { label: 'Night Stay Hall', href: '#night-stay' },
  { label: 'Student Reviews', href: '#reviews' },
  { label: 'Book Free Trial', href: '#reserve' },
];

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${LIBRARY_CONFIG.libraryName}, I would like directions and seat availability information.`
  );
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0E1A2B] text-[#FAF9F6] pt-14 pb-10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#FAF9F6]/12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="w-10 h-10 shrink-0" inverted />
              <div>
                <p className="font-display font-semibold text-base tracking-[0.03em] text-[#FAF9F6]">
                  {LIBRARY_CONFIG.navbarBrand}
                </p>
                <p className="text-xs text-[#C7D1DE] mt-0.5">
                  {LIBRARY_CONFIG.libraryName}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#B8C4D4] max-w-sm">
              Calm, disciplined 24×7 AC self-study reading library and separate
              overnight resting hall dedicated to UPSC, SSC, NEET, JEE, Police,
              and Banking aspirants.
            </p>

            {/* Clickable Call / WhatsApp Buttons */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>WhatsApp Desk</span>
              </a>
              <a
                href={buildPhoneUrl()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#FAF9F6]/25 hover:bg-white/10 text-[#FAF9F6] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D8A444] shrink-0" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-sans font-semibold text-sm text-[#FAF9F6] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8C4D4]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#D8A444] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & 24x7 Timings */}
          <div className="md:col-span-4 space-y-5">
            <div>
              <h3 className="font-sans font-semibold text-sm text-[#FAF9F6] mb-2.5">
                Campus Address
              </h3>
              <div className="flex items-start gap-2.5 text-sm text-[#B8C4D4] leading-relaxed">
                <MapPin className="w-4 h-4 text-[#D8A444] shrink-0 mt-1" />
                <address className="not-italic">
                  {LIBRARY_CONFIG.addressLine1}
                  <br />
                  {LIBRARY_CONFIG.addressLine2}
                </address>
              </div>
            </div>

            <div>
              <h3 className="font-sans font-semibold text-sm text-[#FAF9F6] mb-2">
                Timings &amp; Contact
              </h3>
              <div className="space-y-1.5 text-sm text-[#B8C4D4]">
                <p className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D8A444] shrink-0" />
                  <span>{LIBRARY_CONFIG.timings}</span>
                </p>
                <p className="font-mono text-xs text-[#C7D1DE] pl-6.5">
                  {LIBRARY_CONFIG.displayPhone}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9AA8B8]">
          <p>
            © {currentYear} {LIBRARY_CONFIG.libraryName}. All rights reserved.
          </p>
          <p>{LIBRARY_CONFIG.city} · Self-Study Library &amp; Night Stay Hall</p>
        </div>
      </div>
    </footer>
  );
}
