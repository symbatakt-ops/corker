import { useState, useEffect, useRef } from "react";
import { ChevronDown, Hand, Heart, Phone, ShieldCheck, Activity, UserCheck, Play, Square } from "lucide-react";
import { useI18n } from "../i18n";
import { EmergencyCallPractice, HandPlacementPractice } from "../components/PracticeSimulations";
import { StageShell } from "../components/layout/StageShell";
import { OrnamentDivider } from "../components/Ornaments";
import { CompressionCircle } from "../components/Illustrations";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage3Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
  focusHandPlacement: boolean;
  onDialogueComplete: (score: number, total: number) => void;
  onHandPlacementComplete: (score: number, attempts: number) => void;
};

const stepIcons = [ShieldCheck, UserCheck, Activity, Phone, Hand, Heart];

export function Stage3({ progress, onNavigate, focusHandPlacement, onDialogueComplete, onHandPlacementComplete }: Stage3Props) {
  const { t, lang } = useI18n();
  const s = t.stage3;
  const [openStep, setOpenStep] = useState<number>(() => focusHandPlacement ? 4 : 0);
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [beat, setBeat] = useState(false);
  const beatRef = useRef<number | null>(null);

  useEffect(() => {
    if (!metronomeOn) {
      if (beatRef.current) window.clearInterval(beatRef.current);
      setBeat(false);
      return;
    }
    const interval = window.setInterval(() => {
      setBeat((b) => !b);
    }, 273); // ~110 bpm
    beatRef.current = interval;
    return () => {
      if (beatRef.current) window.clearInterval(beatRef.current);
    };
  }, [metronomeOn]);

  return (
    <StageShell
      stageId={3}
      progress={progress}
      onNavigate={onNavigate}
      canProceed={true}
      nextLabel={t.progress.next}
    >
      {/* Header */}
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl">
          {s.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">{s.lead}</p>
      </header>

      {/* Steps accordion */}
      <section className="mt-8 border-y border-burgundy-100">
        {s.steps.map((step, i) => {
          const open = openStep === i;
          const Icon = stepIcons[i] ?? ShieldCheck;
          return (
            <div
              key={step.id}
              className={cn(
                "overflow-hidden border-b border-burgundy-100 transition-colors last:border-b-0",
                open && "border-burgundy-300",
              )}
            >
              <button
                onClick={() => setOpenStep(open ? -1 : i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                aria-expanded={open}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors",
                    open ? "bg-burgundy-500 text-white" : "bg-burgundy-50 text-burgundy-500",
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-charcoal sm:text-base">{step.title}</h3>
                  <p className="mt-0.5 truncate text-sm text-charcoal/60">{step.summary}</p>
                </div>
                <ChevronDown
                  className={cn(
                    "h-5 w-5 shrink-0 text-burgundy-500 transition-transform",
                    open && "rotate-180",
                  )}
                />
              </button>
              {open && (
                <div className="border-t border-burgundy-100 px-5 pb-5 pt-4 pl-20 sm:px-6 sm:pl-20 cc-animate-fade-in">
                  <ul className="space-y-2.5">
                    {step.details.map((detail, j) => (
                      <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-charcoal/80">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-coral" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                  {step.id === "call" && <EmergencyCallPractice lang={lang} onComplete={onDialogueComplete} />}
                  {step.id === "position" && <HandPlacementPractice lang={lang} onComplete={onHandPlacementComplete} />}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <OrnamentDivider className="my-10 text-burgundy-300" />

      {/* Metronome */}
      <section className="py-6 sm:py-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-2 text-sm font-semibold text-burgundy-500">
              <Activity className="h-5 w-5" />
              {s.metronome}
            </div>
            <p className="mt-3 text-base leading-relaxed text-charcoal/80">{s.metronomeBody}</p>
            <p className="mt-2 text-xs font-medium text-charcoal/50">{s.rateLabel}</p>
            <button
              onClick={() => setMetronomeOn((v) => !v)}
              className={cn(
                "mt-5 inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all",
                metronomeOn
                  ? "bg-charcoal text-white hover:bg-charcoal/90"
                  : "bg-burgundy-500 text-white hover:bg-burgundy-600 shadow-sm",
              )}
            >
              {metronomeOn ? (
                <>
                  <Square className="h-4 w-4" />
                  {s.metronomeStop}
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  {s.metronomeStart}
                </>
              )}
            </button>
          </div>

          <div className="flex justify-center">
            <div className="relative flex flex-col items-center">
              <CompressionCircle active={beat && metronomeOn} />
              <div className="mt-4 flex items-center gap-1.5">
                {[0, 1, 2, 3].map((i) => (
                  <span
                    key={i}
                    className={cn(
                      "h-1.5 w-8 rounded-full transition-colors",
                      metronomeOn && beat
                        ? "bg-burgundy-500"
                        : metronomeOn
                          ? "bg-coral"
                          : "bg-burgundy-100",
                    )}
                    style={{ transitionDelay: `${i * 50}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </StageShell>
  );
}
