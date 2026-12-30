import { useState } from 'react';
import { Link } from 'react-router-dom';
import MotionReveal from '../components/MotionReveal';
import FaqAccordion from '../components/FaqAccordion';
import { faqItems } from '../data/content';

const categories = [
  { key: 'all', label: 'All' },
  { key: 'general', label: 'General OT' },
  { key: 'paediatric', label: 'Paediatric' },
  { key: 'adult', label: 'Adult Rehab' },
  { key: 'appointments', label: 'Appointments' },
];

export default function Faqs() {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? faqItems
      : faqItems.filter((item) => item.category === activeCategory);

  return (
    <div>
      <section className="bg-cream-100 py-14 md:py-20 border-b border-hairline">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.16em] font-semibold text-olive-600 mb-3">
            Home / FAQs
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-medium text-charcoal-900 leading-tight mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-charcoal-600 leading-relaxed">
            Clear, non-diagnostic answers about occupational therapy, assessments, and how appointment enquiries work.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="FAQ categories">
            {categories.map((cat) => {
              const active = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-4 py-2 text-sm rounded-lg border transition-colors ${
                    active
                      ? 'border-sage-600 bg-sage-600 text-white font-medium'
                      : 'border-hairline bg-white text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <MotionReveal>
            <FaqAccordion items={filtered} />
          </MotionReveal>

          <div className="mt-12 text-center">
            <p className="text-sm text-charcoal-600 mb-4">
              Still have a question before requesting a consultation?
            </p>
            <Link
              to="/appointments"
              className="inline-block bg-sage-600 hover:bg-sage-700 text-white text-sm font-medium px-6 py-3 rounded-lg transition-all hover:-translate-y-0.5"
            >
              Contact OT Closet
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}