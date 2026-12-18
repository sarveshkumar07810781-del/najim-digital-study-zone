import {
  ArrowRight,
  BedDouble,
  Droplets,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import {
  ASSETS,
  LIBRARY_CONFIG,
  PLAN_CHOICES,
  PlanChoiceValue,
} from '../config/libraryConfig';

interface NightStaySectionProps {
  onSelectCombo: (plan: PlanChoiceValue) => void;
}

const NIGHT_STAY_FEATURES = [
  {
    title: 'Clean Bedding Arrangement',
    detail: 'Individual single beds with fresh sheets, pillows, and folded blankets ready every night.',
    icon: BedDouble,
  },
  {
    title: '24x7 CCTV Security',
    detail: 'Monitored campus entry and dedicated quiet supervision so students rest safely.',
    icon: ShieldCheck,
  },
  {
    title: 'RO Drinking Water',
    detail: 'Purified drinking water accessible right beside the resting hall through the night.',
    icon: Droplets,
  },
  {
    title: 'Clean Attached Washrooms',
    detail: 'Sanitized, regularly cleaned washrooms available for late-night and early-morning routines.',
    icon: Sparkles,
  },
  {
    title: 'Uninterrupted Power Backup',
    detail: 'Reliable inverter and generator backup ensures uninterrupted fans, lighting, and ventilation.',
    icon: Zap,
  },
];

export function NightStaySection({ onSelectCombo }: NightStaySectionProps) {
  return (
    <section
      id="night-stay"
      className="bg-[#0E1A2B] text-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Photograph of the Overnight Resting Hall */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-xl border border-[#FAF9F6]/15 bg-[#14243B] min-h-[290px] sm:min-h-[380px] lg:min-h-full">
              <ResilientImage
                src={ASSETS.nightStayHall}
                alt="Clean and peaceful separate overnight student sleeping hall with single beds, crisp linens, sage blankets, and warm dim night lighting"
                fallbackTitle="Separate Night Stay Hall"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1A2B]/90 via-[#0E1A2B]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs sm:text-sm font-medium text-[#FAF9F6]">
                  {LIBRARY_CONFIG.nightStayTimings}
                </p>
                <p className="mt-1 text-xs text-[#C7D1DE]">
                  Separate calm wing inside campus · Dedicated for reading-hall members
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Prominent Bilingual Heading & Feature Breakdown */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#D8A444] mb-3">
              Safe On-Campus Accommodation for Outstation &amp; Late-Night Aspirants
            </p>

            <h2 className="font-display font-semibold text-[#FAF9F6] text-[clamp(1.85rem,3vw,2.6rem)] leading-[1.15] tracking-[-0.015em]">
              Separate Night Stay Hall{' '}
              <span className="block text-[#D8A444] font-medium text-[clamp(1.15rem,2vw,1.5rem)] mt-2">
                (Raat Me Rukne Ki Vishesh Suvidha)
              </span>
            </h2>

            <p className="mt-5 text-sm sm:text-base leading-[1.7] text-[#D3DCE6]">
              Outstation and dedicated late-night students no longer need to
              commute in the dark or settle for noisy rooms. Right inside the
              library campus, our separate, safe, clean, and peaceful resting
              hall lets you study late and sleep soundly—just steps from your
              reading desk.
            </p>

            {/* Clean Hairline-Separated Feature List */}
            <div className="mt-7 divide-y divide-[#FAF9F6]/12 border-y border-[#FAF9F6]/12">
              {NIGHT_STAY_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="py-3.5 flex items-start gap-3.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-[#FAF9F6]/8 flex items-center justify-center text-[#D8A444] shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-sm sm:text-[15px] text-[#FAF9F6]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B8C4D4] leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <button
                type="button"
                onClick={() => onSelectCombo(PLAN_CHOICES.combo)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#D8A444] hover:bg-[#C28A2B] text-[#0E1A2B] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1A2B] focus-visible:ring-[#D8A444]"
              >
                <span>Reserve Combo Plan</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
