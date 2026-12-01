import { useState } from "react";
import { Check, Delete, Phone } from "lucide-react";

type CallSimulationProps = {
  copy: {
    title: string;
    instruction: string;
    inputLabel: string;
    callButton: string;
    clearButton: string;
    success: string;
    retry: string;
    safetyNote: string;
  };
};

const keypad = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"];

export function CallSimulation({ copy }: CallSimulationProps) {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState<"success" | "retry" | null>(null);

  const pressKey = (key: string) => {
    setResult(null);
    if (key === "delete") {
      setNumber((current) => current.slice(0, -1));
    } else if (key && number.length < 3) {
      setNumber((current) => `${current}${key}`);
    }
  };

  return (
    <section className="mt-5 rounded-2xl border border-burgundy-200 bg-cream p-5 sm:p-6" aria-labelledby="call-simulation-title">
      <div className="mx-auto max-w-sm">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-full bg-burgundy-500 text-white">
            <Phone aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h4 id="call-simulation-title" className="font-display text-base font-bold text-charcoal">{copy.title}</h4>
            <p className="text-sm text-charcoal/65">{copy.instruction}</p>
          </div>
        </div>

        <label htmlFor="emergency-number" className="sr-only">{copy.inputLabel}</label>
        <input
          id="emergency-number"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          maxLength={3}
          value={number}
          onChange={(event) => {
            setNumber(event.target.value.replace(/\D/g, "").slice(0, 3));
            setResult(null);
          }}
          placeholder="•••"
          className="mt-5 h-14 w-full rounded-xl border border-burgundy-200 bg-white text-center font-mono text-3xl font-bold tracking-[0.35em] text-charcoal outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500"
          aria-describedby="call-simulation-feedback"
        />

        <div className="mt-4 grid grid-cols-3 gap-2" aria-label={copy.inputLabel}>
          {keypad.map((key, index) => key ? (
            <button
              key={key === "delete" ? "delete" : `${key}-${index}`}
              type="button"
              onClick={() => pressKey(key)}
              aria-label={key === "delete" ? copy.clearButton : key}
              className="flex h-12 items-center justify-center rounded-xl border border-burgundy-100 bg-white text-lg font-semibold text-charcoal transition-colors hover:border-burgundy-300 hover:bg-burgundy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500"
            >
              {key === "delete" ? <Delete aria-hidden="true" className="size-5" /> : key}
            </button>
          ) : <span key={`empty-${index}`} aria-hidden="true" />)}
        </div>

        <button
          type="button"
          onClick={() => setResult(number === "103" ? "success" : "retry")}
          className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-burgundy-500 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-burgundy-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 focus-visible:ring-offset-2"
        >
          <Phone aria-hidden="true" className="size-4" />
          {copy.callButton}
        </button>

        <p id="call-simulation-feedback" aria-live="polite" className={`mt-3 min-h-5 text-center text-sm font-medium ${result === "success" ? "text-burgundy-700" : result === "retry" ? "text-burgundy-600" : "text-charcoal/65"}`}>
          {result === "success" ? <><Check aria-hidden="true" className="mr-1 inline size-4" />{copy.success}</> : result === "retry" ? copy.retry : copy.safetyNote}
        </p>
      </div>
    </section>
  );
}
