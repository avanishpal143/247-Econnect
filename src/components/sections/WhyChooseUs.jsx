import { motion } from 'framer-motion';
import { Shield, Zap, HeadphonesIcon, Globe, Activity, Lock } from 'lucide-react';

const features = [
  {
    Icon: Globe,
    title: 'Direct Carrier Routing',
    description: 'No grey routes. All traffic delivered via direct carrier interconnects for maximum reliability and compliance.',
    color: 'text-sky-500',
  },
  {
    Icon: Zap,
    title: 'Optimized Delivery Paths',
    description: 'Intelligent routing engine selects the lowest-latency path per destination to maximize message throughput.',
    color: 'text-amber-500',
  },
  {
    Icon: Activity,
    title: 'Real-Time Monitoring',
    description: '24/7 NOC with live delivery dashboards, carrier performance tracking, and instant failure alerts.',
    color: 'text-indigo-500',
  },
  {
    Icon: Shield,
    title: 'Fraud & Spam Protection',
    description: 'Multi-layer filtering blocks grey routes, SIM farms, and fraudulent traffic before it reaches your routes.',
    color: 'text-emerald-500',
  },
  {
    Icon: HeadphonesIcon,
    title: '24/7 NOC Support',
    description: 'Round-the-clock Network Operations Center staffed by telecom engineers, not automated bots.',
    color: 'text-violet-500',
  },
  {
    Icon: Lock,
    title: 'India DLT Compliant',
    description: 'Fully TRAI-compliant infrastructure with automated DLT registration, template management, and sender ID verification.',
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

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-label mb-3">Why Choose Us</p>
          <h2 className="section-heading mb-3">
            Carrier-Grade Infrastructure You Can Rely On
          </h2>
          <p className="section-sub max-w-xl mx-auto">
            Built for{' '}
            <strong className="text-slate-700 font-semibold">enterprises</strong>,{' '}
            <strong className="text-slate-700 font-semibold">aggregators</strong>, and{' '}
            <strong className="text-slate-700 font-semibold">telecom operators</strong>{' '}
            that require redundant infrastructure and direct carrier connectivity
          </p>
          <div className="flex justify-center gap-1.5 mt-5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 inline-block" />
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 inline-block" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
          </div>
        </motion.div>

        {/* Icon grid */}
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
              <h3 className="text-xs font-semibold tracking-[0.18em] text-slate-700 uppercase mb-2">
                {title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-[220px] mx-auto">
                {description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
