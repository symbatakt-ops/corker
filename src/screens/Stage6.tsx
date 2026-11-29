import { useState } from "react";
import { ArrowRight, Award, Check, ChevronRight, RotateCcw, X } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { OrnamentDivider, OrnamentAccent } from "../components/Ornaments";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage6Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
};

export function Stage6({ progress, onNavigate }: Stage6Props) {
  const { t } = useI18n();
  const s = t.stage6;
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const questions = s.questions;
  const total = questions.length;
  const q = questions[current];

  const score = answers.reduce((acc, ans, i) => (ans === questions[i].answer ? acc + 1 : acc), 0);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    setAnswers((prev) => [...prev, selected]);
  };

  const handleNext = () => {
    if (current < total - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setSubmitted(false);
    } else {
      setShowResults(true);
    }
  };

  const handleRetake = () => {
    setCurrent(0);
    setSelected(null);
    setSubmitted(false);
    setAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    return (
      <StageShell
        stageId={6}
        progress={progress}
        onNavigate={onNavigate}
        showNav={false}
        hideBack
        canProceed={false}
      >
        <div className="mx-auto max-w-2xl">
          {/* Score header */}
          <div className="rounded-3xl bg-gradient-to-br from-burgundy-500 to-burgundy-600 p-8 text-center text-white">
            <Award className="mx-auto h-12 w-12 text-coral-light" />
            <h1 className="mt-4 font-display text-3xl font-extrabold">{s.scoreTitle}</h1>
            <p className="mt-2 text-white/85">
              {s.scoreLead.replace("{score}", String(score)).replace("{total}", String(total))}
            </p>
            <div className="mx-auto mt-6 h-3 max-w-xs overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all duration-700"
                style={{ width: `${(score / total) * 100}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-bold">{Math.round((score / total) * 100)}%</p>
          </div>

          {/* Completion */}
          <div className="mt-6 rounded-2xl border border-burgundy-100 bg-white p-6">
            <h2 className="font-display text-xl font-bold text-charcoal">{s.completeTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{s.completeLead}</p>
          </div>

          <OrnamentDivider className="my-8 text-burgundy-300" />

          {/* Review */}
          <div>
            <h2 className="font-display text-lg font-bold text-charcoal">{s.reviewTitle}</h2>
            <div className="mt-4 space-y-3">
              {questions.map((question, i) => {
                const userAns = answers[i];
                const correct = userAns === question.answer;
                return (
                  <div
                    key={i}
                    className={cn(
                      "rounded-xl border p-4",
                      correct ? "border-burgundy-200 bg-burgundy-50/40" : "border-coral/30 bg-coral-light/20",
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={cn(
                          "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                          correct ? "bg-burgundy-500 text-white" : "bg-coral text-white",
                        )}
                      >
                        {correct ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-charcoal">{question.q}</p>
                        <p className="mt-1.5 text-sm text-charcoal/70">
                          <strong className="text-burgundy-500">
                            {question.options[question.answer]}
                          </strong>
                        </p>
                        {!correct && userAns !== undefined && (
                          <p className="mt-0.5 text-xs text-coral-dark line-through">
                            {question.options[userAns]}
                          </p>
                        )}
                        <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                          {question.explain}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={handleRetake}
              className="inline-flex items-center gap-2 rounded-xl border border-burgundy-200 bg-white px-5 py-3 text-sm font-semibold text-burgundy-500 transition-all hover:bg-burgundy-50"
            >
              <RotateCcw className="h-4 w-4" />
              {s.retake}
            </button>
            <button
              onClick={() => onNavigate(1)}
              className="inline-flex items-center gap-2 rounded-xl bg-burgundy-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-burgundy-600"
            >
              {s.continueHome}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <OrnamentAccent className="pointer-events-none mx-auto mt-6 h-10 w-10 text-coral opacity-30" />
        </div>
      </StageShell>
    );
  }

  return (
    <StageShell
      stageId={6}
      progress={progress}
      onNavigate={onNavigate}
      canProceed={false}
      nextLabel={s.next}
      onNext={handleNext}
      hideBack
    >
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl">
          {s.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">{s.lead}</p>
      </header>

      {/* Quiz progress dots */}
      <div className="mt-6 flex items-center gap-2">
        {questions.map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 flex-1 rounded-full transition-all",
              i < current ? "bg-burgundy-500"
                : i === current ? "bg-coral"
                : "bg-burgundy-100",
            )}
          />
        ))}
      </div>

      <div className="mt-3 text-sm font-medium text-charcoal/60">
        {s.questionOf} {current + 1} {s.of} {total}
      </div>

      {/* Question card */}
      <div className="mt-5 rounded-2xl border border-burgundy-100 bg-white p-6 sm:p-8">
        <h2 className="font-display text-lg font-bold text-charcoal sm:text-xl">{q.q}</h2>

        <div className="mt-5 space-y-2.5">
          {q.options.map((option, i) => {
            const isSelected = selected === i;
            const isCorrect = i === q.answer;
            const showState = submitted && (isSelected || isCorrect);

            return (
              <button
                key={i}
                onClick={() => !submitted && setSelected(i)}
                disabled={submitted}
                className={cn(
                  "flex w-full items-center justify-between gap-3 rounded-xl border-2 p-4 text-left transition-all",
                  !showState && isSelected && "border-burgundy-500 bg-burgundy-50",
                  !showState && !isSelected && "border-burgundy-100 hover:border-burgundy-200 hover:bg-burgundy-50/40",
                  showState && isCorrect && "border-burgundy-500 bg-burgundy-50",
                  showState && !isCorrect && isSelected && "border-coral bg-coral-light/30",
                  showState && !isCorrect && !isSelected && "border-burgundy-100 opacity-50",
                )}
              >
                <span className="text-sm font-medium text-charcoal">{option}</span>
                {showState && isCorrect && (
                  <Check className="h-5 w-5 shrink-0 text-burgundy-500" />
                )}
                {showState && !isCorrect && isSelected && (
                  <X className="h-5 w-5 shrink-0 text-coral" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {submitted && (
          <div
            className={cn(
              "mt-5 flex items-start gap-3 rounded-xl p-4 cc-animate-fade-in",
              selected === q.answer ? "bg-burgundy-50" : "bg-coral-light/30",
            )}
          >
            <span
              className={cn(
                "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white",
                selected === q.answer ? "bg-burgundy-500" : "bg-coral",
              )}
            >
              {selected === q.answer ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
            </span>
            <div>
              <p
                className={cn(
                  "text-sm font-bold",
                  selected === q.answer ? "text-burgundy-500" : "text-coral-dark",
                )}
              >
                {selected === q.answer ? s.correct : s.incorrect}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{q.explain}</p>
            </div>
          </div>
        )}

        {/* Action */}
        <div className="mt-6 flex justify-end">
          {!submitted ? (
            <button
              onClick={handleSubmit}
              disabled={selected === null}
              className={cn(
                "inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-all",
                selected !== null
                  ? "bg-burgundy-500 text-white hover:bg-burgundy-600 shadow-sm"
                  : "cursor-not-allowed bg-burgundy-100 text-burgundy-300",
              )}
            >
              {s.submit}
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-burgundy-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-burgundy-600"
            >
              {current < total - 1 ? s.next : s.reviewTitle}
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </StageShell>
  );
}
