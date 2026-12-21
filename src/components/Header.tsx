import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from './BrandLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import type { RoutePage, SiteSettings, SupportedLang } from '../types';

interface HeaderProps {
  currentPage: RoutePage;
  onNavigate: (page: RoutePage) => void;
  settings: SiteSettings;
  onLanguageChange?: (lang: SupportedLang) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  settings,
  onLanguageChange,
}) => {
  const { t } = useTranslation('common');
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isTransparent = currentPage === 'home' && !scrolled;

  const navLinks: { page: RoutePage; label: string }[] = [
    { page: 'home', label: t('nav.home') },
    { page: 'menu', label: t('nav.menu') },
    { page: 'about', label: t('nav.about') },
    { page: 'gallery', label: t('nav.gallery') },
    { page: 'reservations', label: t('nav.reservations') },
    { page: 'contact', label: t('nav.contact') },
  ];

  const handleNav = (page: RoutePage) => {
    onNavigate(page);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[96px] sm:h-[104px] flex items-center transition-colors duration-300 ${
          isTransparent
            ? 'bg-transparent border-b border-transparent'
            : 'bg-[#f7f4ee]/95 backdrop-blur-md border-b border-[#292925]/12'
        }`}
      >
        <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-10 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleNav('home')}
            aria-label={settings.brandName}
            className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a96f4d] rounded-full cursor-pointer shrink-0"
          >
            <BrandLogo
              brandName={settings.brandName}
              logoUrl={settings.logoUrl}
              size="sm"
            />
          </button>

          <div className="flex items-center gap-5 sm:gap-7 shrink-0">
            <LanguageSwitcher
              enabledLanguages={settings.enabledLanguages}
              onSelect={onLanguageChange}
              tone={isTransparent ? 'dark' : 'light'}
            />

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Menu"
              aria-expanded={menuOpen}
              className={`w-9 h-9 inline-flex items-center justify-center transition-colors duration-200 cursor-pointer shrink-0 ${
                isTransparent
                  ? 'text-[#f7f4ee] hover:text-[#d9b399]'
                  : 'text-[#292925] hover:text-[#a96f4d]'
              }`}
            >
              <span className="flex flex-col gap-[6px] w-6" aria-hidden="true">
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-full bg-current" />
                <span className="block h-[1.5px] w-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1c1c17]/60 backdrop-blur-[2px]"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-sm bg-[#f7f4ee] h-full flex flex-col border-l border-[#292925]/15 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between h-[96px] sm:h-[104px] px-6 border-b border-[#292925]/12 shrink-0">
              <BrandLogo brandName={settings.brandName} logoUrl={settings.logoUrl} size="sm" />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t('actions.close')}
                className="w-9 h-9 inline-flex items-center justify-center text-[#6b6860] hover:text-[#292925] transition-colors duration-200 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8">
              <nav className="flex flex-col" aria-label="Menu principal">
                {navLinks.map((link) => {
                  const active = currentPage === link.page;
                  return (
                    <button
                      key={link.page}
                      type="button"
                      onClick={() => handleNav(link.page)}
                      className={`py-3.5 px-3 text-left font-display text-2xl border-b border-[#292925]/10 transition-colors duration-200 cursor-pointer ${
                        active
                          ? 'text-[#a96f4d] bg-[#ece7dd]/60'
                          : 'text-[#292925] hover:text-[#4c5343] hover:bg-[#ece7dd]/50'
                      }`}
                    >
                      {link.label}
                    </button>
                  );
                })}
              </nav>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => handleNav('reservations')}
                  className="w-full py-3.5 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors cursor-pointer"
                >
                  {t('actions.reserveTable')}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
