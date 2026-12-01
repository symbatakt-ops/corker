import { useState, useEffect, useRef } from "react";
import { ChevronDown, Hand, Heart, Phone, ShieldCheck, Activity, UserCheck, Play, Square } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { OrnamentDivider } from "../components/Ornaments";
import { CompressionCircle } from "../components/Illustrations";
import { CallSimulation } from "../components/CallSimulation";
import { HandPlacementSimulation } from "../components/HandPlacementSimulation";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage3Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
};

const stepIcons = [ShieldCheck, UserCheck, Activity, Phone, Hand, Heart];

export function Stage3({ progress, onNavigate }: Stage3Props) {
  const { t } = useI18n();
  const s = t.stage3;
  const [openStep, setOpenStep] = useState<number>(0);
  const [activeSimulation, setActiveSimulation] = useState<"call" | "hands" | null>(null);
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
      <section className="mt-8 space-y-3">
        {s.steps.map((step, i) => {
          const open = openStep === i;
          const Icon = stepIcons[i] ?? ShieldCheck;
          return (
            <div
              key={step.id}
              className={cn(
                "overflow-hidden rounded-2xl border bg-white transition-all",
                open ? "border-burgundy-300 shadow-sm" : "border-burgundy-100",
              )}
            >
              <button
                onClick={() => setOpenStep(open ? -1 : i)}
                className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
                aria-expanded={open}
              >
                <span
                  className={cn(
                    "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors",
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
                  {step.id === "call" && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveSimulation(activeSimulation === "call" ? null : "call")}
                        aria-expanded={activeSimulation === "call"}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 focus-visible:ring-offset-2"
                      >
                        <Phone className="size-4" />
                        {s.simulations.callCta}
                      </button>
                      {activeSimulation === "call" && <CallSimulation copy={s.simulations.call} />}
                    </div>
                  )}
                  {step.id === "position" && (
                    <div className="mt-5">
                      <button
                        type="button"
                        onClick={() => setActiveSimulation(activeSimulation === "hands" ? null : "hands")}
                        aria-expanded={activeSimulation === "hands"}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-burgundy-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 focus-visible:ring-offset-2"
                      >
                        <Hand className="size-4" />
                        {s.simulations.handCta}
                      </button>
                      {activeSimulation === "hands" && <HandPlacementSimulation copy={s.simulations.hands} />}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </section>

      <OrnamentDivider className="my-10 text-burgundy-300" />

      {/* Metronome */}
      <section className="rounded-3xl border border-burgundy-100 bg-gradient-to-br from-palepink to-cream p-6 sm:p-10">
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
