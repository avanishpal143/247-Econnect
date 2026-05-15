import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const destinations = [
  {
    flag: '🇺🇸',
    country: 'United States',
    region: 'North America',
    desc: 'High-speed LTE/5G coverage across all 50 states.',
    from: '₹499',
    color: 'from-blue-600/20 to-indigo-600/10',
    border: 'border-blue-500/20',
    glow: 'rgba(59,130,246,0.15)',
  },
  {
    flag: '🇦🇪',
    country: 'UAE',
    region: 'Middle East',
    desc: 'Seamless connectivity in Dubai, Abu Dhabi & beyond.',
    from: '₹399',
    color: 'from-amber-600/20 to-orange-600/10',
    border: 'border-amber-500/20',
    glow: 'rgba(245,158,11,0.15)',
  },
  {
    flag: '🇹🇭',
    country: 'Thailand',
    region: 'Southeast Asia',
    desc: 'Stay connected from Bangkok to Phuket.',
    from: '₹299',
    color: 'from-rose-600/20 to-pink-600/10',
    border: 'border-rose-500/20',
    glow: 'rgba(244,63,94,0.15)',
  },
  {
    flag: '🇪🇺',
    country: 'Europe',
    region: '30+ Countries',
    desc: 'One plan covering the entire European Union.',
    from: '₹699',
    color: 'from-cyan-600/20 to-teal-600/10',
    border: 'border-cyan-500/20',
    glow: 'rgba(6,182,212,0.15)',
  },
  {
    flag: '🇸🇬',
    country: 'Singapore',
    region: 'Southeast Asia',
    desc: 'Ultra-fast 5G in the Lion City.',
    from: '₹349',
    color: 'from-emerald-600/20 to-green-600/10',
    border: 'border-emerald-500/20',
    glow: 'rgba(16,185,129,0.15)',
  },
  {
    flag: '🇬🇧',
    country: 'United Kingdom',
    region: 'Europe',
    desc: 'Reliable coverage across England, Scotland & Wales.',
    from: '₹449',
    color: 'from-violet-600/20 to-purple-600/10',
    border: 'border-violet-500/20',
    glow: 'rgba(139,92,246,0.15)',
  },
  {
    flag: '🇻🇳',
    country: 'Vietnam',
    region: 'Southeast Asia',
    desc: 'Fast data from Hanoi to Ho Chi Minh City.',
    from: '₹249',
    color: 'from-red-600/20 to-rose-600/10',
    border: 'border-red-500/20',
    glow: 'rgba(239,68,68,0.15)',
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function ESimDestinations() {
  return (
    <section id="destinations" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0B1628]" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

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
            <span className="text-cyan-400 text-xs font-semibold tracking-[0.15em] uppercase">Popular Destinations</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Where Do You Want to Go?
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto leading-relaxed">
            Instant eSIM plans for the world's most popular travel destinations. Activate before you board.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {destinations.map((dest, i) => (
            <motion.div
              key={dest.country}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className={`group relative rounded-2xl border ${dest.border} bg-gradient-to-br ${dest.color} backdrop-blur-sm overflow-hidden cursor-pointer`}
              style={{ boxShadow: `0 0 0 0 ${dest.glow}` }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = `0 8px 32px ${dest.glow}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = `0 0 0 0 ${dest.glow}`;
              }}
            >
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-[#071120]/40 group-hover:bg-[#071120]/20 transition-colors duration-300" />

              <div className="relative p-5">
                {/* Flag + region */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{dest.flag}</span>
                  <span className="text-[10px] font-semibold text-white/40 tracking-wider uppercase bg-white/[0.06] px-2 py-1 rounded-md">
                    {dest.region}
                  </span>
                </div>

                {/* Country */}
                <h3 className="text-white font-bold text-base mb-1">{dest.country}</h3>
                <p className="text-white/50 text-xs leading-relaxed mb-4">{dest.desc}</p>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-white/40 uppercase tracking-wider">Starting from</div>
                    <div className="text-cyan-400 font-black text-lg">{dest.from}</div>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-bold text-white/60 group-hover:text-cyan-400 transition-colors">
                    View Plans
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {/* View all card */}
          <motion.div
            custom={destinations.length}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="group relative rounded-2xl border border-white/10 bg-white/[0.02] flex flex-col items-center justify-center p-8 cursor-pointer hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center mb-3 group-hover:border-cyan-500/40 transition-colors">
              <ArrowRight className="w-5 h-5 text-white/30 group-hover:text-cyan-400 transition-colors" />
            </div>
            <span className="text-white/50 text-sm font-semibold group-hover:text-white/80 transition-colors">
              View All 180+
            </span>
            <span className="text-white/30 text-xs mt-1">Destinations</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
