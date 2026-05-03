import { motion } from 'framer-motion';
import { Shield, Zap, HeadphonesIcon, Globe, TrendingUp, Lock } from 'lucide-react';

const features = [
  {
    Icon: Zap,
    title: 'Lightning Fast Delivery',
    description: 'OTP and transactional messages delivered in under 5 seconds with our optimized routing engine.',
    color: 'text-amber-500',
  },
  {
    Icon: Shield,
    title: 'ISO 27001 Certified',
    description: 'Enterprise-grade security with end-to-end encryption, TRAI compliance, and data residency in India.',
    color: 'text-indigo-500',
  },
  {
    Icon: HeadphonesIcon,
    title: '24/7 Dedicated Support',
    description: 'Round-the-clock expert support via phone, email, and WhatsApp — no bots, real humans.',
    color: 'text-emerald-500',
  },
  {
    Icon: Globe,
    title: '190+ Country Reach',
    description: 'Send messages globally with local number support and carrier-grade infrastructure worldwide.',
    color: 'text-sky-500',
  },
  {
    Icon: TrendingUp,
    title: 'Real-time Analytics',
    description: 'Comprehensive dashboards with delivery reports, click tracking, and campaign performance insights.',
    color: 'text-violet-500',
  },
  {
    Icon: Lock,
    title: 'No Lock-in Contracts',
    description: 'Flexible pay-as-you-go pricing with no hidden fees, no setup costs, and cancel anytime.',
    color: 'text-rose-500',
  },
];

const container = {
  initial: {},
  animate: { transition: { staggerChildren: 0.08 } },
};
const item = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* ── Header — exact Hygge style ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-3">
            HELLO! WELCOME TO ECONNECT
          </h2>
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            a communication platform which is suitable for{' '}
            <strong className="text-gray-700 font-semibold">fintech startups</strong>,{' '}
            <strong className="text-gray-700 font-semibold">enterprise brands</strong>,{' '}
            <strong className="text-gray-700 font-semibold">healthcare providers</strong>{' '}
            or any business that needs reliable messaging
          </p>
          {/* Hygge dot separator */}
          <div className="flex justify-center gap-1.5 mt-5">
            <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
            <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
          </div>
        </motion.div>

        {/* ── Icon grid — 2 rows × 3 cols, plain icons like Hygge ── */}
        <motion.div
          variants={container}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-x-10 gap-y-12"
        >
          {features.map(({ Icon, title, description, color }) => (
            <motion.div
              key={title}
              variants={item}
              className="text-center group"
            >
              <div className="flex justify-center mb-4">
                <Icon
                  className={`w-12 h-12 ${color} group-hover:scale-110 transition-transform duration-300`}
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xs font-black tracking-[0.18em] text-gray-800 uppercase mb-2">
                {title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-[220px] mx-auto">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
