import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TaglineReveal from './components/TaglineReveal';
import BenefitsSection from './components/BenefitsSection';
import HowItWorksSection from './components/HowItWorksSection';
import ProofSection from './components/ProofSection';
import FAQSection from './components/FAQSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import TrialModal from './components/TrialModal';
import Custom404Modal from './components/Custom404Modal';
import CookieBanner from './components/CookieBanner';

export default function App() {
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [error404Open, setError404Open] = useState(false);

  return (
    <div className="min-h-screen bg-[#181818] text-[#FFFFFF] flex flex-col justify-between selection:bg-[#313131] selection:text-[#FFFFFF]">
      {/* Floating navigation bar with skip to content link per B7 & B10 */}
      <Navbar onOpenTrialModal={() => setTrialModalOpen(true)} />

      {/* Semantic Main Content Container */}
      <main id="main-content" className="flex-1">
        {/* Section 1: Hero with 3D Canvas Visual */}
        <HeroSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Mandatory B11: Word by word Tagline Reveal Section */}
        <TaglineReveal />

        {/* Section 2: Problem to solution and 4 outcome driven benefits */}
        <BenefitsSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Section 3: Three step operational walkthrough */}
        <HowItWorksSection onOpenTrialModal={() => setTrialModalOpen(true)} />

        {/* Section 4: Verified social proof and interactive live portfolio ledger */}
        <ProofSection />

        {/* Section 5: Eight comprehensive FAQ answers for AEO */}
        <FAQSection />

        {/* Section 6: Final CTA identical to hero with risk reversals */}
        <FinalCTASection onOpenTrialModal={() => setTrialModalOpen(true)} />
      </main>

      {/* Semantic Footer with legal links & custom 404 access per B10 */}
      <Footer
        onOpenTrialModal={() => setTrialModalOpen(true)}
        onOpen404={() => setError404Open(true)}
      />

      {/* Interactive 14 Day Free Trial Modal with inline validation per B9 & B10 */}
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
      />

      {/* Branded 404 Experience Modal per B10 */}
      <Custom404Modal
        isOpen={error404Open}
        onClose={() => setError404Open(false)}
      />

      {/* Mandatory Cookie Consent Banner per B10 */}
      <CookieBanner />
    </div>
  );
}

