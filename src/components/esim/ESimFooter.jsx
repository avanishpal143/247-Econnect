import { Link } from 'react-router-dom';
import { Wifi, Mail, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  Destinations: ['USA', 'UAE', 'Thailand', 'Europe', 'Singapore', 'UK', 'Vietnam', 'View All'],
  Support: ['How It Works', 'Device Compatibility', 'FAQ', 'Contact Us', 'WhatsApp Support'],
  Company: ['About E-Connect', 'Main Website', 'Services', 'Pricing', 'Blog'],
  Legal: ['Privacy Policy', 'Terms & Conditions', 'Refund Policy'],
};

export default function ESimFooter() {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#040d1a] border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-[0_0_16px_rgba(6,182,212,0.3)]">
                <Wifi className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-white font-bold text-sm">E-Connect eSIM</div>
                <div className="text-cyan-400 text-[10px] font-semibold tracking-[0.15em] uppercase">Global Connectivity</div>
              </div>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-5 max-w-xs">
              Telecom-grade eSIM connectivity for modern travelers. Stay connected in 180+ countries.
            </p>
            <div className="space-y-2">
              <a href="tel:+917428464014" className="flex items-center gap-2 text-white/40 hover:text-white/70 text-xs transition-colors">
                <Phone className="w-3.5 h-3.5 text-cyan-500" />
                +91 7428464014
              </a>
              <a href="mailto:support@24x7econnect.com" className="flex items-center gap-2 text-white/40 hover:text-white/70 text-xs transition-colors">
                <Mail className="w-3.5 h-3.5 text-cyan-500" />
                support@24x7econnect.com
              </a>
              <div className="flex items-start gap-2 text-white/40 text-xs">
                <MapPin className="w-3.5 h-3.5 text-cyan-500 flex-shrink-0 mt-0.5" />
                Majlis Park, New Delhi 110033
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white/60 text-[10px] font-bold tracking-[0.18em] uppercase mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => {
                        if (link === 'Main Website') { window.location.href = '/'; }
                        else if (link === 'How It Works') scrollTo('#how-it-works');
                        else if (link === 'FAQ') scrollTo('#faq');
                        else if (link === 'Device Compatibility') scrollTo('#devices');
                        else if (link === 'Contact Us') scrollTo('#cta');
                        else if (link === 'WhatsApp Support') window.open('https://wa.me/917428464014', '_blank');
                      }}
                      className="text-white/35 hover:text-white/70 text-xs transition-colors text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} 24x7 E-Connect Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-white/20 text-xs">Website crafted by</span>
            <a
              href="https://devlofox.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-500/60 hover:text-cyan-400 text-xs font-semibold transition-colors"
            >
              Devlofox
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
