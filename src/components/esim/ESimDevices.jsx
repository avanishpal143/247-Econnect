import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, CheckCircle } from 'lucide-react';

const brands = [
  {
    name: 'Apple',
    logo: '🍎',
    color: 'text-slate-300',
    border: 'border-slate-500/20',
    bg: 'bg-slate-500/10',
    activeBorder: 'border-slate-400/40',
    devices: [
      'iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max',
      'iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max',
      'iPhone 13 / 13 Mini / 13 Pro / 13 Pro Max',
      'iPhone 12 / 12 Mini / 12 Pro / 12 Pro Max',
      'iPhone 11 / 11 Pro / 11 Pro Max',
      'iPhone XS / XS Max / XR',
      'iPad Pro (2018 and later)',
      'iPad Air (3rd gen and later)',
      'iPad Mini (5th gen and later)',
    ],
  },
  {
    name: 'Samsung',
    logo: '🔵',
    color: 'text-blue-300',
    border: 'border-blue-500/20',
    bg: 'bg-blue-500/10',
    activeBorder: 'border-blue-400/40',
    devices: [
      'Galaxy S24 / S24+ / S24 Ultra',
      'Galaxy S23 / S23+ / S23 Ultra',
      'Galaxy S22 / S22+ / S22 Ultra',
      'Galaxy S21 / S21+ / S21 Ultra',
      'Galaxy Z Fold 5 / Fold 4 / Fold 3',
      'Galaxy Z Flip 5 / Flip 4 / Flip 3',
      'Galaxy Note 20 / Note 20 Ultra',
      'Galaxy A54 / A34 (select models)',
    ],
  },
  {
    name: 'Google Pixel',
    logo: '🟢',
    color: 'text-emerald-300',
    border: 'border-emerald-500/20',
    bg: 'bg-emerald-500/10',
    activeBorder: 'border-emerald-400/40',
    devices: [
      'Pixel 8 / 8 Pro / 8a',
      'Pixel 7 / 7 Pro / 7a',
      'Pixel 6 / 6 Pro / 6a',
      'Pixel 5 / 5a',
      'Pixel 4 / 4 XL / 4a',
      'Pixel 3a / 3a XL',
    ],
  },
];

export default function ESimDevices() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);

  return (
    <section id="devices" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#071120]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none" />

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
            <span className="text-cyan-400 text-xs font-semibold tracking-[0.15em] uppercase">Device Compatibility</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-4">
            Works with Your Device
          </h2>
          <p className="text-white/50 text-base max-w-xl mx-auto">
            E-Connect eSIM is compatible with all major eSIM-enabled smartphones and tablets.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Brand tabs */}
          <div className="space-y-3">
            {brands.map((brand, i) => (
              <motion.button
                key={brand.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                onClick={() => { setActive(i); setExpanded(true); }}
                className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-300 text-left ${
                  active === i
                    ? `${brand.activeBorder} ${brand.bg} bg-opacity-20`
                    : 'border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04]'
                }`}
              >
                <span className="text-2xl">{brand.logo}</span>
                <div>
                  <div className={`font-bold text-sm ${active === i ? brand.color : 'text-white/70'}`}>
                    {brand.name}
                  </div>
                  <div className="text-white/30 text-xs">{brand.devices.length} devices supported</div>
                </div>
                {active === i && (
                  <div className={`ml-auto w-2 h-2 rounded-full ${brand.bg.replace('bg-', 'bg-').replace('/10', '/80')}`} />
                )}
              </motion.button>
            ))}
          </div>

          {/* Device list */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className={`rounded-2xl border ${brands[active].border} bg-[#0B1628]/60 overflow-hidden`}
              >
                {/* Header */}
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="w-full flex items-center justify-between p-5 border-b border-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{brands[active].logo}</span>
                    <div>
                      <div className={`font-bold text-sm ${brands[active].color}`}>{brands[active].name}</div>
                      <div className="text-white/40 text-xs">{brands[active].devices.length} compatible devices</div>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-white/40 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} />
                </button>

                {/* Device list */}
                <AnimatePresence>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-5 grid sm:grid-cols-2 gap-2">
                        {brands[active].devices.map((device, i) => (
                          <motion.div
                            key={device}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="flex items-center gap-2.5 py-2 px-3 rounded-lg bg-white/[0.03] border border-white/[0.04]"
                          >
                            <CheckCircle className={`w-3.5 h-3.5 ${brands[active].color} flex-shrink-0`} />
                            <span className="text-white/70 text-xs">{device}</span>
                          </motion.div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {/* Note */}
            <p className="text-white/30 text-xs mt-4 text-center">
              Device must be unlocked and eSIM-capable. Check your device settings to confirm eSIM support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
