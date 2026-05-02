import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Smartphone, Mail, Phone, Globe, FileCheck, ArrowRight } from 'lucide-react';
import { fadeInUp } from '../../lib/utils';

const categories = ['All', 'Messaging', 'Voice', 'Email', 'Compliance'];

const services = [
  {
    icon: MessageSquare,
    title: 'WhatsApp Business API',
    description: 'Powerful conversation platform with chatbots, broadcasts, payments, and rich media support for maximum customer engagement.',
    features: ['Chatbot Builder', 'Broadcast Campaigns', 'Live Agent Chat', 'Payment Integration'],
    category: 'Messaging',
    popular: true,
    link: '/solutions/whatsapp-business',
    accent: 'from-emerald-400 to-teal-500',
    iconBg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    icon: Smartphone,
    title: 'Bulk SMS & OTP',
    description: 'Instant 5-second OTP delivery via ISO-certified APIs with 99.99% uptime and rich media SMS capabilities.',
    features: ['5-sec OTP Delivery', 'DLT Compliant', 'Unlimited Validity', 'Real-time Analytics'],
    category: 'Messaging',
    link: '/solutions/bulk-sms',
    accent: 'from-indigo-400 to-violet-500',
    iconBg: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
  {
    icon: Globe,
    title: 'Google RCS Messaging',
    description: 'Next-gen Rich Communication Services with interactive cards, verified branding, and read receipts in native messaging.',
    features: ['Rich Media Cards', 'Interactive Buttons', 'Verified Sender ID', 'Read Receipts'],
    category: 'Messaging',
    link: '/solutions/google-rcs',
    accent: 'from-sky-400 to-blue-500',
    iconBg: 'bg-sky-50',
    iconColor: 'text-sky-600',
  },
  {
    icon: Phone,
    title: 'Voice & IVR',
    description: 'Crystal-clear voice solutions including outbound dialing, IVR systems, missed call services, and call analytics.',
    features: ['Outbound Dialing', 'Smart IVR', 'Click-to-Call', 'Call Analytics'],
    category: 'Voice',
    link: '/solutions/voice-ivr',
    accent: 'from-orange-400 to-amber-500',
    iconBg: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Mail,
    title: 'Email Marketing API',
    description: 'Intelligent email delivery with advanced analytics, A/B testing, and seamless integrations for marketing automation.',
    features: ['Smart Delivery', 'A/B Testing', 'Advanced Analytics', 'REST API'],
    category: 'Email',
    link: '/solutions/email-marketing',
    accent: 'from-rose-400 to-pink-500',
    iconBg: 'bg-rose-50',
    iconColor: 'text-rose-600',
  },
  {
    icon: FileCheck,
    title: 'DLT Registration',
    description: 'Hassle-free TRAI-compliant DLT registration with expert guidance through entity setup and template approval.',
    features: ['TRAI Compliant', 'Expert Guidance', 'Fast Processing', 'End-to-End Support'],
    category: 'Compliance',
    link: '/solutions/dlt-registration',
    accent: 'from-violet-400 to-purple-500',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
];

export default function ServicesGrid() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? services : services.filter((s) => s.category === active);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3 tracking-tight">
            THE PRODUCT GALLERY
          </h2>
          <p className="text-gray-500 text-base">
            communication products built with enterprise-grade reliability and developer-first APIs
          </p>

          {/* Filter tabs — Hygge style */}
          <div className="flex flex-wrap justify-center gap-1 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 text-xs font-bold tracking-widest uppercase transition-all duration-200 ${
                  active === cat
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-500 border border-gray-200 hover:border-gray-400 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((service, i) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="relative group bg-white border border-gray-100 hover:border-transparent hover:shadow-soft-lg transition-all duration-300 overflow-hidden"
              >
                {/* Top gradient bar */}
                <div className={`h-1 w-full bg-gradient-to-r ${service.accent}`} />

                {service.popular && (
                  <span className="absolute top-4 right-4 px-2.5 py-1 text-xs font-bold bg-gray-900 text-white tracking-wider">
                    POPULAR
                  </span>
                )}

                <div className="p-7">
                  <div className={`w-14 h-14 rounded-xl ${service.iconBg} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform`}>
                    <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                  </div>

                  <h3 className="text-base font-black text-gray-900 mb-2 tracking-tight group-hover:text-indigo-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm text-gray-500 mb-5 leading-relaxed">{service.description}</p>

                  <ul className="space-y-1.5 mb-6">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.accent} flex-shrink-0`} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={service.link}
                    className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-gray-900 hover:text-indigo-600 transition-colors group/link"
                  >
                    EXPLORE MORE
                    <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 border-2 border-gray-900 text-gray-900 text-xs font-bold tracking-widest hover:bg-gray-900 hover:text-white transition-all duration-300"
          >
            VIEW ALL SERVICES <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
