import React, { useState } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import TopHeader from './components/TopHeader';
import PromoTicker from './components/PromoTicker';
import HeroSection from './components/HeroSection';
import SanurTransitBanner from './components/SanurTransitBanner';
import LiveProofToast from './components/LiveProofToast';
import Calculator from './components/Calculator';
import FleetGrid from './components/FleetGrid';
import SanurHubServices from './components/SanurHubServices';
import GoogleReviews from './components/GoogleReviews';
import ExperienceReel from './components/ExperienceReel';
import LocationSection from './components/LocationSection';
import FaqSection from './components/FaqSection';
import BottomNav from './components/BottomNav';
import { AsaLogo } from './components/AsaLogo';
import { BRAND_NAME, OFFICE_NAME, OPERATING_HOURS } from './constants';

const MainContent: React.FC = () => {
  const { t } = useLanguage();
  const [selectedBikeId, setSelectedBikeId] = useState<string>('1');

  const handleSelectBike = (bikeId: string) => {
    setSelectedBikeId(bikeId);
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-300 pb-20 flex flex-col items-center">
      
      {/* Mobile App Frame Container */}
      <div className="w-full max-w-lg sm:max-w-xl md:max-w-2xl lg:max-w-3xl xl:max-w-4xl bg-white dark:bg-slate-900 shadow-2xl min-h-screen transition-colors duration-300 border-x border-blue-100/60 dark:border-blue-950/60">
        
        {/* Sticky Flash Sale 10% Countdown Urgency Ticker */}
        <PromoTicker />

        {/* App Top Header with ASA Logo & Controls */}
        <TopHeader />

        {/* Main Landing Page Sections */}
        <main>
          <HeroSection onSelectBike={handleSelectBike} />

          {/* Special Focus Highlight: Penitipan Koper di Pelabuhan Sanur Menuju Nusa Penida */}
          <SanurTransitBanner />

          {/* Interactive Smart Price Calculator (10% Discount) */}
          <Calculator 
            selectedBikeId={selectedBikeId} 
            onBikeChange={handleSelectBike} 
          />

          {/* 13 Fleet Showcase */}
          <FleetGrid onSelectBike={handleSelectBike} />

          {/* Sanur Port Transit & Storage Hub Services */}
          <SanurHubServices />

          {/* Google 5.0 Star Reviews & Social Proof */}
          <GoogleReviews />

          {/* Travel Experience Reel */}
          <ExperienceReel />

          {/* Location & Payment Section (HUBUNGI KAMI, 07.00-18.00) */}
          <LocationSection />

          {/* FAQ Accordion */}
          <FaqSection />
        </main>

        {/* Footer */}
        <footer className="py-8 px-4 bg-slate-900 text-slate-400 text-center space-y-3 text-xs border-t border-slate-800">
          <div className="flex justify-center items-center">
            <AsaLogo className="h-8 w-auto" isDark={true} />
          </div>
          <p className="text-slate-400 text-[11px] max-w-md mx-auto">
            {t('footer.tagline')}
          </p>
          <p className="text-sky-400 text-[10px] font-semibold">
            {OFFICE_NAME} · {OPERATING_HOURS}
          </p>
          <p className="text-slate-500 text-[10px]">
            {t('footer.copyright')}
          </p>
        </footer>

        {/* Bottom Mobile Navigation */}
        <BottomNav />

        {/* Real-time Floating Social Proof Toasts */}
        <LiveProofToast />

      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <MainContent />
    </LanguageProvider>
  );
};

export default App;
