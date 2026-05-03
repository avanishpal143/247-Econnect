import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    bg: '/Photo1.png',
    tag: 'QUALITY. RELIABILITY. SCALE.',
    title: 'Connect & Engage Customers with Multi-Channel Messaging',
    sub: 'Enterprise-grade SMS, WhatsApp, RCS & Voice solutions trusted by 1,000+ businesses across India.',
    cta:  { label: 'GET STARTED FREE', to: '/contact' },
    cta2: { label: 'VIEW PRICING',     to: '/pricing' },
  },
  {
    bg: '/Photo2.png',
    tag: 'FAST. SECURE. COMPLIANT.',
    title: 'OTP Delivery in Under 5 Seconds — Guaranteed',
    sub: 'ISO 27001 certified platform with 99.99% uptime SLA and TRAI-compliant DLT infrastructure.',
    cta:  { label: 'EXPLORE SMS API', to: '/solutions/bulk-sms' },
    cta2: { label: 'LEARN MORE',      to: '/services' },
  },
  {
    bg: '/Photo3.png',
    tag: 'WHATSAPP. RCS. EMAIL. VOICE.',
    title: 'One Platform for All Your Customer Communications',
    sub: 'Reach customers on their preferred channel — from WhatsApp Business API to Google RCS and beyond.',
    cta:  { label: 'SEE ALL SOLUTIONS', to: '/solutions' },
    cta2: { label: 'FREE TRIAL',        to: '/contact' },
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => setCurrent(c => (c + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent(c => (c - 1 + slides.length) % slides.length), []);
  const go   = useCallback((i) => setCurrent(i), []);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [next]);

  const slide = slides[current];

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">

      {/* ── Background photos with crossfade ── */}
      <AnimatePresence initial={false}>
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Photo */}
          <img
            src={slide.bg}
            alt=""
            className="w-full h-full object-cover object-center"
          />
          {/* Dark overlay — uniform, like Hygge. Enough to make white text crisp */}
          <div className="absolute inset-0 bg-black/55" />
        </motion.div>
      </AnimatePresence>

      {/* ── Content — centered like Hygge ── */}
      <div className="relative h-full flex items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl w-full"
          >
            {/* Tag */}
            <motion.p
              initial={{ opacity: 0, letterSpacing: '0.1em' }}
              animate={{ opacity: 1, letterSpacing: '0.28em' }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="text-[11px] font-bold tracking-[0.28em] text-white/60 uppercase mb-6"
            >
              {slide.tag}
            </motion.p>

            {/* Heading — Hygge style: large, bold, uppercase */}
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black text-white uppercase tracking-tight leading-[1.05] mb-6"
              style={{ textShadow: '0 2px 24px rgba(0,0,0,0.5)' }}
            >
              {slide.title}
            </h1>

            {/* Subtext */}
            <p
              className="text-base sm:text-lg text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
              style={{ textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}
            >
              {slide.sub}
            </p>

            {/* CTAs — Hygge style: outlined rectangular buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to={slide.cta.to}
                className="inline-flex items-center px-10 py-4 border-2 border-white text-white text-xs font-black tracking-[0.2em] uppercase hover:bg-white hover:text-gray-900 transition-all duration-300"
              >
                {slide.cta.label}
              </Link>
              <Link
                to={slide.cta2.to}
                className="inline-flex items-center px-10 py-4 border-2 border-white/40 text-white/85 text-xs font-black tracking-[0.2em] uppercase hover:border-white hover:text-white transition-all duration-300"
              >
                {slide.cta2.label}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Prev / Next arrows — Hygge style ── */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-10"
      >
        <ChevronLeft className="w-10 h-10" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-10"
      >
        <ChevronRight className="w-10 h-10" />
      </button>

      {/* ── Dot indicators — bottom center, Hygge style ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-400 ${
              i === current
                ? 'w-7 h-2.5 bg-white'
                : 'w-2.5 h-2.5 bg-white/35 hover:bg-white/65'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
