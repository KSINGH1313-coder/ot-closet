import { Link } from 'react-router-dom';
import MotionReveal from '../components/MotionReveal';
import FaqAccordion from '../components/FaqAccordion';
import { paediatricServices, paediatricAreas, faqItems } from '../data/content';

export default function PaediatricOT() {
  const paediatricFaqs = faqItems.filter(
    (item) => item.category === 'paediatric' || item.category === 'appointments'
  );

  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-cream-100 py-14 md:py-20 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
            Home / Paediatric OT
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal-900 leading-tight mb-4 max-w-3xl">
            Paediatric Occupational Therapy
          </h1>
          <p className="text-base text-charcoal-600 leading-relaxed max-w-2xl">
            Warm, play-based occupational therapy helping children build sensory comfort, coordinated movement, emotional regulation, and everyday independence across home and school routines.
          </p>
        </div>
      </section>

      {/* 6 Core Paediatric Services — Sticky Left + Numbered List */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <MotionReveal>
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
                Paediatric Services
              </p>
              <h2 className="font-serif text-3xl font-medium text-charcoal-900 leading-tight mb-4">
                Structured, child-centred intervention.
              </h2>
              <p className="text-sm text-charcoal-600 leading-relaxed mb-6">
                Every session is tailored to your child&apos;s developmental stage, sensory profile, and family priorities—with practical parent guidance after every stage.
              </p>
              <Link
                to="/appointments?category=paediatric"
                className="inline-block bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-5 py-3 rounded-lg transition-all hover:-translate-y-0.5"
              >
                Enquire for Paediatric OT
              </Link>
            </MotionReveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
            {paediatricServices.map((service, idx) => (
              <MotionReveal key={service.num} delay={idx * 0.04}>
                <div className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 rounded-lg transition-all hover:bg-cream-100/50 hover:pl-3">
                  <span className="sm:col-span-2 font-serif text-olive-600">{service.num}</span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-xl font-medium text-charcoal-900 mb-1.5">
                      {service.title}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Paediatric Areas of Support */}
      <section className="bg-white border-y border-hairline py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <MotionReveal className="max-w-2xl mb-10">
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
              Areas of Support
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal-900 mb-3">
              Children we commonly support
            </h2>
            <p className="text-sm text-charcoal-600 leading-relaxed">
              Paediatric occupational therapy focuses on functional daily participation alongside medical or developmental care—it does not replace formal medical diagnosis.
            </p>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-hairline pt-4">
            {paediatricAreas.map((area) => (
              <div key={area.title} className="py-5 border-b border-hairline">
                <h3 className="font-serif text-lg text-charcoal-900">{area.title}</h3>
                <p className="text-sm text-charcoal-600 mt-1">{area.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Paediatric FAQs & CTA */}
      <section className="bg-cream-100 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <MotionReveal>
            <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-2">
              Parent Questions
            </p>
            <h2 className="font-serif text-3xl font-medium text-charcoal-900">
              Helpful details before your child&apos;s first consultation
            </h2>
          </MotionReveal>

          <FaqAccordion items={paediatricFaqs} />

          <div className="text-center pt-4">
            <Link
              to="/appointments?category=paediatric"
              className="inline-block bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-7 py-3.5 rounded-lg transition-all hover:-translate-y-0.5"
            >
              Request a Paediatric Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}