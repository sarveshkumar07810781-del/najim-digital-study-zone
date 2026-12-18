/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { PlansSection } from './components/PlansSection';
import { NightStaySection } from './components/NightStaySection';
import { ReviewsAndBookingSection } from './components/ReviewsAndBookingSection';
import { Footer } from './components/Footer';
import {
  PLAN_CHOICES,
  PlanChoiceValue,
  StudyShift,
} from './config/libraryConfig';

export default function App() {
  const [selectedPlan, setSelectedPlan] = useState<PlanChoiceValue>(
    PLAN_CHOICES.monthly
  );
  const [selectedShift, setSelectedShift] =
    useState<StudyShift>('Full-Day Access');
  const [selectionTimestamp, setSelectionTimestamp] = useState(0);

  function handleSelectPlanForBooking(
    plan: PlanChoiceValue,
    shift?: StudyShift
  ) {
    setSelectedPlan(plan);
    if (shift) {
      setSelectedShift(shift);
    }
    setSelectionTimestamp(Date.now());
    const reserveEl = document.getElementById('reserve');
    if (reserveEl) {
      reserveEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#14243B]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AmenitiesSection />
        <PlansSection onSelectPlanForBooking={handleSelectPlanForBooking} />
        <NightStaySection
          onSelectCombo={(plan) => handleSelectPlanForBooking(plan)}
        />
        <ReviewsAndBookingSection
          selectedPlanFromPage={selectedPlan}
          selectedShiftFromPage={selectedShift}
          selectionTimestamp={selectionTimestamp}
        />
      </main>
      <Footer />
    </div>
  );
}
