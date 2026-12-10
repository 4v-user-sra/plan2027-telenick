import { performance2026Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import { TrendingUp, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';

export function Results() {
  const { featuredRevenue, channelComparison, cards } = performance2026Data;

  return (
    <section
      id="performance-2026"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-4 text-balance">
            {performance2026Data.title}
          </h2>
          <p className="text-base md:text-lg text-brand-ivory/75 max-w-3xl leading-relaxed mb-12">
            {performance2026Data.subtitle}
          </p>
        </FadeIn>

        {/* Top Row: Featured Pipeline / ROAS + Meta vs Google Visual Chart */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8 items-stretch">
          <FadeIn
            delay={0.05}
            className="lg:col-span-5 bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-7 md:p-8 flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-3">
                <TrendingUp className="w-4 h-4 text-brand-gold shrink-0" />
                <span>{featuredRevenue.eyebrow}</span>
              </div>

              <div className="text-5xl sm:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums mb-4">
                <AnimatedCounter
                  value={featuredRevenue.numericValue}
                  decimals={featuredRevenue.decimals}
                  prefix={featuredRevenue.prefix}
                  suffix={featuredRevenue.suffix}
                />
              </div>

              <p className="text-sm text-brand-ivory/80 font-medium leading-relaxed">
                {featuredRevenue.unitNote}
              </p>
              <p className="mt-3 text-xs text-brand-ivory/65 leading-relaxed">
                {featuredRevenue.extraNote}
              </p>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="lg:col-span-7 bg-brand-black/92 border border-brand-gold/25 rounded-[16px] p-7 md:p-8 flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-1">
                    <BarChart3 className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>{channelComparison.title}</span>
                  </div>
                  <p className="text-xs text-brand-ivory/70 tabular-nums">
                    {channelComparison.subtitle}
                  </p>
                </div>
                <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-wider text-brand-ivory/75">
                  <span className="text-brand-gold-light">Meta Ads</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-brand-ivory/65">Google Ads</span>
                </div>
              </div>

              <div className="space-y-4">
                {channelComparison.rows.map((row) => (
                  <div key={row.label}>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-1.5 tabular-nums">
                      <span className="font-bold uppercase tracking-wider text-brand-gold/90">
                        {row.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-brand-gold-light">{row.metaValue}</span>
                        <span className="text-brand-ivory/40">/</span>
                        <span className="text-brand-ivory/80">{row.googleValue}</span>
                      </div>
                    </div>
                    <div className="h-2.5 w-full rounded-[4px] bg-brand-surface overflow-hidden flex">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                        style={{ width: `${row.metaShare}%`, transformOrigin: 'left' }}
                        className="h-full bg-brand-gold"
                      />
                      <div
                        style={{ width: `${100 - row.metaShare}%` }}
                        className="h-full bg-brand-ivory/25"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3.5 border-t border-brand-gold/15 text-[11px] text-brand-ivory/65 leading-relaxed">
              {channelComparison.footnote}
            </div>
          </FadeIn>
        </div>

        {/* 6 aligned KPI cards with visual bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 md:gap-5">
          {cards.map((card, idx) => (
            <FadeIn
              key={card.label}
              delay={0.07 + idx * 0.04}
              className="bg-brand-black/92 border border-brand-gold/25 rounded-[14px] p-5 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold/85 mb-2">
                  {card.label}
                </div>
                <div className="text-xl sm:text-2xl font-heading font-bold text-brand-gold-light tabular-nums mb-3">
                  {card.value}
                </div>
                <div className="h-1.5 w-full rounded-[3px] bg-brand-surface overflow-hidden mb-3">
                  <div
                    style={{ width: `${card.fillPercent}%` }}
                    className="h-full bg-brand-gold rounded-[3px]"
                  />
                </div>
              </div>
              <div className="pt-2.5 border-t border-brand-gold/10 text-xs text-brand-ivory/75 tabular-nums">
                <p className="font-medium text-brand-ivory/90">{card.detail}</p>
                {card.subLabel && (
                  <p className="text-[11px] text-brand-gold/75 mt-0.5">{card.subLabel}</p>
                )}
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
