import { useState } from "react";
import { ArrowLeft, ArrowRight, Check, HeartPulse, X } from "lucide-react";

type FinalCourseReviewProps = {
  baselineConfidence: number;
  practiceQuizScore: number;
  practiceQuizTotal: number;
};

type Question = { scenario?: string; prompt: string; options: string[]; answer: number; explanation: string };

const questions: Question[] = [
  { scenario: "Someone suddenly collapses near a road where traffic is still moving.", prompt: "What should you do first?", options: ["Approach immediately and check for a response.", "Stay somewhere safe, assess the danger and approach only when it is safe.", "Move the person before checking the surroundings.", "Stand in the road and wave traffic past."], answer: 1, explanation: "Check for danger first. Do not put yourself or others at risk." },
  { scenario: "You can safely approach an adult who has collapsed.", prompt: "How should you check for a response?", options: ["Shake them firmly several times.", "Approach, speak loudly and gently tap their shoulders.", "Lift them into a sitting position.", "Call from a distance and wait."], answer: 1, explanation: "Speak loudly and gently tap both shoulders to check responsiveness." },
  { scenario: "An adult is unresponsive and is not breathing normally. Other people are nearby.", prompt: "What is the best way to get help?", options: ["Ask specific bystanders to call emergency services and fetch an AED.", "Leave the person and look for help yourself.", "Wait for someone else to decide what to do.", "Start CPR only after an AED arrives."], answer: 0, explanation: "Delegate clear tasks: call emergency services and bring an AED if available." },
  { scenario: "You call emergency services during a practice scenario.", prompt: "What information should you give the dispatcher?", options: ["Your name only.", "The exact location, what happened and that the person is unresponsive and not breathing normally.", "Only that someone may be unwell.", "Wait until you know the person's medical history."], answer: 1, explanation: "Give the precise location and describe the emergency clearly. Follow dispatcher instructions." },
  { scenario: "An unresponsive person takes occasional sharp gasps.", prompt: "How should you treat this breathing?", options: ["As normal breathing.", "As abnormal breathing; tell the dispatcher and begin CPR as directed.", "Wait several minutes to see if it becomes regular.", "Only act if the gasps stop completely."], answer: 1, explanation: "Occasional gasps are not normal breathing. Treat this as an emergency." },
  { prompt: "Where should you place the heel of your lower hand for adult chest compressions?", options: ["On the upper chest near the collarbone.", "In the centre of the chest, on the lower half of the breastbone.", "On the bottom tip of the breastbone.", "Over the ribs on the left side."], answer: 1, explanation: "Place the heel of your hand in the centre of the chest on the lower half of the breastbone." },
  { prompt: "Which body position best supports chest compressions?", options: ["Bend your elbows and press mainly with your arm muscles.", "Keep elbows straight and shoulders above your hands; press vertically with your body weight and lift your fingers.", "Keep your shoulders behind your hands and press at an angle.", "Press with your fingertips to avoid using body weight."], answer: 1, explanation: "Straight arms, shoulders above hands and vertical pressure support effective compressions." },
  { scenario: "During practice, you notice you are tiring and your rate is dropping.", prompt: "What adult chest compression rate should you aim for?", options: ["100–120 per minute", "80–100 per minute", "120–140 per minute", "90–110 per minute"], answer: 0, explanation: "Aim for 100–120 compressions per minute." },
  { scenario: "You are practising on a manikin with feedback on compression depth.", prompt: "Which combination of depth and technique is appropriate for an adult?", options: ["About 5–6 cm, keeping a little pressure on the chest between compressions to stay in rhythm.", "About 3–4 cm with full recoil, to reduce the risk of injury in any adult.", "About 5–6 cm, with full recoil between compressions and as few pauses as possible.", "Deeper than 6 cm, as long as the chest returns fully after each compression."], answer: 2, explanation: "For an adult, aim for about 5–6 cm, allow full chest recoil and minimise pauses." },
  { scenario: "The dispatcher tells you to start CPR on an adult. You have not been trained to give rescue breaths. Someone else is getting the AED.", prompt: "What should you do while help is on the way?", options: ["Wait for the AED so you can start compressions when it is attached.", "Start continuous chest compressions without breaths and follow the dispatcher and AED prompts.", "Give 30 compressions and pause after each set, even if no one is giving breaths.", "Start alternating compressions and rescue breaths even though you have never been trained to do so."], answer: 1, explanation: "Start chest compressions without delay and follow the dispatcher and AED prompts." },
];

