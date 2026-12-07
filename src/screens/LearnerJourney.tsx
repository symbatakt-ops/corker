import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, HeartPulse, Phone, ShieldCheck, Video, VideoOff } from "lucide-react";
import { useI18n, type Language } from "../i18n";
import { Header } from "../components/layout/Header";
import { Footer } from "../components/layout/Footer";
import { OrnamentDivider } from "../components/Ornaments";
import type { StageId } from "../types";
import { FinalCourseReview } from "./FinalCourseReview";

type Copy = {
  names: string[]; eyebrow: string; start: string; intro: string; trainingOnly: string;
  baselineTitle: string; baselineBody: string; confidence: string; continue: string; back: string;
  quizTitle: string; quizBody: string; true: string; false: string; correct: string; incorrect: string;
  mythStatements: string[]; mythFeedback: string[]; safetyTitle: string; safetyBody: string;
  unsafeChoice: string; safeChoice: string; safetyRight: string; safetyWrong: string;
  callTitle: string; callBody: string; numberLabel: string; delete: string; dial: string; callRight: string; callWrong: string;
  handTitle: string; handBody: string; handChoices: string[]; handRight: string; handWrong: string;
  rhythmTitle: string; rhythmBody: string; rhythmStart: string; rhythmStop: string; rhythmAim: string;
  cameraTitle: string; cameraBody: string; cameraStart: string; cameraStop: string; cameraDenied: string; cameraUnsupported: string; cameraPrivacy: string;
  resultsTitle: string; resultsBody: string; finalConfidence: string; score: string; restart: string; finish: string;
};

