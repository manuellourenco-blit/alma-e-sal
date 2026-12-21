import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Instagram, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { GALLERY_PHOTOS } from '../data/restaurantData';
import { normalizeLang } from '../i18n';
import type { SiteSettings } from '../types';

export const GalleryPage: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const lang = normalizeLang(i18n.language);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') setSelectedIndex((i) => ((i ?? 0) + 1) % GALLERY_PHOTOS.length);
      if (e.key === 'ArrowLeft')
        setSelectedIndex((i) => ((i ?? 0) - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedIndex]);

  const activePhoto = selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  return (
    <div className="bg-[#f1ede6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#a96f4d] mb-2">
              {t('pages:gallery.kicker')}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#292925]">
              {t('pages:gallery.title')}
            </h1>
            <p className="text-sm text-[#6b6860] mt-3 max-w-2xl leading-relaxed">
              {t('pages:gallery.subtitle')}
            </p>
          </div>

          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4c5343] text-[#f7f4ee] text-sm font-medium hover:bg-[#343b2d] transition-colors self-start md:self-auto whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            <span>{t('pages:gallery.openInstagram')}</span>
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_PHOTOS.map((photo, index) => (
            <figure key={photo.id} className="group">
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="w-full aspect-[4/3] overflow-hidden bg-[#e6e0d6] block cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.caption[lang] || photo.caption.pt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                />
              </button>
              <figcaption className="text-xs text-[#6b6860] mt-2.5 leading-relaxed">
                {photo.caption[lang] || photo.caption.pt}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 p-6 sm:p-8 bg-[#f7f4ee] border border-[#292925]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#6b6860] max-w-xl leading-relaxed">
            {t('pages:gallery.videoNote')}
          </p>
          <a
            href={settings.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#4c5343] border-b border-[#4c5343] hover:text-[#a96f4d] hover:border-[#a96f4d] transition-colors pb-0.5 whitespace-nowrap self-start sm:self-auto"
          >
            @restaurantealmasal
          </a>
        </div>
      </div>

      {activePhoto && (
        <div className="fixed inset-0 z-50 bg-[#1c1c17]/95 flex items-center justify-center p-4">
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            aria-label={t('common:actions.close')}
            className="absolute top-4 right-4 p-2 text-[#e6e0d6] hover:text-[#f7f4ee] cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={() =>
              setSelectedIndex((i) => ((i ?? 0) - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length)
            }
            aria-label="Previous"
            className="absolute left-3 sm:left-6 p-2 text-[#e6e0d6] hover:text-[#f7f4ee] cursor-pointer"
          >
            <ChevronLeft className="w-7 h-7" />
          </button>

          <div className="max-w-4xl w-full text-center">
            <img
              src={activePhoto.src}
              alt={activePhoto.caption[lang] || activePhoto.caption.pt}
              className="max-h-[78vh] w-auto mx-auto object-contain"
            />
            <p className="text-sm text-[#f1ede6]/90 mt-4">
              {activePhoto.caption[lang] || activePhoto.caption.pt}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setSelectedIndex((i) => ((i ?? 0) + 1) % GALLERY_PHOTOS.length)}
            aria-label="Next"
            className="absolute right-3 sm:right-6 p-2 text-[#e6e0d6] hover:text-[#f7f4ee] cursor-pointer"
          >
            <ChevronRight className="w-7 h-7" />
          </button>
        </div>
      )}
    </div>
  );
};
