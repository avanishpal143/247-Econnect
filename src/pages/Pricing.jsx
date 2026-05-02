import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';
import CTASection from '../components/sections/CTASection';

const plans = [
  {
    name: 'STARTER', price: '₹999', period: '/mo',
    desc: 'Perfect for small businesses getting started with digital communication.',
    topBar: 'bg-indigo-500', featured: false,
    cardClass: 'bg-white border border-gray-200',
    nameClass: 'text-gray-900', priceClass: 'text-gray-900', descClass: 'text-gray-500', checkColor: 'text-indigo-500',
    features: ['10,000 SMS / month', 'WhatsApp Business API', 'Basic Analytics Dashboard', 'Email Support', 'DLT Registration Assistance', '99.9% Uptime SLA'],
    cta: 'GET STARTED', ctaClass: 'border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white', link: '/contact',
  },
  {
    name: 'GROWTH', price: '₹2,999', period: '/mo',
    desc: 'For growing businesses that need more volume and advanced features.',
    topBar: 'bg-indigo-500', featured: true, badge: 'MOST POPULAR',
    cardClass: 'bg-gray-900 border border-gray-700',
    nameClass: 'text-white', priceClass: 'text-white', descClass: 'text-gray-400', checkColor: 'text-indigo-400',
    features: ['50,000 SMS / month', 'WhatsApp + RCS + Voice', 'Advanced Analytics & Reports', 'Priority 24/7 Support', 'Dedicated Account Manager', 'API Access & Webhooks', '99.99% Uptime SLA'],
    cta: 'GET STARTED', ctaClass: 'bg-indigo-600 text-white hover:bg-indigo-700', link: '/contact',
  },
  {
    name: 'ENTERPRISE', price: 'Custom', period: '',
    desc: 'Tailored solutions for large enterprises with custom volume and SLAs.',
    topBar: 'bg-emerald-500', featured: false,
    cardClass: 'bg-white border border-gray-200',
    nameClass: 'text-gray-900', priceClass: 'text-gray-900', descClass: 'text-gray-500', checkColor: 'text-emerald-500',
    features: ['Unlimited SMS volume', 'All channels included', 'Custom Integrations', 'Dedicated Infrastructure', 'SLA-backed Support', 'On-premise deployment option', 'Custom Compliance & Security'],
    cta: 'CONTACT SALES', ctaClass: 'border-2 border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white', link: '/contact',
  },
];

const faqs = [
  { q: 'Is there a free trial available?', a: 'Yes! All plans come with a 14-day free trial. No credit card required to get started.' },
  { q: 'Can I change my plan later?', a: 'Absolutely. You can upgrade or downgrade your plan at any time from your dashboard.' },
  { q: 'Are there any hidden fees?', a: 'No hidden fees. The price you see is what you pay. Volume discounts are available for high-usage accounts.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit/debit cards, UPI, net banking, and bank transfers for enterprise accounts.' },
  { q: 'Do you offer refunds?', a: "We offer a 30-day money-back guarantee on all paid plans if you're not satisfied." },
  { q: 'Is DLT registration included?', a: 'DLT registration assistance is included in all plans. Our compliance team will guide you through the process.' },
];

export default function Pricing() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">Pricing</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Simple, Transparent Pricing
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            No hidden fees. No contracts. Start free.
          </motion.p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-3 gap-6 items-start">
            {plans.map((plan) => (
              <motion.div key={plan.name} variants={fadeInUp} className={`relative overflow-hidden ${plan.cardClass} ${plan.featured ? 'md:-mt-4 md:mb-4' : ''}`}>
                <div className={`h-1 w-full ${plan.topBar}`} />
                {plan.badge && (
                  <div className="absolute top-5 right-5">
                    <span className="px-2.5 py-1 text-[10px] font-black tracking-widest bg-indigo-600 text-white">{plan.badge}</span>
                  </div>
                )}
                <div className="p-8">
                  <p className={`text-xs font-black tracking-[0.2em] uppercase mb-4 ${plan.nameClass}`}>{plan.name}</p>
                  <div className="flex items-end gap-1 mb-3">
                    <span className={`text-4xl font-black tracking-tight ${plan.priceClass}`}>{plan.price}</span>
                    {plan.period && <span className={`text-sm mb-1 ${plan.descClass}`}>{plan.period}</span>}
                  </div>
                  <p className={`text-sm leading-relaxed mb-8 ${plan.descClass}`}>{plan.desc}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.checkColor}`} />
                        <span className={plan.featured ? 'text-gray-300' : 'text-gray-600'}>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={plan.link} className={`flex items-center justify-center gap-2 w-full py-3.5 text-xs font-black tracking-widest transition-all duration-200 ${plan.ctaClass}`}>
                    {plan.cta} <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust badges */}
          <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }} className="flex flex-wrap justify-center gap-4 mt-10">
            {['No Setup Fees', 'Free Trial', '24/7 Support', 'Cancel Anytime', '30-Day Refund'].map((b) => (
              <span key={b} className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold bg-white border border-gray-200 px-3 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />{b}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">FAQ</p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">FREQUENTLY ASKED QUESTIONS</h2>
            <div className="flex justify-center gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            </div>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="grid md:grid-cols-2 gap-5">
            {faqs.map((faq) => (
              <motion.div key={faq.q} variants={fadeInUp} className="border border-gray-100 border-l-4 border-l-indigo-500 p-6 bg-white hover:shadow-sm transition-shadow duration-300">
                <h3 className="text-sm font-black text-gray-900 mb-2 tracking-tight">{faq.q}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
