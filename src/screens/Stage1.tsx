import { ArrowRight, BookOpen, HeartPulse, ShieldCheck, Sparkles, Target } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { CprHeroIllustration } from "../components/Illustrations";
import { OrnamentCorner, OrnamentRightCorner, OrnamentDivider } from "../components/Ornaments";
import type { Progress, StageId } from "../types";

type Stage1Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
};

export function Stage1({ progress, onNavigate }: Stage1Props) {
  const { t } = useI18n();
  const s = t.stage1;

  const cards = [
    { title: s.cardA_title, desc: s.cardA_desc, icon: ShieldCheck },
    { title: s.cardB_title, desc: s.cardB_desc, icon: HeartPulse },
    { title: s.cardC_title, desc: s.cardC_desc, icon: Sparkles },
  ];

  return (
    <StageShell stageId={1} progress={progress} onNavigate={onNavigate} showNav={false} hideBack>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-palepink via-cream to-palepink px-6 py-12 sm:px-12 sm:py-16">
        <OrnamentCorner className="pointer-events-none absolute bottom-5 left-4 z-10 h-20 w-24 opacity-30 sm:bottom-8 sm:left-8 sm:h-24 sm:w-28" />
        <OrnamentRightCorner className="pointer-events-none absolute bottom-5 right-4 z-10 h-20 w-24 opacity-30 sm:bottom-8 sm:right-8 sm:h-24 sm:w-28" />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <div className="cc-animate-fade-up">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-burgundy-500">
              {s.eyebrow}
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              <span className="block">{s.titleA}</span>
              <span className="block text-burgundy-500">{s.titleB}</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/70 sm:text-lg">
              {s.lead}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate(2)}
                className="inline-flex items-center gap-2 rounded-xl bg-burgundy-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-burgundy-600 hover:shadow-md"
              >
                {s.startCta}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate(2)}
                className="inline-flex items-center gap-2 rounded-xl border border-burgundy-200 bg-white px-6 py-3.5 text-sm font-semibold text-burgundy-500 transition-all hover:bg-burgundy-50"
              >
                <BookOpen className="h-4 w-4" />
                {s.whatIsCprCta}
              </button>
            </div>
            <p className="mt-4 text-xs font-medium text-charcoal/50">{s.pace}</p>
          </div>

          <div className="cc-animate-fade-scale" style={{ ["--cc-delay" as string]: "0.15s" }}>
            <CprHeroIllustration className="w-full rounded-2xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* Objective band */}
      <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-start gap-3 rounded-2xl border border-burgundy-100 bg-white p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-burgundy-50 text-burgundy-500">
            <Target className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-charcoal">{s.objective}</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{s.objectiveText}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-burgundy-100 bg-burgundy-500 p-5 text-white">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15">
            <HeartPulse className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold">{s.callout}</h3>
            <p className="mt-1 text-sm leading-relaxed text-white/85">{s.calloutSub}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-2xl border border-burgundy-100 bg-white p-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-burgundy-50 text-burgundy-500">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-charcoal">{s.whatYouLearn}</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{s.whatYouLearnIntro}</p>
          </div>
        </div>
      </section>

      {/* Structure */}
      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          {s.structureTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">{s.structureIntro}</p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <button
                key={i}
                onClick={() => onNavigate(2)}
                className="group flex flex-col gap-3 rounded-2xl border border-burgundy-100 bg-white p-6 text-left transition-all hover:border-burgundy-300 hover:shadow-md"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500 transition-colors group-hover:bg-burgundy-500 group-hover:text-white">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-bold text-charcoal">{card.title}</h3>
                <p className="text-sm leading-relaxed text-charcoal/70">{card.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-burgundy-500">
                  {t.progress.goToStage}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <OrnamentDivider className="mt-10 text-burgundy-300" />

      <p className="mt-6 text-center text-xs text-charcoal/50">{s.disclaimer}</p>
    </StageShell>
  );
}
