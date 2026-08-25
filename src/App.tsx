import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { MarqueeSection } from './components/MarqueeSection';
import { FooterSection } from './components/FooterSection';
import { ContactModal } from './components/ContactModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
  };

  return (
    <div className="bg-[#0C0C0C] min-h-screen text-[#D7E2EA] font-['Kanit',sans-serif] overflow-x-clip selection:bg-[#B600A8]/30 selection:text-white">
      {/* 1. Hero Section - First Impression & Persona */}
      <HeroSection onOpenContact={handleOpenContact} />

      {/* 2. About & Core Expertise Section - Bio & Technical Skills */}
      <AboutSection onOpenContact={handleOpenContact} />

      {/* 3. What I Build & Services Section - Offerings & Categories */}
      <ServicesSection />

      {/* 4. Projects Showcase Section - Live Applications & Proof */}
      <ProjectsSection />

      {/* 5. Marquee Section - Dynamic Visual Gallery */}
      <MarqueeSection />

      {/* 6. Footer & Contact Section - Conversion & Socials */}
      <FooterSection onOpenContact={handleOpenContact} />

      {/* Interactive Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={handleCloseContact} />
    </div>
  );
}
