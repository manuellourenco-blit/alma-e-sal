import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import type { SupportedLang } from './types';

import ptCommon from '../locales/pt/common.json';
import ptHome from '../locales/pt/home.json';
import ptMenu from '../locales/pt/menu.json';
import ptPages from '../locales/pt/pages.json';
import ptAdmin from '../locales/pt/admin.json';

import enCommon from '../locales/en/common.json';
import enHome from '../locales/en/home.json';
import enMenu from '../locales/en/menu.json';
import enPages from '../locales/en/pages.json';
import enAdmin from '../locales/en/admin.json';

import esCommon from '../locales/es/common.json';
import esHome from '../locales/es/home.json';
import esMenu from '../locales/es/menu.json';
import esPages from '../locales/es/pages.json';
import esAdmin from '../locales/es/admin.json';

import frCommon from '../locales/fr/common.json';
import frHome from '../locales/fr/home.json';
import frMenu from '../locales/fr/menu.json';
import frPages from '../locales/fr/pages.json';
import frAdmin from '../locales/fr/admin.json';

import zhCommon from '../locales/zh-CN/common.json';
import zhHome from '../locales/zh-CN/home.json';
import zhMenu from '../locales/zh-CN/menu.json';
import zhPages from '../locales/zh-CN/pages.json';
import zhAdmin from '../locales/zh-CN/admin.json';

export const LANGUAGE_OPTIONS: {
  code: SupportedLang;
  nativeName: string;
  shortLabel: string;
  flag: string;
  ogLocale: string;
  urlSlug: string;
  seoTitle: string;
  seoDescription: string;
}[] = [
  {
    code: 'pt',
    nativeName: 'Português',
    shortLabel: 'PT',
    flag: '🇵🇹',
    ogLocale: 'pt_PT',
    urlSlug: 'pt',
    seoTitle: 'Alma & Sal — Cozinha Portuguesa Contemporânea · Sintra',
    seoDescription: 'Sabores portugueses numa cozinha mais contemporânea no Largo 1º de Dezembro, 26, São Pedro de Sintra. Reserve mesa online.',
  },
  {
    code: 'en',
    nativeName: 'English',
    shortLabel: 'EN',
    flag: '🇬🇧',
    ogLocale: 'en_GB',
    urlSlug: 'en',
    seoTitle: 'Alma & Sal — Contemporary Portuguese Kitchen · Sintra',
    seoDescription: 'Portuguese flavors in a contemporary kitchen at Largo 1º de Dezembro, 26, São Pedro de Sintra. Book your table online.',
  },
  {
    code: 'es',
    nativeName: 'Español',
    shortLabel: 'ES',
    flag: '🇪🇸',
    ogLocale: 'es_ES',
    urlSlug: 'es',
    seoTitle: 'Alma & Sal — Cocina Portuguesa Contemporánea · Sintra',
    seoDescription: 'Sabores portugueses en una cocina más contemporánea en Largo 1º de Dezembro, 26, São Pedro de Sintra. Reserva mesa online.',
  },
  {
    code: 'fr',
    nativeName: 'Français',
    shortLabel: 'FR',
    flag: '🇫🇷',
    ogLocale: 'fr_FR',
    urlSlug: 'fr',
    seoTitle: 'Alma & Sal — Cuisine Portugaise Contemporaine · Sintra',
    seoDescription: 'Saveurs portugaises dans une cuisine contemporaine à Largo 1º de Dezembro, 26, São Pedro de Sintra. Réservez en ligne.',
  },
  {
    code: 'zh-CN',
    nativeName: '简体中文',
    shortLabel: '中文',
    flag: '🇨🇳',
    ogLocale: 'zh_CN',
    urlSlug: 'zh-cn',
    seoTitle: 'Alma & Sal — 辛特拉现代葡萄牙风味餐厅',
    seoDescription: '位于辛特拉圣佩德罗 Largo 1º de Dezembro 26 号的现代葡萄牙风味餐厅。支持在线订座与外卖自取。',
  },
];

export const ALL_LANGS: SupportedLang[] = ['pt', 'en', 'es', 'fr', 'zh-CN'];

export function normalizeLang(raw?: string | null): SupportedLang {
  if (!raw) return 'pt';
  const lower = raw.toLowerCase();
  if (lower.startsWith('pt')) return 'pt';
  if (lower.startsWith('en')) return 'en';
  if (lower.startsWith('es')) return 'es';
  if (lower.startsWith('fr')) return 'fr';
  if (lower === 'zh-cn' || lower === 'zh-hans' || lower.startsWith('zh')) return 'zh-CN';
  return 'pt';
}

