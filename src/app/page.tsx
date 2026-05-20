import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import StatsBar from '@/components/StatsBar';
import AboutSection from '@/components/AboutSection';
import EcosystemSection from '@/components/EcosystemSection';
import FeaturesSection from '@/components/FeaturesSection';
import AudienceSection from '@/components/AudienceSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import RecognitionSection from '@/components/RecognitionSection';
import CTASection from '@/components/CTASection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <EcosystemSection />
        <FeaturesSection />
        <AudienceSection />
        <TestimonialsSection />
        <RecognitionSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