const copy: Record<Language, Copy> = {
  en: {
    names: ["Welcome", "Starting point", "Myth or fact", "Scene safety", "Emergency call", "Hand position", "Compression rhythm", "Camera practice", "Your results"],
    eyebrow: "Adult CPR · Learn with confidence", start: "Start learning", intro: "A calm, guided course to help you recognise cardiac arrest, call for help and practise the first steps of adult CPR.", trainingOnly: "Training tool only. This course does not replace emergency services, professional medical care or certified CPR instruction.",
    baselineTitle: "How confident do you feel right now?", baselineBody: "There are no right answers. We’ll compare this with how you feel at the end of the lesson.", confidence: "Confidence", continue: "Continue", back: "Back",
    quizTitle: "Myth or fact?", quizBody: "Choose whether each statement is true or false. You’ll get feedback after each answer.", true: "True", false: "False", correct: "That’s right.", incorrect: "Not quite.", mythStatements: ["If someone is gasping, they are breathing normally.", "Check the scene is safe before approaching.", "Hands-only CPR is better than doing nothing."], mythFeedback: ["Gasping is not normal breathing. Treat it as an emergency.", "Your safety comes first. Do not enter an unsafe scene.", "Correct. Immediate chest compressions can help while help is on the way."],
    safetyTitle: "A quick scene check", safetyBody: "You see a collapsed person near a fallen electrical cable. What should you do?", unsafeChoice: "Approach and help immediately", safeChoice: "Stay back and make sure the scene is safe", safetyRight: "Correct. Do not approach a live electrical hazard. Call emergency services and follow dispatcher instructions.", safetyWrong: "Pause before approaching. A dangerous scene can create another casualty.",
    callTitle: "Practise the emergency call", callBody: "Enter 103 on the keypad. This is a simulation only; it will not place a call.", numberLabel: "Practice number", delete: "Delete last digit", dial: "Check number", callRight: "Correct — this was a practice call. No call was placed.", callWrong: "Try again. Enter 103 for this practice.",
    handTitle: "Where do your hands go?", handBody: "Choose the best location for the heel of your hand during adult chest compressions.", handChoices: ["Upper chest", "Centre of the chest", "Lower ribs"], handRight: "Correct. Place the heel of your hand on the centre of the chest, on the lower half of the breastbone.", handWrong: "Try the centre of the chest, on the lower half of the breastbone.",
    rhythmTitle: "Find the rhythm", rhythmBody: "Aim for 100–120 compressions per minute. Follow the visual pulse at 110 beats per minute.", rhythmStart: "Start rhythm guide", rhythmStop: "Pause rhythm guide", rhythmAim: "Target: 100–120 per minute",
    cameraTitle: "Camera practice", cameraBody: "If you choose to try it, your camera feed stays on this device. It is not recorded, stored or sent. The camera can only estimate visible posture and movement rhythm — not compression depth or force.", cameraStart: "Enable camera", cameraStop: "Stop camera", cameraDenied: "Camera access was denied. You can continue without it.", cameraUnsupported: "Camera access is not available in this browser. You can continue without it.", cameraPrivacy: "Camera is optional. No video leaves your device.",
    resultsTitle: "You’ve completed the course", resultsBody: "Review your result and reflect on how your confidence changed. Your answers are only held for this session and are not saved.", finalConfidence: "How confident do you feel now?", score: "Knowledge check", restart: "Start again", finish: "Finish course",
  },
  ru: {
    names: ["Начало", "Исходный уровень", "Миф или факт", "Безопасность", "Экстренный вызов", "Положение рук", "Ритм компрессий", "Практика с камерой", "Результаты"],
    eyebrow: "СЛР для взрослых · Учитесь уверенно", start: "Начать обучение", intro: "Спокойный курс поможет распознать остановку сердца, вызвать помощь и освоить первые шаги СЛР для взрослых.", trainingOnly: "Только учебный инструмент. Курс не заменяет экстренные службы, медицинскую помощь или сертифицированное обучение СЛР.",
    baselineTitle: "Насколько вы уверены сейчас?", baselineBody: "Правильных и неправильных ответов нет. В конце мы сравним ваши ощущения.", confidence: "Уверенность", continue: "Продолжить", back: "Назад",
    quizTitle: "Миф или факт?", quizBody: "Отметьте, верно или неверно каждое утверждение. После ответа появится пояснение.", true: "Верно", false: "Неверно", correct: "Верно.", incorrect: "Не совсем.", mythStatements: ["Если человек задыхается, значит он дышит нормально.", "Перед подходом проверьте безопасность места.", "СЛР только руками лучше, чем бездействие."], mythFeedback: ["Судорожные вдохи — это не нормальное дыхание. Считайте ситуацию экстренной.", "Сначала позаботьтесь о своей безопасности. Не входите в опасную зону.", "Верно. Немедленные компрессии могут помочь до прибытия помощи."],
    safetyTitle: "Оцените обстановку", safetyBody: "Рядом с упавшим человеком лежит оборванный электрический провод. Что делать?", unsafeChoice: "Сразу подойти и помочь", safeChoice: "Остаться на расстоянии и убедиться в безопасности", safetyRight: "Верно. Не приближайтесь к источнику электрической опасности. Вызовите экстренные службы и следуйте указаниям диспетчера.", safetyWrong: "Остановитесь и оцените опасность. Иначе пострадавших может стать больше.",
    callTitle: "Потренируйтесь звонить в экстренную службу", callBody: "Наберите 103 на клавиатуре. Это симуляция — вызов не совершается.", numberLabel: "Учебный номер", delete: "Удалить последнюю цифру", dial: "Проверить номер", callRight: "Верно — это был учебный вызов. Звонок не совершался.", callWrong: "Попробуйте ещё раз. Для упражнения наберите 103.",
    handTitle: "Куда поставить руки?", handBody: "Выберите место для основания ладони при компрессиях грудной клетки взрослому.", handChoices: ["Верхняя часть груди", "Центр грудной клетки", "Нижние рёбра"], handRight: "Верно. Положите основание ладони на центр груди, на нижнюю половину грудины.", handWrong: "Попробуйте центр груди, нижнюю половину грудины.",
    rhythmTitle: "Найдите ритм", rhythmBody: "Цель — 100–120 компрессий в минуту. Следуйте визуальному пульсу 110 ударов в минуту.", rhythmStart: "Запустить ритм", rhythmStop: "Приостановить ритм", rhythmAim: "Цель: 100–120 в минуту",
    cameraTitle: "Практика с камерой", cameraBody: "Если решите попробовать, видео остаётся на устройстве: оно не записывается, не хранится и никуда не отправляется. Камера может оценить только видимую позу и ритм движений, но не глубину и силу компрессий.", cameraStart: "Включить камеру", cameraStop: "Выключить камеру", cameraDenied: "Доступ к камере запрещён. Вы можете продолжить без неё.", cameraUnsupported: "Этот браузер не поддерживает доступ к камере. Вы можете продолжить без неё.", cameraPrivacy: "Камера необязательна. Видео не покидает устройство.",
    resultsTitle: "Курс завершён", resultsBody: "Посмотрите результат и оцените, как изменилась ваша уверенность. Ответы хранятся только в этом сеансе и не сохраняются.", finalConfidence: "Насколько вы уверены теперь?", score: "Проверка знаний", restart: "Начать заново", finish: "Завершить курс",
  },
  kk: {
    names: ["Бастау", "Бастапқы деңгей", "Миф әлде факт", "Оқиға қауіпсіздігі", "Жедел қоңырау", "Қолдың орны", "Қысу ырғағы", "Камерамен жаттығу", "Нәтижелер"],
    eyebrow: "Ересектерге арналған ЖӨР · Сенімді үйреніңіз", start: "Оқуды бастау", intro: "Бұл сабырлы курс жүрек тоқтауын тануға, көмек шақыруға және ересектерге арналған ЖӨР-дің алғашқы қадамдарын жаттауға көмектеседі.", trainingOnly: "Тек оқу құралы. Курс жедел қызметтерді, кәсіби медициналық көмекті немесе сертификатталған ЖӨР оқытуын алмастырмайды.",
    baselineTitle: "Қазір өзіңізді қаншалықты сенімді сезінесіз?", baselineBody: "Дұрыс немесе бұрыс жауап жоқ. Сабақ соңында сезіміңізді қайта бағалайсыз.", confidence: "Сенімділік", continue: "Жалғастыру", back: "Артқа",
    quizTitle: "Миф әлде факт?", quizBody: "Әр пікірдің дұрыс не бұрыс екенін таңдаңыз. Әр жауаптан кейін түсіндірме көрсетіледі.", true: "Дұрыс", false: "Бұрыс", correct: "Дұрыс.", incorrect: "Дәл емес.", mythStatements: ["Егер адам ауа қармаса, ол қалыпты тыныс алып жатыр.", "Жақындамас бұрын айналаның қауіпсіздігін тексеріңіз.", "Тек қолмен ЖӨР жасау әрекетсіздіктен жақсы."], mythFeedback: ["Ауа қармау қалыпты тыныс алу емес. Мұны төтенше жағдай деп қабылдаңыз.", "Алдымен өз қауіпсіздігіңізді қамтамасыз етіңіз. Қауіпті жерге кірмеңіз.", "Дұрыс. Көмек келгенше кеуде қуысын дереу басу көмектесуі мүмкін."],
    safetyTitle: "Оқиғаның қауіпсіздігін бағалаңыз", safetyBody: "Құлаған адамның жанында үзілген электр сымы жатыр. Не істеу керек?", unsafeChoice: "Бірден жақындап көмектесу", safeChoice: "Қашықта қалып, қауіпсіздікті тексеру", safetyRight: "Дұрыс. Ток соғу қаупіне жақындамаңыз. Жедел қызметтерді шақырып, диспетчер нұсқауын орындаңыз.", safetyWrong: "Жақындамас бұрын тоқтап, қауіпті бағалаңыз. Әйтпесе зардап шеккендер саны артуы мүмкін.",
    callTitle: "Жедел қоңырауды жаттықтырыңыз", callBody: "Пернетақтада 103 нөмірін теріңіз. Бұл тек симуляция, қоңырау шалынбайды.", numberLabel: "Жаттығу нөмірі", delete: "Соңғы санды өшіру", dial: "Нөмірді тексеру", callRight: "Дұрыс — бұл жаттығу қоңырауы еді. Қоңырау шалынған жоқ.", callWrong: "Қайта көріңіз. Жаттығу үшін 103 теріңіз.",
    handTitle: "Қолды қайда қою керек?", handBody: "Ересек адамның кеудесін басу кезінде алақан түбін қоюға арналған орынды таңдаңыз.", handChoices: ["Кеуденің жоғарғы бөлігі", "Кеуде ортасы", "Төменгі қабырғалар"], handRight: "Дұрыс. Алақан түбін кеуденің ортасына, төс сүйегінің төменгі жартысына қойыңыз.", handWrong: "Кеуденің ортасын, төс сүйегінің төменгі жартысын таңдаңыз.",
    rhythmTitle: "Ырғақты табыңыз", rhythmBody: "Мақсат — минутына 100–120 рет басу. Минутына 110 соғатын көрнекі ырғақты ұстаныңыз.", rhythmStart: "Ырғақты бастау", rhythmStop: "Ырғақты кідірту", rhythmAim: "Мақсат: минутына 100–120",
    cameraTitle: "Камерамен жаттығу", cameraBody: "Қолданып көруді таңдасаңыз, камера бейнесі осы құрылғыда қалады: жазылмайды, сақталмайды және серверге жіберілмейді. Камера тек көрінетін қалып пен қозғалыс ырғағын бағалайды, басу тереңдігі мен күшін өлшемейді.", cameraStart: "Камераны қосу", cameraStop: "Камераны тоқтату", cameraDenied: "Камераға рұқсат берілмеді. Онсыз жалғастыра аласыз.", cameraUnsupported: "Бұл браузерде камера қолжетімді емес. Онсыз жалғастыра аласыз.", cameraPrivacy: "Камераны пайдалану міндетті емес. Бейне құрылғыдан шықпайды.",
    resultsTitle: "Курс аяқталды", resultsBody: "Нәтижені қарап, сенімділігіңіз қалай өзгергенін бағалаңыз. Жауаптар тек осы сеанста болады және сақталмайды.", finalConfidence: "Қазір өзіңізді қаншалықты сенімді сезінесіз?", score: "Білімді тексеру", restart: "Қайта бастау", finish: "Курсты аяқтау",
  },
};

