import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Users, Globe, HeadphonesIcon, Activity,
  MessageSquare, Smartphone, Phone,
  ArrowRight, CheckCircle, Building2, Stethoscope,
  ShoppingCart, Radio, Layers
} from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';
import CTASection from '../components/sections/CTASection';
import SEOMeta from '../components/shared/SEOMeta';

const milestones = [
  { year: '2018', title: 'Founded', desc: 'E-Connect was founded to simplify global communication infrastructure for enterprises and telecom operators worldwide.' },
  { year: '2019', title: 'SMS Platform Launch', desc: 'Launched carrier-grade SMS termination platform with direct operator interconnects across India.' },
  { year: '2021', title: 'Global Expansion', desc: 'Extended carrier connectivity to 100+ countries, enabling A2P messaging for international enterprises.' },
  { year: '2022', title: 'ISO 27001 Certified', desc: 'Achieved ISO 27001 certification, reinforcing our commitment to data security and operational standards.' },
  { year: '2023', title: 'Voice Routing Launch', desc: 'Expanded into CLI and non-CLI voice routing with global coverage and HD voice quality.' },
  { year: '2024', title: '800+ Carrier Connections', desc: 'Reached 800+ direct carrier connections across 190+ countries with 120M+ messages per month.' },
];

const whatWeDo = [
  {
    icon: MessageSquare,
    title: 'A2P Messaging',
    desc: 'Application-to-person SMS delivery via direct carrier routes — no grey routes, no middlemen.',
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    icon: Smartphone,
    title: 'OTP Delivery',
    desc: 'Sub-5-second OTP delivery with priority routing and automatic retry logic for critical authentication flows.',
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    icon: Globe,
    title: 'Carrier Routing',
    desc: 'Intelligent routing across 800+ carrier connections with real-time path selection for optimal delivery rates.',
    color: 'text-sky-500',
    bg: 'bg-sky-50',
  },
  {
    icon: Phone,
    title: 'Enterprise Communication',
    desc: 'End-to-end messaging infrastructure for enterprises — bulk campaigns, transactional alerts, and SMPP connectivity.',
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
];

const strengths = [
  { text: 'Direct carrier integrations across 190+ countries', accent: 'bg-indigo-500' },
  { text: 'Real-time delivery monitoring and NOC support', accent: 'bg-emerald-500' },
  { text: 'Scalable messaging infrastructure with redundant failover', accent: 'bg-sky-500' },
  { text: 'Optimized routing systems for low latency', accent: 'bg-amber-500' },
  { text: '24/7 operational support from telecom engineers', accent: 'bg-violet-500' },
  { text: 'Fraud and spam protection on all routes', accent: 'bg-rose-500' },
];

const industries = [
  {
    icon: Building2,
    name: 'Fintech',
    desc: 'OTP delivery, transaction alerts, fraud notifications',
    useCases: ['Payment OTPs', 'Fraud alerts', 'Account notifications'],
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    border: 'border-t-indigo-500',
  },
  {
    icon: Stethoscope,
    name: 'Healthcare',
    desc: 'Appointment reminders, patient alerts, compliance messaging',
    useCases: ['Appointment reminders', 'Patient alerts', 'Prescription updates'],
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
    border: 'border-t-emerald-500',
  },
  {
    icon: ShoppingCart,
    name: 'E-commerce',
    desc: 'Order updates, delivery notifications, promotional campaigns',
    useCases: ['Order confirmations', 'Delivery tracking', 'Promo campaigns'],
    color: 'text-sky-500',
    bg: 'bg-sky-50',
    border: 'border-t-sky-500',
  },
  {
    icon: Radio,
    name: 'Telecom',
    desc: 'Carrier interconnects, traffic termination, routing optimization',
    useCases: ['Traffic termination', 'Carrier interconnects', 'Route optimization'],
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-t-amber-500',
  },
  {
    icon: Layers,
    name: 'Enterprise Platforms',
    desc: 'A2P messaging, bulk campaigns, SMPP connectivity',
    useCases: ['Bulk campaigns', 'SMPP connectivity', 'API integration'],
    color: 'text-violet-500',
    bg: 'bg-violet-50',
    border: 'border-t-violet-500',
  },
];

const stats = [
  { icon: Users,          value: '1,000+',  label: 'Enterprise Clients',   color: 'text-indigo-500', bg: 'bg-indigo-50',  iconColor: 'text-indigo-600' },
  { icon: Globe,          value: '190+',    label: 'Countries Covered',    color: 'text-emerald-500', bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  { icon: Activity,       value: '800+',    label: 'Carrier Connections',  color: 'text-rose-500',   bg: 'bg-rose-50',    iconColor: 'text-rose-600' },
  { icon: HeadphonesIcon, value: '24/7',    label: 'NOC Support',          color: 'text-amber-500',  bg: 'bg-amber-50',   iconColor: 'text-amber-600' },
];

export default function About() {
  return (
    <div className="overflow-hidden">

      {/* ── Hero ── */}
      <section className="relative pt-20 pb-24 bg-gray-900 overflow-hidden">
      <SEOMeta
        title="About E-Connect | Business Communication Platform India"
        description="E-Connect is India's trusted business communication platform providing Bulk WhatsApp Marketing, SMS, Voice Call Automation, and WhatsApp API services. Delhi NCR office. Serving enterprises nationwide."
        path="/about"
        keywords="about E-Connect India, business communication company India, WhatsApp marketing company Delhi, bulk SMS provider India, voice call service India"
      />
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
            className="text-xs font-bold tracking-[0.25em] text-indigo-400 uppercase mb-5"
          >
            About E-Connect
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-[1.05]"
          >
            Global Messaging Infrastructure for Enterprises & Operators
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10"
          >
            Founded to simplify global communication, E-Connect provides high-performance SMS and voice infrastructure for enterprises and telecom operators worldwide.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-3.5 bg-indigo-600 text-white text-xs font-black tracking-widest hover:bg-indigo-700 transition-colors">
              CONTACT SALES <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/services" className="inline-flex items-center gap-2 px-8 py-3.5 border border-white/30 text-white text-xs font-black tracking-widest hover:border-white/60 transition-colors">
              VIEW SERVICES
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100"
          >
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp} className="py-10 px-6 text-center">
                <div className={`w-12 h-12 ${stat.bg} flex items-center justify-center mx-auto mb-3`}>
                  <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
                </div>
                <div className={`text-3xl font-black ${stat.color} mb-1 tracking-tight`}>{stat.value}</div>
                <div className="text-xs text-gray-500 tracking-widest uppercase">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Intro + What We Do ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left — intro copy */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <p className="text-xs font-bold tracking-[0.25em] text-indigo-500 uppercase mb-3">Who We Are</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-5 leading-tight">
                HIGH-PERFORMANCE MESSAGING INFRASTRUCTURE
              </h2>
              <div className="flex gap-1.5 mb-7">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <p className="text-gray-600 mb-5 leading-relaxed text-[15px]">
                E-Connect operates carrier-grade A2P messaging and voice routing infrastructure. We specialize in OTP delivery, carrier routing, enterprise communication, and bulk SMS campaigns — all delivered through direct carrier interconnects with no grey routes.
              </p>
              <p className="text-gray-500 mb-10 leading-relaxed text-sm">
                Our redundant infrastructure ensures message throughput at scale, with real-time monitoring and 24/7 NOC support to maintain delivery optimization across all routes.
              </p>

              {/* Core Strengths */}
              <h3 className="text-xs font-black tracking-[0.2em] text-gray-900 uppercase mb-5">Core Strengths</h3>
              <ul className="space-y-3">
                {strengths.map((s) => (
                  <li key={s.text} className="flex items-start gap-3">
                    <span className={`w-1.5 h-1.5 rounded-full ${s.accent} flex-shrink-0 mt-2`} />
                    <span className="text-sm text-gray-600 leading-relaxed">{s.text}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Right — What We Do cards */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
              <p className="text-xs font-bold tracking-[0.25em] text-indigo-500 uppercase mb-3">What We Do</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-5 leading-tight">
                OUR CORE CAPABILITIES
              </h2>
              <div className="flex gap-1.5 mb-7">
                <span className="w-2 h-2 rounded-full bg-amber-400" />
                <span className="w-2 h-2 rounded-full bg-indigo-400" />
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {whatWeDo.map((item) => (
                  <motion.div
                    key={item.title}
                    variants={fadeInUp}
                    className="bg-gray-50 border border-gray-100 p-5 hover:border-gray-200 hover:shadow-sm transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 ${item.bg} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                      <item.icon className={`w-5 h-5 ${item.color}`} />
                    </div>
                    <h4 className="text-sm font-black text-gray-900 tracking-tight mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="mb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-indigo-500 uppercase mb-3">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">COMPANY MILESTONES</h2>
            <div className="flex gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
          </motion.div>

          <motion.div
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}
            className="relative pl-8 border-l-2 border-indigo-100 max-w-2xl"
          >
            {milestones.map((m, i) => (
              <motion.div key={m.year} variants={fadeInUp} className="relative mb-10 last:mb-0">
                <div className="absolute -left-[2.85rem] top-0 w-10 h-10 bg-indigo-600 flex items-center justify-center">
                  <span className="text-[10px] font-black text-white tracking-wider">{m.year}</span>
                </div>
                <div className="pl-2">
                  <h3 className="text-sm font-black text-gray-900 mb-1.5 tracking-tight">{m.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Industries Served ── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-14">
            <p className="text-xs font-bold tracking-[0.25em] text-indigo-500 uppercase mb-3">Industries</p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-3">INDUSTRIES WE SERVE</h2>
            <p className="text-gray-500 text-sm max-w-lg mx-auto">
              Trusted by enterprises and operators across critical sectors that demand reliable, high-throughput messaging infrastructure.
            </p>
            <div className="flex justify-center gap-1.5 mt-5">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
          </motion.div>

          <motion.div
            initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}
            className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {industries.map((ind) => (
              <motion.div
                key={ind.name}
                variants={fadeInUp}
                className={`bg-white border border-gray-100 border-t-4 ${ind.border} p-6 hover:shadow-md transition-all duration-300 group`}
              >
                <div className={`w-10 h-10 ${ind.bg} flex items-center justify-center mb-4 group-hover:scale-105 transition-transform`}>
                  <ind.icon className={`w-5 h-5 ${ind.color}`} />
                </div>
                <h3 className="text-sm font-black text-gray-900 tracking-tight mb-2">{ind.name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">{ind.desc}</p>
                <ul className="space-y-1">
                  {ind.useCases.map((uc) => (
                    <li key={uc} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <CheckCircle className={`w-3 h-3 ${ind.color} flex-shrink-0`} />
                      {uc}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
