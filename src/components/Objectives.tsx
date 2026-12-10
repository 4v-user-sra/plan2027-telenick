import { goals2027Data } from '../data';
import { FadeIn } from './FadeIn';
import { AnimatedCounter } from './AnimatedCounter';
import {
  Target,
  BarChart3,
  Lightbulb,
  Radio,
  Wrench,
  PackagePlus,
  Truck,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import { motion } from 'motion/react';

const ideaIcons = {
  'radios-confiam': Radio,
  'revisao-fabrica': Wrench,
  'combo-antena': PackagePlus,
  'frete-gratis': Truck,
  'anatel-nk2000': ShieldCheck,
  'reativacao-trimestral': RefreshCw
};

export function Objectives() {
  const { expansion, mediaScale, newIdeasSection } = goals2027Data;

  return (
    <section
      id="metas-2027"
      className="py-24 md:py-32 px-6 md:px-14 bg-brand-surface/35 text-brand-ivory border-b border-brand-gold/15"
    >
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold text-brand-ivory mb-12 text-balance">
            {goals2027Data.title}
          </h2>
        </FadeIn>

        {/* 1. Meta 2027: R$ 40k -> R$ 50k/mês & Desdobramento por Linha */}
        <FadeIn delay={0.05} className="mb-8">
          <div className="bg-brand-black/92 border border-brand-gold/40 rounded-[16px] p-8 md:p-10">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-4">
              <Target className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Metas de Negócio · Até Junho/2027</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-6">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2 mb-1">
                  <span className="text-4xl sm:text-6xl font-heading font-bold text-brand-gold-light tracking-tight tabular-nums">
                    <AnimatedCounter value={expansion.digitalTargetNumeric} prefix="R$ " suffix=" mil/mês" />
                  </span>
                </div>
                <p className="text-sm font-semibold text-brand-ivory/90 mb-2">
                  {expansion.digitalTargetCaption}
                </p>
                <p className="text-xs text-brand-ivory/65 mb-5 leading-relaxed tabular-nums">
                  {expansion.currentBenchmarkNote}
                </p>

                <ul className="space-y-2 text-sm text-brand-ivory/85 tabular-nums">
                  {expansion.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                  <li className="text-brand-gold-light font-medium">{expansion.shortcutLabel}</li>
                </ul>
              </div>

              <div className="lg:col-span-6 lg:border-l lg:border-brand-gold/20 lg:pl-8 pt-6 lg:pt-0 border-t lg:border-t-0 border-brand-gold/15">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-4">
                  Desdobramento Proposto (R$ 50 mil/mês)
                </div>

                <div className="space-y-4">
                  {expansion.productSplit.map((item) => (
                    <div key={item.label}>
                      <div className="flex items-baseline justify-between gap-2 text-xs sm:text-sm mb-1.5 tabular-nums">
                        <span className="text-brand-ivory/90 font-medium">{item.label}</span>
                        <span className="font-heading font-bold text-brand-gold-light shrink-0">
                          {item.value}
                        </span>
                      </div>
                      <div className="h-2.5 w-full rounded-[4px] bg-brand-surface overflow-hidden">
                        <div
                          className="h-full bg-brand-gold rounded-[4px]"
                          style={{ width: `${item.sharePercent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* 2. Media Scale & Lead Qualification Projection */}
        <div className="mb-10">
          <FadeIn
            delay={0.1}
            className="bg-brand-black/92 border border-brand-gold/30 rounded-[16px] p-7 md:p-8"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-gold mb-2">
              <BarChart3 className="w-4 h-4 text-brand-gold shrink-0" />
              <span>{mediaScale.eyebrow}</span>
            </div>
            <h3 className="text-xl font-heading font-bold text-brand-ivory mb-1.5">
              {mediaScale.title}
            </h3>
            <p className="text-xs text-brand-ivory/75 mb-6 leading-relaxed">
              {mediaScale.subtitle}
            </p>

            <div className="space-y-5">
              {mediaScale.stages.map((item) => (
                <div key={item.stage} className="pt-4 border-t border-brand-gold/15 first:pt-0 first:border-t-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5 tabular-nums">
                    <div>
                      <span className="text-sm font-bold text-brand-ivory">{item.stage}</span>
                      <span className="text-xs text-brand-ivory/55 ml-2">({item.period})</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="text-brand-gold font-semibold">{item.budget}</span>
                      <span aria-hidden="true" className="text-brand-ivory/35">·</span>
                      <span className="text-brand-gold-light font-bold">{item.leadsRange}</span>
                      <span aria-hidden="true" className="text-brand-ivory/35">·</span>
                      <span className="text-brand-ivory/80">{item.cplTarget}</span>
                    </div>
                  </div>
                  <div className="h-2.5 w-full rounded-[4px] bg-brand-surface overflow-hidden mb-1.5">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      style={{ width: `${item.barPercent}%`, transformOrigin: 'left' }}
                      className="h-full bg-gradient-to-r from-brand-gold to-brand-gold-light rounded-[4px]"
                    />
                  </div>
                  <p className="text-xs text-brand-ivory/70">{item.qualification}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>

        {/* 3. Novas Alavancas de Crescimento */}
        <FadeIn delay={0.18}>
          <div className="bg-brand-black/92 border border-brand-gold/35 rounded-[16px] p-8 md:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-brand-gold/20">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">
                  <Lightbulb className="w-4 h-4 text-brand-gold-light shrink-0" />
                  <span>{newIdeasSection.eyebrow}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-brand-ivory">
                  {newIdeasSection.title}
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              {newIdeasSection.ideas.map((idea) => {
                const Icon = ideaIcons[idea.id as keyof typeof ideaIcons] ?? Lightbulb;
                return (
                  <div key={idea.id} className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-[10px] bg-brand-surface border border-brand-gold/25 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5 text-brand-gold-light" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-brand-gold mb-1">
                        {idea.impact}
                      </div>
                      <h4 className="text-lg font-heading font-bold text-brand-ivory mb-1">
                        {idea.title}
                      </h4>
                      <p className="text-sm text-brand-ivory/80 leading-relaxed">
                        {idea.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
