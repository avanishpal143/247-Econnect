import Hero, { HeroMetrics } from '../components/sections/Hero';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import AboutPreview from '../components/sections/AboutPreview';
import ServicesGrid from '../components/sections/ServicesGrid';
import WhyConnect from '../components/sections/WhyConnect';
import Features from '../components/sections/Features';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';
import SEOMeta from '../components/shared/SEOMeta';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SEOMeta
        title="Carrier-Grade SMS Termination & Voice Routing"
        description="E-Connect provides high-performance SMS termination, OTP delivery, voice routing, and SMPP connectivity for enterprises and telecom operators across 190+ countries."
        path="/"
      />
      <Hero />
      <HeroMetrics />
      <WhyChooseUs />
      <AboutPreview />
      <ServicesGrid />
      <WhyConnect />
      <Features />
      <Testimonials />
      <CTASection />
    </div>
  );
}
