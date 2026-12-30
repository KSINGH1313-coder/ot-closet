import { Link } from 'react-router-dom';
import { User } from 'lucide-react';
import therapistPhoto from '../assets/therapist.jpg';
import MotionReveal from '../components/MotionReveal';
import { siteConfig } from '../data/siteConfig';

const certifications = [
  {
    title: 'Certified in Stress Management',
    issuer: 'IIT Madras',
    tag: 'Certification',
  },
  {
    title: 'Certified in Neuroplasticity',
    issuer: 'IIT Kharagpur',
    tag: 'Certification',
  },
];

export default function About() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-cream-100 py-14 md:py-20 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
            Home / About
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal-900 leading-tight max-w-3xl">
            Independent practice built on clinical honesty and personalised care.
          </h1>
        </div>
      </section>

      {/* Main Profile Content */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Portrait & Quick Facts */}
          <MotionReveal className="lg:col-span-4">
            <div className="aspect-[4/5] rounded-2xl border border-hairline bg-cream-100 overflow-hidden mb-6">
              <img
                src={therapistPhoto}
                alt={siteConfig.therapistName}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="bg-white border border-hairline rounded-2xl p-6 text-sm space-y-3">
              <p className="font-serif text-lg text-charcoal-900">{siteConfig.therapistName}</p>
              <p className="text-charcoal-600">
                Bachelor of Occupational Therapy (BOT) — Neuropsychiatric Rehabilitation
              </p>
              <p className="text-charcoal-600">Amity University, Noida</p>
              <div className="pt-3 border-t border-hairline text-xs text-charcoal-600 space-y-1.5">
                <p>
                  <strong className="text-charcoal-900">Location:</strong> New Delhi
                </p>
                <p>
                  <strong className="text-charcoal-900">Sessions:</strong> Home Visits &amp; Online (On-Site Soon)
                </p>
              </div>
            </div>
          </MotionReveal>

          {/* Right Column: Bio, Education & Certifications */}
          <MotionReveal delay={0.08} className="lg:col-span-8 space-y-12">
            <div>
              <h2 className="font-serif text-2xl font-medium text-charcoal-900 mb-4">
                Professional Profile &amp; Vision
              </h2>
              <p className="text-base text-charcoal-600 leading-relaxed mb-4">
                I believe every individual deserves compassionate, personalised support to build confidence, develop essential life skills, and achieve greater independence.
              </p>
              <p className="text-base text-charcoal-600 leading-relaxed">
                I started {siteConfig.brandName} with the vision of creating a welcoming space where children and adults can receive meaningful, individualised occupational therapy and rehabilitation support, with a focus on their unique needs, abilities, and everyday goals.
              </p>
            </div>

            <div className="border-t border-hairline pt-10">
              <h2 className="font-serif text-2xl font-medium text-charcoal-900 mb-6">
                Education &amp; Certifications
              </h2>
              <div className="divide-y divide-hairline border-y border-hairline">
                <div className="py-5 flex flex-col sm:flex-row sm:justify-between gap-2">
                  <div>
                    <p className="font-medium text-charcoal-900">
                      Bachelor of Occupational Therapy (BOT) — Neuropsychiatric Rehabilitation
                    </p>
                    <p className="text-sm text-charcoal-600 mt-0.5">Amity University, Noida</p>
                  </div>
                  <span className="text-xs uppercase tracking-[0.12em] text-olive-600 font-semibold shrink-0">
                    Degree
                  </span>
                </div>

                {certifications.map((cert) => (
                  <div
                    key={cert.title}
                    className="py-5 flex flex-col sm:flex-row sm:justify-between gap-2"
                  >
                    <div>
                      <p className="font-medium text-charcoal-900">{cert.title}</p>
                      <p className="text-sm text-charcoal-600 mt-0.5">{cert.issuer}</p>
                    </div>
                    <span className="text-xs uppercase tracking-[0.12em] text-olive-600 font-semibold shrink-0">
                      {cert.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-hairline pt-10">
              <h2 className="font-serif text-2xl font-medium text-charcoal-900 mb-4">
                Therapeutic Approach
              </h2>
              <p className="text-base text-charcoal-600 leading-relaxed mb-6">
                Every session plan begins with careful observation, clear case documentation, and collaboration with parents, caregivers, or adult clients. Support is delivered through home visits across New Delhi and online consultations—with on-site sessions coming soon—ensuring therapy stays grounded in real everyday routines.
              </p>
              <Link
                to="/appointments"
                className="inline-block bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all hover:-translate-y-0.5"
              >
                Request an Initial Consultation
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>
    </div>
  );
}