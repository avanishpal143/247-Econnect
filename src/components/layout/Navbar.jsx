import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  {
    name: 'Solutions',
    path: '/solutions',
    dropdown: [
      { label: 'SMS API', path: '/solutions/bulk-sms' },
      { label: 'WhatsApp Business', path: '/solutions/whatsapp-business' },
      { label: 'Email Marketing', path: '/solutions/email-marketing' },
      { label: 'Voice & IVR', path: '/solutions/voice-ivr' },
      { label: 'RCS Messaging', path: '/solutions/google-rcs' },
    ],
  },
  { name: 'Pricing', path: '/pricing' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [atTop, setAtTop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setAtTop(window.scrollY < 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const transparent = isHome && atTop;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-400',
        transparent
          ? 'bg-transparent'
          : 'bg-white shadow-[0_1px_0_0_rgba(0,0,0,0.08)]'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            {transparent ? (
              /* Dark bg: use transparent logo + invert to white */
              <img
                src="/logo-black.png"
                alt="EConnect"
                className="h-8 w-auto object-contain"
                style={{ filter: 'invert(1)' }}
              />
            ) : (
              /* Light bg: use white-bg logo as-is */
              <img
                src="/logo-white.png"
                alt="EConnect"
                className="h-8 w-auto object-contain"
              />
            )}
          </Link>

          {/* ── Desktop links ── */}
          <div className="hidden lg:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => link.dropdown && setActiveDropdown(link.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  to={link.path}
                  className={cn(
                    'flex items-center gap-1 px-4 py-2 text-sm font-medium tracking-wide transition-colors duration-200',
                    transparent
                      ? location.pathname === link.path
                        ? 'text-white'
                        : 'text-white/70 hover:text-white'
                      : location.pathname === link.path
                        ? 'text-gray-900'
                        : 'text-gray-500 hover:text-gray-900'
                  )}
                >
                  {link.name}
                  {link.dropdown && <ChevronDown className="w-3 h-3 opacity-60" />}
                </Link>

                {/* Active underline */}
                {location.pathname === link.path && (
                  <motion.div
                    layoutId="nav-underline"
                    className={cn('absolute bottom-0 left-4 right-4 h-0.5', transparent ? 'bg-white' : 'bg-gray-900')}
                  />
                )}

                <AnimatePresence>
                  {activeDropdown === link.name && link.dropdown && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-52 bg-white border border-gray-100 shadow-lg py-1.5 z-50"
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          className="block px-4 py-2.5 text-sm text-gray-600 hover:text-indigo-600 hover:bg-indigo-50/60 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* ── CTA ── */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className={cn(
                'px-5 py-2 text-sm font-semibold border transition-all duration-200',
                transparent
                  ? 'border-white/60 text-white hover:bg-white hover:text-gray-900'
                  : 'border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white'
              )}
            >
              Get Started
            </Link>
          </div>

          {/* ── Mobile toggle ── */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={cn('lg:hidden p-2 transition-colors', transparent ? 'text-white' : 'text-gray-700')}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-0.5">
              {navLinks.map((link) => (
                <div key={link.name}>
                  <Link
                    to={link.path}
                    className={cn(
                      'block px-4 py-2.5 text-sm font-medium transition-colors',
                      location.pathname === link.path
                        ? 'text-gray-900 bg-gray-50'
                        : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                    )}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="ml-4 border-l border-gray-100 pl-3 mt-0.5 mb-1 space-y-0.5">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.label}
                          to={item.path}
                          className="block px-3 py-2 text-xs text-gray-400 hover:text-indigo-600 transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 pb-1">
                <Link
                  to="/contact"
                  className="block w-full text-center px-5 py-2.5 bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition-colors"
                >
                  Get Started Free
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
