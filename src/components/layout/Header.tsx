import { useState } from "react";
import { Menu, X, Globe, ChevronDown } from "lucide-react";
import { useI18n, languageLabels, type Language } from "../../i18n";
import { CorCprLogo, OrnamentHeader } from "../Ornaments";
import { Button } from "../ui/button";
import { cn } from "../../lib/utils";
import type { StageId } from "../../types";

type HeaderProps = {
  onNavigate: (stage: StageId) => void;
  onStart: () => void;
  onAccountAction: (mode: "signin" | "register") => void;
  activeStage?: StageId | null;
};

export function Header({ onNavigate, onStart, onAccountAction, activeStage }: HeaderProps) {
  const { t, lang, setLang } = useI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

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
          <CorCprLogo className="h-10 w-10 rounded-xl" />
          <span className="font-display text-xl font-extrabold tracking-tight text-burgundy-500 sm:text-2xl">CorCPR</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.stage}
              onClick={() => onNavigate(item.stage)}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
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

          <Button
            variant="outline"
            onClick={() => onAccountAction("signin")}
            className="hidden h-10 rounded-lg border-burgundy-200 px-3 text-sm font-semibold text-burgundy-600 hover:bg-burgundy-50 sm:inline-flex"
          >
            {t.nav.signIn}
          </Button>
          <Button
            variant="outline"
            onClick={() => onAccountAction("register")}
            className="hidden h-10 rounded-lg border-burgundy-200 px-3 text-sm font-semibold text-burgundy-600 hover:bg-burgundy-50 sm:inline-flex"
          >
            {t.nav.register}
          </Button>
          <Button
            onClick={onStart}
            className="hidden h-10 rounded-lg bg-burgundy-500 px-4 text-sm font-semibold text-white hover:bg-burgundy-600 sm:inline-flex"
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

      <OrnamentHeader className="border-t border-burgundy-50/80 py-2.5 sm:py-3" />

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
            <div className="mt-2 grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => { onAccountAction("signin"); setMenuOpen(false); }} className="h-11 rounded-lg border-burgundy-200 text-sm font-semibold text-burgundy-600">
                {t.nav.signIn}
              </Button>
              <Button variant="outline" onClick={() => { onAccountAction("register"); setMenuOpen(false); }} className="h-11 rounded-lg border-burgundy-200 text-sm font-semibold text-burgundy-600">
                {t.nav.register}
              </Button>
            </div>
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

    </header>
  );
}
