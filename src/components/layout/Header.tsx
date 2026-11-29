import { lazy, Suspense, useState } from "react";
import { Menu, X, Globe, ChevronDown, UserRound } from "lucide-react";
import { useI18n, languageLabels, type Language } from "../../i18n";
import { HeartPulse, OrnamentCorner } from "../Ornaments";
const AuthDialog = lazy(() => import("../AuthDialog").then((module) => ({ default: module.AuthDialog })));
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import type { StageId } from "../../types";

type HeaderProps = {
  onNavigate: (stage: StageId) => void;
  onStart: () => void;
  activeStage?: StageId | null;
};

export function Header({ onNavigate, onStart, activeStage }: HeaderProps) {
  const { t, lang, setLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const authLabel = lang === "kk" ? "Кіру / тіркелу" : lang === "ru" ? "Войти / регистрация" : "Sign in / register";

  const navItems: { label: string; stage: StageId }[] = [
    { label: t.stages[1].name, stage: 1 },
    { label: t.stages[2].name, stage: 2 },
    { label: t.stages[3].name, stage: 3 },
    { label: t.stages[5].name, stage: 5 },
    { label: t.stages[6].name, stage: 6 },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-burgundy-100/60 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <button
          onClick={() => onNavigate(1)}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={t.nav.brand}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-burgundy-500 text-white shadow-sm">
            <HeartPulse className="h-6 w-6" />
          </span>
          <span className="font-display text-2xl font-extrabold tracking-tight text-burgundy-500">
            {t.nav.brand}
          </span>
          <OrnamentCorner className="hidden h-7 w-7 opacity-75 sm:block" />
        </button>

        {/* Desktop nav */}
        <nav className="hidden shrink-0 items-center gap-1 whitespace-nowrap lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.stage}
              onClick={() => onNavigate(item.stage)}
              className={cn(
                "whitespace-nowrap rounded-lg px-2 py-2 text-sm font-medium transition-colors",
                activeStage === item.stage
                  ? "bg-burgundy-50 text-burgundy-500"
                  : "text-charcoal/70 hover:bg-burgundy-50/60 hover:text-burgundy-500",
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLangOpen((v) => !v)}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-charcoal/70 transition-colors hover:bg-burgundy-50/60 hover:text-burgundy-500"
              aria-label={t.nav.languageLabel}
              aria-expanded={langOpen}
            >
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">
                {languageLabels.find((l) => l.code === lang)?.short}
              </span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            {langOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setLangOpen(false)} />
                <div className="absolute right-0 z-20 mt-1 w-40 overflow-hidden rounded-xl border border-burgundy-100 bg-white py-1 shadow-lg cc-animate-fade-in">
                  {languageLabels.map((l) => (
                    <button
                      key={l.code}
                      onClick={() => {
                        setLang(l.code as Language);
                        setLangOpen(false);
                      }}
                      className={cn(
                        "block w-full px-4 py-2 text-left text-sm transition-colors hover:bg-burgundy-50",
                        lang === l.code ? "font-semibold text-burgundy-500" : "text-charcoal/80",
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setAuthOpen(true)}
            aria-label={authLabel}
            title={authLabel}
            className="inline-flex size-10 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-burgundy-200 text-burgundy-500 transition hover:bg-burgundy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy-400 xl:h-10 xl:w-auto xl:gap-2 xl:px-3"
          >
            <UserRound className="h-5 w-5" />
            <span className="hidden text-sm font-semibold xl:inline">{authLabel}</span>
          </button>
          <Button
            onClick={onStart}
            className="hidden h-10 shrink-0 whitespace-nowrap rounded-lg bg-burgundy-500 px-4 text-sm font-semibold text-white hover:bg-burgundy-600 sm:inline-flex"
          >
            {t.nav.startLearning}
          </Button>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg p-2 text-charcoal/70 transition-colors hover:bg-burgundy-50 lg:hidden"
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="border-t border-burgundy-100 bg-white px-4 pb-4 pt-2 lg:hidden cc-animate-fade-in">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {navItems.map((item) => (
              <button
                key={item.stage}
                onClick={() => {
                  onNavigate(item.stage);
                  setMenuOpen(false);
                }}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors",
                  activeStage === item.stage
                    ? "bg-burgundy-50 text-burgundy-500"
                    : "text-charcoal/70 hover:bg-burgundy-50/60",
                )}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setAuthOpen(true);
                setMenuOpen(false);
              }}
              className="mt-2 inline-flex h-11 items-center justify-center rounded-lg border border-burgundy-200 text-sm font-semibold text-burgundy-500 hover:bg-burgundy-50"
            >
              {authLabel}
            </button>
            <Button
              onClick={() => {
                onStart();
                setMenuOpen(false);
              }}
              className="mt-2 h-11 rounded-lg bg-burgundy-500 text-sm font-semibold text-white hover:bg-burgundy-600"
            >
              {t.nav.startLearning}
            </Button>
          </nav>
        </div>
      )}

      {authOpen && (
        <Suspense fallback={null}>
          <AuthDialog lang={lang} onClose={() => setAuthOpen(false)} />
        </Suspense>
      )}
    </header>
  );
}
