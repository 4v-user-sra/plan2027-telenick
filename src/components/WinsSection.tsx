import { winsSectionData } from '../data';
import { FadeIn } from './FadeIn';
import { Search } from 'lucide-react';

export function WinsSection() {
  const { creatives, googleHighlight } = winsSectionData;

  return (
    <section
      id="vitorias-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-transparent text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {winsSectionData.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-14">
            {winsSectionData.subtitle}
          </p>
        </FadeIn>

        {/* 3 winning Meta creatives with proportional space for real ad screenshots */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-8">
          {creatives.map((item, idx) => (
            <FadeIn
              key={item.id}
              delay={0.05 + idx * 0.06}
              className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-7 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                  {item.badge}
                </div>

                <div className="mb-5 pb-4 border-b border-brand-gold/15">
                  <div className="text-2xl font-heading font-bold text-brand-gold-light tabular-nums">
                    {item.visualStat}
                  </div>
                </div>

                <h3 className="text-xl font-heading font-bold text-brand-ivory mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-ivory/75 leading-relaxed mb-5">
                  {item.offerTested}
                </p>

                <div className="mb-6 rounded-[10px] border border-brand-gold/25 bg-brand-black/90 p-2.5 h-[380px] flex items-center justify-center overflow-hidden">
                  <img
                    src={item.imageSrc}
                    alt={item.title}
                    className="max-h-full w-auto max-w-full object-contain rounded-[6px]"
                  />
                </div>
              </div>

                <div className="grid grid-cols-1 gap-2.5 pt-4 border-t border-brand-gold/15">
                  {item.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-baseline justify-between gap-3 text-sm"
                    >
                      <span className="text-xs text-brand-ivory/70">{metric.label}</span>
                      <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </FadeIn>
            ))}
        </div>

        {/* Google Ads Campaigns & Insights Grid */}
        <FadeIn delay={0.14}>
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-7 md:p-9 relative overflow-hidden">
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-brand-gold/[0.04] blur-3xl pointer-events-none" />
            
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3 w-fit">
              <Search className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span>{googleHighlight.badge}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory mb-2">
              {googleHighlight.title}
            </h3>
            <p className="text-sm md:text-base text-brand-ivory/75 max-w-3xl leading-relaxed mb-8">
              {googleHighlight.subtitle}
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              {googleHighlight.campaigns?.map((camp) => (
                <div
                  key={camp.name}
                  className="bg-brand-surface/92 border border-brand-gold/25 rounded-[14px] p-6 flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-xl font-heading font-bold text-brand-ivory mb-5 pb-4 border-b border-brand-gold/15">
                      {camp.name}
                    </h4>

                    <div className="space-y-3">
                      {camp.metrics.map((m) => (
                        <div key={m.label} className="flex items-baseline justify-between gap-3 text-sm">
                          <span className="text-xs text-brand-ivory/70">{m.label}</span>
                          <span className="font-heading font-bold tabular-nums text-right text-brand-gold-light">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
