import React, { useMemo, useState } from 'react';
import { CalendarCheck, Heart, Search } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { formatCurrency, normalizeLang } from '../i18n';
import type { MenuCategory, MenuItem, RoutePage } from '../types';

interface MenuPageProps {
  menuItems: MenuItem[];
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onNavigate: (page: RoutePage) => void;
}

const MENU_BANNER = '/src/assets/images/dish_bacalhau_natas_1797864257830.jpg';

const CATEGORIES: ('all' | MenuCategory)[] = [
  'all',
  'starters',
  'fish',
  'meat',
  'vegetarian',
  'desserts',
  'drinks',
];

export const MenuPage: React.FC<MenuPageProps> = ({
  menuItems,
  favorites,
  onToggleFavorite,
  onNavigate,
}) => {
  const { t, i18n } = useTranslation(['menu', 'common']);
  const lang = normalizeLang(i18n.language);

  const [category, setCategory] = useState<'all' | MenuCategory>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menuItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const haystack = [
        item.name[lang],
        item.description[lang],
        item.name.pt,
        item.description.pt,
        item.name.en,
        item.name['zh-CN'],
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [menuItems, category, query, lang]);

  return (
    <div className="bg-[#f1ede6]">
      <section className="relative bg-[#1c1c17] overflow-hidden border-b border-[#292925]/15">
        <img
          src={MENU_BANNER}
          alt={t('menu:title')}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1c1c17]/90 via-[#1c1c17]/70 to-[#1c1c17]/40"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#d9b399] mb-2">
              {t('common:brand')} · {t('common:locationShort')}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#f7f4ee]">{t('menu:title')}</h1>
            <p className="text-sm text-[#e6e0d6]/90 mt-3 max-w-2xl leading-relaxed">
              {t('menu:subtitle')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onNavigate('reservations');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#a96f4d] text-[#f7f4ee] text-sm font-medium hover:bg-[#b98666] transition-colors self-start md:self-auto whitespace-nowrap cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t('common:actions.reserveTable')}</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#292925]/15 mb-10">
          <div className="flex flex-wrap items-center gap-1.5" role="tablist">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer border ${
                    active
                      ? 'bg-[#4c5343] text-[#f7f4ee] border-[#4c5343]'
                      : 'bg-[#f7f4ee] text-[#6b6860] border-[#292925]/15 hover:text-[#292925] hover:border-[#a96f4d]'
                  }`}
                >
                  {t(`menu:categories.${cat}`)}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#6b6860] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('common:actions.search')}
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#f7f4ee] border border-[#292925]/15 text-[#292925] placeholder:text-[#6b6860] focus:outline-none focus:border-[#4c5343]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#6b6860]">{t('common:status.empty')}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {filtered.map((item) => {
              const isFav = favorites.includes(item.id);
              const displayName = item.name[lang] || item.name.pt;
              const displayDesc = item.description[lang] || item.description.pt;

              return (
                <article
                  key={item.id}
                  className="flex gap-4 pb-6 border-b border-[#292925]/15 items-start"
                >
                  {item.imageUrl && (
                    <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 overflow-hidden bg-[#e6e0d6]">
                      <img
                        src={item.imageUrl}
                        alt={displayName}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl leading-snug text-[#292925]">
                          {displayName}
                        </h2>
                        <p className="text-[11px] uppercase tracking-[0.08em] text-[#6b6860] mt-0.5">
                          {t(`menu:categories.${item.category}`)}
                          {item.featured ? ` · ${t('menu:badges.featured')}` : ''}
                          {item.vegetarian ? ` · ${t('menu:badges.vegetarian')}` : ''}
                        </p>
                      </div>
                      <span className="text-[15px] font-semibold text-[#292925] tabular-nums shrink-0">
                        {formatCurrency(item.priceEur, lang)}
                      </span>
                    </div>

                    <p className="text-sm text-[#6b6860] leading-relaxed mt-2">{displayDesc}</p>

                    <div className="mt-3">
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-[#6b6860] hover:text-[#a96f4d] transition-colors cursor-pointer"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-[#a96f4d] text-[#a96f4d]' : ''}`} />
                        <span>{isFav ? t('common:nav.saved') : t('common:actions.save')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
