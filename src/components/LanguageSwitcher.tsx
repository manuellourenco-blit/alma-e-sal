import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { LANGUAGE_OPTIONS, normalizeLang, applyLanguageSEO } from '../i18n';
import type { SupportedLang } from '../types';

interface LanguageSwitcherProps {
  enabledLanguages?: SupportedLang[];
  onSelect?: (lang: SupportedLang) => void;
  variant?: 'dropdown' | 'list';
  tone?: 'light' | 'dark';
}

function getCircleBadge(code: SupportedLang): string {
  switch (code) {
    case 'pt':
      return 'PT';
    case 'en':
      return 'EN';
    case 'es':
      return 'ES';
    case 'fr':
      return 'FR';
    case 'zh-CN':
      return '中';
  }
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  enabledLanguages = ['pt', 'en', 'es', 'fr', 'zh-CN'],
  onSelect,
  variant = 'dropdown',
  tone = 'light',
}) => {
  const { i18n, t } = useTranslation('common');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const activeLang = normalizeLang(i18n.language);
  const options = LANGUAGE_OPTIONS.filter((opt) => enabledLanguages.includes(opt.code));
  const current = options.find((o) => o.code === activeLang) ?? options[0] ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const handleChange = (code: SupportedLang) => {
    i18n.changeLanguage(code);
    try {
      localStorage.setItem('almasal_lang', code);
    } catch {
      // ignore storage quota issues
    }
    applyLanguageSEO(code);
    onSelect?.(code);
    setOpen(false);
  };

  if (variant === 'list') {
    return (
      <div className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#6b6860] mb-2">
          {t('language.label')}
        </p>
        <div className="grid grid-cols-1 gap-1.5">
          {options.map((opt) => {
            const isActive = opt.code === activeLang;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => handleChange(opt.code)}
                className={`flex items-center justify-between px-3 py-2.5 text-sm transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#e6e0d6] text-[#292925] font-medium'
                    : 'bg-transparent text-[#292925] hover:bg-[#e6e0d6]/60'
                }`}
              >
                <span className="inline-flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full border border-[#292925]/35 inline-flex items-center justify-center text-[10px] font-medium text-[#292925]">
                    {getCircleBadge(opt.code)}
                  </span>
                  <span>{opt.nativeName}</span>
                </span>
                {isActive && <Check className="w-4 h-4 shrink-0 text-[#4c5343]" />}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const isDark = tone === 'dark';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t('language.label')}
        aria-expanded={open}
        className={`inline-flex items-center gap-2.5 px-1 py-1 text-sm font-normal transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
          isDark
            ? 'text-[#f7f4ee] hover:text-[#d9b399]'
            : 'text-[#292925] hover:text-[#a96f4d]'
        }`}
      >
        <span
          className={`w-7 h-7 rounded-full border inline-flex items-center justify-center text-[10px] font-medium tracking-wide transition-colors duration-200 ${
            isDark
              ? 'border-[#f7f4ee]/70 text-[#f7f4ee]'
              : 'border-[#292925]/45 text-[#292925]'
          }`}
        >
          {getCircleBadge(current.code)}
        </span>
        <span className="hidden sm:inline">{current.nativeName}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 transition-colors duration-200 ${
            isDark ? 'text-[#f7f4ee]/85' : 'text-[#6b6860]'
          }`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full mt-3 w-52 bg-[#f7f4ee] border border-[#292925]/12 shadow-[0_18px_48px_rgba(28,28,23,0.28)] py-2 z-50"
        >
          {options.map((opt) => {
            const isActive = opt.code === activeLang;
            return (
              <button
                key={opt.code}
                type="button"
                role="menuitem"
                onClick={() => handleChange(opt.code)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 text-[15px] text-left transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-[#ece7dd] text-[#292925]'
                    : 'text-[#292925] hover:bg-[#f1ede6]'
                }`}
              >
                <span className="w-7 h-7 rounded-full border border-[#292925]/40 inline-flex items-center justify-center text-[10px] font-medium text-[#292925] shrink-0">
                  {getCircleBadge(opt.code)}
                </span>
                <span>{opt.nativeName}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
