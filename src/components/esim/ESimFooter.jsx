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
    <footer className="bg-slate-900 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <Link to="/esim" className="flex items-center gap-2.5 group">
                <img
                  src="/logo-white.png"
                  alt="E-Connect"
                  className="h-8 w-auto object-contain"
                />
                <div className="flex flex-col leading-none border-l border-slate-700 pl-2.5 ml-1">
                  <span className="text-indigo-400 text-[10px] font-semibold tracking-[0.15em] uppercase mt-1">eSIM</span>
                </div>
              </Link>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-xs">
              Telecom-grade eSIM connectivity for modern travelers. Stay connected in 180+ countries.
            </p>
            <div className="space-y-2">
              <a href="tel:+917428464014" className="flex items-center gap-2 text-slate-400 hover:text-white text-xs transition-colors">
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                +91 7428464014
              </a>
              <a href="mailto:sales@24x7econnect.com" className="flex items-center gap-2 text-slate-400 hover:text-white text-xs transition-colors">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                sales@24x7econnect.com
              </a>
              <div className="flex items-start gap-2 text-slate-400 text-xs">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0 mt-0.5" />
                1007, Aggarwal millenium tower 1, Netaji Subhash Place, Delhi 110034
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-slate-300 text-[10px] font-bold tracking-[0.18em] uppercase mb-4">{title}</h4>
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
                      className="text-slate-400 hover:text-white text-xs transition-colors text-left"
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
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-center items-center gap-4 text-center">
          <p className="text-slate-500 text-xs">
            © {new Date().getFullYear()} 24x7 E-Connect Pvt. Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
