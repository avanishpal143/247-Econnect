import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    tag: 'QUALITY. RELIABILITY. SCALE.',
    title: 'Connect & Engage Customers with Multi-Channel Messaging',
    sub: 'Enterprise-grade SMS, WhatsApp, RCS & Voice solutions trusted by 1,000+ businesses across India.',
    cta: { label: 'GET STARTED FREE', to: '/contact' },
    cta2: { label: 'VIEW PRICING', to: '/pricing' },
    bg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80',
  },
  {
    tag: 'FAST. SECURE. COMPLIANT.',
    title: 'OTP Delivery in Under 5 Seconds — Guaranteed',
    sub: 'ISO 27001 certified platform with 99.99% uptime SLA and TRAI-compliant DLT infrastructure.',
    cta: { label: 'EXPLORE SMS API', to: '/solutions/bulk-sms' },
    cta2: { label: 'LEARN MORE', to: '/services' },
    bg: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=1600&q=80',
  },
  {
    tag: 'WHATSAPP. RCS. EMAIL. VOICE.',
    title: 'One Platform for All Your Customer Communications',
    sub: 'Reach customers on their preferred channel — from WhatsApp Business API to Google RCS and beyond.',
    cta: { label: 'SEE ALL SOLUTIONS', to: '/solutions' },
    cta2: { label: 'FREE TRIAL', to: '/contact' },
    bg: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (idx) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
  };
  const prev = () => go((current - 1 + slides.length) % slides.length);
  const next = () => go((current + 1) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [current]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background images */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img
            src={slide.bg}
            alt=""
            className="w-full h-full object-cover"
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-3xl"
            >
              {/* Tag */}
              <motion.p
                initial={{ opacity: 0, letterSpacing: '0.1em' }}
                animate={{ opacity: 1, letterSpacing: '0.25em' }}
                transition={{ delay: 0.1, duration: 0.5 }}
                className="text-xs font-bold tracking-[0.25em] text-white/60 uppercase mb-6"
              >
                {slide.tag}
              </motion.p>

              {/* Title */}
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.05] mb-6 uppercase tracking-tight">
                {slide.title}
              </h1>

              {/* Sub */}
              <p className="text-lg text-white/70 max-w-xl mb-10 leading-relaxed font-light">
                {slide.sub}
              </p>

              {/* CTAs — Hygge style: outlined rectangular buttons */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to={slide.cta.to}
                  className="inline-flex items-center px-8 py-3.5 border-2 border-white text-white text-sm font-bold tracking-widest hover:bg-white hover:text-gray-900 transition-all duration-300"
                >
                  {slide.cta.label}
                </Link>
                <Link
                  to={slide.cta2.to}
                  className="inline-flex items-center px-8 py-3.5 border-2 border-white/40 text-white/80 text-sm font-bold tracking-widest hover:border-white hover:text-white transition-all duration-300"
                >
                  {slide.cta2.label}
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Prev / Next arrows — Hygge style */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white transition-colors"
        aria-label="Next slide"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Dot indicators — bottom center */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-400 ${
              i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
