import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { WhyChooseSection } from './components/WhyChooseSection';
import { AboutSection } from './components/AboutSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PricingSection } from './components/PricingSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { InteractiveModal } from './components/InteractiveModal';

export default function App() {
  const [modal, setModal] = useState(null);

  const handleOpenModal = (type, plan = null) => {
    setModal({ type, plan });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111827] selection:bg-[#0081F1]/15 selection:text-[#0069D9]">
        <main>
          <HeroSection onOpenModal={handleOpenModal} />
          <WhyChooseSection />
          <AboutSection onOpenModal={handleOpenModal} />
          <FeaturesSection />
          <PricingSection onOpenModal={handleOpenModal} />
          <CtaBanner onOpenModal={handleOpenModal} />
        </main>
        <Footer />
        <InteractiveModal modal={modal} onClose={() => setModal(null)} />
      </div>
    </MotionConfig>
  );
}
