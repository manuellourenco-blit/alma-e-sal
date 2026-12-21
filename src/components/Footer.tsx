import React, { useState } from 'react';
import { Instagram, Mail, Phone, MapPin, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { BrandLogo } from './BrandLogo';
import type { RoutePage, SiteSettings } from '../types';

interface FooterProps {
  settings: SiteSettings;
  onNavigate: (page: RoutePage) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onNavigate }) => {
  const { t } = useTranslation(['common', 'pages']);
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);
  const year = new Date().getFullYear();

  const go = (p: RoutePage) => {
    onNavigate(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1c1c17] text-[#e9e3d9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-4">
            <BrandLogo brandName={settings.brandName} logoUrl={settings.logoUrl} size="md" />
            <p className="text-sm text-[#b9b4a8] leading-relaxed max-w-xs">
              {t('common:footer.aboutText')}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#f7f4ee] mb-4">
              {t('common:footer.navigation')}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#b9b4a8]">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.home')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('menu')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.menu')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('about')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.about')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('gallery')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.gallery')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('reservations')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.reservations')}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('contact')} className="hover:text-[#f7f4ee] cursor-pointer">
                  {t('common:nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#f7f4ee] mb-4">
              {t('common:hours.title')}
            </h3>
            <dl className="space-y-2.5 text-sm text-[#b9b4a8] tabular-nums">
              <div>
                <dt className="text-[#f1ede6]">{t('common:hours.monWed')}</dt>
                <dd>{t('common:hours.monWedTime')}</dd>
              </div>
              <div>
                <dt className="text-[#f1ede6]">{t('common:hours.thuSat')}</dt>
                <dd>{t('common:hours.thuSatTime')}</dd>
              </div>
              <div>
                <dt className="text-[#f1ede6]">{t('common:hours.sunday')}</dt>
                <dd>{t('common:hours.closed')}</dd>
              </div>
            </dl>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#f7f4ee] mb-4">
              {t('common:footer.contactTitle')}
            </h3>
            <ul className="space-y-3 text-sm text-[#b9b4a8]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#a96f4d]" />
                <span>{settings.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#f7f4ee] tabular-nums"
                >
                  <Phone className="w-4 h-4 shrink-0 text-[#a96f4d]" />
                  <span>{settings.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#f7f4ee] break-all"
                >
                  <Mail className="w-4 h-4 shrink-0 text-[#a96f4d]" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 hover:text-[#f7f4ee]"
                >
                  <Instagram className="w-4 h-4 shrink-0 text-[#a96f4d]" />
                  <span>@restaurantealmasal</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#f1ede6]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#9e998e]">
          <p>{t('common:footer.rights', { year })}</p>
          <div className="flex flex-wrap items-center gap-5">
            <button type="button" onClick={() => setLegalModal('privacy')} className="hover:text-[#f7f4ee] cursor-pointer">
              {t('common:footer.privacy')}
            </button>
            <button type="button" onClick={() => setLegalModal('terms')} className="hover:text-[#f7f4ee] cursor-pointer">
              {t('common:footer.terms')}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1c17]/70 p-4">
          <div className="w-full max-w-lg bg-[#f7f4ee] text-[#292925] border border-[rgba(41,41,37,0.16)] p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 mb-4">
              <h3 className="font-display text-2xl">
                {legalModal === 'privacy'
                  ? t('pages:legal.privacyTitle')
                  : t('pages:legal.termsTitle')}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t('common:actions.close')}
                className="p-1 text-[#6b6860] hover:text-[#292925] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#6b6860] leading-relaxed">
              {legalModal === 'privacy'
                ? t('pages:legal.privacyBody')
                : t('pages:legal.termsBody')}
            </p>
            <button
              type="button"
              onClick={() => setLegalModal(null)}
              className="mt-6 px-5 py-2.5 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] cursor-pointer"
            >
              {t('common:actions.close')}
            </button>
          </div>
        </div>
      )}
    </footer>
  );
};
