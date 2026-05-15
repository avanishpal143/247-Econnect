import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

const comparisons = [
  { feature: 'Instant Activation',       esim: true,  physical: false },
  { feature: 'No Physical SIM Swap',     esim: true,  physical: false },
  { feature: 'Multi-Country Support',    esim: true,  physical: false },
  { feature: 'Eco-Friendly (No Plastic)',esim: true,  physical: false },
  { feature: 'Activate Before Travel',   esim: true,  physical: false },
  { feature: 'No Roaming Charges',       esim: true,  physical: false },
  { feature: 'Keep Your Number',         esim: true,  physical: true  },
  { feature: 'Works on All Devices',     esim: false, physical: true  },
];

export default function ESimVsPhysical() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#0B1628]" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(rgba(6,182,212,1) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,1) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative max-w-4xl mx-auto px-5 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 mb-5">
            <span className="text-cyan-400 text-xs font-semibold tracking-[0.15em] uppercase">eSIM vs Physical SIM</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Why eSIM is the Future of Travel
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            The modern traveler's choice — instant, flexible, and hassle-free connectivity.
          </p>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-white/[0.06] overflow-hidden"
        >
          {/* Table header */}
          <div className="grid grid-cols-3 bg-[#071120]/80">
            <div className="p-4 text-white/40 text-xs font-semibold uppercase tracking-wider">Feature</div>
            <div className="p-4 text-center border-l border-white/[0.06]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/15 border border-cyan-500/30">
                <span className="text-cyan-400 text-xs font-bold tracking-wider">E-Connect eSIM</span>
              </div>
            </div>
            <div className="p-4 text-center border-l border-white/[0.06]">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
                <span className="text-white/50 text-xs font-bold tracking-wider">Physical SIM</span>
              </div>
            </div>
          </div>

          {/* Rows */}
          {comparisons.map((row, i) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4 }}
              className={`grid grid-cols-3 border-t border-white/[0.04] ${i % 2 === 0 ? 'bg-white/[0.01]' : 'bg-transparent'} hover:bg-white/[0.03] transition-colors`}
            >
              <div className="p-4 text-white/70 text-sm font-medium">{row.feature}</div>
              <div className="p-4 flex justify-center items-center border-l border-white/[0.04]">
                {row.esim ? (
                  <div className="w-7 h-7 rounded-full bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-white/20" />
                  </div>
                )}
              </div>
              <div className="p-4 flex justify-center items-center border-l border-white/[0.04]">
                {row.physical ? (
                  <div className="w-7 h-7 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5 text-white/50" />
                  </div>
                ) : (
                  <div className="w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center">
                    <X className="w-3.5 h-3.5 text-white/20" />
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
