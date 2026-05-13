import Hero, { HeroMetrics } from '../components/sections/Hero';
import WhyChooseUs from '../components/sections/WhyChooseUs';
import AboutPreview from '../components/sections/AboutPreview';
import ServicesGrid from '../components/sections/ServicesGrid';
import WhyConnect from '../components/sections/WhyConnect';
import Features from '../components/sections/Features';
import Testimonials from '../components/sections/Testimonials';
import CTASection from '../components/sections/CTASection';
import SEOMeta from '../components/shared/SEOMeta';
import HomeFAQ from '../components/sections/HomeFAQ';

const homeSchema = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is Bulk WhatsApp Marketing?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Bulk WhatsApp Marketing is the process of sending promotional or transactional messages to a large number of customers via WhatsApp using the official WhatsApp Business API. E-Connect provides a compliant, high-delivery bulk WhatsApp marketing platform for businesses across India."
        }
      },
      {
        "@type": "Question",
        "name": "Does E-Connect provide WhatsApp API services in India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. E-Connect is an official WhatsApp API provider in India. We offer WhatsApp Business API integration, chatbot automation, bulk messaging, and campaign management for businesses of all sizes across India."
        }
      },
      {
        "@type": "Question",
        "name": "What bulk SMS services does E-Connect offer?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "E-Connect offers carrier-grade bulk SMS services including transactional SMS, promotional SMS, OTP delivery, and A2P messaging with direct carrier routes, TRAI DLT compliance, and real-time delivery analytics across India."
        }
      },
      {
        "@type": "Question",
        "name": "Does E-Connect offer voice call automation services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. E-Connect provides voice call automation services including IVR systems, outbound voice broadcasting, automated call campaigns, and CLI/non-CLI voice routing for enterprises across India."
        }
      },
      {
        "@type": "Question",
        "name": "Is E-Connect available across India?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. E-Connect serves businesses across all major cities in India including Delhi NCR, Mumbai, Bangalore, Hyderabad, Chennai, Pune, Kolkata, and more. Our office is based in New Delhi and we provide services nationwide."
        }
      },
      {
        "@type": "Question",
        "name": "What is the pricing for bulk SMS and WhatsApp services?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "E-Connect offers flexible, volume-based pricing starting from ₹999/month for bulk SMS and WhatsApp services. Enterprise plans with custom pricing are available for high-volume businesses. Contact our sales team for a custom quote."
        }
      }
    ]
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://24x7econnect.com/#webpage",
    "url": "https://24x7econnect.com",
    "name": "E-Connect — Bulk WhatsApp Marketing & Business Communication Platform India",
    "description": "India's trusted platform for Bulk WhatsApp Marketing, WhatsApp API, Bulk SMS, Voice Call Automation, and Business Communication. Serving enterprises across Delhi NCR and all of India.",
    "isPartOf": { "@id": "https://24x7econnect.com/#website" },
    "about": { "@id": "https://24x7econnect.com/#organization" },
    "inLanguage": "en-IN"
  }
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <SEOMeta
        title="Bulk WhatsApp Marketing & Business Communication Platform India"
        description="E-Connect — India's trusted platform for Bulk WhatsApp Marketing, WhatsApp API, Bulk SMS, Voice Call Automation & Business Communication. Delhi NCR office. Serving enterprises nationwide."
        path="/"
        keywords="bulk WhatsApp marketing India, WhatsApp API provider India, bulk SMS service India, voice call automation India, business communication platform India, WhatsApp marketing company Delhi, bulk SMS provider Delhi NCR"
        schema={homeSchema}
      />
      <Hero />
      <HeroMetrics />
      <WhyChooseUs />
      <AboutPreview />
      <ServicesGrid />
      <WhyConnect />
      <Features />
      <Testimonials />
      <HomeFAQ />
      <CTASection />
    </div>
  );
}
