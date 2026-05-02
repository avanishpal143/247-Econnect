import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

// Timeline groups — like Hygge's month groups but with channel categories
const groups = [
  {
    label: 'MESSAGING',
    labelColor: 'bg-indigo-500',
    items: [
      {
        title: 'WhatsApp Business API',
        category: 'Messaging',
        categoryColor: 'text-indigo-500',
        desc: 'Engage customers with rich media, chatbots, broadcasts, and two-way conversations on the world\'s most popular messaging app.',
        link: '/solutions/whatsapp-business',
        img: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=400&q=80',
        side: 'left',
      },
      {
        title: 'Bulk SMS & OTP',
        category: 'Messaging',
        categoryColor: 'text-indigo-500',
        desc: 'Instant 5-second OTP delivery via ISO-certified APIs with 99.99% uptime, DLT compliance, and real-time analytics.',
        link: '/solutions/bulk-sms',
        img: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80',
        side: 'right',
      },
    ],
  },
  {
    label: 'ADVANCED CHANNELS',
    labelColor: 'bg-emerald-500',
    items: [
      {
        title: 'Google RCS Messaging',
        category: 'Rich Messaging',
        categoryColor: 'text-emerald-500',
        desc: 'Next-gen Rich Communication Services with interactive cards, verified branding, and read receipts in the native SMS app.',
        link: '/solutions/google-rcs',
        img: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=400&q=80',
        side: 'left',
      },
      {
        title: 'Voice & IVR Solutions',
        category: 'Voice',
        categoryColor: 'text-emerald-500',
        desc: 'Crystal-clear voice solutions including outbound dialing, smart IVR systems, missed call services, and detailed call analytics.',
        link: '/solutions/voice-ivr',
        img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&q=80',
        side: 'right',
      },
    ],
  },
  {
    label: 'EMAIL & COMPLIANCE',
    labelColor: 'bg-rose-500',
    items: [
      {
        title: 'Email Marketing API',
        category: 'Email',
        categoryColor: 'text-rose-500',
        desc: 'Intelligent email delivery with advanced analytics, A/B testing, and seamless integrations for marketing automation.',
        link: '/solutions/email-marketing',
        img: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?w=400&q=80',
        side: 'left',
      },
      {
        title: 'DLT Registration',
        category: 'Compliance',
        categoryColor: 'text-rose-500',
        desc: 'Hassle-free TRAI-compliant DLT registration with expert guidance through entity setup and template approval.',
        link: '/solutions/dlt-registration',
        img: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80',
        side: 'right',
      },
    ],
  },
];

const cardVariant = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyConnect() {
  return (
    <section className="py-16 bg-[#f7f7f7]">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">

        {/* ── Header — Hygge style ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-2">
            Why Choose EConnect
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">
            OUR SERVICES TIMELINE
          </h2>
          <p className="text-gray-500 text-sm max-w-lg mx-auto">
            explore our communication products built for every business need
          </p>
          <div className="flex justify-center gap-1.5 mt-4">
            <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            <span className="w-2 h-2 rounded-full bg-rose-400 inline-block" />
          </div>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative">

          {/* Center vertical line */}
          <div className="hidden sm:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gray-200" />

          {groups.map((group, gi) => (
            <div key={group.label} className="mb-12">

              {/* Group label badge — centered like Hygge's month badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35 }}
                className="flex justify-center mb-8 relative z-10"
              >
                <span className={`${group.labelColor} text-white text-xs font-black tracking-[0.18em] px-5 py-2`}>
                  {group.label}
                </span>
              </motion.div>

              {/* Cards for this group */}
              <div className="space-y-6">
                {group.items.map((item, ii) => (
                  <motion.div
                    key={item.title}
                    variants={cardVariant}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true, margin: '-40px' }}
                    className={`relative flex items-start gap-0 sm:gap-6
                      ${item.side === 'right' ? 'sm:flex-row-reverse' : 'sm:flex-row'}
                      flex-col
                    `}
                  >
                    {/* Card — takes up ~half width on desktop */}
                    <div className={`w-full sm:w-[calc(50%-2rem)] bg-white border border-gray-100 hover:shadow-md transition-shadow duration-300 flex
                      ${item.side === 'right' ? 'sm:ml-auto' : ''}
                    `}>
                      {/* Image */}
                      <div className="w-28 sm:w-32 flex-shrink-0 overflow-hidden">
                        <img
                          src={item.img}
                          alt={item.title}
                          className="w-full h-full object-cover min-h-[120px]"
                        />
                      </div>
                      {/* Text */}
                      <div className="p-4 flex flex-col justify-between flex-1">
                        <div>
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className={`text-[10px] font-bold tracking-widest uppercase ${item.categoryColor}`}>
                              {item.category}
                            </span>
                          </div>
                          <h3 className="text-sm font-black text-gray-900 mb-2 leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                            {item.desc}
                          </p>
                        </div>
                        <Link
                          to={item.link}
                          className={`inline-flex items-center gap-1 text-[10px] font-black tracking-widest uppercase mt-3 ${item.categoryColor} hover:opacity-70 transition-opacity group/link`}
                        >
                          Read More
                          <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    {/* Center dot on the timeline line */}
                    <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex-col gap-1.5">
                      <span className={`w-3 h-3 rounded-full ${group.labelColor} ring-2 ring-white shadow`} />
                      <span className={`w-3 h-3 rounded-full ${group.labelColor} ring-2 ring-white shadow opacity-60`} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Stats bar at bottom ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-12 pt-10 border-t border-gray-200 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center"
        >
          {[
            { value: '100M+', label: 'Messages Delivered', color: 'text-indigo-500' },
            { value: '99.99%', label: 'Uptime SLA',        color: 'text-emerald-500' },
            { value: '1,000+', label: 'Happy Clients',     color: 'text-rose-500' },
            { value: '190+',   label: 'Countries',         color: 'text-amber-500' },
          ].map((s) => (
            <div key={s.label}>
              <div className={`text-3xl font-black ${s.color} mb-0.5`}>{s.value}</div>
              <div className="text-xs text-gray-400 tracking-widest uppercase">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
