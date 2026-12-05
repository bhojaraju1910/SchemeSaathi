import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { CheckIcon, ChevronDownIcon, GlobeIcon } from './Icons';

const LANGUAGES = [
  { code: 'en', short: 'EN', native: 'English', englishName: 'Default UI', full: 'English' },
  { code: 'kn', short: 'ಕ', native: 'ಕನ್ನಡ', englishName: 'Kannada', full: 'ಕನ್ನಡ (Kannada)' },
  { code: 'hi', short: 'हि', native: 'हिन्दी', englishName: 'Hindi', full: 'हिन्दी (Hindi)' },
  { code: 'te', short: 'తె', native: 'తెలుగు', englishName: 'Telugu', full: 'తెలుగు (Telugu)' },
] as const;

type SupportedLang = (typeof LANGUAGES)[number]['code'];

interface LanguageSelectorProps {
  className?: string;
  variant?: 'dropdown' | 'grid';
  onSelect?: () => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  className = '',
  variant = 'dropdown',
  onSelect,
}) => {
  const { t, i18n } = useTranslation();
  const { setLanguage } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const currentLang = (['en', 'kn', 'hi', 'te'].includes(i18n.language)
    ? i18n.language
    : 'en') as SupportedLang;

  const activeLanguage = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  useEffect(() => {
    if (!open || variant !== 'dropdown') return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  const handleChoose = (code: SupportedLang) => {
    setLanguage(code);
    setOpen(false);
    onSelect?.();
  };

  if (variant === 'grid') {
    return (
      <div
        role="group"
        aria-label={t('languageSelector.menuHeading', 'Choose display language')}
        className={`grid grid-cols-2 gap-2 ${className}`}
      >
        {LANGUAGES.map((lang) => {
          const active = currentLang === lang.code;
          return (
            <button
              key={lang.code}
              type="button"
              onClick={() => handleChoose(lang.code)}
              aria-label={lang.full}
              aria-pressed={active}
              className={`min-h-[50px] flex items-center gap-2.5 px-3 py-2 rounded-[12px] border text-left transition-colors duration-150 cursor-pointer ${
                active
                  ? 'bg-[var(--navy)] text-[var(--cream)] border-[var(--navy)]'
                  : 'bg-[var(--cream)] text-[var(--navy)] border-[var(--line)] hover:border-[var(--navy)]'
              }`}
            >
              <span
                aria-hidden="true"
                className={`w-7 h-7 rounded-[8px] inline-flex items-center justify-center text-xs font-bold shrink-0 ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--navy)]'
                    : 'bg-[var(--paper)] border border-[var(--line)] text-[var(--navy)]'
                }`}
              >
                {lang.short}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold leading-tight truncate">{lang.native}</span>
                <span
                  className={`block text-[11px] leading-tight mt-0.5 truncate ${
                    active ? 'text-[var(--muted-dark)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {lang.englishName}
                </span>
              </span>
              {active && <CheckIcon size={15} className="text-[var(--accent)] shrink-0" />}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={`relative inline-block ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`${t('languageSelector.triggerLabel', 'Select application language')}: ${activeLanguage.full}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={activeLanguage.full}
        className={`min-h-[38px] sm:min-h-[40px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 rounded-full border text-xs font-bold whitespace-nowrap transition-colors duration-150 cursor-pointer ${
          open
            ? 'border-[var(--navy)] bg-[var(--navy)] text-[var(--cream)]'
            : 'border-[var(--line)] bg-[var(--paper)] text-[var(--navy)] hover:border-[var(--navy)]'
        }`}
      >
        <GlobeIcon
          size={15}
          className={open ? 'text-[var(--accent)]' : 'text-[var(--accent-ink)]'}
        />
        <span>{activeLanguage.native}</span>
        <ChevronDownIcon
          size={14}
          className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t('languageSelector.menuHeading', 'Choose display language')}
          className="absolute right-0 top-full mt-2 w-60 max-w-[calc(100vw-24px)] rounded-[16px] border border-[var(--line)] bg-[var(--paper)] p-1.5 shadow-[var(--shadow-float)] z-50"
        >
          <div className="px-3 py-1.5 mb-1 border-b border-[var(--line)] text-[11px] font-semibold text-[var(--muted)]">
            {t('languageSelector.menuHeading', 'Choose display language')}
          </div>

          <div className="space-y-1">
            {LANGUAGES.map((lang) => {
              const active = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={active}
                  aria-label={lang.full}
                  onClick={() => handleChoose(lang.code)}
                  className={`w-full min-h-[46px] flex items-center gap-2.5 px-2.5 py-2 rounded-[12px] text-left transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-[var(--navy)] text-[var(--cream)]'
                      : 'text-[var(--navy)] hover:bg-[var(--cream)]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-8 h-8 rounded-[9px] inline-flex items-center justify-center text-xs font-bold shrink-0 ${
                      active
                        ? 'bg-[var(--accent)] text-[var(--navy)]'
                        : 'bg-[var(--cream)] border border-[var(--line)] text-[var(--navy)]'
                    }`}
                  >
                    {lang.short}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold leading-tight truncate">
                      {lang.native}
                    </span>
                    <span
                      className={`block text-[11px] leading-tight mt-0.5 truncate ${
                        active ? 'text-[var(--muted-dark)]' : 'text-[var(--muted)]'
                      }`}
                    >
                      {lang.englishName}
                    </span>
                  </span>

                  {active && <CheckIcon size={16} className="text-[var(--accent)] shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default LanguageSelector;
