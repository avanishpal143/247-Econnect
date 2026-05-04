import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Mail, Phone, MapPin } from 'lucide-react';
import { fadeInUp } from '../../lib/utils';

export default function CTASection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Get in touch */}
          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">
              Elsewhere
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 mb-5 tracking-tight">
              GET IN TOUCH
            </h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Ready to transform your customer communication? Join 1,000+ businesses using EConnect
              for Bulk SMS, WhatsApp API, RCS and more. Start sending messages in minutes.
            </p>

            <div className="space-y-4 mb-10">
              <a href="tel:+917428464014" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <Phone className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Phone</div>
                  <div className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">+91-7428464014</div>
                </div>
              </a>
              <a href="mailto:support@24x7econnect.com" className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center group-hover:bg-indigo-100 transition-colors">
                  <Mail className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Email</div>
                  <div className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">support@24x7econnect.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Address</div>
                  <div className="text-sm font-semibold text-gray-800">Majlis Park, New Delhi - 110033</div>
                </div>
              </div>
              <a
                href="https://wa.me/917428464014"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                  <MessageCircle className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">WhatsApp</div>
                  <div className="text-sm font-semibold text-gray-800 group-hover:text-emerald-600 transition-colors">Chat with us now</div>
                </div>
              </a>
            </div>

            <div className="flex flex-wrap gap-3">
              {['No Setup Fees', 'Free Trial', '24/7 Support', 'Cancel Anytime'].map((b) => (
                <span key={b} className="flex items-center gap-1.5 text-xs text-gray-500 font-semibold bg-white border border-gray-200 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {b}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Subscribe / CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden bg-gray-900 p-10"
          >
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative">
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">
                Subscribe
              </p>
              <h3 className="text-3xl font-black text-white mb-3 tracking-tight">
                Start for Free Today
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Get access to all channels, free credits, and dedicated onboarding support. No credit card required.
              </p>

              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 w-full py-4 bg-white text-gray-900 text-sm font-black tracking-widest hover:bg-gray-100 transition-colors mb-3"
              >
                GET STARTED FREE <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/pricing"
                className="flex items-center justify-center gap-2 w-full py-4 border border-white/20 text-white text-sm font-bold tracking-widest hover:bg-white/10 transition-colors"
              >
                VIEW PRICING PLANS
              </Link>

              <div className="mt-8 pt-6 border-t border-white/10 grid grid-cols-3 gap-4 text-center">
                {[
                  { v: '100M+', l: 'Messages' },
                  { v: '99.99%', l: 'Uptime' },
                  { v: '1000+', l: 'Clients' },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="text-xl font-black text-white">{s.v}</div>
                    <div className="text-xs text-gray-500 tracking-widest uppercase mt-0.5">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
