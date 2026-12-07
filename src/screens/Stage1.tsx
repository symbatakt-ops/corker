import { ArrowRight, BookOpen, HeartPulse, ShieldCheck, Sparkles, Target } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import heroVideo from "../assets/hero-background.mp4";
import { OrnamentDivider } from "../components/Ornaments";
import headerOrnamentBand from "../assets/ornaments/header-band.png";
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
      <section className="relative isolate flex min-h-[620px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-charcoal px-6 py-16 text-center sm:min-h-[680px] sm:px-12">
        <video className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/45 via-black/55 to-black/75" aria-hidden="true" />
        <div className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-gradient-to-b from-black/20 to-transparent" aria-hidden="true" />

        <div className="cc-animate-fade-up relative z-10 mx-auto flex max-w-4xl flex-col items-center">
          <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/90 backdrop-blur-sm">
            {s.eyebrow}
          </span>
          <h1 className="mt-7 font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-white drop-shadow-md sm:text-6xl lg:text-7xl">
            <span className="block">{s.titleA}</span>
            <span className="mt-2 block text-[#ffd9d4]">{s.titleB}</span>
          </h1>
          <img
            src={headerOrnamentBand}
            alt=""
            aria-hidden="true"
            className="mt-7 block h-auto w-full object-contain"
          />
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            {s.lead}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => onNavigate(2)}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-burgundy-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-all hover:bg-burgundy-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-burgundy-600"
            >
              {s.startCta}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate(2)}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <BookOpen className="h-4 w-4" />
              {s.whatIsCprCta}
            </button>
          </div>
          <p className="mt-5 text-xs font-medium text-white/75">{s.pace}</p>
        </div>
        <div className="pointer-events-none absolute bottom-5 left-5 size-16 rounded-full border border-white/20 sm:bottom-8 sm:left-8 sm:size-24" aria-hidden="true" />
        <div className="pointer-events-none absolute right-7 top-7 size-10 rotate-45 border border-white/20 sm:right-12 sm:top-12 sm:size-14" aria-hidden="true" />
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
