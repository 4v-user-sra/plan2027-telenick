import { learningsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { CheckCircle2, AlertTriangle } from 'lucide-react';

export function LearningsSection() {
  return (
    <section
      id="aprendizados-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {learningsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {learningsSectionData.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {learningsSectionData.items.map((item, idx) => {
            const isAvoid = item.variant === 'avoid';
            return (
              <FadeIn
                key={item.title}
                delay={0.05 + idx * 0.06}
                className={`bg-brand-black/92 border rounded-[14px] p-7 flex flex-col justify-between ${
                  isAvoid ? 'border-orange-400/35' : 'border-brand-gold/30'
                }`}
              >
                <div>
                  <div
                    className={`flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] mb-3 ${
                      isAvoid ? 'text-orange-400' : 'text-brand-gold'
                    }`}
                  >
                    {isAvoid ? (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{item.tag}</span>
                  </div>
                  <h3 className="text-xl font-heading font-bold text-brand-ivory mb-4">
                    {item.title}
                  </h3>

                  <p className="text-sm text-brand-ivory/85 leading-relaxed mb-5">
                    {item.text}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t ${
                    isAvoid ? 'border-orange-400/20' : 'border-brand-gold/20'
                  }`}
                >
                  <div
                    className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${
                      isAvoid ? 'text-orange-400' : 'text-brand-gold'
                    }`}
                  >
                    Nova regra 2027
                  </div>
                  <p className="text-sm font-medium text-brand-gold-light leading-relaxed">
                    {item.newRule}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
