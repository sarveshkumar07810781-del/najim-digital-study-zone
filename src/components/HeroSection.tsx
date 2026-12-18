import { ArrowDownRight, MessageCircle, ShieldCheck } from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { ASSETS, buildWhatsAppUrl, LIBRARY_CONFIG } from '../config/libraryConfig';

const KEY_FACTS = [
  { value: '24×7', label: 'Open Every Day', detail: 'Day & late-night access' },
  { value: '₹1,000', label: 'Monthly Study Fee', detail: 'AC, Wi-Fi & locker included' },
  { value: '5G Fiber', label: 'Dual High-Speed Wi-Fi', detail: 'Uninterrupted mock tests' },
  { value: 'On-Campus', label: 'Night Stay Hall', detail: 'Separate rest area inside' },
];

export function HeroSection() {
  const heroWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${LIBRARY_CONFIG.libraryName}, I want to book a seat or schedule a 1-day free trial.`
  );

  return (
    <section id="top" className="bg-[#FAF9F6] pt-10 pb-12 lg:pt-14 lg:pb-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {/* Verified Kicker (Clean unboxed typography, zero pills, zero pulsing dots) */}
            <div className="inline-flex items-start gap-2 text-sm font-medium text-[#3A5644] mb-5">
              <ShieldCheck
                className="w-4 h-4 text-[#C28A2B] shrink-0 mt-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span>
                Open 24x7 · Peaceful AC Study + Night Stay Hall Available
              </span>
            </div>

            <h1 className="font-display font-semibold text-[#14243B] text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.12] tracking-[-0.02em] max-w-xl">
              Your Peaceful Space for Focused Self-Study &amp; Exam Success
            </h1>

            <p className="mt-5 text-base sm:text-[17px] leading-[1.65] text-[#435163] max-w-xl">
              Ideal for UPSC, SSC, NEET, JEE, Police &amp; Banking Aspirants —
              High-Speed Fiber Wi-Fi, Dedicated AC Cabins &amp; Separate Overnight
              Stay Hall.
            </p>

            {/* Quiet Campus Context */}
            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#5D6A79]">
              <span className="font-medium text-[#14243B]">
                {LIBRARY_CONFIG.libraryName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{LIBRARY_CONFIG.city}</span>
              <span aria-hidden="true">·</span>
              <span>1-Day Free Trial Seat</span>
            </div>

            {/* Dual Action CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7E4A]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>Book Seat on WhatsApp</span>
              </a>

              <a
                href="#plans"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-[#14243B]/25 bg-white hover:bg-[#F3F1EC] hover:border-[#14243B]/45 text-[#14243B] text-sm sm:text-[15px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14243B]"
              >
                <span>View ₹1,000/Month Plans</span>
                <ArrowDownRight className="w-4 h-4 text-[#A3711D] shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Primary Reading Hall Photograph */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#E0DDD5] bg-[#14243B] min-h-[280px] sm:min-h-[380px] lg:min-h-full">
              <ResilientImage
                src={ASSETS.heroStudyLibrary}
                alt="Peaceful AC self-study reading library with wooden partitioned desks, warm amber desk lamps, and ergonomic chairs"
                fallbackTitle="Dedicated AC Study Cabins"
                priority
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1A2B]/85 via-[#0E1A2B]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-[#FAF9F6] tracking-wide">
                  Dedicated Reading Cabins · Acoustic Silence Zone · Individual Desk Lamps
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Key Facts Strip below the split */}
        <div className="mt-12 lg:mt-14 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E0DDD5] divide-y lg:divide-y-0 lg:divide-x divide-[#E0DDD5]">
          {KEY_FACTS.map((fact, idx) => (
            <div
              key={fact.label}
              className={`py-6 ${
                idx % 2 === 1 ? 'pl-5 sm:pl-8 border-l lg:border-l-0 border-[#E0DDD5]' : 'pr-4 sm:pr-6'
              } ${idx >= 2 ? 'lg:pl-8' : ''} ${idx === 1 ? 'lg:px-8' : ''}`}
            >
              <p className="font-mono tabular-nums text-xl sm:text-2xl font-medium text-[#14243B]">
                {fact.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#14243B]">
                {fact.label}
              </p>
              <p className="mt-0.5 text-xs text-[#5D6A79]">{fact.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
