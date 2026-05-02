import Hero from '../components/sections/Hero';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import ServicesGrid from '../components/sections/ServicesGrid';
import WhyConnect from '../components/sections/WhyConnect';
import Features from '../components/sections/Features';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';

export default function Home() {
  return (
    <div className="overflow-hidden">
      <Hero />
      <WhyChooseUs />
      <ServicesGrid />
      <WhyConnect />
      <Features />
      <Testimonials />
      <CTASection />
    </div>
  );
}
