import { useState, useEffect, useRef, useCallback } from "react";
import { AlertCircle, Camera, CameraOff, Check, Clock, HeartPulse, Loader2, Video } from "lucide-react";
import { useI18n } from "../i18n";
import { StageShell } from "../components/layout/StageShell";
import { CompressionCircle } from "../components/Illustrations";
import { OrnamentDivider } from "../components/Ornaments";
import { cn } from "../lib/utils";
import type { Progress, StageId } from "../types";

type Stage5Props = {
  progress: Progress;
  onNavigate: (stage: StageId) => void;
  practiceResults: {
    dispatcher: { score: number; total: number } | null;
    placementScore: number | null;
  };
};

type CamState = "idle" | "loading" | "active" | "denied" | "error";

const reviewCopy = {
  en: { title: "Your practice review", intro: "A quick reflection before the knowledge check.", dispatcher: "Dispatcher conversation", placement: "Hand placement", notDone: "Not completed yet", correct: "Correct position found", improve: "Choose the lower centre of the breastbone.", reviewCall: "Review: give your exact location, describe responsiveness and breathing, then stay on the line and follow guidance.", improveTitle: "Focus for next time", ready: "You completed both practice activities. Keep the sequence calm and follow local emergency-dispatch instructions." },
  ru: { title: "Итоги практики", intro: "Короткая проверка перед тестом знаний.", dispatcher: "Разговор с диспетчером", placement: "Положение рук", notDone: "Пока не завершено", correct: "Верное положение найдено", improve: "Выберите нижнюю центральную часть грудины.", reviewCall: "Повторите: назовите точный адрес, опишите реакцию и дыхание, оставайтесь на линии и следуйте инструкциям.", improveTitle: "На чём сосредоточиться", ready: "Вы завершили обе практики. Сохраняйте спокойный порядок действий и следуйте указаниям местной службы спасения." },
  kk: { title: "Тәжірибе қорытындысы", intro: "Білім тесті алдындағы қысқа қорытынды.", dispatcher: "Диспетчермен әңгіме", placement: "Қолдың орналасуы", notDone: "Әзірше аяқталмаған", correct: "Дұрыс орны табылды", improve: "Төс сүйегінің төменгі ортасын таңдаңыз.", reviewCall: "Қайталаңыз: нақты мекенжайды айтып, жауап пен тынысты сипаттаңыз, желіде қалып, нұсқауларды орындаңыз.", improveTitle: "Келесіде назар аударыңыз", ready: "Екі жаттығуды да аяқтадыңыз. Сабыр сақтап, жергілікті шұғыл қызметтің нұсқауын орындаңыз." },
} as const;

