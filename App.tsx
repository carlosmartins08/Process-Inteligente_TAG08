import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { Hero } from './components/Hero';
import { Clients } from './components/Clients';
import { Problem } from './components/Problem';
import { Calculator } from './components/Calculator';
import { Authority } from './components/Authority';
import { Process } from './components/Process';
import { TargetAudience } from './components/TargetAudience';
import { FundStatus } from './components/FundStatus';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { SebraeOffer } from './components/SebraeOffer';
import { Footer } from './components/Footer';
import { FloatingCTA } from './components/FloatingCTA';
import { CookieConsent } from './components/CookieConsent';
import { ScrollProgress } from './components/ScrollProgress';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <div className="font-sans antialiased text-brand-black bg-brand-black min-h-screen selection:bg-brand-accent selection:text-brand-black pb-12 md:pb-0">
        <ScrollProgress />
        <Hero />
        <main>
          <Clients />
          <Problem />
          <Calculator />
          <Authority />
          <Process />
          <TargetAudience />
          {/* Urgência antes da Oferta */}
          <FundStatus />
          <SebraeOffer />
          <Testimonials />
          <FAQ />
        </main>
        <Footer />
        <FloatingCTA />
        <CookieConsent />
      </div>
    </LanguageProvider>
  );
};

export default App;
