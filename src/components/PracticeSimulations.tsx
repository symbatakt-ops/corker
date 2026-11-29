import { useState } from "react";
import { Check, Headset, MapPin, PhoneCall, RotateCcw, X } from "lucide-react";
import type { Language } from "../i18n";

type SimulationProps = {
  lang: Language;
  onComplete?: (score: number, total: number) => void;
};

const copy = {
  en: {
    callTitle: "Practice the emergency call",
    callIntro: "Start a fictional call and choose what to tell the dispatcher. This button does not dial emergency services.",
    startCall: "Start simulated call",
    callConnected: "SIMULATION · 112",
    dispatcher: "Emergency dispatcher",
    locationPrompt: "Tell me your exact location and the best way for responders to reach you.",
    breathingPrompt: "Is the person responding and breathing normally? Tell me what you see.",
    nextPrompt: "The ambulance is on its way. What will you do while we stay on the line?",
    prompts: [
      "Give the exact address, entrance, and nearby landmarks.",
      "Say only that you are worried, then hang up.",
      "Wait to be asked for the location again.",
      "They do not respond; they are only gasping.",
      "They are asleep, so I will leave them alone.",
      "They are breathing normally, even though they are unresponsive.",
      "Begin chest compressions and follow your instructions.",
      "Wait for the ambulance without touching them.",
      "End the call and search online for advice.",
    ],
    answers: ["Location is clear and specific.", "Report no response and abnormal breathing.", "Stay on the line and begin CPR as guided."],
    correct: "Good choice",
    incorrect: "Try another response",
    continue: "Confirm response",
    completed: "Call practice complete",
    result: "You chose {score} of {total} responses that help a dispatcher act quickly.",
    restart: "Try the call again",
    handTitle: "Try hand placement",
    handIntro: "Place the heel of one hand on the lower half of the breastbone, put your other hand on top and interlock your fingers. Then select the centre of the chest. Visual exercise only—not a physical manikin.",
    sternum: "Breastbone",
    selectZone: "Select a hand placement zone",
    upper: "Upper chest",
    left: "Left side",
    lower: "Lower centre · breastbone",
    abdomen: "Upper abdomen",
    correctPlace: "Correct position: heel of one hand on the lower half of the breastbone; put your other hand on top.",
    wrongPlace: "Not quite. Find the centre of the chest on the lower half of the breastbone.",
    attempts: "Attempts",
    placeAgain: "Try another spot",
    placementDone: "Position found",
  },
  ru: {
    callTitle: "Тренировка экстренного звонка",
    callIntro: "Начните учебный звонок и выберите ответы диспетчеру. Кнопка не звонит в экстренные службы.",
    startCall: "Начать учебный звонок",
    callConnected: "СИМУЛЯЦИЯ · 112",
    dispatcher: "Диспетчер экстренной службы",
    locationPrompt: "Назовите точный адрес и лучший способ добраться до вас.",
    breathingPrompt: "Человек реагирует и нормально дышит? Расскажите, что вы видите.",
    nextPrompt: "Скорая уже едет. Что вы будете делать, пока мы остаёмся на линии?",
    prompts: [
      "Назвать точный адрес, вход и ближайшие ориентиры.",
      "Сказать только, что я волнуюсь, и положить трубку.",
      "Ждать, пока меня снова спросят адрес.",
      "Он не реагирует, только судорожно хватает воздух.",
      "Он спит — оставлю его в покое.",
      "Он нормально дышит, хотя не реагирует.",
      "Начать компрессии и следовать вашим инструкциям.",
      "Ждать скорую, не прикасаясь к нему.",
      "Завершить звонок и поискать совет в интернете.",
    ],
    answers: ["Адрес указан чётко.", "Сообщите об отсутствии реакции и ненормальном дыхании.", "Оставайтесь на линии и начинайте СЛР по инструкции."],
    correct: "Хороший выбор",
    incorrect: "Попробуйте другой ответ",
    continue: "Подтвердить ответ",
    completed: "Звонок отработан",
    result: "Вы выбрали {score} из {total} ответов, которые помогают диспетчеру действовать быстрее.",
    restart: "Повторить звонок",
    handTitle: "Потренируйте положение рук",
    handIntro: "Положите основание ладони на нижнюю половину грудины, вторую руку сверху и переплетите пальцы. Затем выберите центр грудной клетки. Это только визуальное упражнение, не манекен.",
    sternum: "Грудина",
    selectZone: "Выберите место для рук",
    upper: "Верх груди",
    left: "Левая сторона",
    lower: "Нижний центр · грудина",
    abdomen: "Верх живота",
    correctPlace: "Верно: основание одной ладони на нижней половине грудины, вторую руку положите сверху.",
    wrongPlace: "Не совсем. Найдите центр грудной клетки на нижней половине грудины.",
    attempts: "Попытки",
    placeAgain: "Выбрать другое место",
    placementDone: "Положение найдено",
  },
  kk: {
    callTitle: "Шұғыл қоңырауды жаттықтыру",
    callIntro: "Жаттығу қоңырауын бастап, диспетчерге айтатын жауапты таңдаңыз. Бұл батырма шұғыл қызметке қоңырау шалмайды.",
    startCall: "Жаттығу қоңырауын бастау",
    callConnected: "СИМУЛЯЦИЯ · 112",
    dispatcher: "Шұғыл қызмет диспетчері",
    locationPrompt: "Нақты мекенжайыңызды және көмекшілердің сізге қалай жететінін айтыңыз.",
    breathingPrompt: "Адам жауап бере ме және қалыпты тыныс ала ма? Көргеніңізді айтыңыз.",
    nextPrompt: "Жедел жәрдем жолда. Біз желіде болғанда не істейсіз?",
    prompts: [
      "Нақты мекенжайды, кіреберісті және жақын белгілерді айту.",
      "Тек уайымдап тұрғанымды айтып, тұтқаны қою.",
      "Мекенжайды қайта сұрағанша күту.",
      "Жауап бермейді, тек ауа қармап жатыр.",
      "Ұйықтап жатқан сияқты, тиіспеймін.",
      "Жауап бермесе де, қалыпты тыныстап жатыр.",
      "Компрессияны бастап, нұсқауларды орындау.",
      "Оған тимей жедел жәрдемді күту.",
      "Қоңырауды аяқтап, интернеттен кеңес іздеу.",
    ],
    answers: ["Мекенжай анық әрі нақты.", "Жауап жоқ және тынысы қалыпты емес екенін хабарлаңыз.", "Желіде қалып, нұсқаумен ЖЖӨ бастаңыз."],
    correct: "Дұрыс таңдау",
    incorrect: "Басқа жауапты таңдап көріңіз",
    continue: "Жауапты растау",
    completed: "Қоңырау жаттығуы аяқталды",
    result: "Диспетчерге көмектесетін {total} жауаптың {score}-ын таңдадыңыз.",
    restart: "Қоңырауды қайталау",
    handTitle: "Қол орналасуын жаттықтыру",
    handIntro: "Алақанның түбін төс сүйегінің төменгі жартысына қойып, екінші қолды үстіне қойыңыз да, саусақтарыңызды айқастырыңыз. Содан кейін кеуде ортасын таңдаңыз. Бұл — тек көрнекі жаттығу, манекендегі тәжірибе емес.",
    sternum: "Төс сүйегі",
    selectZone: "Қолды қою орнын таңдаңыз",
    upper: "Кеуденің жоғарғы бөлігі",
    left: "Сол жақ бөлігі",
    lower: "Төменгі орта · төс сүйегі",
    abdomen: "Іштің жоғарғы бөлігі",
    correctPlace: "Дұрыс: бір алақанның түбін төс сүйегінің төменгі жартысына қойып, екінші қолды үстіне қойыңыз.",
    wrongPlace: "Дәл емес. Кеуденің ортасындағы төс сүйегінің төменгі жартысын табыңыз.",
    attempts: "Әрекет",
    placeAgain: "Басқа орынды таңдаңыз",
    placementDone: "Орны дұрыс табылды",
  },
} as const;

