import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { applyLanguageSEO, normalizeLang } from './i18n';
import { DEFAULT_SITE_SETTINGS, INITIAL_MENU_ITEMS } from './data/restaurantData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReservationsPage } from './pages/ReservationsPage';
import { ContactPage } from './pages/ContactPage';
import type { RoutePage } from './types';

function readInitialFavs(): string[] {
  try {
    const raw = localStorage.getItem('almasal_favorites');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const { i18n } = useTranslation();
  const [currentPage, setCurrentPage] = useState<RoutePage>('home');
  const [favorites, setFavorites] = useState<string[]>(readInitialFavs);
  const settings = DEFAULT_SITE_SETTINGS;
  const menuItems = INITIAL_MENU_ITEMS;

  useEffect(() => {
    applyLanguageSEO(normalizeLang(i18n.language));
  }, [i18n.language]);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('almasal_favorites', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f1ede6] text-[#292925]">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        settings={settings}
      />

      <main className={`flex-1 ${currentPage !== 'home' ? 'pt-[96px] sm:pt-[104px]' : ''}`}>
        {currentPage === 'home' && (
          <HomePage
            menuItems={menuItems}
            settings={settings}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'menu' && (
          <MenuPage
            menuItems={menuItems}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onNavigate={setCurrentPage}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={setCurrentPage} />}
        {currentPage === 'gallery' && <GalleryPage settings={settings} />}
        {currentPage === 'reservations' && <ReservationsPage settings={settings} />}
        {currentPage === 'contact' && <ContactPage settings={settings} />}
      </main>

      <Footer settings={settings} onNavigate={setCurrentPage} />
    </div>
  );
}
