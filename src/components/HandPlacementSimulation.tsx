import { useState } from "react";
import { Check, Hand } from "lucide-react";

type HandPlacementSimulationProps = {
  copy: {
    title: string;
    instruction: string;
    upper: string;
    center: string;
    lower: string;
    success: string;
    retry: string;
    safetyNote: string;
  };
};

export function HandPlacementSimulation({ copy }: HandPlacementSimulationProps) {
  const [choice, setChoice] = useState<"upper" | "center" | "lower" | null>(null);
  const message = choice === "center" ? copy.success : choice ? copy.retry : copy.safetyNote;

  return (
    <section className="mt-5 rounded-2xl border border-burgundy-200 bg-cream p-5 sm:p-6" aria-labelledby="hand-simulation-title">
      <div className="flex items-center gap-3">
        <span className="flex size-10 items-center justify-center rounded-full bg-burgundy-500 text-white">
          <Hand aria-hidden="true" className="size-5" />
        </span>
        <div>
          <h4 id="hand-simulation-title" className="font-display text-base font-bold text-charcoal">{copy.title}</h4>
          <p className="text-sm text-charcoal/65">{copy.instruction}</p>
        </div>
      </div>

      <div className="mt-5 grid items-center gap-5 sm:grid-cols-[1fr_1fr]">
        <div className="relative mx-auto aspect-[4/3] w-full max-w-[300px]" role="group" aria-label={copy.instruction}>
          <svg viewBox="0 0 300 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M109 34c0-22 82-22 82 0v23c0 17 27 22 51 34 20 10 31 28 31 54v44H27v-44c0-26 11-44 31-54 24-12 51-17 51-34V34Z" fill="#f6e2dd" stroke="#d8aaa1" strokeWidth="3" />
            <path d="M84 93c22 20 38 27 66 27s44-7 66-27" fill="none" stroke="#d8aaa1" strokeWidth="3" strokeLinecap="round" />
            <path d="M150 72v116" stroke="#d8aaa1" strokeWidth="2" strokeDasharray="5 6" />
            <path d="M104 128c17-8 29-12 46-12s29 4 46 12" fill="none" stroke="#c98b81" strokeWidth="3" strokeLinecap="round" />
            <circle cx="150" cy="137" r="23" fill="#f8d6d1" stroke="#991b2b" strokeWidth="2" strokeDasharray="4 4" />
            <text x="150" y="205" textAnchor="middle" fill="#6b5653" fontSize="11" fontFamily="sans-serif">{copy.center}</text>
          </svg>
          <button type="button" onClick={() => setChoice("upper")} aria-label={copy.upper} aria-pressed={choice === "upper"} className={`absolute left-1/2 top-[44%] size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 ${choice === "upper" ? "border-burgundy-500 bg-burgundy-500/25" : "border-transparent bg-transparent hover:border-burgundy-300"}`} />
          <button type="button" onClick={() => setChoice("center")} aria-label={copy.center} aria-pressed={choice === "center"} className={`absolute left-1/2 top-[62%] size-11 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 ${choice === "center" ? "border-emerald-700 bg-emerald-500/35" : "border-transparent bg-transparent hover:border-burgundy-400"}`} />
          <button type="button" onClick={() => setChoice("lower")} aria-label={copy.lower} aria-pressed={choice === "lower"} className={`absolute left-1/2 top-[79%] size-10 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 ${choice === "lower" ? "border-burgundy-500 bg-burgundy-500/25" : "border-transparent bg-transparent hover:border-burgundy-300"}`} />
        </div>

        <div>
          <p className="text-sm font-semibold text-charcoal">{copy.instruction}</p>
          <div className="mt-3 grid gap-2">
            {(["upper", "center", "lower"] as const).map((zone) => (
              <button key={zone} type="button" onClick={() => setChoice(zone)} aria-pressed={choice === zone} className={`min-h-11 rounded-xl border px-4 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500 ${choice === zone ? "border-burgundy-500 bg-burgundy-50 text-burgundy-600" : "border-burgundy-100 bg-white text-charcoal hover:bg-burgundy-50/50"}`}>
                {copy[zone]}
              </button>
            ))}
          </div>
          <p className={`mt-3 min-h-10 text-sm font-medium ${choice === "center" ? "text-burgundy-700" : choice ? "text-burgundy-600" : "text-charcoal/65"}`} role="status" aria-live="polite">
            {choice === "center" && <Check aria-hidden="true" className="mr-1 inline size-4" />}{message}
          </p>
        </div>
      </div>
    </section>
  );
}
