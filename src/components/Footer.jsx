import { Link } from 'react-router-dom';
import { siteConfig } from '../data/siteConfig';
import logoImg from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="bg-sage-700 text-white/90 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <img
              src={logoImg}
              alt="OT Closet Logo"
              className="w-11 h-11 rounded-lg object-cover border border-white/20 shrink-0"
            />
              <span className="font-serif text-xl font-medium text-white">
                {siteConfig.brandName}
              </span>
            </div>
            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {siteConfig.tagline}. An independent professional practice serving paediatric development and adult rehabilitation needs.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-sage-100 font-semibold mb-3">
              Navigation
            </p>
            {siteConfig.navLinks.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="block text-white/80 hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-sage-100 font-semibold mb-3">
              Appointments &amp; Enquiries
            </p>
            <p className="text-white/80">{siteConfig.cityAndModel}</p>
            <p className="text-white/80">{siteConfig.contact.phoneDisplay}</p>
            <p className="text-white/80">{siteConfig.contact.email}</p>
            <Link
              to="/appointments"
              className="mt-3 inline-block text-white font-medium underline underline-offset-4"
            >
              Request an Appointment
            </Link>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between gap-4 text-xs text-white/65 leading-relaxed">
          <p>&copy; {new Date().getFullYear()} {siteConfig.brandName}. Independent Occupational Therapy Practice.</p>
          <p className="max-w-xl sm:text-right">
            Information on this website is educational and non-diagnostic. For medical or psychiatric emergencies, please contact local emergency services or a hospital immediately.
          </p>
        </div>
      </div>
    </footer>
  );
}