import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Session } from "@supabase/supabase-js";
import { CheckCircle2, KeyRound, Loader2, Mail, X } from "lucide-react";
import type { Language } from "../i18n";
import { supabaseClient } from "../lib/supabase";

type AuthDialogProps = {
  lang: Language;
  onClose: () => void;
};

const copy = {
  en: {
    title: "Your learning account",
    intro: "Sign in with your email or create a new account.",
    signIn: "Sign in",
    register: "Create account",
    email: "Email address",
    password: "Password",
    submitSignIn: "Sign in",
    submitRegister: "Create account",
    switchSignIn: "Already have an account? Sign in",
    switchRegister: "New here? Create an account",
    checkEmail: "Check your inbox for a confirmation link before signing in.",
    signedIn: "You’re signed in.",
    signedOut: "Sign out",
    invalid: "Email or password isn’t valid. Please try again.",
    unconfirmed: "Please confirm your email using the link we sent you.",
    rateLimited: "Too many attempts. Wait a little and try again.",
    weakPassword: "Choose a stronger password with at least 8 characters.",
    emailDelivery: "This project can’t send a confirmation email to that address yet. Ask the project owner to check email delivery settings.",
    generic: "We couldn’t complete that request. Please try again.",
    missing: "Supabase Auth is connected in this project, but its public URL or key is not available to this app yet.",
    close: "Close account dialog",
    sending: "Working…",
  },
  ru: {
    title: "Ваш учебный аккаунт",
    intro: "Войдите по электронной почте или создайте аккаунт.",
    signIn: "Войти",
    register: "Создать аккаунт",
    email: "Электронная почта",
    password: "Пароль",
    submitSignIn: "Войти",
    submitRegister: "Создать аккаунт",
    switchSignIn: "Уже есть аккаунт? Войти",
    switchRegister: "Впервые здесь? Создать аккаунт",
    checkEmail: "Перед входом подтвердите адрес по ссылке в письме.",
    signedIn: "Вы вошли в аккаунт.",
    signedOut: "Выйти",
    invalid: "Неверный адрес или пароль. Попробуйте ещё раз.",
    unconfirmed: "Подтвердите адрес электронной почты по ссылке из письма.",
    rateLimited: "Слишком много попыток. Немного подождите и попробуйте снова.",
    weakPassword: "Выберите более надёжный пароль длиной не менее 8 символов.",
    emailDelivery: "Проект пока не может отправить письмо на этот адрес. Попросите владельца проекта проверить доставку писем.",
    generic: "Не удалось выполнить запрос. Попробуйте ещё раз.",
    missing: "Supabase Auth подключён, но публичный URL или ключ пока недоступен этому приложению.",
    close: "Закрыть окно аккаунта",
    sending: "Выполняется…",
  },
  kk: {
    title: "Оқу аккаунтыңыз",
    intro: "Электрондық поштаңызбен кіріңіз немесе жаңа аккаунт ашыңыз.",
    signIn: "Кіру",
    register: "Аккаунт ашу",
    email: "Электрондық пошта",
    password: "Құпиясөз",
    submitSignIn: "Кіру",
    submitRegister: "Аккаунт ашу",
    switchSignIn: "Аккаунтыңыз бар ма? Кіріңіз",
    switchRegister: "Жаңа қолданушысыз ба? Аккаунт ашыңыз",
    checkEmail: "Кіру алдында поштаңызға жіберілген сілтеме арқылы растаңыз.",
    signedIn: "Аккаунтқа кірдіңіз.",
    signedOut: "Шығу",
    invalid: "Электрондық пошта немесе құпиясөз дұрыс емес. Қайталап көріңіз.",
    unconfirmed: "Поштаңызды біз жіберген сілтеме арқылы растаңыз.",
    rateLimited: "Әрекет тым көп. Біраз күтіп, қайта көріңіз.",
    weakPassword: "Кемінде 8 таңбадан тұратын күрделірек құпиясөз таңдаңыз.",
    emailDelivery: "Жоба бұл мекенжайға растау хатын әлі жібере алмайды. Жоба иесінен хат жіберу параметрлерін тексеруін сұраңыз.",
    generic: "Сұрауды орындау мүмкін болмады. Қайталап көріңіз.",
    missing: "Supabase Auth қосылған, бірақ ашық URL немесе кілт бұл қолданбаға әлі қолжетімді емес.",
    close: "Аккаунт терезесін жабу",
    sending: "Орындалуда…",
  },
} as const;