const correctAnswers = [0, 0, 0] as const;
const zones = [
  { key: "upper", x: "50%", y: "39%", correct: false },
  { key: "left", x: "36%", y: "55%", correct: false },
  { key: "lower", x: "50%", y: "63%", correct: true },
  { key: "abdomen", x: "64%", y: "77%", correct: false },
] as const;

export function EmergencyCallPractice({ lang, onComplete }: SimulationProps) {
  const text = copy[lang];
  const [started, setStarted] = useState(false);
  const [question, setQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const finished = answers.length === 3;
  const score = answers.reduce((sum, answer, index) => sum + (answer === correctAnswers[index] ? 1 : 0), 0);
  const prompt = [text.locationPrompt, text.breathingPrompt, text.nextPrompt][question];
  const options = text.prompts.slice(question * 3, question * 3 + 3);
  const responseText = finished ? text.answers[2] : question === 0 ? text.prompts[0] : text.answers[question - 1];

  const confirmAnswer = () => {
    if (selected === null) return;
    const next = [...answers, selected];
    setAnswers(next);
    setSelected(null);
    if (next.length < 3) setQuestion(next.length);
    else onComplete?.(next.reduce((sum, answer, index) => sum + (answer === correctAnswers[index] ? 1 : 0), 0), 3);
  };

  const restart = () => {
    setStarted(false);
    setQuestion(0);
    setSelected(null);
    setAnswers([]);
    onComplete?.(0, 0);
  };

  return (
    <section aria-labelledby="call-practice-title" className="mt-7">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-burgundy-500 text-white"><PhoneCall className="h-5 w-5" /></span>
        <div>
          <h4 id="call-practice-title" className="text-sm font-bold text-charcoal">{text.callTitle}</h4>
          <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{text.callIntro}</p>
        </div>
      </div>
      <div className="mt-5">
        {!started ? (
          <button type="button" onClick={() => setStarted(true)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-burgundy-600">
            <PhoneCall className="h-4 w-4" />{text.startCall}
          </button>
        ) : (
          <div className="mx-auto max-w-lg">
            <div className="flex items-center justify-between bg-charcoal px-4 py-3 text-white">
              <span className="flex items-center gap-2 text-xs font-semibold tracking-wide"><span className="size-2 rounded-full bg-coral" />{text.callConnected}</span>
              <Headset className="h-4 w-4 text-white/75" />
            </div>
            <div className="space-y-4 p-4 sm:p-5">
              <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-sm bg-burgundy-500 px-4 py-3 text-sm leading-relaxed text-white">
                {responseText}
              </div>
              {!finished ? (
                <>
                  <div className="flex max-w-[94%] gap-3 rounded-2xl rounded-tl-sm border border-burgundy-100 bg-white px-4 py-3">
                    <Headset className="mt-0.5 h-4 w-4 shrink-0 text-burgundy-500" />
                    <div>
                      <p className="text-xs font-bold text-burgundy-500">{text.dispatcher}</p>
                      <p className="mt-1 text-sm leading-relaxed text-charcoal/80">{prompt}</p>
                    </div>
                  </div>
                  <div className="space-y-2" role="group" aria-label={text.dispatcher}>
                    {options.map((option, index) => (
                      <button key={option} type="button" aria-pressed={selected === index} onClick={() => setSelected(index)} className={`w-full rounded-xl border px-3.5 py-3 text-left text-sm leading-relaxed transition ${selected === index ? "border-burgundy-500 bg-burgundy-50 text-charcoal" : "border-burgundy-100 bg-white text-charcoal/80 hover:border-burgundy-300"}`}>
                        {option}
                      </button>
                    ))}
                  </div>
                  <button type="button" onClick={confirmAnswer} disabled={selected === null} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-4 py-2.5 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">
                    {text.continue}
                  </button>
                </>
              ) : (
                <div className="rounded-2xl border border-burgundy-100 bg-white p-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-2 text-sm font-bold text-burgundy-500"><Check className="h-4 w-4" />{text.completed}</div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">{text.result.replace("{score}", String(score)).replace("{total}", "3")}</p>
                  <button type="button" onClick={restart} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-500 underline underline-offset-4"><RotateCcw className="h-3.5 w-3.5" />{text.restart}</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function HandPlacementPractice({ lang, onComplete }: SimulationProps) {
  const text = copy[lang];
  const [attempts, setAttempts] = useState(0);
  const [complete, setComplete] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  const chooseZone = (zoneKey: string, correct: boolean) => {
    if (complete) return;
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);
    setSelectedZone(zoneKey);
    setLastCorrect(correct);
    if (correct) {
      setComplete(true);
      onComplete?.(1, nextAttempts);
    } else {
      onComplete?.(0, nextAttempts);
    }
  };

  const reset = () => {
    setAttempts(0);
    setComplete(false);
    setLastCorrect(null);
    setSelectedZone(null);
    onComplete?.(0, 0);
  };

  return (
    <section aria-labelledby="hand-practice-title" className="mt-7">
      <div className="flex items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-burgundy-50 text-burgundy-500"><MapPin className="h-5 w-5" /></span>
        <div>
          <h4 id="hand-practice-title" className="text-sm font-bold text-charcoal">{text.handTitle}</h4>
          <p className="mt-1 max-w-2xl text-sm leading-relaxed text-charcoal/70">{text.handIntro}</p>
        </div>
      </div>
      <div className="mt-5 grid items-center gap-4 sm:grid-cols-[minmax(0,1fr)_16rem] sm:gap-8">
        <div className="relative mx-auto aspect-[5/4] w-full max-w-xl" role="group" aria-label={text.selectZone}>
          <svg viewBox="0 0 520 420" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M205 24c-5 27-2 48-24 63-22 14-74 19-107 43-24 17-37 48-54 88l-14 33c-5 12 1 24 12 29l55 25 34-44 12 121c43 20 92 30 141 30s98-10 141-30l12-121 34 44 55-25c11-5 17-17 12-29l-14-33c-17-40-30-71-54-88-33-24-85-29-107-43-22-15-19-36-24-63-43 19-113 19-156 0Z" fill="#F1D8CA" stroke="#8A665B" strokeWidth="4" strokeLinejoin="round" />
            <path d="M112 153c44-16 93-11 139 17m157-17c-44-16-93-11-139 17M120 184c44-17 91-12 132 15m148-15c-44-17-91-12-132 15M126 216c42-16 86-11 126 14m136-14c-42-16-86-11-126 14M151 270c31 19 62 29 109 31m109-31c-31 19-62 29-109 31" fill="none" stroke="#C49A88" strokeWidth="4" strokeLinecap="round" />
            <path d="M258 126v175m-17-151h34m-34 31h34m-34 31h34m-34 31h34" fill="none" stroke="#A67F71" strokeWidth="3" strokeLinecap="round" />
            <path d="M236 88q24 10 48 0" fill="none" stroke="#A67F71" strokeWidth="3" strokeLinecap="round" />
          </svg>
          {zones.map((zone) => {
            const isSelected = selectedZone === zone.key;
            const showCorrect = zone.correct && complete;
            const showIncorrect = isSelected && lastCorrect === false;
            return (
              <button
                key={zone.key}
                type="button"
                disabled={complete}
                onClick={() => chooseZone(zone.key, zone.correct)}
                aria-label={text[zone.key]}
                aria-pressed={isSelected}
                className={`absolute z-10 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white shadow-sm transition hover:scale-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-coral/60 disabled:cursor-default ${showCorrect ? "bg-burgundy-500 text-white" : showIncorrect ? "bg-coral text-white" : "bg-burgundy-400/75 text-white hover:bg-burgundy-600"}`}
                style={{ left: zone.x, top: zone.y }}
              >
                {showCorrect ? <Check className="h-4 w-4" /> : showIncorrect ? <X className="h-4 w-4" /> : <span className="sr-only">{text.selectZone}</span>}
              </button>
            );
          })}
          <p className="sr-only" aria-live="polite">{lastCorrect === null ? "" : lastCorrect ? text.correctPlace : text.wrongPlace}</p>
        </div>
        <div className="sm:max-w-xs">
          <p className={`text-sm leading-relaxed ${lastCorrect ? "text-burgundy-500" : lastCorrect === false ? "text-coral-dark" : "text-charcoal/70"}`} role="status" aria-live="polite">
            {complete ? text.correctPlace : lastCorrect === false ? text.wrongPlace : text.selectZone}
          </p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-charcoal/50">{text.attempts}: {attempts}</p>
          {complete && <p className="mt-1 text-sm font-semibold text-burgundy-500">{text.placementDone}</p>}
          {attempts > 0 && <button type="button" onClick={reset} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy-500 underline underline-offset-4"><RotateCcw className="h-3.5 w-3.5" />{text.placeAgain}</button>}
        </div>
      </div>
    </section>
  );
}
