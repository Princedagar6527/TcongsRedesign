import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Services from './components/Services';
import Process from './components/Process';
import CTASection from './components/CTASection';
import FAQSection from './components/FAQSection';
import ContactSection from './components/ContactSection'; 
import Footer from './components/Footer'; 

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <Services />
      <Process />
      <CTASection />
      <FAQSection />
      <ContactSection /> 
      <Footer /> 
    </div>
  );
}

export default App;