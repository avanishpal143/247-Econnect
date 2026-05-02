import { motion } from 'framer-motion';
import { Users, Award, Globe, HeadphonesIcon } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../lib/utils';
import CTASection from '../components/sections/CTASection';

const milestones = [
  { year: '2018', title: 'Founded', desc: 'EConnect was founded with a mission to democratize business communication in India.' },
  { year: '2019', title: 'SMS Platform Launch', desc: 'Launched our Bulk SMS platform, onboarding 100+ businesses in the first year.' },
  { year: '2021', title: 'WhatsApp API Partner', desc: 'Became an official WhatsApp Business Solution Provider, expanding our offerings.' },
  { year: '2022', title: 'ISO 27001 Certified', desc: 'Achieved ISO 27001 certification, reinforcing our commitment to data security.' },
  { year: '2023', title: 'RCS & Voice Launch', desc: 'Expanded into Google RCS and Voice/IVR solutions, becoming a full-stack platform.' },
  { year: '2024', title: '1000+ Clients', desc: 'Crossed 1,000 active business clients and 100 million messages delivered.' },
];

const team = [
  { name: 'Rahul Sharma', role: 'CEO & Co-Founder', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80', border: 'border-t-indigo-500' },
  { name: 'Priya Singh', role: 'CTO & Co-Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80', border: 'border-t-emerald-500' },
  { name: 'Amit Kumar', role: 'Head of Sales', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80', border: 'border-t-sky-500' },
  { name: 'Neha Gupta', role: 'Head of Support', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80', border: 'border-t-rose-500' },
];

const stats = [
  { icon: Users, value: '1,000+', label: 'Active Clients', color: 'text-indigo-500', bg: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  { icon: Globe, value: '190+', label: 'Countries Reached', color: 'text-emerald-500', bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  { icon: Award, value: 'ISO 27001', label: 'Certified', color: 'text-rose-500', bg: 'bg-rose-50', iconColor: 'text-rose-600' },
  { icon: HeadphonesIcon, value: '24/7', label: 'Support Available', color: 'text-amber-500', bg: 'bg-amber-50', iconColor: 'text-amber-600' },
];

export default function About() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '48px 48px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-xs font-bold tracking-[0.2em] text-indigo-400 uppercase mb-4">About Us</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Powering Communication for India's Growing Businesses
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Since 2018, EConnect has been on a mission to make enterprise-grade communication accessible to every business — from startups to large enterprises.
          </motion.p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div key={stat.label} variants={fadeInUp} className="text-center">
                <div className={`w-14 h-14 ${stat.bg} flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon className={`w-7 h-7 ${stat.iconColor}`} />
                </div>
                <div className={`text-3xl font-black ${stat.color} mb-1 tracking-tight`}>{stat.value}</div>
                <div className="text-sm text-gray-500 tracking-wide">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission + Timeline */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp}>
              <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">Our Mission</p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-4">MAKING EVERY BUSINESS COMMUNICATION COUNT</h2>
              <div className="flex gap-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
                <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
                <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              </div>
              <p className="text-gray-500 mb-4 leading-relaxed">We believe that effective communication is the backbone of every successful business. Our platform is built to ensure that no message goes undelivered, no customer goes unheard, and no opportunity is missed.</p>
              <p className="text-gray-500 leading-relaxed">With a team of 50+ communication experts, engineers, and support specialists, we're committed to providing the most reliable, affordable, and feature-rich communication platform in India.</p>
            </motion.div>

            <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="relative pl-8 border-l-2 border-indigo-100">
              {milestones.map((m) => (
                <motion.div key={m.year} variants={fadeInUp} className="relative mb-8 last:mb-0">
                  <div className="absolute -left-[2.85rem] top-0 w-10 h-10 bg-indigo-600 flex items-center justify-center">
                    <span className="text-[10px] font-black text-white tracking-wider">{m.year}</span>
                  </div>
                  <div className="pl-2">
                    <h3 className="text-sm font-black text-gray-900 mb-1 tracking-tight">{m.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{m.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-12">
            <p className="text-xs font-bold tracking-[0.2em] text-indigo-500 uppercase mb-3">The People</p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight mb-2">MEET OUR TEAM</h2>
            <p className="text-gray-500 text-sm">The people behind India's most trusted communication platform.</p>
            <div className="flex justify-center gap-1.5 mt-4">
              <span className="w-2 h-2 rounded-full bg-amber-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-indigo-400 inline-block" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            </div>
          </motion.div>
          <motion.div initial="initial" whileInView="animate" viewport={{ once: true }} variants={staggerContainer} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <motion.div key={member.name} variants={fadeInUp} className={`bg-white border border-gray-100 border-t-4 ${member.border} overflow-hidden hover:shadow-md transition-shadow duration-300`}>
                <div className="aspect-square overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <h3 className="font-black text-gray-900 text-sm tracking-tight">{member.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
