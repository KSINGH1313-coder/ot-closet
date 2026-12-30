import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const whatsappHref = buildWhatsAppUrl(
    'Hello OT Closet, I would like to enquire about an occupational therapy appointment.'
  );

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-hairline">
      {/* Subtle Sage Reading Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="absolute left-0 right-0 -bottom-px h-[2px] bg-sage-600 origin-left pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[74px]">
          {/* Brand Logo Slot (Swap span for <img> once final logo file is saved in src/assets/) */}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 rounded-md"
          >
            <img
              src={logoImg}
              alt="OT Closet Logo"
              className="w-11 h-11 rounded-lg object-cover border border-hairline shrink-0"
            />
            <span className="flex flex-col">
              <span className="font-serif text-lg font-medium tracking-tight text-charcoal-900 leading-none">
                {siteConfig.brandName}
              </span>
              <span className="text-[10px] uppercase tracking-[0.14em] text-olive-600 mt-1 leading-none">
                {siteConfig.tagline}
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `pb-1 border-b-[1.5px] transition-colors ${
                    isActive
                      ? 'border-sage-600 text-charcoal-900 font-semibold'
                      : 'border-transparent text-charcoal-600 hover:text-charcoal-900 hover:border-sage-600/50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center">
            <Link
              to="/appointments"
              className="bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-600 focus-visible:ring-offset-2"
            >
              Request Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-2.5 rounded-lg text-charcoal-900 hover:bg-sage-50 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-surface border-b border-hairline px-4 pt-3 pb-6">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-hairline">
            {siteConfig.navLinks.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3.5 text-base ${
                    isActive ? 'font-semibold text-charcoal-900' : 'text-charcoal-600'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <Link
              to="/appointments"
              onClick={() => setMobileOpen(false)}
              className="w-full text-center bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium py-3.5 rounded-lg transition-colors"
            >
              Request Appointment
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full border border-sage-600/30 bg-sage-50 text-sage-700 text-sm font-medium py-3.5 rounded-lg flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Enquire on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}