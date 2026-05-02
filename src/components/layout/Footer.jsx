import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Share2, Users, Globe, Camera } from 'lucide-react';

const footerLinks = {
  Product: [
    { name: 'WhatsApp API', href: '/solutions/whatsapp-business' },
    { name: 'Bulk SMS', href: '/solutions/bulk-sms' },
    { name: 'Google RCS', href: '/solutions/google-rcs' },
    { name: 'Voice & IVR', href: '/solutions/voice-ivr' },
    { name: 'Email Marketing', href: '/solutions/email-marketing' },
    { name: 'DLT Registration', href: '/solutions/dlt-registration' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '#' },
    { name: 'Partners', href: '#' },
    { name: 'Contact', href: '/contact' },
  ],
  Resources: [
    { name: 'Documentation', href: '#' },
    { name: 'API Reference', href: '#' },
    { name: 'Status Page', href: '#' },
    { name: 'Compliance', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'GDPR', href: '#' },
  ],
};

const socialLinks = [
  { icon: Share2, href: '#', label: 'X (Twitter)' },
  { icon: Users, href: '#', label: 'LinkedIn' },
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: Camera, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-10 mb-12">

          {/* Brand column */}
          <div className="col-span-2 lg:col-span-2">
            <Link to="/" className="inline-block mb-6">
              {/* Dark footer: transparent logo inverted to white */}
              <img
                src="/logo-black.png"
                alt="EConnect"
                className="h-8 w-auto object-contain"
                style={{ filter: 'invert(1)' }}
              />
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-6 max-w-xs">
              India's leading communication platform helping businesses connect with customers through SMS, WhatsApp, Email & Voice.
            </p>
            <div className="space-y-2.5">
              <a href="tel:+917428464014" className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors">
                <Phone className="w-4 h-4 flex-shrink-0 text-indigo-400" />
                +91-7428464014
              </a>
              <a href="mailto:support@24x7econnect.com" className="flex items-center gap-3 text-sm text-white/50 hover:text-white transition-colors">
                <Mail className="w-4 h-4 flex-shrink-0 text-indigo-400" />
                support@24x7econnect.com
              </a>
              <div className="flex items-start gap-3 text-sm text-white/50">
                <MapPin className="w-4 h-4 flex-shrink-0 text-indigo-400 mt-0.5" />
                Majlis Park, New Delhi - 110033
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-bold tracking-[0.15em] uppercase text-white mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-white/45 hover:text-white transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/30">
            © {new Date().getFullYear()} EConnect · 24x7econnect.com · All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 flex items-center justify-center border border-white/15 text-white/40 hover:border-white/40 hover:text-white transition-all"
              >
                <s.icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
