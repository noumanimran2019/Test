import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { PixelDock } from './components/PixelDock';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import {
  parseRoute,
  serializeRoute,
  type AppPage,
} from './utils/portfolioLogic';
import { playRetroBlip } from './utils/retroSound';

export default function App() {
  const [route, setRoute] = useState<AppPage>(() =>
    parseRoute(typeof window !== 'undefined' ? window.location.hash : '')
  );
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Listen to browser hashchange / back-forward navigation
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRoute(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (nextRoute: AppPage) => {
    playRetroBlip(soundEnabled, 'click');
    const nextHash = serializeRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      playRetroBlip(true, 'chime');
    }
  };

  const isHomeRoute = route.page === 'home' || route.page === 'playground';

  return (
    <div
      className={`relative min-h-screen flex flex-col pixel-grid-bg text-[#141816] dark:text-[#F1F4F2] transition-colors duration-150 ${
        isHomeRoute ? 'lg:h-dvh lg:overflow-hidden' : ''
      }`}
    >
      <Header currentRoute={route} onNavigate={navigate} />

      <main className="flex-1 min-h-0 flex flex-col">
        <div key={serializeRoute(route)} className="flex-1 min-h-0 flex flex-col">
          {isHomeRoute && <HomePage onNavigate={navigate} />}
          {route.page === 'projects' && <ProjectsPage onNavigate={navigate} />}
          {route.page === 'case-study' && (
            <CaseStudyPage slug={route.slug} onNavigate={navigate} />
          )}
          {route.page === 'about' && <AboutPage onNavigate={navigate} />}
          {route.page === 'experience' && <ExperiencePage onNavigate={navigate} />}
          {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        </div>
      </main>

      <PixelDock
        theme={theme}
        onToggleTheme={setTheme}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />
    </div>
  );
}
