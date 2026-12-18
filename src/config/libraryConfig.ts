/**
 * Easy-to-customize configuration for your self-study library website.
 * Update the library name, city, address, phone, and WhatsApp number below
 * and the entire site (including every WhatsApp booking link) updates automatically.
 */

export const LIBRARY_CONFIG = {
  /** Wordmark shown in the sticky top navbar */
  navbarBrand: 'NAJIM DIGITAL LIBRARY',
  /** Full library name used across hero context, page title, and footer */
  libraryName: 'Najim Digital Library & Study Zone',
  /** City placeholder — replace with your actual city name */
  city: '[Your City]',
  /** Street address placeholder — replace with your exact address & landmark */
  addressLine1: '[Plot / Building No., Main Road, Near Landmark]',
  addressLine2: '[Area / Civil Lines], [Your City] – [PIN Code]',
  /** Operating hours */
  timings: 'Open 24×7 (All 365 Days)',
  nightStayTimings: 'Overnight Hall Entry: 9:30 PM – 6:30 AM',
  /**
   * WhatsApp number in international format with NO "+" or spaces.
   * Example for India: '919876543210'
   */
  whatsappNumber: '919876543210',
  /** Display format shown to visitors for calling & footer */
  displayPhone: '+91 98765 43210',
  /** Optional email placeholder */
  email: 'admissions@yourlibrary.in',
  /** Pricing display */
  monthlyPrice: '₹1,000',
  trialPrice: '₹0',
} as const;

export const ASSETS = {
  heroStudyLibrary: '/src/assets/images/hero_study_library_1797610687336.jpg',
  studyCabinsDetail: '/src/assets/images/study_cabins_detail_1797610689652.jpg',
  nightStayHall: '/src/assets/images/night_stay_hall_1797610688412.jpg',
  libraryLockersWater: '/src/assets/images/library_lockers_water_1797610689195.jpg',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const digitsOnly = LIBRARY_CONFIG.whatsappNumber.replace(/\D/g, '');
  const base = digitsOnly ? `https://wa.me/${digitsOnly}` : 'https://wa.me';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function buildPhoneUrl(): string {
  const digitsOnly = LIBRARY_CONFIG.whatsappNumber.replace(/\D/g, '');
  return digitsOnly ? `tel:+${digitsOnly}` : 'tel:+919876543210';
}

export type StudyShift = 'Morning Shift' | 'Evening Shift' | 'Full-Day Access';

export interface ShiftOption {
  id: StudyShift;
  label: string;
  hours: string;
  note: string;
}

export const SHIFT_OPTIONS: ShiftOption[] = [
  {
    id: 'Morning Shift',
    label: 'Morning Shift',
    hours: '6:00 AM – 2:00 PM',
    note: 'Quiet early-riser session for deep reading & mock tests',
  },
  {
    id: 'Evening Shift',
    label: 'Evening Shift',
    hours: '2:00 PM – 10:00 PM',
    note: 'Focused afternoon & evening revision slot',
  },
  {
    id: 'Full-Day Access',
    label: 'Full-Day Shift',
    hours: '6:00 AM – 10:00 PM',
    note: 'All-day reserved seat flexibility across reading hours',
  },
];

export const PLAN_CHOICES = {
  monthly: 'Monthly Study Plan - ₹1,000/mo',
  combo: 'Study + Night Stay Hall',
  trial: '1-Day Free Trial Seat - ₹0',
} as const;

export type PlanChoiceValue = (typeof PLAN_CHOICES)[keyof typeof PLAN_CHOICES];

export const EXAM_TARGETS = [
  'UPSC Civil Services',
  'SSC (CGL / CHSL / MTS)',
  'NEET UG / PG',
  'JEE Main / Advanced',
  'Police / Defence Exams',
  'Banking (IBPS / SBI / RBI)',
  'State PSC / Railways',
  'Other Competitive Exam',
] as const;

export interface ReviewItem {
  id: string;
  name: string;
  exam: string;
  shift: string;
  duration: string;
  quote: string;
  outcome: string;
}

export const STUDENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Ankit Verma',
    exam: 'UPSC CSE Aspirant',
    shift: 'Full-Day + Night Stay',
    duration: '11 months member',
    quote:
      'Preparing from an outstation town used to mean losing hours commuting and dealing with noisy PG rooms. Having a dedicated AC study cabin upstairs and a clean, quiet sleeping hall on the same campus helped me maintain a steady 10-hour daily routine.',
    outcome: 'Cleared Prelims 2025 · Preparing for Mains',
  },
  {
    id: 'rev-2',
    name: 'Priya Kumari',
    exam: 'SSC CGL Aspirant',
    shift: 'Morning Shift',
    duration: '8 months member',
    quote:
      'The ₹1,000 monthly fee covers everything I actually need—reliable dual Wi-Fi for online mock tests, clean washrooms, RO water, and genuine pin-drop silence. Nobody disturbs you, and the lighting never strains my eyes during long sessions.',
    outcome: 'Improved mock consistency from 5 to 9 hrs/day',
  },
  {
    id: 'rev-3',
    name: 'Rohit Sharma',
    exam: 'UP Police & Railway Aspirant',
    shift: 'Evening & Overnight',
    duration: '6 months member',
    quote:
      'During exam season I stayed overnight in the separate night stay hall for three weeks straight. Power backup never dropped even once, CCTV security felt reassuring, and the personal locker kept my books completely safe.',
    outcome: 'Shortlisted in written exam stage',
  },
  {
    id: 'rev-4',
    name: 'Meenakshi Patel',
    exam: 'NEET UG Aspirant',
    shift: 'Full-Day Access',
    duration: '9 months member',
    quote:
      'The ergonomic chairs and individual desk lamps make a huge difference during Biology and Physics revision marathons. Taking the 1-day free trial convinced me right away because the hall feels calm and well-managed.',
    outcome: 'Completed 2 full syllabus revisions on schedule',
  },
];
