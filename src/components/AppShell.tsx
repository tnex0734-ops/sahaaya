import type { ReactNode } from 'react';
import { SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import type { UiCopy } from '@/data/copy';
import { publicAsset } from '@/lib/assets';
import type { Language } from '@/types/sahaaya';

interface AppShellProps {
  copy: UiCopy;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  voiceReadoutEnabled: boolean;
  onToggleVoiceReadout: () => void;
  onOpenSetup: () => void;
  onGoHome: () => void;
  contactIndicator?: ReactNode;
  statusCapsule?: ReactNode;
  bottomActions?: ReactNode;
  overlay?: ReactNode;
  children: ReactNode;
}

const LANGS: Language[] = ['en', 'hi', 'te'];
const LANG_LABELS: Record<Language, string> = {
  en: 'EN',
  hi: 'हिं',
  te: 'తె',
};

export function AppShell({
  copy,
  language,
  onLanguageChange,
  voiceReadoutEnabled,
  onToggleVoiceReadout,
  onOpenSetup,
  onGoHome,
  contactIndicator,
  statusCapsule,
  bottomActions,
  overlay,
  children,
}: AppShellProps) {
  const voiceLabel = voiceReadoutEnabled ? copy.nav.stopAudio : copy.nav.listen;

  return (
    <TooltipProvider delayDuration={300}>
      <div className="app-shell">
        <a href="#sahaaya-main" className="skip-link">
          Skip to main controls
        </a>

        <header className="app-header">
          <div className="app-header-top">
            <button type="button" className="brand-btn" onClick={onGoHome}>
              <img
                src={publicAsset('assets/brand/sahaaya-mark-provisional.svg')}
                alt=""
                className="brand-mark"
                aria-hidden="true"
              />
              <span className="brand-title">{copy.brandName}</span>
              <span className="sr-only">{copy.nav.home}</span>
            </button>

            {contactIndicator}
          </div>

          <div className="header-tools" role="region" aria-label="Language and setup">
            <div className="segmented-lang" role="group" aria-label="Language">
              {LANGS.map((code) => (
                <button
                  key={code}
                  type="button"
                  className="lang-option"
                  aria-pressed={language === code}
                  onClick={() => onLanguageChange(code)}
                >
                  {LANG_LABELS[code]}
                </button>
              ))}
            </div>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="tool-btn"
                  aria-pressed={voiceReadoutEnabled}
                  onClick={onToggleVoiceReadout}
                  aria-label={voiceLabel}
                >
                  {voiceReadoutEnabled ? (
                    <VolumeX size={18} aria-hidden="true" />
                  ) : (
                    <Volume2 size={18} aria-hidden="true" />
                  )}
                </button>
              </TooltipTrigger>
              <TooltipContent>{voiceLabel}</TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <button
                  type="button"
                  className="tool-btn"
                  onClick={onOpenSetup}
                  aria-label={copy.nav.setup}
                >
                  <SlidersHorizontal size={18} aria-hidden="true" />
                </button>
              </TooltipTrigger>
              <TooltipContent>{copy.nav.setup}</TooltipContent>
            </Tooltip>
          </div>
        </header>

        {statusCapsule}

        <main id="sahaaya-main" className="main-content" tabIndex={-1}>
          {children}
        </main>

        {bottomActions}
        {overlay}
      </div>
    </TooltipProvider>
  );
}