export function getInitialUrlLang(): SupportedLang | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (queryLang) return normalizeLang(queryLang);
  const seg = window.location.pathname.split('/').filter(Boolean)[0]?.toLowerCase();
  if (seg && ['pt', 'en', 'es', 'fr', 'zh-cn'].includes(seg)) {
    return normalizeLang(seg);
  }
  return null;
}

export function applyLanguageSEO(lang: SupportedLang) {
  if (typeof document === 'undefined') return;
  const meta = LANGUAGE_OPTIONS.find((l) => l.code === lang) ?? LANGUAGE_OPTIONS[0];
  document.documentElement.lang = lang;
  document.title = meta.seoTitle;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', meta.seoDescription);
  setMeta('meta[property="og:title"]', meta.seoTitle);
  setMeta('meta[property="og:description"]', meta.seoDescription);
  setMeta('meta[property="og:locale"]', meta.ogLocale);
  setMeta('meta[name="twitter:title"]', meta.seoTitle);
  setMeta('meta[name="twitter:description"]', meta.seoDescription);

  // Sync canonical and hreflang tags dynamically with active origin
  try {
    const origin = window.location.origin;
    const basePath = window.location.pathname || '/';
    document.querySelectorAll('link[data-seo-lang="true"]').forEach((el) => el.remove());

    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = `${origin}${basePath}?lang=${meta.urlSlug}`;
    canonical.setAttribute('data-seo-lang', 'true');
    document.head.appendChild(canonical);

    LANGUAGE_OPTIONS.forEach((opt) => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = opt.code;
      link.href = `${origin}${basePath}?lang=${opt.urlSlug}`;
      link.setAttribute('data-seo-lang', 'true');
      document.head.appendChild(link);
    });

    const xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    xDefault.href = `${origin}${basePath}?lang=pt`;
    xDefault.setAttribute('data-seo-lang', 'true');
    document.head.appendChild(xDefault);

    const url = new URL(window.location.href);
    url.searchParams.set('lang', meta.urlSlug);
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API issues inside restricted iframes
  }
}

export const resources = {
  pt: { common: ptCommon, home: ptHome, menu: ptMenu, pages: ptPages, admin: ptAdmin },
  en: { common: enCommon, home: enHome, menu: enMenu, pages: enPages, admin: enAdmin },
  es: { common: esCommon, home: esHome, menu: esMenu, pages: esPages, admin: esAdmin },
  fr: { common: frCommon, home: frHome, menu: frMenu, pages: frPages, admin: frAdmin },
  'zh-CN': { common: zhCommon, home: zhHome, menu: zhMenu, pages: zhPages, admin: zhAdmin },
};

const urlLang = getInitialUrlLang();

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    lng: urlLang ?? undefined,
    fallbackLng: 'pt',
    supportedLngs: ['pt', 'en', 'es', 'fr', 'zh-CN'],
    defaultNS: 'common',
    ns: ['common', 'home', 'menu', 'pages', 'admin'],
    interpolation: { escapeValue: false },
    detection: {
      order: ['querystring', 'localStorage', 'navigator'],
      lookupQuerystring: 'lang',
      lookupLocalStorage: 'almasal_lang',
      caches: ['localStorage'],
      convertDetectedLanguage: (lng) => normalizeLang(lng),
    },
  });

export function formatCurrency(amountEur: number, lang: string): string {
  const locale = normalizeLang(lang) === 'zh-CN' ? 'zh-CN' : normalizeLang(lang) === 'en' ? 'en-GB' : normalizeLang(lang) === 'es' ? 'es-ES' : normalizeLang(lang) === 'fr' ? 'fr-FR' : 'pt-PT';
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amountEur);
}

export function formatDateLocalized(dateStr: string, lang: string): string {
  if (!dateStr) return '';
  const d = new Date(`${dateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  const locale = normalizeLang(lang) === 'zh-CN' ? 'zh-CN' : normalizeLang(lang) === 'en' ? 'en-GB' : normalizeLang(lang) === 'es' ? 'es-ES' : normalizeLang(lang) === 'fr' ? 'fr-FR' : 'pt-PT';
  return new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d);
}

export default i18n;
