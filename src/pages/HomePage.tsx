import React from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Heart, Instagram, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { formatCurrency, normalizeLang } from '../i18n';
import type { MenuItem, RoutePage, SiteSettings } from '../types';

interface HomePageProps {
  menuItems: MenuItem[];
  settings: SiteSettings;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (page: RoutePage) => void;
}

const HERO_NIGHT_TABLE = '/src/assets/images/hero_table_night_1797867232687.jpg';
const STORY_IMAGE = '/src/assets/images/dish_pato_forno_1797864258721.jpg';
const REVIEWS_IMAGE = '/src/assets/images/dish_crumble_sobremesa_1797864259269.jpg';
const VISIT_IMAGE = '/src/assets/images/dish_camarao_alho_1797864258073.jpg';

export const HomePage: React.FC<HomePageProps> = ({
  menuItems,
  settings,
  favorites,
  onToggleFavorite,
  onNavigate,
}) => {
  const { t, i18n } = useTranslation(['home', 'common', 'menu']);
  const lang = normalizeLang(i18n.language);

  const featured = menuItems.filter((item) => item.featured && item.available).slice(0, 4);
  const go = (p: RoutePage) => {
    onNavigate(p);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-[#f1ede6] text-[#292925]">
      {/* Full-bleed Dark Intimate Hero */}
      <section className="relative bg-[#1c1c17] min-h-[100svh] max-h-[960px] flex items-end overflow-hidden">
        <img
          src={HERO_NIGHT_TABLE}
          alt="Alma & Sal — Mesa posta à luz quente em São Pedro de Sintra"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Gentle editorial scrims preserving lamp glow, 3 glasses, and plates while ensuring high-contrast white serif copy */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1c1c17]/88 via-[#1c1c17]/42 to-[#1c1c17]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1c1c17]/85 via-transparent to-[#1c1c17]/45"
        />

        {/* Discrete vertical editorial caption on the right edge */}
        <div
          aria-hidden="true"
          className="hidden md:flex items-center absolute right-6 lg:right-9 top-1/2 -translate-y-1/2 z-10 pointer-events-none"
        >
          <span
            className="text-[10px] lg:text-[11px] uppercase tracking-[0.28em] text-[#f7f4ee]/72 font-medium whitespace-nowrap"
            style={{ writingMode: 'vertical-rl' }}
          >
            {t('home:hero.verticalLabel')}
          </span>
        </div>

        {/* Main Hero Typography */}
        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-16 sm:pb-24 pt-36">
          <div className="max-w-2xl lg:max-w-[680px]">
            <p className="inline-flex items-center gap-4 text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase text-[#f1ede6]/90 mb-7">
              <span className="inline-block w-8 h-[1px] bg-[#f1ede6]/70" aria-hidden="true" />
              <span>{t('home:hero.eyebrow')}</span>
            </p>

            <h1 className="font-display text-[clamp(2.75rem,6vw,5.15rem)] leading-[1.03] text-[#ffffff] font-semibold tracking-[-0.025em] mb-7">
              {t('home:hero.title')}
            </h1>

            <p className="text-[15px] sm:text-[18px] text-[#f1ede6]/88 leading-[1.6] max-w-[520px] font-light mb-10">
              {t('home:hero.subtitle')}
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
              <button
                type="button"
                onClick={() => go('reservations')}
                className="group inline-flex items-center gap-3 rounded-none bg-[#f1ede6] px-7 py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#292925] transition-colors duration-200 hover:bg-[#ffffff] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('home:hero.ctaPrimary')}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
              </button>

              <a
                href="#ementa-destaques"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('ementa-destaques')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                }}
                className="group relative inline-flex items-center gap-2.5 py-2 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#f1ede6]/92 hover:text-[#ffffff] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-current after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-out"
              >
                <span>{t('home:hero.ctaSecondary')}</span>
                <ArrowDown className="w-3.5 h-3.5 shrink-0" strokeWidth={1.6} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Facts Strip */}
      <section className="bg-[#f1ede6] border-b border-[#292925]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#6b6860]">
              {t('home:facts.ratingLabel')}
            </p>
            <p className="font-display text-2xl sm:text-[28px] text-[#292925] tabular-nums mt-1">
              {t('home:facts.ratingValue')}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#6b6860]">
              {t('home:facts.priceLabel')}
            </p>
            <p className="font-display text-2xl sm:text-[28px] text-[#292925] tabular-nums mt-1">
              {t('home:facts.priceValue')}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#6b6860]">
              {t('home:facts.addressLabel')}
            </p>
            <p className="text-sm sm:text-[15px] font-medium text-[#292925] mt-2">
              {t('home:facts.addressValue')}
            </p>
          </div>
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[#6b6860]">
              {t('home:facts.hoursLabel')}
            </p>
            <p className="text-sm sm:text-[15px] font-medium text-[#292925] mt-2 tabular-nums">
              {t('home:facts.hoursValue')}
            </p>
          </div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section
        id="ementa-destaques"
        className="bg-[#f7f4ee] border-b border-[#292925]/15 py-16 lg:py-24 scroll-mt-[96px] sm:scroll-mt-[104px]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
                {t('home:featured.kicker')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#292925] leading-tight">
                {t('home:featured.title')}
              </h2>
              <p className="text-sm sm:text-[15px] text-[#6b6860] mt-2 max-w-xl">
                {t('home:featured.subtitle')}
              </p>
            </div>
            <button
              type="button"
              onClick={() => go('menu')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4c5343] border-b border-[#4c5343] pb-0.5 hover:text-[#343b2d] hover:border-[#a96f4d] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
            >
              <span>{t('home:featured.viewAll')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
            {featured.map((item) => {
              const isFav = favorites.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group flex flex-col border border-[#292925]/15 bg-[#f1ede6] transition-colors hover:border-[#a96f4d]/60"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#e6e0d6]">
                    {item.imageUrl ? (
                      <img
                        src={item.imageUrl}
                        alt={item.name[lang] || item.name.pt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#e6e0d6] px-4 text-center">
                        <span className="font-display text-xl text-[#4c5343]">
                          {item.name[lang] || item.name.pt}
                        </span>
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={isFav ? t('menu:favoriteRemoved') : t('menu:favoriteAdded')}
                      className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-[#f7f4ee]/92 text-[#292925] hover:text-[#a96f4d] transition-colors cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-[#a96f4d] text-[#a96f4d]' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-[0.1em] text-[#6b6860] mb-1">
                      {t(`menu:categories.${item.category}`)}
                    </p>
                    <h3 className="font-display text-[22px] leading-snug text-[#292925] mb-2">
                      {item.name[lang] || item.name.pt}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#6b6860] leading-relaxed flex-1 mb-5">
                      {item.description[lang] || item.description.pt}
                    </p>
                    <div className="flex items-center justify-between pt-3 border-t border-[#292925]/12">
                      <span className="text-sm font-semibold text-[#292925] tabular-nums">
                        {formatCurrency(item.priceEur, lang)}
                      </span>
                      <button
                        type="button"
                        onClick={() => go('menu')}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#4c5343] hover:text-[#a96f4d] transition-colors cursor-pointer"
                      >
                        <span>{t('common:actions.viewMenu')}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-bleed 50/50 Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] bg-[#e6e0d6] border-b border-[#292925]/15">
        <div className="flex items-center justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24">
          <div className="max-w-lg space-y-5">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d]">
              {t('home:story.kicker')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#292925] leading-[1.1]">
              {t('home:story.title')}
            </h2>
            <p className="text-[15px] text-[#6b6860] leading-relaxed">{t('home:story.body')}</p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => go('about')}
                className="px-6 py-3 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors cursor-pointer"
              >
                {t('home:story.cta')}
              </button>
              <button
                type="button"
                onClick={() => go('menu')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#292925] border-b border-[#292925]/40 hover:border-[#a96f4d] hover:text-[#a96f4d] pb-0.5 transition-colors cursor-pointer"
              >
                <span>{t('common:actions.viewMenu')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        <div className="group relative overflow-hidden bg-[#d8d0c3] min-h-[340px] lg:min-h-full">
          <img
            src={STORY_IMAGE}
            alt="Pato no forno com arroz do mesmo — Alma & Sal"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </div>
      </section>

      {/* Full-bleed 50/50 Reviews + Dessert Split */}
      <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px] bg-[#f1ede6] border-b border-[#292925]/15">
        <div className="group relative overflow-hidden bg-[#e6e0d6] min-h-[340px] lg:min-h-full order-2 lg:order-1">
          <img
            src={REVIEWS_IMAGE}
            alt="Crumble quente de fruta com gelado — Alma & Sal"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex items-center justify-center px-6 sm:px-12 lg:px-20 py-16 lg:py-24 order-1 lg:order-2">
          <div className="max-w-lg w-full">
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
              {t('home:reviews.kicker')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#292925] mb-2 leading-tight">
              {t('home:reviews.title')}
            </h2>
            <p className="text-xs text-[#6b6860] mb-7">{t('home:reviews.source')}</p>

            <div className="divide-y divide-[#292925]/15 border-y border-[#292925]/15">
              {[1, 2, 3].map((idx) => (
                <blockquote key={idx} className="py-5">
                  <p className="text-[15px] text-[#292925] leading-relaxed mb-2">
                    “{t(`home:reviews.item${idx}Quote`)}”
                  </p>
                  <footer className="text-xs text-[#6b6860]">
                    {t(`home:reviews.item${idx}Author`)} · {t(`home:reviews.item${idx}Detail`)}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Instagram / Gallery Mosaic */}
      <section className="bg-[#f7f4ee] border-b border-[#292925]/15 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
                {t('home:instagram.kicker')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#292925]">
                {t('home:instagram.title')}
              </h2>
              <p className="text-sm text-[#6b6860] mt-1.5 max-w-xl">
                {t('home:instagram.subtitle')}
              </p>
            </div>
            <a
              href={settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f1ede6] border border-[#292925]/15 text-sm font-medium text-[#292925] hover:border-[#a96f4d] transition-colors self-start md:self-auto whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#a96f4d]" />
              <span>{t('home:instagram.follow')}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => go('gallery')}
                className="group aspect-square overflow-hidden bg-[#e6e0d6] cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.caption[lang] || photo.caption.pt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Dark Visit & Reservation Split Band */}
      <section className="bg-[#23261e] text-[#f1ede6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d]">
                {t('home:locationCta.kicker')}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] text-[#f7f4ee] leading-tight">
                {t('home:locationCta.title')}
              </h2>
              <p className="text-[15px] text-[#d5cfc3] leading-relaxed max-w-lg">
                {t('home:locationCta.subtitle')}
              </p>
              <p className="text-sm text-[#b9b4a8] tabular-nums">
                {settings.address} · {settings.phone}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => go('reservations')}
                  className="px-7 py-3.5 bg-[#a96f4d] text-[#f7f4ee] text-sm font-medium hover:bg-[#b98666] transition-colors cursor-pointer"
                >
                  {t('home:locationCta.cta')}
                </button>
                <a
                  href={`https://wa.me/${settings.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#f1ede6]/30 text-[#f1ede6] text-sm font-medium hover:border-[#a96f4d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#a96f4d]" />
                  <span>{t('common:actions.whatsapp')}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="group relative aspect-[4/3] overflow-hidden bg-[#1c1c17]">
                <img
                  src={VISIT_IMAGE}
                  alt="Camarão ao alho e malagueta — Alma & Sal"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
