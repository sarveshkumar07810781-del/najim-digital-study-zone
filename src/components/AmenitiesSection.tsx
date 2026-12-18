import {
  Armchair,
  Droplets,
  Lock,
  ShieldCheck,
  Wifi,
  Wind,
} from 'lucide-react';
import { ResilientImage } from './ResilientImage';
import { ASSETS } from '../config/libraryConfig';

const AMENITIES = [
  {
    number: '01.',
    title: 'Pin-Drop Silence & 24x7 CCTV',
    description:
      'Acoustic wall panels keep conversations out while continuous CCTV monitoring maintains a safe, disciplined study hall day and night.',
    icon: ShieldCheck,
  },
  {
    number: '02.',
    title: 'Dual High-Speed 5G Fiber Wi-Fi',
    description:
      'Two independent fiber broadband lines prevent buffering during live classes, video lectures, and timed online mock exams.',
    icon: Wifi,
  },
  {
    number: '03.',
    title: 'Fully AC & Uninterrupted Power Backup',
    description:
      'Climate-controlled reading halls supported by commercial inverter and generator backup ensure zero disruption during power cuts.',
    icon: Wind,
  },
  {
    number: '04.',
    title: 'Ergonomic Chairs & Individual Desk Lamps',
    description:
      'Supportive mesh chairs for long study hours, wide partitioned desks with charging sockets, and glare-free warm reading lamps.',
    icon: Armchair,
  },
  {
    number: '05.',
    title: 'RO Drinking Water & Clean Washrooms',
    description:
      'Purified chilled and normal RO water dispensers alongside sanitized, regularly maintained washrooms for all-day comfort.',
    icon: Droplets,
  },
  {
    number: '06.',
    title: 'Personal Lockers & Daily Newspapers',
    description:
      'Individual lockable cabinets to store heavy books safely, plus morning Hindi and English broadsheets for current affairs prep.',
    icon: Lock,
  },
];

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="bg-[#F3F1EC] py-16 lg:py-24 border-b border-[#E0DDD5]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#3A5644] mb-2">
              Designed for Long-Hour Concentration
            </p>
            <h2 className="font-display font-semibold text-[#14243B] text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.16] tracking-[-0.015em]">
              Premium Study Amenities
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#4B5B6E] max-w-md leading-relaxed">
            Every detail inside the reading zone is maintained to remove small
            distractions so you can focus fully on revision and mock tests.
          </p>
        </div>

        {/* Asymmetric Editorial Photo Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10 items-stretch">
          <div className="lg:col-span-8 relative overflow-hidden rounded-xl border border-[#E0DDD5] bg-[#14243B] aspect-[16/9] lg:aspect-auto lg:h-[320px]">
            <ResilientImage
              src={ASSETS.studyCabinsDetail}
              alt="Row of private partitioned wooden study cabins with individual lamps and power sockets"
              fallbackTitle="Private Study Cabins"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1A2B]/80 via-[#0E1A2B]/25 to-transparent p-5">
              <p className="text-xs sm:text-sm text-[#FAF9F6] font-medium">
                Individual wooden partitions with power socket &amp; warm LED reading lamp
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 relative overflow-hidden rounded-xl border border-[#E0DDD5] bg-[#14243B] aspect-[4/3] lg:aspect-auto lg:h-[320px]">
            <ResilientImage
              src={ASSETS.libraryLockersWater}
              alt="Student personal lockers, daily newspaper rack, and stainless steel RO drinking water station"
              fallbackTitle="Lockers & RO Water"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0E1A2B]/80 via-[#0E1A2B]/25 to-transparent p-5">
              <p className="text-xs sm:text-sm text-[#FAF9F6] font-medium">
                Personal lockers, daily newspapers &amp; RO station
              </p>
            </div>
          </div>
        </div>

        {/* 6 Clean Amenity Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {AMENITIES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="bg-[#FAF9F6] border border-[#E0DDD5] rounded-xl p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-[#C8D9CC]"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-10 h-10 rounded-lg bg-[#E3ECE5] flex items-center justify-center text-[#3A5644]">
                      <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="font-mono text-xs text-[#6B7786] tabular-nums">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="font-display font-semibold text-lg sm:text-[19px] text-[#14243B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-[1.65] text-[#4B5B6E]">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
