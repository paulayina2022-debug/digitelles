import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ConceptSection } from './components/ConceptSection';
import { SubjectsSection } from './components/SubjectsSection';
import { TutorsSection } from './components/TutorsSection';
import { TutorProfileModal } from './components/TutorProfileModal';
import { MatchingWizardModal } from './components/MatchingWizardModal';
import { HowItWorksSection } from './components/HowItWorksSection';
import { SafetyCharterSection } from './components/SafetyCharterSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BlogSection } from './components/BlogSection';
import { TutorRecruitmentModal } from './components/TutorRecruitmentModal';
import { FamilyDashboardModal } from './components/FamilyDashboardModal';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

import { Tutor, BookingRequest, TutorApplication, EducationLevel } from './types';
import { INITIAL_TUTORS } from './data/mockData';

export default function App() {
  // State for Bookings & Family Space
  const [bookings, setBookings] = useState<BookingRequest[]>(() => {
    try {
      const saved = localStorage.getItem('digitelles_bookings');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    // Default initial mock booking for demonstration
    return [
      {
        id: 'bk-demo-1',
        tutorId: 'tut-1',
        tutorName: 'Dr. Sarah Benali',
        studentName: 'Léa',
        parentName: 'Nathalie Laurent',
        email: 'nathalie.laurent@gmail.com',
        phone: '06 12 34 56 78',
        city: 'Paris 14e',
        postalCode: '75014',
        level: 'lycee',
        subject: 'Mathématiques & Spé Maths',
        goals: 'Préparation Bac et consolidation géométrie',
        preferredDays: ['Mercredi après-midi 16h'],
        preferredTimeSlot: 'Après-midi',
        format: 'domicile',
        createdAt: '2026-02-14T10:00:00Z',
        status: 'cours d\'essai programmé',
        estimatedCostHour: 42,
        netCostAfterTaxCredit: 21
      }
    ];
  });

  // State for Tutor Applications
  const [applications, setApplications] = useState<TutorApplication[]>(() => {
    try {
      const saved = localStorage.getItem('digitelles_applications');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Modals state
  const [selectedTutorForModal, setSelectedTutorForModal] = useState<Tutor | null>(null);
  const [isMatchingWizardOpen, setIsMatchingWizardOpen] = useState<boolean>(false);
  const [matchingPresetSubject, setMatchingPresetSubject] = useState<string | undefined>(undefined);
  const [isTutorApplicationOpen, setIsTutorApplicationOpen] = useState<boolean>(false);
  const [isFamilyDashboardOpen, setIsFamilyDashboardOpen] = useState<boolean>(false);

  // Search Presets from Hero
  const [searchPresetSubject, setSearchPresetSubject] = useState<string>('all');
  const [searchPresetLevel, setSearchPresetLevel] = useState<EducationLevel | 'all'>('all');
  const [searchPresetLocation, setSearchPresetLocation] = useState<string>('');

  // Persist bookings to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('digitelles_bookings', JSON.stringify(bookings));
    } catch {
      // ignore
    }
  }, [bookings]);

  // Persist applications to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('digitelles_applications', JSON.stringify(applications));
    } catch {
      // ignore
    }
  }, [applications]);

  // Handlers
  const handleHeroSearch = (subject: string, level: EducationLevel | 'all', location: string) => {
    setSearchPresetSubject(subject);
    setSearchPresetLevel(level);
    setSearchPresetLocation(location);
    // Smooth scroll to tutors section
    const elem = document.getElementById('tutrices');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenMatchingWizard = (presetSubject?: string) => {
    setMatchingPresetSubject(presetSubject);
    setIsMatchingWizardOpen(true);
  };

  const handleSelectSubjectFromCatalog = (subjectName: string) => {
    setSearchPresetSubject(subjectName);
    const elem = document.getElementById('tutrices');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddBooking = (newBooking: BookingRequest) => {
    setBookings((prev) => [newBooking, ...prev]);
  };

  const handleAddApplication = (newApp: TutorApplication) => {
    setApplications((prev) => [newApp, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FDF8F5] text-[#4A2C2C] flex flex-col selection:bg-[#F3E4E2] selection:text-[#6D213C]">
      
      {/* Global Header */}
      <Header
        onOpenMatchingWizard={handleOpenMatchingWizard}
        onOpenTutorApplication={() => setIsTutorApplicationOpen(true)}
        onOpenFamilyDashboard={() => setIsFamilyDashboardOpen(true)}
        bookingsCount={bookings.length}
      />

      {/* Main Sections */}
      <main className="flex-1">
        
        {/* 1. Hero with Quick Search & Trust Points */}
        <Hero
          onSearch={handleHeroSearch}
          onOpenMatchingWizard={() => handleOpenMatchingWizard()}
        />

        {/* 2. Concept 100% Féminin Section */}
        <ConceptSection
          onOpenMatchingWizard={() => handleOpenMatchingWizard()}
        />

        {/* 3. Subjects & Pedagogical Approach Section */}
        <SubjectsSection
          onSelectSubject={handleSelectSubjectFromCatalog}
        />

        {/* 4. Tutors Directory & Live Filters Section */}
        <TutorsSection
          onSelectTutor={(tutor) => setSelectedTutorForModal(tutor)}
          onOpenMatchingWizard={() => handleOpenMatchingWizard()}
          presetSubject={searchPresetSubject}
          presetLevel={searchPresetLevel}
          presetLocation={searchPresetLocation}
        />

        {/* 5. How It Works (4-Step Journey) Section */}
        <HowItWorksSection
          onOpenMatchingWizard={() => handleOpenMatchingWizard()}
        />

        {/* 6. Security & 5-Step Verification Charter Section */}
        <SafetyCharterSection />

        {/* 7. Pricing & 50% Tax Credit Calculator Section */}
        <PricingSection
          onOpenMatchingWizard={() => handleOpenMatchingWizard()}
        />

        {/* 8. Verified Testimonials & Reviews Section */}
        <TestimonialsSection />

        {/* 9. Blog & Pedagogical Articles Section */}
        <BlogSection />

        {/* 10. Interactive FAQ Section */}
        <FaqSection />

        {/* 11. Contact & Callback Request Section */}
        <ContactSection />

      </main>

      {/* Global Footer */}
      <Footer
        onOpenTutorApplication={() => setIsTutorApplicationOpen(true)}
        onOpenMatchingWizard={() => handleOpenMatchingWizard()}
        onOpenFamilyDashboard={() => setIsFamilyDashboardOpen(true)}
      />

      {/* Tutor Profile & Direct Booking Modal */}
      {selectedTutorForModal && (
        <TutorProfileModal
          tutor={selectedTutorForModal}
          onClose={() => setSelectedTutorForModal(null)}
          onConfirmBooking={handleAddBooking}
        />
      )}

      {/* Smart Matching Wizard Modal */}
      {isMatchingWizardOpen && (
        <MatchingWizardModal
          isOpen={isMatchingWizardOpen}
          onClose={() => setIsMatchingWizardOpen(false)}
          onConfirmBooking={handleAddBooking}
          presetSubject={matchingPresetSubject}
        />
      )}

      {/* Tutor Recruitment Modal */}
      {isTutorApplicationOpen && (
        <TutorRecruitmentModal
          isOpen={isTutorApplicationOpen}
          onClose={() => setIsTutorApplicationOpen(false)}
          onApplicationSubmitted={handleAddApplication}
        />
      )}

      {/* Family Space / Dashboard Modal */}
      {isFamilyDashboardOpen && (
        <FamilyDashboardModal
          isOpen={isFamilyDashboardOpen}
          onClose={() => setIsFamilyDashboardOpen(false)}
          bookings={bookings}
          onNewBookingClick={() => handleOpenMatchingWizard()}
        />
      )}

    </div>
  );
}
