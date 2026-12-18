import { useState } from 'react';
import { ArrowRight, Check, MessageCircle, MoonStar } from 'lucide-react';
import {
  buildWhatsAppUrl,
  LIBRARY_CONFIG,
  PLAN_CHOICES,
  PlanChoiceValue,
  SHIFT_OPTIONS,
  StudyShift,
} from '../config/libraryConfig';

interface PlansSectionProps {
  onSelectPlanForBooking: (plan: PlanChoiceValue, shift?: StudyShift) => void;
}

const MONTHLY_FEATURES = [
  'Flexible Morning, Evening, or Full-Day shift access',
  'Dual 5G high-speed fiber Wi-Fi included',
  'Fully AC reading hall & uninterrupted power backup',
  'Personal locker & individual desk lamp included',
  'RO drinking water, newspapers & clean washrooms',
];

const COMBO_FEATURES = [
  'Unrestricted 24×7 AC reading cabin access',
  'Dedicated resting space in separate Night Stay Hall',
  'Clean bedding, 24×7 CCTV security & campus access',
  'Personal book locker, Wi-Fi & full power backup',
  'Built for outstation & late-night exam aspirants',
];

const TRIAL_FEATURES = [
  'Full quiet-zone reading desk experience for 1 day',
  'Test chair comfort, desk lamp & AC cooling firsthand',
  'Try dual 5G fiber Wi-Fi speed for online lectures',
  'Tour the separate Night Stay Hall before joining',
];