const TOTAL_STEPS = 9;
const QUIZ_ANSWERS = [false, true, true];

export function LearnerJourney() {
  const { lang, t } = useI18n();
  const text = copy[lang];
  const [step, setStep] = useState(0);
  const [baseline, setBaseline] = useState(3);
  const [final, setFinal] = useState(3);
  const [answers, setAnswers] = useState<Array<boolean | null>>([null, null, null]);
  const [sceneChoice, setSceneChoice] = useState<boolean | null>(null);
  const [callNumber, setCallNumber] = useState("");
  const [callResult, setCallResult] = useState<boolean | null>(null);
  const [handChoice, setHandChoice] = useState<number | null>(null);
  const [rhythmOn, setRhythmOn] = useState(false);
  const [cameraMessage, setCameraMessage] = useState("");
  const [accountNotice, setAccountNotice] = useState("");
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) videoRef.current.srcObject = stream;
  }, [stream]);

  useEffect(() => () => stream?.getTracks().forEach((track) => track.stop()), [stream]);

  const stopCamera = () => {
    stream?.getTracks().forEach((track) => track.stop());
    setStream(null);
  };

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraMessage(text.cameraUnsupported);
      return;
    }
    try {
      const nextStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      setStream(nextStream);
      setCameraMessage("");
    } catch {
      setCameraMessage(text.cameraDenied);
    }
  };

  const routeForStage: Record<StageId, number> = { 1: 0, 2: 2, 3: 3, 4: 7, 5: 6, 6: 2 };
  const stageForStep: StageId = step < 2 ? 1 : step === 2 ? 2 : step < 6 ? 3 : step === 6 ? 4 : step === 7 ? 5 : 6;
  const goTo = (next: number) => {
    setStep(Math.min(TOTAL_STEPS - 1, Math.max(0, next)));
    if (next !== 7) stopCamera();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const answered = answers.filter((answer) => answer !== null).length;
  const correctCount = answers.reduce((score, answer, index) => score + (answer === QUIZ_ANSWERS[index] ? 1 : 0), 0);
  const nextEnabled = step === 0 || step === 1 || (step === 2 && answered === 3) || (step === 3 && sceneChoice !== null) || (step === 4 && callResult === true) || (step === 5 && handChoice === 1) || step >= 6;

  const nav = (stage: StageId) => goTo(routeForStage[stage]);
  const setAnswer = (index: number, value: boolean) => setAnswers((current) => current.map((answer, i) => i === index ? value : answer));
  const numberKeys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header onNavigate={nav} onStart={() => goTo(1)} onAccountAction={(mode) => setAccountNotice(mode === "signin" ? "Sign-in is not connected in this version. Your course progress stays in this session." : "Registration is not connected in this version. Your course progress stays in this session.")} activeStage={stageForStep} />
      {accountNotice && <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8" role="status"><p className="rounded-xl border border-burgundy-100 bg-white px-4 py-3 text-sm leading-relaxed text-charcoal/75">{accountNotice}</p><button type="button" onClick={() => setAccountNotice("")} className="min-h-10 shrink-0 rounded-lg px-3 text-sm font-semibold text-burgundy-600 hover:bg-burgundy-50">Dismiss</button></div>}
      <main className="flex-1">
        <div className="relative mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8 lg:py-10">
          {step > 0 && <div className="mb-8" aria-label="Course progress">
            <div className="mb-2 flex items-center justify-between text-sm text-charcoal/65"><span>{text.names[step]}</span><span>{step + 1} / {TOTAL_STEPS}</span></div>
            <div className="h-2 overflow-hidden rounded-full bg-burgundy-100" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL_STEPS} aria-valuenow={step + 1} aria-label="Course progress"><div className="h-full rounded-full bg-burgundy-500 transition-all" style={{ width: `${((step + 1) / TOTAL_STEPS) * 100}%` }} /></div>
          </div>}

          {step === 0 && <section className="relative isolate flex min-h-[570px] flex-col items-center justify-center overflow-hidden rounded-[2rem] bg-charcoal px-6 py-16 text-center text-white sm:min-h-[620px] sm:px-12">
            <video className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden" autoPlay muted loop playsInline preload="metadata" aria-hidden="true"><source src={new URL("../assets/hero-background.mp4", import.meta.url).href} type="video/mp4" /></video>
            <div className="absolute inset-0 -z-10 bg-charcoal/75" aria-hidden="true" />
            <div className="relative z-10 mx-auto max-w-3xl">
              <span className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-white/90">{text.eyebrow}</span>
              <h1 className="mt-7 font-display text-5xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl"><span className="block">{t.stage1.titleA}</span><span className="mt-2 block text-coral-light">{t.stage1.titleB}</span></h1>
              <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{t.stage1.lead}</p>
              <button type="button" onClick={() => goTo(1)} className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-xl bg-burgundy-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-burgundy-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">{text.start}<ArrowRight className="size-4" /></button>
              <p className="mx-auto mt-5 max-w-2xl text-xs leading-relaxed text-white/75">{t.stage1.disclaimer}</p>
            </div>
          </section>}

          {step === 0 && <section className="mx-auto mt-8 max-w-5xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-8"><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{t.stage1.whatYouLearn}</p><h2 className="mt-2 font-display text-2xl font-bold text-charcoal">{t.stage1.objective}</h2><p className="mt-2 max-w-3xl leading-relaxed text-charcoal/70">{t.stage1.objectiveText}</p><div className="mt-6 grid gap-4 sm:grid-cols-3"><article className="rounded-2xl bg-cream p-4"><h3 className="font-semibold text-charcoal">{t.stage1.cardA_title}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal/70">{t.stage1.cardA_desc}</p></article><article className="rounded-2xl bg-cream p-4"><h3 className="font-semibold text-charcoal">{t.stage1.cardB_title}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal/70">{t.stage1.cardB_desc}</p></article><article className="rounded-2xl bg-cream p-4"><h3 className="font-semibold text-charcoal">{t.stage1.cardC_title}</h3><p className="mt-2 text-sm leading-relaxed text-charcoal/70">{t.stage1.cardC_desc}</p></article></div></section>}

          {step === 1 && <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10">
            <div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500"><HeartPulse className="size-5" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[1]}</p><h1 className="mt-1 font-display text-3xl font-bold text-charcoal">{text.baselineTitle}</h1></div></div>
            <p className="mt-4 leading-relaxed text-charcoal/70">{text.baselineBody}</p>
            <label className="mt-8 block text-sm font-semibold text-charcoal" htmlFor="baseline-confidence">{text.confidence}: <span className="text-burgundy-500">{baseline}/5</span></label>
            <input id="baseline-confidence" className="mt-4 w-full accent-[#991B2B]" type="range" min="1" max="5" value={baseline} onChange={(event) => setBaseline(Number(event.target.value))} aria-valuetext={`${baseline} of 5`} />
            <div className="mt-2 flex justify-between text-xs text-charcoal/60"><span>1</span><span>5</span></div>
            <div className="mt-10 flex justify-between"><button type="button" onClick={() => goTo(0)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" onClick={() => goTo(2)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{text.continue}<ArrowRight className="size-4" /></button></div>
          </section>}

          {step === 2 && <section className="mx-auto max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[2]}</p><h1 className="mt-2 font-display text-3xl font-bold text-charcoal">{text.quizTitle}</h1><p className="mt-3 text-charcoal/70">{text.quizBody}</p>
            <div className="mt-6 grid gap-4">{text.mythStatements.map((statement, index) => <article key={statement} className="rounded-2xl border border-burgundy-100 bg-white p-5 sm:p-6"><div className="flex items-start justify-between gap-4"><p className="font-semibold leading-relaxed text-charcoal">{index + 1}. {statement}</p>{answers[index] !== null && <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${answers[index] === QUIZ_ANSWERS[index] ? "bg-burgundy-50 text-burgundy-700" : "bg-muted text-muted-foreground"}`}>{answers[index] === QUIZ_ANSWERS[index] ? text.correct : text.incorrect}</span>}</div><div className="mt-4 flex gap-2"><button type="button" aria-pressed={answers[index] === true} onClick={() => setAnswer(index, true)} className={`min-h-11 rounded-lg border px-4 text-sm font-semibold ${answers[index] === true ? "border-burgundy-500 bg-burgundy-50 text-burgundy-700" : "border-burgundy-100 hover:bg-burgundy-50"}`}>{text.true}</button><button type="button" aria-pressed={answers[index] === false} onClick={() => setAnswer(index, false)} className={`min-h-11 rounded-lg border px-4 text-sm font-semibold ${answers[index] === false ? "border-burgundy-500 bg-burgundy-50 text-burgundy-700" : "border-burgundy-100 hover:bg-burgundy-50"}`}>{text.false}</button></div>{answers[index] !== null && <p className="mt-3 text-sm leading-relaxed text-charcoal/70" role="status">{text.mythFeedback[index]}</p>}</article>)}</div>
            <div className="mt-6 flex justify-between"><button type="button" onClick={() => goTo(1)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" disabled={!nextEnabled} onClick={() => goTo(3)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600 disabled:cursor-not-allowed disabled:opacity-50">{text.continue}<ArrowRight className="size-4" /></button></div>
          </section>}

          {step === 3 && <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10"><div className="flex items-center gap-3"><ShieldCheck className="size-6 text-burgundy-500" /><div><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[3]}</p><h1 className="mt-1 font-display text-3xl font-bold text-charcoal">{text.safetyTitle}</h1></div></div><p className="mt-5 leading-relaxed text-charcoal/75">{text.safetyBody}</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><button type="button" aria-pressed={sceneChoice === false} onClick={() => setSceneChoice(false)} className={`min-h-16 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${sceneChoice === false ? "border-burgundy-500 bg-burgundy-50 text-burgundy-700" : "border-burgundy-100 hover:bg-burgundy-50"}`}>{text.unsafeChoice}</button><button type="button" aria-pressed={sceneChoice === true} onClick={() => setSceneChoice(true)} className={`min-h-16 rounded-xl border p-4 text-left text-sm font-semibold transition-colors ${sceneChoice === true ? "border-burgundy-500 bg-burgundy-50 text-burgundy-700" : "border-burgundy-100 hover:bg-burgundy-50"}`}>{text.safeChoice}</button></div>{sceneChoice !== null && <p role="status" className="mt-4 rounded-xl bg-burgundy-50 p-4 text-sm leading-relaxed text-charcoal">{sceneChoice ? text.safetyRight : text.safetyWrong}</p>}<div className="mt-8 flex justify-between"><button type="button" onClick={() => goTo(2)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" disabled={!nextEnabled} onClick={() => goTo(4)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600 disabled:opacity-50">{text.continue}<ArrowRight className="size-4" /></button></div></section>}

          {step === 4 && <section className="mx-auto max-w-2xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10"><div className="mx-auto max-w-sm"><div className="flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-full bg-burgundy-500 text-white"><Phone className="size-5" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[4]}</p><h1 className="mt-1 font-display text-2xl font-bold text-charcoal">{text.callTitle}</h1></div></div><p className="mt-4 text-sm leading-relaxed text-charcoal/70">{text.callBody}</p><label htmlFor="practice-number" className="sr-only">{text.numberLabel}</label><input id="practice-number" inputMode="numeric" maxLength={3} value={callNumber} onChange={(event) => { setCallNumber(event.target.value.replace(/\D/g, "").slice(0, 3)); setCallResult(null); }} className="mt-5 h-14 w-full rounded-xl border border-burgundy-200 bg-white text-center font-mono text-3xl font-bold tracking-[0.35em] text-charcoal outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500" placeholder="•••" aria-describedby="call-feedback" /><div className="mt-4 grid grid-cols-3 gap-2" aria-label={text.numberLabel}>{numberKeys.map((key, index) => key ? <button key={`${key}-${index}`} type="button" onClick={() => { setCallResult(null); setCallNumber((number) => key === "delete" ? number.slice(0, -1) : number.length < 3 ? `${number}${key}` : number); }} aria-label={key === "delete" ? text.delete : key} className="flex h-12 items-center justify-center rounded-xl border border-burgundy-100 bg-white text-lg font-semibold text-charcoal hover:bg-burgundy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-500">{key === "delete" ? "⌫" : key}</button> : <span key={`empty-${index}`} aria-hidden="true" />)}</div><button type="button" onClick={() => setCallResult(callNumber === "103")} className="mt-4 min-h-12 w-full rounded-xl bg-burgundy-500 px-4 py-3 text-sm font-semibold text-white hover:bg-burgundy-600">{text.dial}</button><p id="call-feedback" role="status" aria-live="polite" className="mt-3 min-h-6 text-center text-sm font-medium text-charcoal/70">{callResult === true ? <><Check className="mr-1 inline size-4" />{text.callRight}</> : callResult === false ? text.callWrong : text.trainingOnly}</p></div><div className="mt-8 flex justify-between"><button type="button" onClick={() => goTo(3)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" disabled={!nextEnabled} onClick={() => goTo(5)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600 disabled:opacity-50">{text.continue}<ArrowRight className="size-4" /></button></div></section>}

          {step === 5 && <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10"><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[5]}</p><h1 className="mt-2 font-display text-3xl font-bold text-charcoal">{text.handTitle}</h1><p className="mt-3 leading-relaxed text-charcoal/70">{text.handBody}</p><div className="mt-7 grid gap-3 sm:grid-cols-3">{text.handChoices.map((choice, index) => <button key={choice} type="button" aria-pressed={handChoice === index} onClick={() => setHandChoice(index)} className={`min-h-16 rounded-xl border p-4 text-left text-sm font-semibold ${handChoice === index ? "border-burgundy-500 bg-burgundy-50 text-burgundy-700" : "border-burgundy-100 hover:bg-burgundy-50"}`}>{choice}</button>)}</div>{handChoice !== null && <p role="status" aria-live="polite" className="mt-4 rounded-xl bg-burgundy-50 p-4 text-sm leading-relaxed text-charcoal">{handChoice === 1 ? text.handRight : text.handWrong}</p>}<div className="mt-8 flex justify-between"><button type="button" onClick={() => goTo(4)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" disabled={!nextEnabled} onClick={() => goTo(6)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600 disabled:opacity-50">{text.continue}<ArrowRight className="size-4" /></button></div></section>}

          {step === 6 && <section className="mx-auto max-w-3xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10"><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[6]}</p><h1 className="mt-2 font-display text-3xl font-bold text-charcoal">{text.rhythmTitle}</h1><p className="mt-3 leading-relaxed text-charcoal/70">{text.rhythmBody}</p><div className="mt-8 flex flex-col items-center rounded-2xl bg-cream p-8 text-center"><div className={`flex size-36 items-center justify-center rounded-full border-4 border-burgundy-300 bg-white text-3xl font-bold text-burgundy-500 ${rhythmOn ? "cc-compress-demo" : ""}`} aria-label="110 compressions per minute">110</div><p className="mt-5 text-sm font-semibold text-charcoal">{text.rhythmAim}</p><div className="mt-6 w-full rounded-2xl border border-burgundy-100 bg-white p-5 text-left"><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">Your action</p><p className="mt-2 text-sm leading-relaxed text-charcoal/80">Say this clearly and aloud:</p><p className="mt-2 font-display text-xl font-bold text-charcoal">“I’m starting the CPR steps!”</p><p className="mt-2 text-sm leading-relaxed text-charcoal/70">This phrase is part of the exercise. In a real emergency it’s optional. Start compressions without delay.</p></div><button type="button" aria-pressed={rhythmOn} onClick={() => setRhythmOn((on) => !on)} className="mt-5 min-h-11 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{rhythmOn ? text.rhythmStop : text.rhythmStart}</button></div><div className="mt-8 flex justify-between"><button type="button" onClick={() => goTo(5)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" onClick={() => goTo(7)} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{text.continue}<ArrowRight className="size-4" /></button></div></section>}

          {step === 7 && <section className="mx-auto max-w-4xl rounded-3xl border border-burgundy-100 bg-white p-6 shadow-sm sm:p-10"><div className="flex items-start gap-3"><span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500"><Video className="size-5" /></span><div><p className="text-xs font-bold uppercase tracking-widest text-burgundy-500">{text.names[7]}</p><h1 className="mt-1 font-display text-3xl font-bold text-charcoal">{text.cameraTitle}</h1></div></div><p className="mt-4 max-w-3xl leading-relaxed text-charcoal/70">{text.cameraBody}</p><div className="mt-6 overflow-hidden rounded-2xl bg-charcoal">{stream ? <video ref={videoRef} autoPlay muted playsInline className="aspect-video w-full object-cover" aria-label={text.cameraTitle} /> : <div className="flex aspect-video flex-col items-center justify-center gap-3 text-white/80"><VideoOff className="size-10" /><span className="text-sm">{text.cameraPrivacy}</span></div>}</div><div className="mt-4 flex flex-wrap items-center gap-3"><button type="button" onClick={stream ? stopCamera : startCamera} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{stream ? <><VideoOff className="size-4" />{text.cameraStop}</> : <><Video className="size-4" />{text.cameraStart}</>}</button><p role="status" aria-live="polite" className="text-sm text-charcoal/70">{cameraMessage || text.cameraPrivacy}</p></div><div className="mt-8 flex justify-between"><button type="button" onClick={() => goTo(6)} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold text-charcoal/70 hover:bg-burgundy-50"><ArrowLeft className="size-4" />{text.back}</button><button type="button" onClick={() => { stopCamera(); goTo(8); }} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-burgundy-500 px-5 text-sm font-semibold text-white hover:bg-burgundy-600">{text.continue}<ArrowRight className="size-4" /></button></div></section>}

          {step === 8 && <FinalCourseReview baselineConfidence={baseline} practiceQuizScore={correctCount} practiceQuizTotal={QUIZ_ANSWERS.length} />}



          <OrnamentDivider className="mt-10 text-burgundy-300" />
        </div>
      </main>
      <Footer onNavigate={nav} />
    </div>
  );
}
