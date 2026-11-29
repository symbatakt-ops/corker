import { Activity, ArrowRight, BookOpen, Camera, Hand, HeartPulse, MessageCircle, Pause, PhoneCall, Play, ShieldCheck, Sparkles, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { useRef, useState } from "react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import heroVideo from "../assets/hero-cpr.mp4";
import { OrnamentDivider } from "../components/Ornaments";
import type { Progress, StageId } from "../types";

type Stage1Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
  onNavigateToHandPlacement: () => void;
};

const practiceCopy = {
  en: {
    title: "Practice simulations",
    intro: "Choose one skill to practise. Each activity opens on its own page.",
    items: [
      ["Call for help", "Practise the information to share with emergency services.", "emergency-call"],
      ["Dispatcher dialogue", "Choose clear responses in a guided practice call.", "dispatcher-dialogue"],
      ["Hand placement", "Find the right position on the lower half of the breastbone.", "hand-placement"],
      ["Compression rhythm", "Practise keeping a steady adult CPR pace.", "compression-rhythm"],
      ["Camera practice", "Get visual estimates of posture and movement cadence.", "camera-practice"],
    ],
    open: "Open simulation",
  },
  ru: {
    title: "Практические симуляции",
    intro: "Выберите навык для тренировки. Каждое упражнение откроется на отдельной странице.",
    items: [
      ["Вызов помощи", "Отработайте, что сообщить экстренной службе.", "emergency-call"],
      ["Разговор с диспетчером", "Выбирайте ответы в учебном звонке.", "dispatcher-dialogue"],
      ["Положение рук", "Найдите нижнюю центральную часть грудины.", "hand-placement"],
      ["Ритм компрессий", "Потренируйте ровный темп СЛР для взрослых.", "compression-rhythm"],
      ["Практика с камерой", "Оцените положение тела и ритм движений.", "camera-practice"],
    ],
    open: "Открыть упражнение",
  },
  kk: {
    title: "Жаттығу симуляциялары",
    intro: "Жаттығатын дағдыны таңдаңыз. Әр жаттығу жеке бетте ашылады.",
    items: [
      ["Көмек шақыру", "Шұғыл қызметке не айту керегін қайталаңыз.", "emergency-call"],
      ["Диспетчермен сөйлесу", "Оқу қоңырауында нақты жауаптарды таңдаңыз.", "dispatcher-dialogue"],
      ["Қолды орналастыру", "Төс сүйегінің төменгі ортасын табыңыз.", "hand-placement"],
      ["Компрессия ырғағы", "Ересектерге арналған тұрақты СЛР ырғағын жаттықтырыңыз.", "compression-rhythm"],
      ["Камерамен жаттығу", "Дене қалпы мен қозғалыс ырғағын бағалаңыз.", "camera-practice"],
    ],
    open: "Жаттығуды ашу",
  },
} as const;

