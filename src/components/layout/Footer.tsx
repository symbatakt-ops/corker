import { useI18n } from "../../i18n";
import { HeartPulse, OrnamentRow, OrnamentDivider } from "../Ornaments";
import type { StageId } from "../../types";

type FooterProps = {
  onNavigate: (stage: StageId) => void;
};

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useI18n();

  const quickLinks: { label: string; stage: StageId }[] = [
    { label: t.stages[1].name, stage: 1 },
    { label: t.stages[2].name, stage: 2 },
    { label: t.stages[3].name, stage: 3 },
    { label: t.stages[4].name, stage: 4 },
    { label: t.stages[5].name, stage: 5 },
    { label: t.stages[6].name, stage: 6 },
  ];

  return (
    <footer className="relative overflow-hidden bg-charcoal text-white">
      <OrnamentRow className="pointer-events-none absolute left-0 top-0 h-8 w-full text-white opacity-20" />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-burgundy-500">
                <HeartPulse className="h-6 w-6" />
              </span>
              <span className="font-display text-2xl font-extrabold tracking-tight">
                {t.nav.brand}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              {t.footer.mission}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              {t.footer.links}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.stage}>
                  <button
                    onClick={() => onNavigate(link.stage)}
                    className="text-sm text-white/80 transition-colors hover:text-coral-light"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/50">
              {t.footer.legal}
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <span className="cursor-default text-sm text-white/80">{t.footer.privacy}</span>
              </li>
              <li>
                <span className="cursor-default text-sm text-white/80">{t.footer.terms}</span>
              </li>
              <li>
                <span className="cursor-default text-sm text-white/80">{t.footer.disclaimer}</span>
              </li>
            </ul>
          </div>
        </div>

        <OrnamentDivider className="mt-10 text-burgundy-400" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-white/50 sm:flex-row sm:text-left">
          <p>{t.footer.rights}</p>
          <p className="max-w-md sm:text-right">{t.footer.disclaimerFull}</p>
        </div>
      </div>
    </footer>
  );
}
