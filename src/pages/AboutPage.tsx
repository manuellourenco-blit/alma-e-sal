import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { HERO_IMAGE } from '../data/restaurantData';
import type { RoutePage } from '../types';

const VALUES_IMAGE = '/src/assets/images/dish_pato_forno_1797864258721.jpg';

export const AboutPage: React.FC<{ onNavigate: (page: RoutePage) => void }> = ({ onNavigate }) => {
  const { t } = useTranslation(['pages', 'common']);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#f1ede6]">
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[540px] bg-[#e6e0d6] border-b border-[#292925]/15">
        <div className="flex items-center justify-center px-6 sm:px-12 lg:px-20 py-14 lg:py-20">
          <div className="max-w-xl space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d]">
              {t('pages:about.kicker')}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#292925] leading-tight">
              {t('pages:about.title')}
            </h1>
            <p className="text-lg text-[#292925] leading-relaxed">{t('pages:about.lead')}</p>
            <p className="text-[15px] text-[#6b6860] leading-relaxed">{t('pages:about.p1')}</p>
            <p className="text-[15px] text-[#6b6860] leading-relaxed">{t('pages:about.p2')}</p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  onNavigate('reservations');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-6 py-3 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors cursor-pointer"
              >
                {t('common:actions.reserveTable')}
              </button>
            </div>
          </div>
        </div>
        <div className="group relative overflow-hidden bg-[#d8d0c3] min-h-[340px] lg:min-h-full">
          <img
            src={HERO_IMAGE}
            alt="Alma & Sal — São Pedro de Sintra"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-[#e6e0d6]">
              <img
                src={VALUES_IMAGE}
                alt="Pato no forno — Alma & Sal"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl text-[#292925] mb-10">
              {t('pages:about.valuesTitle')}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-2.5">
                  <p className="text-xs font-medium text-[#a96f4d] tabular-nums">0{i}.</p>
                  <h3 className="font-display text-2xl text-[#292925]">
                    {t(`pages:about.v${i}Title`)}
                  </h3>
                  <p className="text-sm text-[#6b6860] leading-relaxed">
                    {t(`pages:about.v${i}Desc`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7f4ee] border-t border-[#292925]/15 py-16 lg:py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl text-[#292925] mb-6">
            {t('pages:faq.title')}
          </h2>
          <div className="divide-y divide-[#292925]/15 border-y border-[#292925]/15">
            {[1, 2, 3, 4].map((i) => {
              const expanded = openFaq === i - 1;
              return (
                <div key={i}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? null : i - 1)}
                    aria-expanded={expanded}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-[15px] font-medium text-[#292925]">
                      {t(`pages:faq.q${i}`)}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#a96f4d] shrink-0 transition-transform ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="pb-5 text-sm text-[#6b6860] leading-relaxed pr-8">
                      {t(`pages:faq.a${i}`)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
