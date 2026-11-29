import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useI18n } from "../../i18n";
import { cn } from "../../lib/utils";
import { OrnamentDivider, QoshqarMotif } from "../Ornaments";
import { ProgressNav } from "./ProgressNav";
import type { Progress, StageId } from "../../types";

type StageShellProps = {
  stageId: StageId;
  progress: Progress;
  onNavigate: (stage: StageId) => void;
  children: ReactNode;
  showNav?: boolean;
  canProceed?: boolean;
  onNext?: () => void;
  nextLabel?: string;
  hideBack?: boolean;
  onBack?: () => void;
};

export function StageShell({
  stageId,
  progress,
  onNavigate,
  children,
  showNav = true,
  canProceed = true,
  onNext,
  nextLabel,
  hideBack = false,
  onBack,
}: StageShellProps) {
  const { t } = useI18n();
  const prevStage = stageId > 1 ? (stageId - 1) as StageId : null;
  const nextStage = stageId < 6 ? (stageId + 1) as StageId : null;

  return (
    <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <QoshqarMotif className="pointer-events-none absolute right-4 top-8 hidden h-20 w-40 text-burgundy-500 opacity-[0.12] sm:block lg:right-8 lg:top-10" />
      {/* Stage eyebrow */}
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-burgundy-500">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-burgundy-500 text-white">
          {stageId}
        </span>
        <span>{t.stages[stageId].name}</span>
      </div>

      {/* Progress nav */}
      {showNav && (
        <div className="mt-5">
          <ProgressNav progress={progress} onNavigate={onNavigate} />
        </div>
      )}

      {/* Stage content */}
      <div className="mt-8">{children}</div>

      <OrnamentDivider className="mt-12 text-burgundy-300" />

      {/* Navigation footer */}
      <div className="mt-6 flex items-center justify-between gap-3">
        {!hideBack && prevStage ? (
          <button
            onClick={() => onBack?.() ?? onNavigate(prevStage)}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium text-charcoal/70 transition-colors hover:bg-burgundy-50 hover:text-burgundy-500"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.progress.back}
          </button>
        ) : (
          <span />
        )}

        {nextStage && (
          <button
            onClick={() => onNext?.() ?? onNavigate(nextStage)}
            disabled={!canProceed}
            className={cn(
              "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all",
              canProceed
                ? "bg-burgundy-500 text-white hover:bg-burgundy-600 shadow-sm"
                : "cursor-not-allowed bg-burgundy-100 text-burgundy-300",
            )}
          >
            {nextLabel ?? t.progress.next}
            <ArrowRight className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
