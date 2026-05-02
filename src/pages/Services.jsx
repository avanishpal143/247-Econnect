import { motion } from 'framer-motion';
import { Zap, Shield, HeadphonesIcon, Globe, TrendingUp, Lock } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';
import ServicesGrid from '../components/sections/ServicesGrid';
import CTASection from '../components/sections/CTASection';

const platformFeatures = [
  { icon: Zap, title: 'LIGHTNING FAST', desc: '5-second OTP delivery with 99.99% uptime SLA. Our infrastructure is built for speed at scale.', color: 'text-amber-500' },
  { icon: Shield, title: 'ENTERPRISE SECURITY', desc: 'ISO 27001 certified. End-to-end encryption, GDPR compliance, and SOC 2 Type II audited infrastructure.', color: 'text-indigo-500' },
  { icon: HeadphonesIcon, title: '24/7 SUPPORT', desc: "Dedicated account managers and round-the-clock technical support so you're never left stranded.", color: 'text-emerald-500' },
  { icon: Globe, title: 'GLOBAL REACH', desc: 'Send messages to 190+ countries with local carrier partnerships ensuring maximum deliverability.', color: 'text-sky-500' },
  { icon: TrendingUp, title: 'REAL-TIME ANALYTICS', desc: 'Granular delivery reports, open rates, click tracking, and conversion analytics in one dashboard.', color: 'text-violet-500' },
  { icon: Lock, title: 'DLT COMPLIANT', desc: 'Fully TRAI-compliant with automated DLT registration, template management, and sender ID verification.', color: 'text-rose-500' },
];

export default function Services() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">Services</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Comprehensive Communication Solutions
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            One platform. Six powerful channels. Everything you need to reach your customers wherever they are — at enterprise scale.
          </motion.p>
        </div>
      </section>

      <ServicesGrid />

      {/* Why Our Platform */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">Platform Advantages</p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">WHY OUR PLATFORM</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">Built for reliability, designed for developers, trusted by 1,000+ businesses.</p>
            <div className="flex justify-center gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            </div>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platformFeatures.map((feature) => (
              <motion.div key={feature.title} variants={fadeInUp} className="bg-white border border-gray-100 p-7 hover:border-gray-300 hover:shadow-sm transition-all duration-300">
                <feature.icon className={`w-8 h-8 ${feature.color} mb-4`} strokeWidth={1.5} />
                <h3 className="text-sm font-black text-gray-900 tracking-tight mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
