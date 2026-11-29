import { useEffect, useState } from "react";
import { Activity, ArrowLeft, Camera, Hand, PhoneCall, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n";
import { EmergencyCallPractice, HandPlacementPractice } from "./PracticeSimulations";
import { OrnamentDivider, OrnamentHeader } from "./Ornaments";
import { CompressionCircle } from "./Illustrations";
import { Stage5 } from "../screens/Stage5";
import type { Progress, SimulationId, StageId } from "../types";

type PracticeResults = {
  dispatcher: { score: number; total: number } | null;
  placementScore: number | null;
};

type SimulationPageProps = {
  id: SimulationId;
  progress: Progress;
  practiceResults: PracticeResults;
  onBack: () => void;
  onNavigate: (stage: StageId) => void;
  onDialogueComplete: (score: number, total: number) => void;
  onHandPlacementComplete: (score: number, attempts: number) => void;
};

const pageCopy = {
  en: {
    back: "All practice simulations",
    eyebrow: "Interactive practice",
    descriptions: {
      "emergency-call": "Walk through the key details to share when asking emergency services for help.",
      "dispatcher-dialogue": "Choose clear responses to a dispatcher in a guided, fictional call.",
      "hand-placement": "Find the correct hand position on the lower half of the breastbone.",
      "compression-rhythm": "Practise a steady adult CPR compression rhythm of 100–120 beats per minute.",
      "camera-practice": "Use the camera for a visual estimate of posture and movement cadence.",
    },
    titles: {
      "emergency-call": "Call for help",
      "dispatcher-dialogue": "Talk with the dispatcher",
      "hand-placement": "Practise hand placement",
      "compression-rhythm": "Practise the compression rhythm",
      "camera-practice": "Camera practice",
    },
    simulated: "SIMULATED CALL · 112",
    callButton: "Start simulated call",
    endCall: "End simulation",
    connected: "Connected to a dispatcher (simulation)",
    location: "Share your exact location, including the entrance and nearby landmarks.",
    condition: "Explain that the person is unresponsive and not breathing normally.",
    follow: "Stay on the line, follow the dispatcher’s instructions and ask someone to find an AED.",
    note: "Demo only — this button does not dial emergency services. In a real emergency, call your local emergency number immediately.",
    dispatcherIntro: "This is a fictional practice call. It does not contact emergency services.",
    rhythmTitle: "Follow the beat",
    rhythmBody: "Aim for 100–120 compressions per minute. Match the pulse below and let the chest fully recoil between compressions.",
    startRhythm: "Start rhythm",
    stopRhythm: "Stop rhythm",
    rate: "Target pace · 110 beats per minute",
    cameraIntro: "Camera feedback estimates visible posture and movement cadence only. It cannot measure compression depth, force or clinical effectiveness.",
  },
  ru: {
    back: "Все тренировки",
    eyebrow: "Интерактивная практика",
    descriptions: {
      "emergency-call": "Отработайте, что важно сообщить экстренной службе при вызове помощи.",
      "dispatcher-dialogue": "Выбирайте ясные ответы диспетчеру в учебном звонке.",
      "hand-placement": "Найдите правильное положение рук на нижней половине грудины.",
      "compression-rhythm": "Потренируйте ритм компрессий для взрослого: 100–120 в минуту.",
      "camera-practice": "Используйте камеру для визуальной оценки положения тела и темпа движений.",
    },
    titles: {
      "emergency-call": "Вызовите помощь",
      "dispatcher-dialogue": "Разговор с диспетчером",
      "hand-placement": "Положение рук",
      "compression-rhythm": "Ритм компрессий",
      "camera-practice": "Практика с камерой",
    },
    simulated: "УЧЕБНЫЙ ЗВОНОК · 112",
    callButton: "Начать учебный звонок",
    endCall: "Завершить симуляцию",
    connected: "Диспетчер на линии (симуляция)",
    location: "Назовите точный адрес, вход и ближайшие ориентиры.",
    condition: "Сообщите, что человек не реагирует и не дышит нормально.",
    follow: "Оставайтесь на линии, следуйте инструкциям и попросите принести АНД.",
    note: "Только демонстрация — звонок не совершается. При настоящей чрезвычайной ситуации немедленно позвоните по местному номеру экстренной службы.",
    dispatcherIntro: "Это учебный звонок. Он не связывается с экстренными службами.",
    rhythmTitle: "Следуйте ритму",
    rhythmBody: "Стремитесь к 100–120 компрессиям в минуту. Следуйте импульсу и давайте грудной клетке полностью расправиться.",
    startRhythm: "Запустить ритм",
    stopRhythm: "Остановить ритм",
    rate: "Целевой темп · 110 ударов в минуту",
    cameraIntro: "Камера оценивает только видимое положение тела и темп движений. Она не измеряет глубину, силу компрессий или клиническую эффективность.",
  },
  kk: {
    back: "Барлық жаттығулар",
    eyebrow: "Интерактивті тәжірибе",
    descriptions: {
      "emergency-call": "Көмек шақырғанда шұғыл қызметке не айту керегін қайталап көріңіз.",
      "dispatcher-dialogue": "Оқу қоңырауында диспетчерге нақты жауаптарды таңдаңыз.",
      "hand-placement": "Қолды төс сүйегінің төменгі жартысына дұрыс орналастыруды үйреніңіз.",
      "compression-rhythm": "Ересектерге арналған минутына 100–120 компрессия ырғағын жаттықтырыңыз.",
      "camera-practice": "Дене қалпы мен қозғалыс ырғағын визуалды бағалау үшін камераны қолданыңыз.",
    },
    titles: {
      "emergency-call": "Көмек шақыру",
      "dispatcher-dialogue": "Диспетчермен сөйлесу",
      "hand-placement": "Қолды орналастыру",
      "compression-rhythm": "Компрессия ырғағы",
      "camera-practice": "Камерамен жаттығу",
    },
    simulated: "ЖАТТЫҒУ ҚОҢЫРАУЫ · 112",
    callButton: "Жаттығу қоңырауын бастау",
    endCall: "Симуляцияны аяқтау",
    connected: "Диспетчермен байланыс (симуляция)",
    location: "Нақты мекенжайды, кіреберісті және жақын бағдарларды айтыңыз.",
    condition: "Адамның жауап бермейтінін және қалыпты тыныс алмайтынын айтыңыз.",
    follow: "Желіде қалып, нұсқауларды орындаңыз және біреуден AED әкелуін сұраңыз.",
    note: "Тек демонстрация — батырма қоңырау шалмайды. Нақты төтенше жағдайда жергілікті шұғыл қызмет нөміріне дереу хабарласыңыз.",
    dispatcherIntro: "Бұл — шұғыл қызметке қосылмайтын оқу қоңырауы.",
    rhythmTitle: "Ырғаққа сай қимылдаңыз",
    rhythmBody: "Минутына 100–120 компрессияға ұмтылыңыз. Ырғаққа еріп, әр компрессиядан кейін кеуденің толық көтерілуіне мүмкіндік беріңіз.",
    startRhythm: "Ырғақты бастау",
    stopRhythm: "Ырғақты тоқтату",
    rate: "Мақсатты ырғақ · минутына 110 соққы",
    cameraIntro: "Камера тек дене қалпы мен қозғалыс ырғағын шамалайды. Ол компрессия тереңдігін, күшін немесе клиникалық тиімділігін өлшемейді.",
  },
};

export function SimulationPage({ id, progress, practiceResults, onBack, onNavigate, onDialogueComplete, onHandPlacementComplete }: SimulationPageProps) {
  const { lang } = useI18n();
  const text = pageCopy[lang];
  const Icon = id === "emergency-call" ? PhoneCall : id === "hand-placement" ? Hand : id === "compression-rhythm" ? Activity : id === "camera-practice" ? Camera : ShieldCheck;

  if (id === "camera-practice") {
    return (
      <div>
        <div className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 lg:px-8">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-burgundy-600"><Camera className="h-4 w-4" />{text.cameraIntro}</p>
        </div>
        <Stage5 progress={progress} onNavigate={onNavigate} practiceResults={practiceResults} />
      </div>
    );
  }

  return (
    <section aria-labelledby="simulation-page-title" className="mx-auto max-w-5xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
      <button type="button" onClick={onBack} className="inline-flex min-h-11 items-center gap-2 rounded-xl px-3 text-sm font-semibold text-burgundy-700 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500">
        <ArrowLeft className="h-4 w-4" />{text.back}
      </button>
      <OrnamentHeader className="mx-auto my-6 max-w-xl" />
      <header className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-burgundy-700"><Icon className="h-4 w-4" />{text.eyebrow}</span>
        <h1 id="simulation-page-title" className="mt-4 font-display text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">{text.titles[id]}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-charcoal/70">{text.descriptions[id]}</p>
      </header>
      <section className="mx-auto mt-8 max-w-3xl rounded-3xl border border-rose-100 bg-white p-5 shadow-sm sm:p-8">
        {id === "emergency-call" && <EmergencyCallSequence copy={text} />}
        {id === "dispatcher-dialogue" && (
          <>
            <p className="mb-5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-charcoal/80">{text.dispatcherIntro}</p>
            <EmergencyCallPractice lang={lang} onComplete={onDialogueComplete} />
          </>
        )}
        {id === "hand-placement" && <HandPlacementPractice lang={lang} onComplete={onHandPlacementComplete} />}
        {id === "compression-rhythm" && <CompressionRhythmPractice copy={text} />}
      </section>
      <OrnamentDivider className="mx-auto mt-9 max-w-2xl text-burgundy-500" />
    </section>
  );
}

function EmergencyCallSequence({ copy }: { copy: (typeof pageCopy)["en"] }) {
  const [connected, setConnected] = useState(false);
  const steps = [copy.location, copy.condition, copy.follow];
  return (
    <div className="mx-auto max-w-md">
      <div className="overflow-hidden rounded-[2rem] border-[7px] border-charcoal bg-charcoal shadow-xl">
        <div className="flex items-center justify-between bg-charcoal px-5 py-3 text-white">
          <span className="text-xs font-bold tracking-[0.16em]">{copy.simulated}</span>
          <span className={`size-2.5 rounded-full ${connected ? "animate-pulse bg-red-400" : "bg-white/30"}`} aria-hidden="true" />
        </div>
        <div className="bg-rose-50 px-5 py-8 text-center sm:px-8">
          <span className="mx-auto flex size-16 items-center justify-center rounded-full bg-red-700 text-white shadow-lg shadow-red-900/20"><PhoneCall className="h-7 w-7" /></span>
          <p className="mt-4 font-display text-2xl font-bold text-charcoal">112</p>
          <p className="mt-1 text-sm text-charcoal/65">{connected ? copy.connected : copy.note}</p>
          {!connected ? (
            <button type="button" onClick={() => setConnected(true)} className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300"><PhoneCall className="h-4 w-4" />{copy.callButton}</button>
          ) : (
            <div className="mt-6 space-y-3 text-left" role="status" aria-live="polite">
              {steps.map((step, index) => <div key={step} className="flex items-start gap-3 rounded-xl border border-rose-100 bg-white p-3"><span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-red-700 text-xs font-bold text-white">{index + 1}</span><p className="text-sm leading-relaxed text-charcoal/80">{step}</p></div>)}
              <button type="button" onClick={() => setConnected(false)} className="mt-2 min-h-11 w-full rounded-xl border border-charcoal/15 bg-white px-4 py-2.5 text-sm font-semibold text-charcoal transition hover:bg-rose-50">{copy.endCall}</button>
            </div>
          )}
        </div>
      </div>
      <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-charcoal/60"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-600" />{copy.note}</p>
    </div>
  );
}

function CompressionRhythmPractice({ copy }: { copy: (typeof pageCopy)["en"] }) {
  const { t } = useI18n();
  const [active, setActive] = useState(false);
  const [beat, setBeat] = useState(false);

  useEffect(() => {
    if (!active) {
      setBeat(false);
      return;
    }
    const timer = window.setInterval(() => setBeat((value) => !value), 273);
    return () => window.clearInterval(timer);
  }, [active]);

  return (
    <div className="grid items-center gap-7 sm:grid-cols-[1fr_auto]">
      <div>
        <h2 className="font-display text-xl font-bold text-charcoal">{copy.rhythmTitle}</h2>
        <p className="mt-2 text-sm leading-relaxed text-charcoal/70">{copy.rhythmBody}</p>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-burgundy-700">{copy.rate}</p>
        <button type="button" onClick={() => setActive((value) => !value)} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-xl bg-red-700 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-red-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200">
          {active ? <><Activity className="h-4 w-4" />{copy.stopRhythm}</> : <><Activity className="h-4 w-4" />{copy.startRhythm}</>}
        </button>
      </div>
      <div className="flex flex-col items-center">
        <CompressionCircle active={active && beat} />
        <div className="mt-4 flex gap-1.5" aria-hidden="true">{[0, 1, 2, 3].map((item) => <span key={item} className={`h-1.5 w-8 rounded-full transition-colors ${active && beat ? "bg-red-700" : active ? "bg-coral" : "bg-rose-100"}`} />)}</div>
        <p className="sr-only" aria-live="polite">{active ? t.stage3.metronome : ""}</p>
      </div>
    </div>
  );
}
