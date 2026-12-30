import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
  MessageCircle,
} from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import FaqAccordion from '../components/FaqAccordion';
import therapistPhoto from '../assets/therapist.jpg';
import { siteConfig, buildWhatsAppUrl } from '../data/siteConfig';
import { faqItems } from '../data/content';

const clinicalPrinciples = [
  {
    num: '01',
    title: 'Assessment Before Intervention',
    body: 'Therapy begins with observing strengths, daily barriers, and functional priorities—ensuring goals are realistic, measurable, and documented clearly.',
  },
  {
    num: '02',
    title: 'Parent & Caregiver Partnership',
    body: 'Meaningful progress happens between sessions. Practical home routines and clear guidance are shared so families feel supported, not overwhelmed.',
  },
  {
    num: '03',
    title: 'Transparent Scope of Practice',
    body: 'Honest, evidence-informed communication with zero guaranteed cure claims. When multidisciplinary medical or psychiatric care is needed, appropriate referrals are encouraged.',
  },
  {
    num: '04',
    title: 'Direct Communication & Manual Scheduling',
    body: 'Every enquiry is reviewed personally before confirming an appointment slot, ensuring the service model matches your needs from day one.',
  },
];

export default function Home() {
  const whatsappHref = buildWhatsAppUrl(
    'Hello OT Closet, I would like to enquire about an occupational therapy appointment.'
  );

  return (
    <div>
      {/* Hero — Asymmetric 12-Col Split */}
      <section className="bg-surface pt-12 pb-16 md:pt-20 md:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-4"
              >
                Independent Occupational Therapy &amp; Rehabilitation
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif text-4xl sm:text-5xl font-medium text-charcoal-900 leading-[1.14] tracking-tight mb-6"
              >
                Evidence-informed occupational therapy for everyday independence.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-base sm:text-lg text-charcoal-600 leading-relaxed max-w-xl mb-8"
              >
                {siteConfig.brandName} is an independent occupational therapy practice supporting children with developmental and sensory needs, alongside adults navigating rehabilitation, mental health recovery, and daily living challenges.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col sm:flex-row gap-3.5 mb-10"
              >
                <Link
                  to="/appointments"
                  className="bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-6 py-3.5 rounded-lg transition-all hover:-translate-y-0.5 text-center"
                >
                  Request an Appointment
                </Link>
                <a
                  href="#pathways"
                  className="border border-sage-600 text-sage-700 hover:bg-sage-50 text-sm font-medium px-6 py-3.5 rounded-lg transition-colors text-center"
                >
                  Explore Services
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.32 }}
                className="pt-6 border-t border-hairline flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-charcoal-600"
              >
                <span>{siteConfig.qualification}</span>
                <span>Paediatric &amp; Adult Pathways</span>
                <span>{siteConfig.cityAndModel}</span>
              </motion.div>
            </div>

            {/* Real Therapist Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative max-w-md mx-auto lg:max-w-none group">
                <div className="hidden sm:block absolute -bottom-3 -right-3 inset-0 rounded-2xl bg-cream-200/70 -z-10 transition-transform duration-500 group-hover:translate-x-1 group-hover:translate-y-1" />
                <div className="aspect-[4/5] rounded-2xl border border-hairline bg-cream-100 overflow-hidden transition-transform duration-500 group-hover:-translate-y-1">
                  <img
                    src={therapistPhoto}
                    alt={siteConfig.therapistName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Two Pathways Editorial Band */}
      <section id="pathways" className="bg-cream-100 py-16 md:py-24 border-y border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-2xl mb-12">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
              Areas of Practice
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-charcoal-900 leading-tight">
              Two structured pathways tailored to stage of life and functional goals.
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <MotionReveal>
              <article className="h-full bg-white border border-hairline rounded-2xl p-7 sm:p-9 flex flex-col justify-between transition-all hover:border-sage-600/40 hover:-translate-y-0.5 hover:shadow-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-olive-600 mb-2">
                    01 / Paediatric
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-charcoal-900 mb-3">
                    Paediatric Occupational Therapy
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed mb-6">
                    Play-based, family-collaborative sessions helping children build sensory regulation, motor coordination, and confidence in everyday routines.
                  </p>
                  <ul className="divide-y divide-hairline text-sm text-charcoal-900 border-t border-hairline mb-7">
                    <li className="py-2.5 flex justify-between">
                      <span>Paediatric Assessment &amp; Case Documentation</span>
                      <span className="text-xs text-charcoal-600">01</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span>Sensory Integration &amp; Motor Planning</span>
                      <span className="text-xs text-charcoal-600">02</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span>Play-Based Intervention &amp; Behaviour Support</span>
                      <span className="text-xs text-charcoal-600">03</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/paediatric-ot"
                  className="inline-flex items-center gap-2 text-sm font-medium text-sage-700 hover:text-sage-600 group"
                >
                  <span>Explore Paediatric Services</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </MotionReveal>

            <MotionReveal delay={0.08}>
              <article className="h-full bg-white border border-hairline rounded-2xl p-7 sm:p-9 flex flex-col justify-between transition-all hover:border-sage-600/40 hover:-translate-y-0.5 hover:shadow-sm">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] font-semibold text-olive-600 mb-2">
                    02 / Adult
                  </p>
                  <h3 className="font-serif text-2xl font-medium text-charcoal-900 mb-3">
                    Adult Rehabilitation &amp; Mental Health
                  </h3>
                  <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed mb-6">
                    Respectful, structured support focused on daily living independence, psychosocial rehabilitation, dementia care, and returning to meaningful routines.
                  </p>
                  <ul className="divide-y divide-hairline text-sm text-charcoal-900 border-t border-hairline mb-7">
                    <li className="py-2.5 flex justify-between">
                      <span>Activities of Daily Living (ADL) &amp; Return-to-Work</span>
                      <span className="text-xs text-charcoal-600">01</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span>Dementia Care &amp; Rehabilitation Programmes</span>
                      <span className="text-xs text-charcoal-600">02</span>
                    </li>
                    <li className="py-2.5 flex justify-between">
                      <span>Counselling &amp; Psychosocial Support</span>
                      <span className="text-xs text-charcoal-600">03</span>
                    </li>
                  </ul>
                </div>
                <Link
                  to="/adult-rehabilitation"
                  className="inline-flex items-center gap-2 text-sm font-medium text-sage-700 hover:text-sage-600 group"
                >
                  <span>Explore Adult Rehabilitation</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Clinical Approach: Sticky Left + Numbered Rows */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <MotionReveal>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
                Why OT Closet
              </p>
              <h2 className="font-serif text-3xl font-medium text-charcoal-900 leading-tight mb-4">
                Calm, one-on-one care without clinical rush.
              </h2>
              <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                As an independent professional, every assessment and intervention plan is shaped directly around the individual, their family, and their real daily environment.
              </p>
            </MotionReveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
            {clinicalPrinciples.map((item, idx) => (
              <MotionReveal key={item.num} delay={idx * 0.05}>
                <div className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 rounded-lg transition-all hover:bg-cream-100/50 hover:pl-3">
                  <span className="sm:col-span-2 font-serif text-lg text-olive-600">{item.num}</span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl font-medium text-charcoal-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Therapist Snapshot */}
      <section className="bg-white border-y border-hairline py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <MotionReveal className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
              Meet the Therapist
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal-900 leading-tight mb-3">
              {siteConfig.therapistName}
            </h2>
            <p className="text-sm font-medium text-sage-700 mb-4">{siteConfig.qualification}</p>
            <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed mb-6">
              Trained across paediatric developmental support and adult rehabilitation settings, she founded {siteConfig.brandName} as an independent professional identity to offer structured, compassionate occupational therapy tailored to everyday life.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-sm font-medium text-sage-700 hover:text-sage-600 group"
            >
              <span>Read Full Profile, Training &amp; Approach</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-5">
            <div className="bg-surface border border-hairline rounded-2xl p-6 sm:p-7 space-y-4">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-olive-600 font-semibold">Education</p>
                  <p className="text-sm text-charcoal-900 mt-0.5">{siteConfig.qualification}</p>
                </div>
              </div>
              <div className="border-t border-hairline pt-4 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-olive-600 font-semibold">Service Delivery</p>
                  <p className="text-sm text-charcoal-900 mt-0.5">{siteConfig.cityAndModel}</p>
                </div>
              </div>
              <div className="border-t border-hairline pt-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-xs uppercase tracking-[0.12em] text-olive-600 font-semibold">Practice Status</p>
                  <p className="text-sm text-charcoal-900 mt-0.5">Independent Occupational Therapy Professional</p>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Home FAQ Preview */}
      <section className="bg-cream-100 py-16 md:py-24 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <MotionReveal className="lg:col-span-4">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
              Common Questions
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal-900 leading-tight mb-4">
              Starting therapy should feel clear.
            </h2>
            <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
              Answers to the questions parents and adult clients ask most before requesting an initial consultation.
            </p>
            <Link
              to="/faqs"
              className="inline-flex items-center gap-2 text-sm font-medium text-sage-700 hover:text-sage-600 group"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-8">
            <FaqAccordion items={faqItems.slice(0, 4)} />
          </MotionReveal>
        </div>
      </section>

      {/* Final Enquiry Band */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="bg-white border border-hairline rounded-2xl p-8 sm:p-12 text-center">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
              Appointments
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal-900 mb-4">
              Ready to discuss how occupational therapy can help?
            </h2>
            <p className="text-sm sm:text-base text-charcoal-600 max-w-xl mx-auto leading-relaxed mb-8">
              Submit a short appointment enquiry and she will personally review your request and follow up to confirm availability.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                to="/appointments"
                className="w-full sm:w-auto bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
              >
                Request an Appointment
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto border border-sage-600/30 bg-sage-50 hover:bg-sage-100 text-sage-700 text-sm font-medium px-6 py-3.5 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                Message on WhatsApp
              </a>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}