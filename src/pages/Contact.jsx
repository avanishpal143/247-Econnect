import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, CheckCircle } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';

const contactCards = [
  { icon: Phone, label: 'Phone', value: '+91-7428464014', href: 'tel:+917428464014', iconBg: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  { icon: Mail, label: 'Email', value: 'support@24x7econnect.com', href: 'mailto:support@24x7econnect.com', iconBg: 'bg-rose-50', iconColor: 'text-rose-600' },
  { icon: MapPin, label: 'Address', value: 'Majlis Park, New Delhi - 110033', href: null, iconBg: 'bg-amber-50', iconColor: 'text-amber-600' },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us now', href: 'https://wa.me/917428464014', iconBg: 'bg-emerald-50', iconColor: 'text-emerald-600', external: true },
];

const officeHours = [
  { day: 'Monday – Friday', hours: '9:00 AM – 7:00 PM IST' },
  { day: 'Saturday', hours: '10:00 AM – 4:00 PM IST' },
  { day: 'Sunday', hours: 'Emergency support only' },
];

const products = ['WhatsApp Business API', 'Bulk SMS & OTP', 'Google RCS Messaging', 'Voice & IVR', 'Email Marketing API', 'DLT Registration', 'Other / General Inquiry'];

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', email: '', product: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1000);
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">Contact</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            GET IN TOUCH
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Ready to transform your customer communication? Our team is here to help you get started in minutes.
          </motion.p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">

            {/* Left: Info */}
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer}>
              <motion.div variants={fadeInUp} className="mb-8">
                <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">Reach Us</p>
                <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight mb-2">WE'D LOVE TO HEAR FROM YOU</h2>
                <div className="flex gap-1.5 mt-3">
                  <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                  <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
                </div>
              </motion.div>

              <motion.div variants={staggerContainer} className="space-y-3 mb-10">
                {contactCards.map((card) => {
                  const inner = (
                    <div className="flex items-center gap-4 p-4 border border-gray-100 hover:border-gray-300 hover:shadow-sm transition-all duration-200 group">
                      <div className={`w-11 h-11 ${card.iconBg} flex items-center justify-center flex-shrink-0`}>
                        <card.icon className={`w-5 h-5 ${card.iconColor}`} />
                      </div>
                      <div>
                        <div className="text-xs text-gray-400 font-medium">{card.label}</div>
                        <div className="text-sm font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">{card.value}</div>
                      </div>
                    </div>
                  );
                  return (
                    <motion.div key={card.label} variants={fadeInUp}>
                      {card.href ? (
                        <a href={card.href} target={card.external ? '_blank' : undefined} rel={card.external ? 'noopener noreferrer' : undefined}>{inner}</a>
                      ) : inner}
                    </motion.div>
                  );
                })}
              </motion.div>

              <motion.div variants={fadeInUp} className="mb-8">
                <h3 className="text-xs font-black tracking-[0.2em] text-gray-900 uppercase mb-4">Office Hours</h3>
                <div className="border border-gray-100 overflow-hidden">
                  {officeHours.map((row, i) => (
                    <div key={row.day} className={`flex justify-between items-center px-4 py-3 text-sm ${i < officeHours.length - 1 ? 'border-b border-gray-100' : ''}`}>
                      <span className="font-semibold text-gray-700">{row.day}</span>
                      <span className="text-gray-500">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeInUp}>
                <div className="bg-gray-100 border border-gray-200 h-40 flex flex-col items-center justify-center gap-2">
                  <MapPin className="w-6 h-6 text-gray-400" />
                  <span className="text-sm font-semibold text-gray-500">New Delhi, India</span>
                  <span className="text-xs text-gray-400">Majlis Park, Delhi - 110033</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Form */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className="bg-white border border-gray-200 p-8">
                <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-2">Send a Message</p>
                <h3 className="text-xl font-black text-gray-900 tracking-tight mb-6">START YOUR FREE TRIAL</h3>

                {submitted ? (
                  <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="w-16 h-16 bg-emerald-50 flex items-center justify-center mb-4">
                      <CheckCircle className="w-8 h-8 text-emerald-500" />
                    </div>
                    <h4 className="text-lg font-black text-gray-900 mb-2 tracking-tight">MESSAGE SENT!</h4>
                    <p className="text-sm text-gray-500 max-w-xs leading-relaxed">Thanks for reaching out. Our team will get back to you within 24 hours.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 tracking-wide mb-1.5">NAME <span className="text-rose-500">*</span></label>
                        <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Rahul Sharma" className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 tracking-wide mb-1.5">COMPANY</label>
                        <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp" className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-gray-700 tracking-wide mb-1.5">PHONE <span className="text-rose-500">*</span></label>
                        <input type="tel" name="phone" value={form.phone} onChange={handleChange} required placeholder="+91 98765 43210" className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-gray-700 tracking-wide mb-1.5">EMAIL <span className="text-rose-500">*</span></label>
                        <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="rahul@company.com" className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-indigo-500 transition-colors" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-700 tracking-wide mb-1.5">PRODUCT OF INTEREST</label>
                      <select name="product" value={form.product} onChange={handleChange} className="w-full border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:outline-none focus:border-indigo-500 transition-colors bg-white appearance-none">
                        <option value="">Select a product…</option>
                        {products.map((p) => <option key={p} value={p}>{p}</option>)}
                      </select>
                    </div>
                    <button type="submit" disabled={loading} className="w-full py-4 bg-gray-900 text-white text-xs font-black tracking-widest hover:bg-gray-800 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                      {loading ? (
                        <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />SENDING…</>
                      ) : 'SEND MESSAGE →'}
                    </button>
                    <p className="text-xs text-gray-400 text-center leading-relaxed">
                      By submitting, you agree to our <a href="#" className="text-indigo-500 hover:underline">Privacy Policy</a>. We'll never share your data.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