export function FinalCourseReview({ baselineConfidence, practiceQuizScore, practiceQuizTotal }: FinalCourseReviewProps) {
  const [phase, setPhase] = useState<"reflection" | "assessment" | "results">("reflection");
  const [confidence, setConfidence] = useState(3);
  const [reflection, setReflection] = useState("");
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const score = answers.reduce((total, answer, index) => total + Number(answer === questions[index].answer), 0);
  const question = questions[current];

  const submitAnswer = () => {
    if (selected === null || checked) return;
    setAnswers((previous) => [...previous, selected]);
    setChecked(true);
  };

  const nextQuestion = () => {
    if (current === questions.length - 1) {
      setPhase("results");
      return;
    }
    setCurrent((value) => value + 1);
    setSelected(null);
    setChecked(false);
  };

  if (phase === "reflection") {
    return <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10">
      <div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500"><HeartPulse className="size-5" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">Course reflection</p><h1 className="mt-1 font-display text-3xl font-bold text-charcoal">How has your confidence changed?</h1></div></div>
      <p className="mt-5 leading-relaxed text-charcoal/70">Think about what you learned and what you would do if someone needed help. Your reflection stays in this session.</p>
      <label htmlFor="course-reflection" className="mt-6 block text-sm font-semibold text-charcoal">What is one thing you feel more prepared to do?</label>
      <textarea id="course-reflection" value={reflection} onChange={(event) => setReflection(event.target.value)} rows={4} maxLength={600} className="mt-2 w-full resize-y rounded-xl border border-burgundy-100 bg-white p-4 text-sm leading-relaxed text-charcoal outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500" placeholder="Write a short reflection (optional)" />
      <label className="mt-6 block text-sm font-semibold text-charcoal" htmlFor="final-confidence">How confident are you now? <span className="text-burgundy-500">{confidence}/5</span></label>
      <input id="final-confidence" className="mt-4 w-full accent-[#991B2B]" type="range" min="1" max="5" value={confidence} onChange={(event) => setConfidence(Number(event.target.value))} aria-valuetext={`${confidence} of 5`} />
      <div className="mt-2 flex justify-between text-xs text-charcoal/60"><span>1 · Not at all confident</span><span>5 · Completely confident</span></div>
      <div className="mt-8 flex justify-between"><button type="button" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowLeft className="size-4" />Review course</button><button type="button" onClick={() => setPhase("assessment")} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">Start final assessment<ArrowRight className="size-4" /></button></div>
    </section>;
  }

  if (phase === "assessment") {
    return <section className="mx-auto max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">Final knowledge assessment</p><h1 className="mt-2 font-display text-3xl font-bold text-charcoal">Final knowledge assessment</h1>
      <p className="mt-3 text-sm font-semibold text-burgundy-600" aria-live="polite">Question {current + 1} / {questions.length}</p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-burgundy-100" role="progressbar" aria-label="Assessment progress" aria-valuemin={1} aria-valuemax={questions.length} aria-valuenow={current + 1}><div className="h-full rounded-full bg-burgundy-500 transition-all" style={{ width: `${((current + 1) / questions.length) * 100}%` }} /></div>
      {question.scenario && <p className="mt-6 rounded-2xl bg-cream p-5 leading-relaxed text-charcoal">{question.scenario}</p>}
      <h2 className="mt-6 font-display text-xl font-bold leading-relaxed text-charcoal">{question.prompt}</h2>
      <fieldset className="mt-5 grid gap-3"><legend className="sr-only">Choose one answer</legend>{question.options.map((option, index) => {
        const isSelected = selected === index;
        const isCorrect = index === question.answer;
        return <button key={option} type="button" aria-pressed={isSelected} disabled={checked} onClick={() => setSelected(index)} className={`flex min-h-14 items-start gap-3 rounded-2xl border p-4 text-left leading-relaxed transition-colors ${checked && isCorrect ? "border-burgundy-500 bg-burgundy-50" : checked && isSelected ? "border-coral bg-coral-light/30" : isSelected ? "border-burgundy-500 bg-burgundy-50" : "border-burgundy-100 bg-white hover:bg-burgundy-50/50"}`}><span className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border ${isSelected ? "border-burgundy-500 bg-burgundy-500 text-white" : "border-charcoal/40"}`}>{checked && isCorrect ? <Check className="size-3" /> : checked && isSelected ? <X className="size-3" /> : null}</span><span className="text-sm text-charcoal sm:text-base">{option}</span></button>;
      })}</fieldset>
      {checked && <p role="status" className="mt-4 rounded-xl bg-burgundy-50 p-4 text-sm leading-relaxed text-charcoal">{selected === question.answer ? "Correct." : "Not quite."} {question.explanation}</p>}
      <div className="mt-6 flex justify-between">{current === 0 ? <button type="button" onClick={() => setPhase("reflection")} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />Reflection</button> : <button type="button" onClick={() => { setCurrent((value) => value - 1); setAnswers((previous) => previous.slice(0, -1)); setSelected(null); setChecked(false); }} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />Previous</button>}{checked ? <button type="button" onClick={nextQuestion} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{current === questions.length - 1 ? "See results" : "Next question"}<ArrowRight className="size-4" /></button> : <button type="button" disabled={selected === null} onClick={submitAnswer} className="min-h-11 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600 disabled:cursor-not-allowed disabled:opacity-50">Check answer</button>}</div>
    </section>;
  }

  return <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10">
    <div className="flex size-12 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500"><Check className="size-6" /></div><p className="mt-5 text-xs font-bold uppercase tracking-widest text-burgundy-500">Your results</p><h1 className="mt-2 font-display text-3xl font-bold text-charcoal">Course results</h1><p className="mt-3 leading-relaxed text-charcoal/70">Here is a summary of your answers and practice in this session. This training does not certify CPR skills.</p>
    <div className="mt-6 grid gap-3 sm:grid-cols-2"><div className="rounded-2xl bg-cream p-5"><p className="text-sm font-semibold text-charcoal">Final assessment</p><p className="mt-2 font-display text-3xl font-bold text-burgundy-500">{score} / {questions.length}</p><p className="mt-1 text-sm text-charcoal/70">{Math.round((score / questions.length) * 100)}% correct</p></div><div className="rounded-2xl bg-cream p-5"><p className="text-sm font-semibold text-charcoal">Practice quiz</p><p className="mt-2 font-display text-3xl font-bold text-burgundy-500">{practiceQuizScore} / {practiceQuizTotal}</p><p className="mt-1 text-sm text-charcoal/70">Confidence: {baselineConfidence}/5 → {confidence}/5</p></div></div>
    <div className="mt-6 rounded-2xl border border-burgundy-100 p-5"><h2 className="font-display text-lg font-bold text-charcoal">Reflection</h2><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-charcoal/70">{reflection.trim() || "No written reflection added."}</p></div>
    <div className="mt-6"><h2 className="font-display text-lg font-bold text-charcoal">Questions to revisit</h2><div className="mt-3 grid gap-2">{questions.map((item, index) => <div key={item.prompt} className="flex items-start gap-3 rounded-xl border border-burgundy-100 p-3"><span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${answers[index] === item.answer ? "bg-burgundy-500 text-white" : "bg-coral-light text-charcoal"}`}>{answers[index] === item.answer ? <Check className="size-4" /> : <X className="size-4" />}</span><div><p className="text-sm font-semibold text-charcoal">{index + 1}. {item.prompt}</p>{answers[index] !== item.answer && <p className="mt-1 text-sm text-charcoal/65">Review: {item.options[item.answer]}</p>}</div></div>)}</div></div>
    <p className="mt-6 rounded-xl bg-burgundy-50 p-4 text-sm leading-relaxed text-charcoal">For hands-on confidence, practise on a manikin with a qualified instructor. In a real emergency, call your local emergency number and follow the dispatcher.</p>
    <div className="mt-8 flex justify-end"><button type="button" onClick={() => { setPhase("reflection"); setCurrent(0); setSelected(null); setChecked(false); setAnswers([]); setConfidence(3); setReflection(""); }} className="min-h-11 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">Start again</button></div>
  </section>;
}