export function Stage1({ progress, onNavigate, onNavigateToHandPlacement }: Stage1Props) {
  const { t, lang } = useI18n();
  const s = t.stage1;
  const practice = practiceCopy[lang];
  const practiceIcons = [PhoneCall, MessageCircle, Hand, Activity, Camera];
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(
    () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches !== true,
  );
  const mediaLabel = lang === "kk"
    ? { pause: "Бейнені кідірту", play: "Бейнені ойнату" }
    : lang === "ru"
      ? { pause: "Приостановить видео", play: "Воспроизвести видео" }
      : { pause: "Pause background video", play: "Play background video" };

  const toggleHeroVideo = () => {
    if (videoPlaying) videoRef.current?.pause();
    else void videoRef.current?.play();
    setVideoPlaying((playing) => !playing);
  };

  const cards = [
    { title: s.cardA_title, desc: s.cardA_desc, icon: ShieldCheck },
    { title: s.cardB_title, desc: s.cardB_desc, icon: HeartPulse },
    { title: s.cardC_title, desc: s.cardC_desc, icon: Sparkles },
  ];

  return (
    <StageShell stageId={1} progress={progress} onNavigate={onNavigate} showNav={false} hideBack>
      {/* Hero */}
      <section className="relative isolate overflow-hidden rounded-3xl bg-charcoal px-6 py-12 text-white sm:px-12 sm:py-16">
        <video
          ref={videoRef}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          autoPlay={videoPlaying}
          loop
          muted
          playsInline
          aria-hidden="true"
        >
          <source src={heroVideo} type="video/mp4" />
        </video>
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-charcoal/95 via-charcoal/75 to-charcoal/45" />
        <div className="relative z-10 max-w-3xl cc-animate-fade-up">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-coral-light">{s.eyebrow}</span>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="block">{s.titleA}</span>
            <span className="block text-coral-light">{s.titleB}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{s.lead}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onNavigate(2)}
              className="inline-flex items-center gap-2 rounded-xl bg-burgundy-500 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-burgundy-600 hover:shadow-md"
            >
              {s.startCta}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate(2)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
            >
              <BookOpen className="h-4 w-4" />
              {s.whatIsCprCta}
            </button>
            <button
              onClick={onNavigateToHandPlacement}
              className="inline-flex items-center gap-2 rounded-xl border border-white/45 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/20"
            >
              <Hand className="h-4 w-4" />
              {s.handPlacementCta}
            </button>
          </div>
          <p className="mt-4 text-xs font-medium text-white/65">{s.pace}</p>
        </div>
        <button
          type="button"
          onClick={toggleHeroVideo}
          aria-label={videoPlaying ? mediaLabel.pause : mediaLabel.play}
          title={videoPlaying ? mediaLabel.pause : mediaLabel.play}
          className="absolute bottom-4 right-4 z-20 flex size-10 items-center justify-center rounded-full border border-white/40 bg-charcoal/65 text-white backdrop-blur-sm transition hover:bg-charcoal sm:bottom-6 sm:right-6"
        >
          {videoPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
      </section>

      {/* Objective band */}
      <section className="mt-8 grid grid-cols-1 divide-y divide-burgundy-100 md:grid-cols-3 md:divide-y-0 md:divide-x">
        <div className="flex items-start gap-3 py-5 md:px-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burgundy-50 text-burgundy-500">
            <Target className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-charcoal">{s.objective}</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{s.objectiveText}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 py-5 md:px-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burgundy-50 text-burgundy-500">
            <HeartPulse className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-charcoal">{s.callout}</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{s.calloutSub}</p>
          </div>
        </div>
        <div className="flex items-start gap-3 py-5 md:px-5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-burgundy-50 text-burgundy-500">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-charcoal">{s.whatYouLearn}</h3>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/70">{s.whatYouLearnIntro}</p>
          </div>
        </div>
      </section>

      {/* Structure */}
      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
          {s.structureTitle}
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-charcoal/70 sm:text-base">{s.structureIntro}</p>

        <div className="mt-6 grid grid-cols-1 divide-y divide-burgundy-100 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <button
                key={i}
                onClick={() => onNavigate(2)}
                className="group flex flex-col gap-3 py-5 text-left transition-colors hover:text-burgundy-500 sm:px-5"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full text-burgundy-500 transition-colors group-hover:text-burgundy-700">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="text-base font-bold text-charcoal">{card.title}</h3>
                <p className="text-sm leading-relaxed text-charcoal/70">{card.desc}</p>
                <span className="mt-auto inline-flex items-center gap-1 text-xs font-semibold text-burgundy-500">
                  {t.progress.goToStage}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="mt-10 rounded-3xl border border-rose-100 bg-rose-50/60 p-5 sm:p-7" aria-labelledby="practice-simulations-title">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-burgundy-700">{practice.title}</span>
          <h2 id="practice-simulations-title" className="mt-2 font-display text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">{practice.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-charcoal/70 sm:text-base">{practice.intro}</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {practice.items.map(([title, description, id], index) => {
            const Icon = practiceIcons[index] ?? PhoneCall;
            return (
              <Link
                key={id}
                to={`/simulations/${id}`}
                className="group flex min-h-48 flex-col rounded-2xl border border-rose-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-200"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-red-700 text-white shadow-sm transition group-hover:bg-red-800"><Icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-base font-bold text-charcoal">{title}</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-charcoal/65">{description}</p>
                <span className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-sm font-bold text-white transition group-hover:bg-red-800">
                  {practice.open}<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <OrnamentDivider className="mt-10 text-burgundy-300" />

      <p className="mt-6 text-center text-xs text-charcoal/50">{s.disclaimer}</p>
    </StageShell>
  );
}
