import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  Quote,
} from 'lucide-react';
import {
  buildPhoneUrl,
  buildWhatsAppUrl,
  EXAM_TARGETS,
  LIBRARY_CONFIG,
  PLAN_CHOICES,
  PlanChoiceValue,
  SHIFT_OPTIONS,
  STUDENT_REVIEWS,
  StudyShift,
} from '../config/libraryConfig';

interface ReviewsAndBookingSectionProps {
  selectedPlanFromPage: PlanChoiceValue;
  selectedShiftFromPage: StudyShift;
  selectionTimestamp: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
}

export function ReviewsAndBookingSection({
  selectedPlanFromPage,
  selectedShiftFromPage,
  selectionTimestamp,
}: ReviewsAndBookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [examTarget, setExamTarget] = useState<string>(EXAM_TARGETS[0]);
  const [planChoice, setPlanChoice] = useState<PlanChoiceValue>(
    PLAN_CHOICES.monthly
  );
  const [shift, setShift] = useState<StudyShift>('Full-Day Access');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedNotice, setSubmittedNotice] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync plan/shift when user clicks a CTA inside Plans or Night Stay sections
  useEffect(() => {
    if (selectionTimestamp > 0) {
      setPlanChoice(selectedPlanFromPage);
      if (selectedShiftFromPage) {
        setShift(selectedShiftFromPage);
      }
      setSubmittedNotice(false);
    }
  }, [selectedPlanFromPage, selectedShiftFromPage, selectionTimestamp]);

  const trimmedName = name.trim();
  const cleanPhone = phone.replace(/\D/g, '');

  const isFormValid = useMemo(() => {
    return trimmedName.length >= 2 && cleanPhone.length === 10;
  }, [trimmedName, cleanPhone]);

  const prefilledMessage = useMemo(() => {
    const lines = [
      `Hello ${LIBRARY_CONFIG.libraryName},`,
      `I would like to book / reserve a seat.`,
      '',
      `• Student Name: ${trimmedName || '[Name]'}`,
      `• Phone Number: ${cleanPhone || '[Phone]'}`,
      `• Exam Target: ${examTarget}`,
      `• Plan Choice: ${planChoice}`,
    ];
    if (planChoice === PLAN_CHOICES.monthly) {
      lines.push(`• Preferred Shift: ${shift}`);
    }
    lines.push('', 'Please confirm seat availability and timing details.');
    return lines.join('\n');
  }, [trimmedName, cleanPhone, examTarget, planChoice, shift]);

  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(prefilledMessage),
    [prefilledMessage]
  );

  function validateFields(): boolean {
    const nextErrors: FormErrors = {};
    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (cleanPhone.length !== 10) {
      nextErrors.phone = 'Please enter a valid 10-digit mobile number.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleInvalidSubmit(e: FormEvent) {
    e.preventDefault();
    validateFields();
  }

  function handleCopyMessage() {
    if (!navigator.clipboard) return;
    navigator.clipboard
      .writeText(prefilledMessage)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2200);
      })
      .catch(() => {
        // Silently ignore clipboard permissions errors inside restricted iframes
      });
  }

  return (
    <>
      {/* Student Reviews Section */}
      <section
        id="reviews"
        className="bg-[#F3F1EC] py-16 lg:py-24 border-b border-[#E0DDD5]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#3A5644] mb-2">
                Member Experiences
              </p>
              <h2 className="font-display font-semibold text-[#14243B] text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.16] tracking-[-0.015em]">
                Student Reviews
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#4B5B6E] max-w-md leading-relaxed">
              Hear from competitive exam aspirants preparing daily in our quiet
              reading halls and overnight resting wing.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {STUDENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="bg-[#FAF9F6] border border-[#E0DDD5] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <Quote
                    className="w-6 h-6 text-[#C28A2B] mb-4"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[#2F3E50]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E0DDD5] flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <h3 className="font-display font-semibold text-base text-[#14243B]">
                      {review.name}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5D6A79]">
                      <span>{review.exam}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.shift}</span>
                      <span aria-hidden="true">·</span>
                      <span>{review.duration}</span>
                    </div>
                  </div>
                  <p className="text-xs font-medium text-[#3A5644] sm:text-right shrink-0">
                    {review.outcome}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Book 1-Day Free Trial / Reserve Seat Form Section */}
      <section
        id="reserve"
        className="bg-[#FAF9F6] py-16 lg:py-24 border-b border-[#E0DDD5]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Guidance & Direct Contact */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#A3711D] mb-2">
                Quick WhatsApp Seat Confirmation
              </p>
              <h2 className="font-display font-semibold text-[#14243B] text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.16] tracking-[-0.015em]">
                Book 1-Day Free Trial / Reserve Seat
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-[1.7] text-[#4B5B6E]">
                Fill in your details once to open WhatsApp with your seat
                inquiry ready to send. Our library desk responds promptly with
                available cabin numbers, shift timings, and campus directions.
              </p>

              <div className="mt-8 space-y-4 pt-6 border-t border-[#E0DDD5] text-sm">
                <div>
                  <p className="text-xs font-medium text-[#5D6A79] mb-1">
                    Direct Call Desk
                  </p>
                  <a
                    href={buildPhoneUrl()}
                    className="inline-flex items-center gap-2 font-mono text-base font-medium text-[#14243B] hover:text-[#3A5644] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#A3711D]" />
                    <span>{LIBRARY_CONFIG.displayPhone}</span>
                  </a>
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5D6A79] mb-1">
                    Visiting Hours
                  </p>
                  <p className="text-sm font-medium text-[#14243B]">
                    {LIBRARY_CONFIG.timings}
                  </p>
                  <p className="text-xs text-[#5D6A79] mt-0.5">
                    Walk-in tours welcome anytime between 7:00 AM and 9:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Booking Form */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E0DDD5] rounded-xl p-6 sm:p-8">
              <form onSubmit={handleInvalidSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="student-name"
                      className="block text-sm font-medium text-[#14243B] mb-1.5"
                    >
                      Student Name <span className="text-[#A3711D]">*</span>
                    </label>
                    <input
                      id="student-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="e.g. Rahul Verma"
                      className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#14243B] placeholder:text-[#8894A2] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#14243B]/20 focus:border-[#14243B] transition-colors ${
                        errors.name ? 'border-red-600' : 'border-[#D5D1C8]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="student-phone"
                      className="block text-sm font-medium text-[#14243B] mb-1.5"
                    >
                      Phone Number <span className="text-[#A3711D]">*</span>
                    </label>
                    <input
                      id="student-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => {
                        const digits = e.target.value.replace(/\D/g, '').slice(0, 10);
                        setPhone(digits);
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="10-digit mobile number"
                      className={`w-full px-3.5 py-2.5 rounded-lg border font-mono text-sm text-[#14243B] placeholder:font-sans placeholder:text-[#8894A2] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#14243B]/20 focus:border-[#14243B] transition-colors ${
                        errors.phone ? 'border-red-600' : 'border-[#D5D1C8]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700 font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="exam-target"
                    className="block text-sm font-medium text-[#14243B] mb-1.5"
                  >
                    Exam Target
                  </label>
                  <select
                    id="exam-target"
                    value={examTarget}
                    onChange={(e) => setExamTarget(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5D1C8] text-sm text-[#14243B] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#14243B]/20 focus:border-[#14243B] transition-colors"
                  >
                    {EXAM_TARGETS.map((exam) => (
                      <option key={exam} value={exam}>
                        {exam}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <span className="block text-sm font-medium text-[#14243B] mb-2">
                    Plan Choice
                  </span>
                  <div className="grid grid-cols-1 gap-2.5">
                    {[
                      {
                        value: PLAN_CHOICES.monthly,
                        label: 'Monthly Study Plan - ₹1,000/mo',
                        sub: 'Morning, Evening, or Full-Day AC reading seat + locker',
                      },
                      {
                        value: PLAN_CHOICES.combo,
                        label: 'Study + Night Stay Hall',
                        sub: '24×7 study cabin + separate overnight resting hall inside campus',
                      },
                      {
                        value: PLAN_CHOICES.trial,
                        label: '1-Day Free Trial Seat - ₹0',
                        sub: 'Experience the quiet study hall for a day before joining',
                      },
                    ].map((option) => {
                      const active = planChoice === option.value;
                      return (
                        <label
                          key={option.value}
                          className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                            active
                              ? 'bg-[#F2F6F3] border-[#3A5644]'
                              : 'bg-[#FAF9F6] border-[#E0DDD5] hover:border-[#C8D9CC]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="plan-choice"
                            value={option.value}
                            checked={active}
                            onChange={() => setPlanChoice(option.value)}
                            className="mt-1 accent-[#3A5644] w-4 h-4 shrink-0"
                          />
                          <div>
                            <span className="block text-sm font-semibold text-[#14243B]">
                              {option.label}
                            </span>
                            <span className="block text-xs text-[#5D6A79] mt-0.5">
                              {option.sub}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {planChoice === PLAN_CHOICES.monthly && (
                  <div>
                    <label
                      htmlFor="preferred-shift"
                      className="block text-sm font-medium text-[#14243B] mb-1.5"
                    >
                      Preferred Shift
                    </label>
                    <select
                      id="preferred-shift"
                      value={shift}
                      onChange={(e) => setShift(e.target.value as StudyShift)}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#D5D1C8] text-sm text-[#14243B] bg-[#FAF9F6] focus:outline-none focus:ring-2 focus:ring-[#14243B]/20 focus:border-[#14243B] transition-colors"
                    >
                      {SHIFT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label} ({opt.hours})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Pre-filled Message Preview */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-medium text-[#5D6A79]">
                      WhatsApp message preview
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#3A5644] hover:text-[#14243B] transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy text</span>
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-3.5 rounded-lg bg-[#F3F1EC] border border-[#E0DDD5] font-sans text-xs text-[#3B4B5F] whitespace-pre-wrap leading-relaxed">
                    {prefilledMessage}
                  </pre>
                </div>

                {/* Action Button: real WhatsApp anchor when valid, validation submit button otherwise */}
                {isFormValid ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      setErrors({});
                      setSubmittedNotice(true);
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7E4A]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                    <span>Open WhatsApp &amp; Reserve Seat</span>
                  </a>
                ) : (
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1E7E4A] hover:bg-[#17663B] text-white text-sm sm:text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E7E4A]"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} />
                    <span>Open WhatsApp &amp; Reserve Seat</span>
                  </button>
                )}

                {submittedNotice && (
                  <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-[#F2F6F3] border border-[#C8D9CC] text-xs sm:text-sm text-[#2F4B38]">
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#3A5644]" />
                    <p>
                      WhatsApp opened with your details pre-filled. Simply tap{' '}
                      <strong>Send</strong> in WhatsApp to confirm your seat or
                      1-day free trial.
                    </p>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
