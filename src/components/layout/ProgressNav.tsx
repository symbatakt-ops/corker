import { Check, ChevronRight } from "lucide-react";
import { useI18n } from "../../i18n";
import { cn } from "../../lib/utils";
import { STAGE_IDS, type Progress, type StageId, type StageStatus } from "../../types";

type ProgressNavProps = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
  compact?: boolean;
};

export function ProgressNav({ progress, onNavigate, compact = false }: ProgressNavProps) {
  const { t } = useI18n();
  const completedCount = STAGE_IDS.filter((s) => progress.statuses[s] === "completed").length;
  const percent = Math.round((completedCount / STAGE_IDS.length) * 100);

  return (
    <div className="rounded-2xl border border-burgundy-100 bg-white/80 p-4 backdrop-blur-sm sm:p-5">
      {/* Top row: label + percent */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">
          {t.progress.yourProgress}
        </span>
        <span className="text-sm font-bold text-burgundy-500">{percent}%</span>
      </div>

      {/* Progress bar */}
      <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-burgundy-50">
        <div
          className="h-full rounded-full bg-gradient-to-r from-burgundy-500 to-coral transition-all duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Stage pills */}
      {!compact && (
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {STAGE_IDS.map((id) => {
            const status: StageStatus = progress.statuses[id];
            const isActive = progress.currentStage === id;
            return (
              <div key={id} className="flex items-center">
                <button
                  onClick={() => onNavigate(id)}
                  className={cn(
                    "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                    isActive && "bg-burgundy-500 text-white shadow-sm",
                    !isActive && status === "completed" && "bg-burgundy-50 text-burgundy-500 hover:bg-burgundy-100",
                    !isActive && status === "inProgress" && "bg-coral-light/40 text-burgundy-500 hover:bg-coral-light/60",
                    !isActive && status === "notStarted" && "bg-burgundy-50/40 text-charcoal/40 hover:bg-burgundy-50",
                  )}
                  aria-current={isActive ? "step" : undefined}
                >
                  {status === "completed" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <span className="flex h-3.5 w-3.5 items-center justify-center text-[10px] font-bold">
                      {id}
                    </span>
                  )}
                  <span className="hidden sm:inline">{t.stages[id].short}</span>
                </button>
                {id < STAGE_IDS.length && (
                  <ChevronRight className="mx-0.5 h-3 w-3 text-charcoal/20" />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
