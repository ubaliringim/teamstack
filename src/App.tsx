import React from 'react';

// Components
import { Header, Footer } from './components/layout';
import { HeroSection, ServicesSection, PortfolioSection, AboutSection, ContactSection } from './components/sections';
import FloatingContactButton from './components/ui/FloatingContactButton';

function App() {

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <HeroSection />

      {/* Services Section */}
      <ServicesSection />

      {/* Portfolio Section */}
      <PortfolioSection />

      {/* About Section */}
      <AboutSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Floating Contact Button */}
      <FloatingContactButton />
    </div>
  );
}

export default App;
