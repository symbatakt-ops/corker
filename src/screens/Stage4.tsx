import { useState } from "react";
import { Camera, Check, Eye, Lightbulb, Lock, SpaceIcon, X, ShieldAlert } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { OrnamentDivider, OrnamentAccent } from "../components/Ornaments";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage4Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
};

export function Stage4({ progress, onNavigate }: Stage4Props) {
  const { t } = useI18n();
  const s = t.stage4;
  const [checked, setChecked] = useState<boolean[]>(Array(s.checklist.length).fill(false));
  const allChecked = checked.every(Boolean);

  const cards = [
    { icon: Camera, title: s.framingTitle, body: s.framingBody },
    { icon: Lightbulb, title: s.lightingTitle, body: s.lightingBody },
    { icon: SpaceIcon, title: s.spaceTitle, body: s.spaceBody },
    { icon: Lock, title: s.privacyTitle, body: s.privacyBody },
  ];

  return (
    <StageShell
      stageId={4}
      progress={progress}
      onNavigate={onNavigate}
      canProceed={allChecked}
      nextLabel={s.readyCta}
      onNext={() => onNavigate(5)}
    >
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl">
          {s.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">{s.lead}</p>
      </header>

      {/* Setup cards */}
      <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-2xl border border-burgundy-100 bg-white p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-base font-bold text-charcoal">{card.title}</h3>
              <p className="text-sm leading-relaxed text-charcoal/70">{card.body}</p>
            </div>
          );
        })}
      </section>

      {/* Camera framing illustration */}
      <section className="mt-8">
        <div className="grid grid-cols-1 gap-6 rounded-2xl border border-burgundy-100 bg-palepink/50 p-6 lg:grid-cols-2">
          {/* Correct framing */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-burgundy-500">
              <Check className="h-4 w-4" />
              {s.framingTitle}
            </div>
            <div className="mt-3 flex h-48 items-center justify-center rounded-xl border-2 border-burgundy-500 bg-gradient-to-b from-cream to-palepink">
              <svg viewBox="0 0 120 160" className="h-40" fill="none">
                <rect x="40" y="8" width="40" height="36" rx="18" fill="#E8A87C" />
                <path d="M38 44 L82 44 L90 90 L30 90 Z" fill="#991B2B" />
                <rect x="35" y="88" width="50" height="55" rx="12" fill="#E8A87C" />
                <rect x="20" y="30" width="8" height="4" rx="2" fill="#991B2B" opacity="0.4" />
                <rect x="92" y="30" width="8" height="4" rx="2" fill="#991B2B" opacity="0.4" />
                <text x="60" y="155" textAnchor="middle" fontSize="7" fill="#991B2B" fontWeight="600">OK</text>
              </svg>
            </div>
          </div>
          {/* Limitations */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-burgundy-500">
              <Eye className="h-4 w-4" />
              {s.limitationsTitle}
            </div>
            <ul className="mt-3 space-y-2.5">
              {s.limitations.map((l, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/80"
                >
                  {"can" in l ? (
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-500" />
                  ) : (
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-coral" />
                  )}
                  <span>{"can" in l ? l.can : l.cannot}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <OrnamentDivider className="my-8 text-burgundy-300" />

      {/* Checklist */}
      <section>
        <h2 className="font-display text-xl font-bold tracking-tight text-charcoal">
          {s.checklistTitle}
        </h2>
        <div className="mt-4 space-y-2.5">
          {s.checklist.map((item, i) => (
            <button
              key={i}
              onClick={() =>
                setChecked((prev) => prev.map((v, idx) => (idx === i ? !v : v)))
              }
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border p-4 text-left transition-all",
                checked[i]
                  ? "border-burgundy-500 bg-burgundy-50"
                  : "border-burgundy-100 bg-white hover:border-burgundy-200",
              )}
            >
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all",
                  checked[i]
                    ? "border-burgundy-500 bg-burgundy-500 text-white"
                    : "border-burgundy-200 bg-white",
                )}
              >
                {checked[i] && <Check className="h-4 w-4" />}
              </span>
              <span
                className={cn(
                  "text-sm",
                  checked[i] ? "font-medium text-charcoal" : "text-charcoal/80",
                )}
              >
                {item}
              </span>
            </button>
          ))}
        </div>

        {!allChecked && (
          <p className="mt-4 flex items-center gap-2 text-sm text-charcoal/60">
            <ShieldAlert className="h-4 w-4 text-coral" />
            {t.stage4.privacyTitle}: {t.stage4.privacyBody}
          </p>
        )}
      </section>

      <OrnamentAccent className="pointer-events-none ml-auto mt-4 h-8 w-8 text-coral opacity-30" />
    </StageShell>
  );
}