export function Stage5({ progress, onNavigate, practiceResults }: Stage5Props) {
  const { t, lang } = useI18n();
  const s = t.stage5;
  const review = reviewCopy[lang];
  const [camState, setCamState] = useState<CamState>("idle");
  const [beat, setBeat] = useState(false);
  const [motion, setMotion] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const beatRef = useRef<number | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const motionRef = useRef(0);
  const prevFrameRef = useRef<Uint8ClampedArray | null>(null);

  // Metronome beat at 110 bpm
  useEffect(() => {
    const interval = window.setInterval(() => setBeat((b) => !b), 273);
    beatRef.current = interval;
    return () => {
      if (beatRef.current) window.clearInterval(beatRef.current);
    };
  }, []);

  // Motion detection loop — estimates movement cadence only
  const detectMotion = useCallback(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || video.videoWidth === 0) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    canvas.width = 64;
    canvas.height = 48;
    ctx.drawImage(video, 0, 0, 64, 48);
    const frame = ctx.getImageData(0, 0, 64, 48).data;
    const prev = prevFrameRef.current;
    if (prev) {
      let diff = 0;
      for (let i = 0; i < frame.length; i += 16) {
        diff += Math.abs(frame[i] - prev[i]);
      }
      const norm = diff / (frame.length / 16) / 255;
      motionRef.current = motionRef.current * 0.7 + norm * 0.3;
      setMotion(motionRef.current);
    }
    prevFrameRef.current = new Uint8ClampedArray(frame);
  }, []);

  useEffect(() => {
    if (camState !== "active") return;
    const interval = window.setInterval(detectMotion, 300);
    return () => window.clearInterval(interval);
  }, [camState, detectMotion]);

  const enableCamera = async () => {
    setCamState("loading");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false,
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setCamState("active");
    } catch (err) {
      const e = err as DOMException;
      if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
        setCamState("denied");
      } else {
        setCamState("error");
      }
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    prevFrameRef.current = null;
    motionRef.current = 0;
    setMotion(0);
    setCamState("idle");
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) streamRef.current.getTracks().forEach((tr) => tr.stop());
    };
  }, []);

  const postureLevel: "ok" | "warn" | "poor" =
    motion > 0.04 ? "ok" : motion > 0.015 ? "warn" : "poor";
  const rhythmLevel: "ok" | "warn" | "poor" =
    motion > 0.05 ? "ok" : motion > 0.02 ? "warn" : "poor";

  const feedbackCfg = {
    ok: { color: "text-burgundy-500", bg: "bg-burgundy-50", icon: Check },
    warn: { color: "text-coral-dark", bg: "bg-coral-light/30", icon: AlertCircle },
    poor: { color: "text-charcoal/50", bg: "bg-burgundy-50/40", icon: Clock },
  };

  const postureCfg = feedbackCfg[postureLevel];
  const rhythmCfg = feedbackCfg[rhythmLevel];

  return (
    <StageShell
      stageId={5}
      progress={progress}
      onNavigate={onNavigate}
      canProceed={true}
      nextLabel={s.done}
      onNext={() => onNavigate(6)}
    >
      <header className="max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-charcoal sm:text-4xl">
          {s.title}
        </h1>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70 sm:text-lg">{s.lead}</p>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
        {/* Camera viewport */}
        <div className="lg:col-span-3">
          <div className="relative aspect-video overflow-hidden rounded-2xl border-2 border-burgundy-200 bg-charcoal">
            {/* Framing guide overlay */}
            {camState === "active" && (
              <div className="pointer-events-none absolute inset-0 z-10">
                <div className="absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-white/60" />
                <div className="absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-white/60" />
                <div className="absolute left-4 bottom-4 h-8 w-8 border-b-2 border-l-2 border-white/60" />
                <div className="absolute right-4 bottom-4 h-8 w-8 border-b-2 border-r-2 border-white/60" />
                <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-coral/70" />
              </div>
            )}

            <video
              ref={videoRef}
              className={cn(
                "h-full w-full object-cover transition-opacity",
                camState === "active" ? "opacity-100" : "opacity-0",
              )}
              playsInline
              muted
            />
            <canvas ref={canvasRef} className="hidden" />

            {/* Idle / loading / error states */}
            {camState === "idle" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/80">
                <Camera className="h-12 w-12" />
                <p className="text-sm">{s.guideBody}</p>
              </div>
            )}
            {camState === "loading" && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white/80">
                <Loader2 className="h-10 w-10 animate-spin" />
                <p className="text-sm">{s.cameraLoading}</p>
              </div>
            )}
            {(camState === "denied" || camState === "error") && (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center text-white/80">
                <CameraOff className="h-10 w-10 text-coral-light" />
                <p className="text-sm">
                  {camState === "denied" ? s.cameraDenied : s.cameraError}
                </p>
              </div>
            )}

            {/* Live indicator */}
            {camState === "active" && (
              <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-burgundy-500 px-2.5 py-1 text-xs font-bold text-white">
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                LIVE
              </div>
            )}
          </div>

          {/* Controls */}
          <div className="mt-4 flex flex-wrap gap-3">
            {camState !== "active" ? (
              <button
                onClick={enableCamera}
                disabled={camState === "loading"}
                className="inline-flex items-center gap-2 rounded-xl bg-burgundy-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-burgundy-600 disabled:opacity-60"
              >
                <Video className="h-4 w-4" />
                {s.enableCamera}
              </button>
            ) : (
              <button
                onClick={stopCamera}
                className="inline-flex items-center gap-2 rounded-xl bg-charcoal px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-charcoal/90"
              >
                <CameraOff className="h-4 w-4" />
                {s.stopCamera}
              </button>
            )}
          </div>
        </div>

        {/* Feedback panel */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-burgundy-100 bg-white p-5">
            <h3 className="flex items-center gap-2 text-sm font-bold text-charcoal">
              <HeartPulse className="h-4 w-4 text-burgundy-500" />
              {s.liveFeedback}
            </h3>

            {/* Posture */}
            <div className={cn("mt-4 rounded-xl p-3", postureCfg.bg)}>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                {s.posture}
              </div>
              <div className={cn("mt-1 flex items-center gap-2 text-sm", postureCfg.color)}>
                <postureCfg.icon className="h-4 w-4 shrink-0" />
                <span>
                  {postureLevel === "ok"
                    ? s.postureOk
                    : postureLevel === "warn"
                      ? s.postureWarn
                      : s.posturePoor}
                </span>
              </div>
            </div>

            {/* Rhythm */}
            <div className={cn("mt-3 rounded-xl p-3", rhythmCfg.bg)}>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal/50">
                {s.rhythm}
              </div>
              <div className={cn("mt-1 flex items-center gap-2 text-sm", rhythmCfg.color)}>
                <rhythmCfg.icon className="h-4 w-4 shrink-0" />
                <span>
                  {rhythmLevel === "ok"
                    ? s.rhythmOk
                    : rhythmLevel === "warn"
                      ? s.rhythmWarn
                      : s.rhythmPoor}
                </span>
              </div>
            </div>

            {/* Motion bar */}
            <div className="mt-4">
              <div className="h-2 overflow-hidden rounded-full bg-burgundy-50">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-burgundy-500 to-coral transition-all duration-300"
                  style={{ width: `${Math.min(motion * 400, 100)}%` }}
                />
              </div>
            </div>
          </div>

          {/* Compression guide */}
          <div className="mt-4 rounded-2xl border border-burgundy-100 bg-palepink/50 p-5">
            <h3 className="text-sm font-bold text-burgundy-500">{s.compressionGuide}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal/70">{s.guideBody}</p>
            <div className="mt-4 flex justify-center">
              <CompressionCircle active={beat} />
            </div>
          </div>
        </div>
      </div>

      <OrnamentDivider className="my-8 text-burgundy-300" />

      {/* Disclaimer */}
      <div className="rounded-xl border-l-4 border-coral bg-palepink/60 p-4">
        <p className="text-sm text-charcoal/80">{s.note}</p>
        <p className="mt-1 text-sm font-semibold text-burgundy-500">{s.noteStrong}</p>
      </div>

      <section aria-labelledby="practice-review-title" className="mt-8 rounded-2xl border border-burgundy-100 bg-white p-5 sm:p-7">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-burgundy-50 text-burgundy-500"><Check className="h-5 w-5" /></span>
          <div>
            <h2 id="practice-review-title" className="font-display text-xl font-bold text-charcoal">{review.title}</h2>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{review.intro}</p>
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-burgundy-50/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">{review.dispatcher}</p>
            <p className="mt-2 text-sm font-semibold text-charcoal">
              {practiceResults.dispatcher
                ? `${practiceResults.dispatcher.score} / ${practiceResults.dispatcher.total}`
                : review.notDone}
            </p>
          </div>
          <div className="rounded-xl bg-burgundy-50/70 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-charcoal/50">{review.placement}</p>
            <p className="mt-2 text-sm font-semibold text-charcoal">
              {practiceResults.placementScore === null
                ? review.notDone
                : practiceResults.placementScore === 1 ? review.correct : review.improve}
            </p>
          </div>
        </div>
        <div className="mt-5 rounded-xl border border-coral/25 bg-coral-light/20 p-4">
          <h3 className="text-sm font-bold text-charcoal">{review.improveTitle}</h3>
          {practiceResults.dispatcher && practiceResults.dispatcher.score === practiceResults.dispatcher.total && practiceResults.placementScore === 1 ? (
            <p className="mt-1.5 text-sm leading-relaxed text-charcoal/75">{review.ready}</p>
          ) : (
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-charcoal/75">
              {(!practiceResults.dispatcher || practiceResults.dispatcher.score < practiceResults.dispatcher.total) && <li>{review.reviewCall}</li>}
              {practiceResults.placementScore !== 1 && <li>{review.improve}</li>}
            </ul>
          )}
        </div>
      </section>
    </StageShell>
  );
}
