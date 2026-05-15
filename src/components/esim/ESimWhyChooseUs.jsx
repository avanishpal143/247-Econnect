import { motion } from 'framer-motion';
import { Server, Globe, Zap, Map, Headphones, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: Server,
    title: 'Telecom-Backed Infrastructure',
    desc: 'Powered by 24x7 E-Connect\'s carrier-grade network — the same infrastructure trusted by 1,000+ enterprises across India.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
  },
  {
    icon: Globe,
    title: 'Reliable International Coverage',
    desc: '180+ countries, 800+ carrier connections. We route through the best available network at your destination automatically.',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
  {
    icon: Zap,
    title: 'Instant Activation',
    desc: 'Scan, activate, connect. Your eSIM is ready in under 2 minutes — no store visits, no waiting for delivery.',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  {
    icon: Map,
    title: 'Multi-Country Support',
    desc: 'One eSIM, multiple countries. Regional plans cover entire continents so you never need to switch plans mid-trip.',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
  },
  {
    icon: Headphones,
    title: '24×7 Assistance',
    desc: 'Our support team is available around the clock via WhatsApp, email, and phone — in English and Hindi.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Compliant',
    desc: 'ISO 27001-aligned infrastructure. Your data and payment information are protected with enterprise-grade security.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
  },
];

export default function ESimWhyChooseUs() {
  return (
    <section id="why-esim" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0B1628]" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-5">
            <span className="text-cyan-400 text-xs font-semibold tracking-[0.15em] uppercase">Why Choose Us</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Enterprise-Grade eSIM for Everyone
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            Built on the same telecom infrastructure that powers India's largest enterprises — now available for every traveler.
          </p>
        </motion.div>

        {/* Feature grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className={`group rounded-2xl border ${f.border} bg-[#071120]/60 p-6 hover:bg-[#071120]/80 transition-all duration-300 hover:scale-[1.02]`}
            >
              <div className={`w-12 h-12 rounded-xl ${f.bg} border ${f.border} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <f.icon className={`w-5 h-5 ${f.color}`} />
              </div>
              <h3 className="text-white font-bold text-base mb-2">{f.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-14 rounded-2xl border border-white/[0.06] bg-[#071120]/60 backdrop-blur-sm p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { v: '180+', l: 'Countries' },
              { v: '800+', l: 'Carrier Connections' },
              { v: '99.9%', l: 'Network Uptime' },
              { v: '24/7', l: 'Customer Support' },
            ].map((s) => (
              <div key={s.l}>
                <div className="text-3xl font-black text-cyan-400 mb-1">{s.v}</div>
                <div className="text-white/40 text-xs tracking-wider uppercase">{s.l}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
