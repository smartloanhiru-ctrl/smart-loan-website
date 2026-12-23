import React from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { SecurityBanner } from './components/SecurityBanner';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection, WhyChooseSection } from './components/ServicesSection';
import { AboutSection, OffersSection } from './components/OffersAndAbout';
import { NewsSection } from './components/NewsSection';
import { BranchesSection, ContactSection } from './components/BranchesAndContact';
import { DirectorsSection } from './components/DirectorsSection';
import { ManagersSection } from './components/ManagersSection';
import { SnowEffect } from './components/SnowEffect';
import { Footer } from './components/Footer';
import { AdminPortal } from './components/admin/AdminPortal';

const AppContent: React.FC = () => {
  const { isAdminRoute } = useSite();

  if (isAdminRoute) {
    return <AdminPortal />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SnowEffect />
      <SecurityBanner />
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <AboutSection />
        <BranchesSection />
        <ContactSection />
        <DirectorsSection />
        <OffersSection />
        <NewsSection />
        <ManagersSection />
      </main>
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <SiteProvider>
      <AppContent />
    </SiteProvider>
  );
};

export default App;