export function PlansSection({ onSelectPlanForBooking }: PlansSectionProps) {
  const [selectedShift, setSelectedShift] = useState<StudyShift>('Full-Day Access');

  const activeShiftDetails =
    SHIFT_OPTIONS.find((s) => s.id === selectedShift) ?? SHIFT_OPTIONS[2];

  const monthlyWhatsAppHref = buildWhatsAppUrl(
    `Hello ${LIBRARY_CONFIG.libraryName}, I would like to join the Full-Access Monthly Study Plan (₹1,000/month) — Preferred Shift: ${selectedShift} (${activeShiftDetails.hours}).`
  );

  return (
    <section
      id="plans"
      className="bg-[#FAF9F6] py-16 lg:py-24 border-b border-[#E0DDD5]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#A3711D] mb-2">
            Transparent Student Pricing · Zero Hidden Charges
          </p>
          <h2 className="font-display font-semibold text-[#14243B] text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.16] tracking-[-0.015em]">
            Simple &amp; Affordable Monthly Plans
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5B6E] leading-relaxed">
            Pick a flexible reading shift that matches your study clock, or
            combine 24×7 access with our peaceful on-campus overnight stay hall.
          </p>
        </div>

        {/* 3-Card Plans Grid (Main ₹1,000 highlighted) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Card 1: Highlighted Main Plan — ₹1,000 / Month */}
          <article className="lg:col-span-5 bg-[#FFFFFF] border-2 border-[#14243B] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[#3A5644] mb-4">
                <span>Most Chosen Plan</span>
                <span className="font-mono text-[#A3711D]">All-Inclusive</span>
              </div>

              <h3 className="font-display font-semibold text-2xl text-[#14243B] leading-tight">
                Full-Access Monthly Study Plan
              </h3>

              <div className="mt-4 flex items-baseline gap-2 pb-6 border-b border-[#E0DDD5]">
                <span className="font-mono tabular-nums text-4xl font-medium text-[#14243B]">
                  {LIBRARY_CONFIG.monthlyPrice}
                </span>
                <span className="text-sm text-[#5D6A79] font-medium">
                  / Month
                </span>
              </div>

              {/* Interactive Shift Selector */}
              <div className="mt-5">
                <p className="text-xs font-semibold text-[#3B4B5F] mb-2">
                  Choose preferred shift:
                </p>
                <div
                  className="grid grid-cols-3 gap-1 p-1 bg-[#F3F1EC] rounded-lg"
                  role="tablist"
                  aria-label="Study shift options"
                >
                  {SHIFT_OPTIONS.map((shift) => {
                    const active = shift.id === selectedShift;
                    return (
                      <button
                        key={shift.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedShift(shift.id)}
                        className={`px-2 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14243B] ${
                          active
                            ? 'bg-[#14243B] text-[#FAF9F6]'
                            : 'text-[#435163] hover:text-[#14243B]'
                        }`}
                      >
                        {shift.label.replace(' Shift', '')}
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs text-[#4B5B6E]">
                  <span className="font-mono font-medium text-[#14243B]">
                    {activeShiftDetails.hours}
                  </span>{' '}
                  — {activeShiftDetails.note}
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-[#2F3E50]">
                {MONTHLY_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#3A5644] shrink-0 mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <a
                href={monthlyWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7E4A]"
              >
                <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span>Reserve {selectedShift} on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() =>
                  onSelectPlanForBooking(PLAN_CHOICES.monthly, selectedShift)
                }
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[#14243B] hover:bg-[#F3F1EC] transition-colors"
              >
                <span>Or pre-fill booking form</span>
                <ArrowRight className="w-4 h-4 text-[#A3711D]" />
              </button>
            </div>
          </article>

          {/* Card 2: Featured Combo — 24x7 Study + Night Stay Hall */}
          <article className="lg:col-span-4 bg-[#14243B] text-[#FAF9F6] border border-[#29456B] rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#D8A444] mb-4">
                <span className="inline-flex items-center gap-1.5">
                  <MoonStar className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                  <span>Outstation Favorite</span>
                </span>
                <span className="text-[#C8D9CC]">24×7 Campus</span>
              </div>

              <h3 className="font-display font-semibold text-2xl text-[#FAF9F6] leading-tight">
                24x7 Study + Night Stay Hall Combo
              </h3>

              <div className="mt-4 pb-6 border-b border-[#FAF9F6]/15">
                <p className="font-mono text-xl font-medium text-[#D8A444]">
                  Custom Monthly Package
                </p>
                <p className="mt-1 text-xs text-[#C7D1DE]">
                  Combined reading cabin &amp; separate resting hall bed
                </p>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-[#E6EBF1]">
                {COMBO_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#D8A444] shrink-0 mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectPlanForBooking(PLAN_CHOICES.combo)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#D8A444] hover:bg-[#C28A2B] text-[#0E1A2B] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#14243B] focus-visible:ring-[#D8A444]"
              >
                <span>Reserve Combo Plan</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <a
                href="#night-stay"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium text-[#D8E1EC] hover:bg-white/10 transition-colors"
              >
                <span>See Night Stay Hall details</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </article>

          {/* Card 3: 1-Day Free Trial Seat — ₹0 */}
          <article className="lg:col-span-3 bg-[#F2F6F3] border border-[#C8D9CC] rounded-xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-[#3A5644] mb-4">
                Try Before You Join
              </p>

              <h3 className="font-display font-semibold text-2xl text-[#14243B] leading-tight">
                1-Day Free Trial Seat
              </h3>

              <div className="mt-4 flex items-baseline gap-2 pb-6 border-b border-[#C8D9CC]">
                <span className="font-mono tabular-nums text-4xl font-medium text-[#14243B]">
                  {LIBRARY_CONFIG.trialPrice}
                </span>
                <span className="text-sm text-[#4A6A55] font-medium">
                  / 1 Full Day
                </span>
              </div>

              <ul className="mt-6 space-y-3 text-sm text-[#2F3E50]">
                {TRIAL_FEATURES.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-[#3A5644] shrink-0 mt-0.5"
                      strokeWidth={2.25}
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onSelectPlanForBooking(PLAN_CHOICES.trial)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg bg-[#14243B] hover:bg-[#1D3352] text-[#FAF9F6] text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#14243B]"
              >
                <span>Claim Free Trial</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <p className="mt-3 text-center text-xs text-[#4A6A55]">
                No advance payment required
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
