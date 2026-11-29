import { useState } from "react";
import { AlertTriangle, BookOpen, Check, ChevronDown, HeartPulse, Info, Zap } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { OrnamentDivider, OrnamentAccent } from "../components/Ornaments";
import { ChainOfSurvivalIcon } from "../components/Illustrations";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage2Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
};

export function Stage2({ progress, onNavigate }: Stage2Props) {
  const { t } = useI18n();
  const s = t.stage2;
  const [mythOpen, setMythOpen] = useState<number | null>(null);
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  return (
    <StageShell stageId={2} progress={progress} onNavigate={onNavigate}>
      {/* Header */}
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl">
          {s.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">{s.lead}</p>
      </header>

      {/* What is CPR — editorial split */}
      <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-burgundy-500">
            <HeartPulse className="h-5 w-5" />
            {s.whatIsTitle}
          </div>
          <p className="mt-3 text-base leading-relaxed text-charcoal/80">{s.whatIsBody}</p>
        </div>
        <aside className="lg:col-span-2">
          <div className="rounded-2xl border border-burgundy-100 bg-palepink p-6">
            <div className="flex items-center gap-2 text-sm font-bold text-burgundy-500">
              <Info className="h-4 w-4" />
              {s.whenTitle}
            </div>
            <ul className="mt-4 space-y-3">
              {s.whenItems.map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy-500" />
                  <span>
                    <strong className="block text-sm font-semibold text-charcoal">{item.t}</strong>
                    <span className="text-sm text-charcoal/70">{item.d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      <OrnamentDivider className="my-10 text-burgundy-300" />

      {/* Chain of survival */}
      <section>
        <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal">{s.chainTitle}</h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70">{s.chainIntro}</p>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {s.chain.map((link, i) => (
            <div
              key={i}
              className="relative rounded-2xl border border-burgundy-100 bg-white p-5"
            >
              <ChainOfSurvivalIcon step={i} className="h-12 w-12" />
              <h3 className="mt-3 text-sm font-bold text-charcoal">{link.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{link.d}</p>
              {i < s.chain.length - 1 && (
                <span className="absolute -right-2.5 top-1/2 hidden h-5 w-5 -translate-y-1/2 items-center justify-center text-burgundy-300 lg:flex">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Key facts */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold tracking-tight text-charcoal">{s.factsTitle}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {s.facts.map((fact, i) => (
            <div key={i} className="rounded-2xl bg-burgundy-500 p-5 text-white">
              <Zap className="h-5 w-5 text-coral-light" />
              <h3 className="mt-2.5 text-sm font-bold">{fact.t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-white/85">{fact.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Myths — progressive disclosure */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold tracking-tight text-charcoal">{s.mythTitle}</h2>
        <div className="mt-4 divide-y divide-burgundy-100 overflow-hidden rounded-2xl border border-burgundy-100 bg-white">
          {s.myths.map((myth, i) => {
            const open = mythOpen === i;
            return (
              <div key={i}>
                <button
                  onClick={() => setMythOpen(open ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-burgundy-50/40"
                  aria-expanded={open}
                >
                  <span className="flex items-center gap-3">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-coral" />
                    <span className="text-sm font-medium text-charcoal italic">"{myth.m}"</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-burgundy-500 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
                {open && (
                  <div className="flex items-start gap-3 px-5 pb-4 pl-12 cc-animate-fade-in">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-500" />
                    <p className="text-sm leading-relaxed text-charcoal/80">{myth.r}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Scientific sources — progressive disclosure */}
      <section className="mt-10">
        <div className="rounded-2xl border border-burgundy-100 bg-palepink/50 p-6">
          <div className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-burgundy-500" />
            <h2 className="font-display text-lg font-bold text-charcoal">{s.evidenceTitle}</h2>
          </div>
          <p className="mt-1.5 text-sm text-charcoal/70">{s.evidenceIntro}</p>

          <button
            onClick={() => setEvidenceOpen((v) => !v)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-500 transition-colors hover:text-burgundy-600"
            aria-expanded={evidenceOpen}
          >
            <ChevronDown className={cn("h-4 w-4 transition-transform", evidenceOpen && "rotate-180")} />
            {evidenceOpen ? t.common.collapse : t.common.expand}
          </button>

          {evidenceOpen && (
            <ul className="mt-4 space-y-2.5 cc-animate-fade-in">
              {s.sources.map((src, i) => (
                <li key={i} className="flex gap-3 text-sm text-charcoal/80">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy-500" />
                  {src}
                </li>
              ))}
            </ul>
          )}
        </div>
        <OrnamentAccent className="pointer-events-none ml-auto mt-2 h-8 w-8 text-coral opacity-30" />
      </section>
    </StageShell>
  );
}
