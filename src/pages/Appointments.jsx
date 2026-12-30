import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, Phone, Mail, Lock, Check } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { sendEnquiryEmail } from '../utils/sendEnquiryEmail';

function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const FORM_OPTIONS = {
  paediatric: {
    ages: [
      'Early Childhood (0–3 years)',
      'Preschool (3–5 years)',
      'School Age (6–12 years)',
      'Adolescent (13–17 years)',
    ],
    services: [
      'Initial Paediatric Assessment',
      'Sensory Integration Support',
      'Play-Based Therapeutic Intervention',
      'Motor Planning & Coordination Training',
      'Behaviour Management Support',
      'General Paediatric Enquiry',
    ],
  },
  adult: {
    ages: ['Young Adult (18–30 years)', 'Adult (31–59 years)', 'Older Adult (60+ years)'],
    services: [
      'Activities of Daily Living (ADL) Training',
      'Return-to-Work Facilitation',
      'Dementia Care & Caregiver Support',
      'Psychosocial & Rehabilitation Programme',
      'Counselling & Behavioural Support',
      'Enquiry about Behaviour Crises',
      'General Adult Rehabilitation Enquiry',
    ],
  },
};

export default function Appointments() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') === 'adult' ? 'adult' : 'paediatric';

  const [category, setCategory] = useState(initialCategory);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    ageGroup: FORM_OPTIONS[initialCategory].ages[0],
    service: FORM_OPTIONS[initialCategory].services[0],
    prefDate: '',
    prefTime: 'Morning (9:00 AM – 12:00 PM)',
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [emailStatus, setEmailStatus] = useState('idle');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      ageGroup: FORM_OPTIONS[category].ages[0],
      service: FORM_OPTIONS[category].services[0],
    }));
  }, [category]);

  const todayStr = new Date().toISOString().split('T')[0];
  const categoryLabel = category === 'paediatric' ? 'Paediatric OT' : 'Adult Rehabilitation';

  function validate() {
    const nextErrors = {};
    if (formData.name.trim().length < 2) nextErrors.name = 'Please enter your name.';
    if (formData.phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (formData.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.prefDate) nextErrors.prefDate = 'Please select a preferred date.';
    if (!formData.consent) nextErrors.consent = 'Please confirm consent so we can respond.';
    return nextErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const result = await sendEnquiryEmail({ formData, categoryLabel });
      setEmailStatus(result.skipped ? 'fallback' : 'sent');
    } catch (err) {
      console.error('Email notification error:', err);
      setEmailStatus('fallback');
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  }

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Hello ${siteConfig.brandName}, I would like to request an appointment.\nName: ${formData.name}\nCategory: ${categoryLabel} (${formData.ageGroup})\nService: ${formData.service}\nPreferred: ${formData.prefDate} (${formData.prefTime})\nPhone: ${formData.phone}`
  );

  return (
    <div>
      <section className="bg-cream-100 py-14 md:py-20 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
            Home / Appointments &amp; Contact
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal-900 leading-tight mb-4">
            Request an Appointment
          </h1>
          <p className="text-base text-charcoal-600 max-w-2xl leading-relaxed">
            Submit an enquiry below or reach out directly. All appointment requests are reviewed and confirmed manually—nothing is automatically booked.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Direct Contact Details */}
          <MotionReveal className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-hairline rounded-2xl p-6 sm:p-8 space-y-6">
              <h2 className="font-serif text-2xl font-medium text-charcoal-900">Direct Contact</h2>
              <div className="space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-sage-50 text-sage-600 shrink-0">
                    <MessageCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal-900">WhatsApp Enquiry</p>
                    <p className="text-charcoal-600 mt-0.5">{siteConfig.contact.phoneDisplay}</p>
                    <a
                      href={buildWhatsAppUrl('Hello OT Closet, I would like to enquire about an appointment.')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sage-700 font-medium underline underline-offset-4 mt-1 hover:text-sage-600"
                    >
                      Open WhatsApp Chat
                    </a>
                  </div>
                </div>

                <div className="border-t border-hairline pt-5 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-sage-50 text-sage-600 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal-900">Phone</p>
                    <a
                      href={`tel:+${siteConfig.contact.phoneRaw}`}
                      className="text-charcoal-600 hover:text-sage-700 mt-0.5 block"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="border-t border-hairline pt-5 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-sage-50 text-sage-600 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal-900">Email</p>
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="text-charcoal-600 hover:text-sage-700 mt-0.5 block"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-hairline pt-5 flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-sage-50 text-sage-600 shrink-0">
                    <InstagramIcon className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-medium text-charcoal-900">Instagram</p>
                    <a
                      href={siteConfig.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal-600 hover:text-sage-700 mt-0.5 block"
                    >
                      {siteConfig.contact.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-cream-100 border border-hairline rounded-2xl p-6 text-sm space-y-2.5">
              <p className="font-medium text-charcoal-900">Service Area &amp; Availability</p>
              <p className="text-charcoal-600">
                <strong>Location / Model:</strong> {siteConfig.cityAndModel}
              </p>
              <p className="text-charcoal-600">
                <strong>Hours:</strong> {siteConfig.availability}
              </p>
            </div>
          </MotionReveal>

          {/* Right: Privacy-Safe Appointment Enquiry Form */}
          <MotionReveal delay={0.08} className="lg:col-span-7">
            <div className="bg-white border border-hairline rounded-2xl p-6 sm:p-10">
              {!submitted ? (
                <>
                  <h2 className="font-serif text-2xl font-medium text-charcoal-900 mb-2">
                    Appointment Enquiry Form
                  </h2>
                  <p className="text-sm text-charcoal-600 mb-7">
                    Share basic contact details and your preferred timing. You will receive a manual confirmation call or message.
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div>
                      <span className="block text-xs uppercase tracking-[0.12em] font-semibold text-olive-600 mb-2">
                        Support Category *
                      </span>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setCategory('paediatric')}
                          className={`py-3 px-4 rounded-lg border text-sm font-medium transition-colors ${
                            category === 'paediatric'
                              ? 'border-sage-600 bg-sage-50 text-sage-700'
                              : 'border-hairline bg-white text-charcoal-600'
                          }`}
                        >
                          Paediatric (Child)
                        </button>
                        <button
                          type="button"
                          onClick={() => setCategory('adult')}
                          className={`py-3 px-4 rounded-lg border text-sm font-medium transition-colors ${
                            category === 'adult'
                              ? 'border-sage-600 bg-sage-50 text-sage-700'
                              : 'border-hairline bg-white text-charcoal-600'
                          }`}
                        >
                          Adult Rehabilitation
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Parent / Patient Name *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Full name"
                          className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        />
                        {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Contact Number *
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        />
                        {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Email <span className="text-charcoal-600 font-normal">(Optional)</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        />
                        {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
                      </div>

                      <div>
                        <label htmlFor="ageGroup" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Broad Age Group *
                        </label>
                        <select
                          id="ageGroup"
                          value={formData.ageGroup}
                          onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                          className="w-full rounded-lg border border-hairline bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        >
                          {FORM_OPTIONS[category].ages.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="service" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                        General Service of Interest *
                      </label>
                      <select
                        id="service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full rounded-lg border border-hairline bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                      >
                        {FORM_OPTIONS[category].services.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>

                      {formData.service === 'Enquiry about Behaviour Crises' && (
                        <p className="text-xs text-charcoal-600 bg-cream-100 border border-hairline rounded-lg p-3 mt-2 leading-relaxed">
                          <strong>Please note:</strong> Website enquiries are reviewed manually and are not monitored for emergencies. If there is an immediate risk to safety, please contact local emergency services or a nearby hospital right away.
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="prefDate" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Preferred Date *
                        </label>
                        <input
                          id="prefDate"
                          type="date"
                          min={todayStr}
                          value={formData.prefDate}
                          onChange={(e) => setFormData({ ...formData, prefDate: e.target.value })}
                          className="w-full rounded-lg border border-hairline px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        />
                        {errors.prefDate && <p className="text-xs text-error mt-1">{errors.prefDate}</p>}
                      </div>

                      <div>
                        <label htmlFor="prefTime" className="block text-sm font-medium text-charcoal-900 mb-1.5">
                          Preferred Time Window *
                        </label>
                        <select
                          id="prefTime"
                          value={formData.prefTime}
                          onChange={(e) => setFormData({ ...formData, prefTime: e.target.value })}
                          className="w-full rounded-lg border border-hairline bg-white px-3.5 py-2.5 text-sm focus:outline-none focus:border-sage-600 focus:ring-1 focus:ring-sage-600"
                        >
                          <option value="Morning (9:00 AM – 12:00 PM)">Morning (9:00 AM – 12:00 PM)</option>
                          <option value="Afternoon (12:00 PM – 4:00 PM)">Afternoon (12:00 PM – 4:00 PM)</option>
                          <option value="Evening (4:00 PM – 7:00 PM)">Evening (4:00 PM – 7:00 PM)</option>
                          <option value="Flexible">Flexible</option>
                        </select>
                      </div>
                    </div>

                    <div className="bg-sage-50 border border-sage-600/20 rounded-xl p-4 text-xs text-charcoal-600 leading-relaxed flex gap-3">
                      <Lock className="w-4 h-4 text-sage-600 shrink-0 mt-0.5" />
                      <p>
                        <strong>Privacy Notice:</strong> Please do not share detailed diagnoses or medical history through this website form. Clinical details are discussed privately during your consultation.
                      </p>
                    </div>

                    <div>
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.consent}
                          onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                          className="mt-1 h-4 w-4 rounded border-hairline accent-sage-600"
                        />
                        <span className="text-xs sm:text-sm text-charcoal-600 leading-relaxed">
                          I consent to {siteConfig.brandName} contacting me via phone, WhatsApp, or email regarding this appointment enquiry. I understand this is an enquiry and not an automatically confirmed booking. *
                        </span>
                      </label>
                      {errors.consent && <p className="text-xs text-error mt-1.5">{errors.consent}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-sage-600 hover:bg-sage-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
                    >
                      {submitting ? 'Submitting Enquiry...' : 'Submit Appointment Enquiry'}
                    </button>
                  </form>
                </>
              ) : (
                <div className="py-6 text-center space-y-5">
                  <div className="w-12 h-12 rounded-full bg-sage-50 border border-sage-600/30 text-success flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-medium text-charcoal-900">
                      {emailStatus === 'sent' ? 'Enquiry Sent' : 'Enquiry Ready'}
                    </h3>
                    <p className="text-sm text-charcoal-600 mt-2 max-w-md mx-auto leading-relaxed">
                      {emailStatus === 'sent'
                        ? `Thank you, ${formData.name}. Your appointment enquiry has been emailed to ${siteConfig.brandName} for manual review and confirmation.`
                        : `Thank you, ${formData.name}. Your enquiry summary is ready below—tap the WhatsApp button to send it directly for manual confirmation.`}
                    </p>
                  </div>
                  <div className="bg-surface border border-hairline rounded-xl p-5 text-left text-xs sm:text-sm text-charcoal-600 space-y-1.5 max-w-md mx-auto">
                    <p><strong className="text-charcoal-900">Category:</strong> {categoryLabel} ({formData.ageGroup})</p>
                    <p><strong className="text-charcoal-900">Service:</strong> {formData.service}</p>
                    <p><strong className="text-charcoal-900">Preferred Slot:</strong> {formData.prefDate} · {formData.prefTime}</p>
                    <p><strong className="text-charcoal-900">Phone:</strong> {formData.phone}</p>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-5 py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      Send Summary on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmailStatus('idle');
                      }}
                      className="border border-hairline hover:bg-surface text-charcoal-900 text-sm font-medium px-5 py-3 rounded-lg transition-colors"
                    >
                      Edit or Submit Another
                    </button>
                  </div>
                </div>
              )}
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}