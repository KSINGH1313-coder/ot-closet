import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import MotionReveal from '../components/MotionReveal';
import { adultServiceGroups, adultAreas } from '../data/content';

export default function AdultRehab() {
  return (
    <div>
      {/* Editorial Header */}
      <section className="bg-cream-100 py-14 md:py-20 border-b border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
            Home / Adult Rehabilitation
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal-900 leading-tight mb-4 max-w-3xl">
            Adult Rehabilitation &amp; Psychosocial Support
          </h1>
          <p className="text-base text-charcoal-600 leading-relaxed max-w-2xl">
            Dignified, structured occupational therapy supporting adults in restoring daily routines, workplace participation, cognitive stability, and everyday independence.
          </p>
        </div>
      </section>

      {/* Grouped Services */}
      <section className="bg-surface py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {adultServiceGroups.map((group) => (
            <MotionReveal
              key={group.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-4">
                <p className="text-xs uppercase tracking-[0.14em] font-semibold text-olive-600 mb-2">
                  {group.eyebrow}
                </p>
                <h2 className="font-serif text-2xl font-medium text-charcoal-900 mb-2">
                  {group.heading}
                </h2>
                <p className="text-sm text-charcoal-600 leading-relaxed">{group.subtitle}</p>
              </div>

              <div className="lg:col-span-8 divide-y divide-hairline border-y border-hairline">
                {group.items.map((item) => (
                  <div key={item.title} className="py-5">
                    <h3 className="font-serif text-lg text-charcoal-900">{item.title}</h3>
                    <p className="text-sm text-charcoal-600 mt-1">{item.description}</p>
                  </div>
                ))}
              </div>
            </MotionReveal>
          ))}

          {/* Clean Collaborative Scope Note */}
          <MotionReveal>
            <div className="bg-cream-100/70 border border-hairline rounded-2xl p-6 sm:p-7 flex items-start gap-4">
              <ShieldCheck className="w-5 h-5 text-sage-600 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div className="text-sm text-charcoal-600 leading-relaxed">
                <p className="font-medium text-charcoal-900 mb-1">Collaborative Care Approach</p>
                <p>
                  Occupational therapy focuses on functional rehabilitation, daily living skills, and psychosocial routines. Where medical diagnosis, medication management, or specialist psychiatric care is required, OT Closet encourages and coordinates alongside the client&apos;s physician or psychiatrist.
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* Areas of Support */}
      <section className="bg-white border-y border-hairline py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
                Areas of Support
              </p>
              <h2 className="font-serif text-3xl font-medium text-charcoal-900 mb-2">
                Functional &amp; psychosocial rehabilitation areas
              </h2>
              <p className="text-sm text-charcoal-600">
                Support focuses on daily functioning and recovery alongside medical or psychiatric care where indicated.
              </p>
            </div>
            <Link
              to="/appointments?category=adult"
              className="bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all hover:-translate-y-0.5 shrink-0 text-center"
            >
              Enquire for Adult Rehab
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 border-t border-hairline pt-4">
            {adultAreas.map((area) => (
              <div key={area} className="py-4 border-b border-hairline font-serif text-lg text-charcoal-900">
                {area}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}