function readableError(error: { code?: string; status?: number }, text: (typeof copy)[Language]) {
  if (error.status === 429 || error.code === "over_email_send_rate_limit") return text.rateLimited;
  if (error.code === "email_not_confirmed") return text.unconfirmed;
  if (error.code === "weak_password") return text.weakPassword;
  if (error.code === "email_address_not_authorized") return text.emailDelivery;
  if (error.code === "invalid_credentials" || error.code === "email_exists") return text.invalid;
  return text.generic;
}

export function AuthDialog({ lang, onClose }: AuthDialogProps) {
  const text = copy[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<"signIn" | "register">("signIn");
  const [session, setSession] = useState<Session | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const supabase = supabaseClient;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true);
    setMessage("");
    try {
      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: import.meta.env.VITE_SUPABASE_REDIRECT_URL || `${window.location.origin}/auth/callback`,
          },
        });
        if (error) setMessage(readableError(error, text));
        else if (!data.session) setMessage(text.checkEmail);
        else setMessage(text.signedIn);
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setMessage(readableError(error, text));
        else setMessage(text.signedIn);
      }
    } catch {
      setMessage(text.generic);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    setMessage(error ? text.generic : "");
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="account-dialog-title"
      className="m-auto w-[min(92vw,28rem)] rounded-3xl border border-burgundy-100 bg-white p-0 text-charcoal shadow-2xl backdrop:bg-charcoal/60"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-lg p-2 text-charcoal/60 transition hover:bg-burgundy-50 hover:text-burgundy-500"
          aria-label={text.close}
        >
          <X className="h-5 w-5" />
        </button>
        <span className="flex size-11 items-center justify-center rounded-2xl bg-burgundy-50 text-burgundy-500">
          <KeyRound className="h-5 w-5" />
        </span>
        <h2 id="account-dialog-title" className="mt-4 font-display text-2xl font-bold">{text.title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-charcoal/65">{text.intro}</p>

        {session ? (
          <div className="mt-6 rounded-2xl border border-burgundy-100 bg-burgundy-50/60 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-burgundy-500">
              <CheckCircle2 className="h-4 w-4" />{text.signedIn}
            </div>
            <p className="mt-2 break-all text-sm text-charcoal/75">{session.user.email}</p>
            <button type="button" onClick={handleSignOut} className="mt-4 text-sm font-semibold text-burgundy-500 underline underline-offset-4">
              {text.signedOut}
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 rounded-xl bg-burgundy-50 p-1" role="tablist" aria-label={text.title}>
              {(["signIn", "register"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={mode === item}
                  onClick={() => { setMode(item); setMessage(""); }}
                  className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${mode === item ? "bg-white text-burgundy-500 shadow-sm" : "text-charcoal/65 hover:text-charcoal"}`}
                >
                  {text[item]}
                </button>
              ))}
            </div>
            <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-medium">
                {text.email}
                <span className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal/40" />
                  <input
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="w-full rounded-xl border border-burgundy-100 bg-white py-3 pl-10 pr-3 outline-none transition focus:border-burgundy-400 focus:ring-2 focus:ring-burgundy-100"
                  />
                </span>
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-medium">
                {text.password}
                <input
                  type="password"
                  autoComplete={mode === "register" ? "new-password" : "current-password"}
                  minLength={mode === "register" ? 8 : undefined}
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full rounded-xl border border-burgundy-100 bg-white px-3 py-3 outline-none transition focus:border-burgundy-400 focus:ring-2 focus:ring-burgundy-100"
                />
              </label>
              <button
                type="submit"
                disabled={busy || !supabase}
                className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-burgundy-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-burgundy-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {busy && <Loader2 className="h-4 w-4 animate-spin" />}
                {busy ? text.sending : mode === "signIn" ? text.submitSignIn : text.submitRegister}
              </button>
            </form>
            <button
              type="button"
              onClick={() => { setMode(mode === "signIn" ? "register" : "signIn"); setMessage(""); }}
              className="mt-4 w-full text-center text-sm font-medium text-burgundy-500 underline underline-offset-4"
            >
              {mode === "signIn" ? text.switchRegister : text.switchSignIn}
            </button>
          </>
        )}

        <div className="mt-4 min-h-5 text-center text-sm text-charcoal/75" role="status" aria-live="polite">
          {message || (!supabase ? text.missing : "")}
        </div>
      </div>
    </dialog>
  );
}
