import { projectTimeline2026Data } from '../data';
import { FadeIn } from './FadeIn';

export function VolumeSection() {
  const { phases, techDeliveries } = projectTimeline2026Data;

  return (
    <section
      id="volume-projeto-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-gold mb-3">
            {projectTimeline2026Data.eyebrow}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {projectTimeline2026Data.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {projectTimeline2026Data.subtitle}
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
          {phases.map((item, idx) => (
            <FadeIn
              key={item.label}
              delay={0.05 + idx * 0.05}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-2">
                  {item.label}
                </div>
                <div className="text-2xl font-heading font-bold tabular-nums mb-4 text-brand-gold-light">
                  {item.value}
                </div>
              </div>
              <p className="text-xs text-brand-ivory/80 leading-relaxed pt-3 border-t border-brand-gold/15">
                {item.detail}
              </p>
            </FadeIn>
          ))}
        </div>

        {/* Detailed Tech Deliveries */}
        <div className="grid grid-cols-1 gap-6 items-stretch">
          <FadeIn
            delay={0.12}
            className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-6"
          >
            <h3 className="text-lg font-heading font-bold text-brand-ivory mb-4">
              Estrutura, LPs & Automações (Out–Dez/2026)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-xs tabular-nums">
              {techDeliveries.map((entry) => (
                <div
                  key={`${entry.date}-${entry.item}`}
                  className="border-b border-brand-gold/10 pb-2.5"
                >
                  <span className="font-mono font-bold text-brand-gold block mb-0.5">
                    {entry.date}
                  </span>
                  <span className="text-brand-ivory/85 leading-relaxed">{entry.item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
