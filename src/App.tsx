import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroAbout from './components/HeroAbout';
import EducationSection from './components/EducationSection';
import CaseStudiesSection from './components/CaseStudiesSection';
import ExperienceSection from './components/ExperienceSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import CvModal from './components/CvModal';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8F5F0] text-[#2D2A26] flex flex-col font-sans selection:bg-[#D4C3AD] selection:text-[#1A1817]">
      {/* Fixed Header Navigation */}
      <Navbar onOpenCvModal={() => setCvModalOpen(true)} />

      {/* Main Content Area - 5 Key Sections */}
      <main className="flex-grow">
        {/* 1. About Me */}
        <HeroAbout onOpenCvModal={() => setCvModalOpen(true)} />

        {/* 2. Education */}
        <EducationSection />

        {/* 3. Case Studies */}
        <CaseStudiesSection />

        {/* 4. Experience */}
        <ExperienceSection />

        {/* 5. Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* CV Interactive Modal */}
      <CvModal
        isOpen={cvModalOpen}
        onClose={() => setCvModalOpen(false)}
      />
    </div>
  );
}

