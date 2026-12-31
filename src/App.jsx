import { useState, useCallback } from 'react';
import { THEMES, DEFAULT_THEME_KEY } from './data/themes';
import { PROFILE } from './data/profile';
import { useHashRoute } from './hooks/useHashRoute';
import { GradientWaveBackground } from './components/background/GradientWaveBackground';
import { InvertedCursor } from './components/background/InvertedCursor';
import { BorderGlowEffect } from './components/ui/BorderGlowEffect';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ResumeModal } from './components/layout/ResumeModal';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';

const THEME_STORAGE_KEY = 'tm-portfolio-theme';

function getInitialThemeKey() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved && THEMES[saved]) return saved;
  } catch {
    // Ignore storage errors (private mode / restricted context)
  }
  return DEFAULT_THEME_KEY;
}

export default function App() {
  const [themeKey, setThemeKey] = useState(getInitialThemeKey);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { route, activeProjectId, navigateTo } = useHashRoute();
  const theme = THEMES[themeKey];

  const handleSelectTheme = useCallback((nextKey) => {
    setThemeKey(nextKey);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextKey);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleCopyEmail = useCallback(() => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PROFILE.email);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  }, []);

  return (
    <div
      className="min-h-screen text-zinc-100 font-sans selection:text-white relative overflow-x-clip"
      style={{
        '--accent-primary': theme.primary,
        '--accent-secondary': theme.secondary,
        '--accent-glow': theme.glow,
      }}
    >
      {/* Global Background & Inverted Cursor */}
      <GradientWaveBackground theme={theme} />
      <InvertedCursor />
      <BorderGlowEffect />

      {/* Sticky Minimal Navigation Header */}
      <Header
        route={route}
        theme={theme}
        themeKey={themeKey}
        onSelectTheme={handleSelectTheme}
        onNavigate={navigateTo}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Main Content Views */}
      <main className="relative z-10">
        {route === 'home' && (
          <HomePage
            theme={theme}
            onNavigate={navigateTo}
            onOpenResume={() => setResumeOpen(true)}
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
          />
        )}

        {route === 'projects' && (
          <ProjectsPage theme={theme} onNavigate={navigateTo} />
        )}

        {route === 'project' && (
          <ProjectDetailPage
            projectId={activeProjectId}
            theme={theme}
            onNavigate={navigateTo}
          />
        )}

        {route === 'about' && (
          <AboutPage
            theme={theme}
            onOpenResume={() => setResumeOpen(true)}
          />
        )}

        {route === 'experience' && <ExperiencePage theme={theme} />}

        {route === 'contact' && (
          <ContactPage
            copiedEmail={copiedEmail}
            onCopyEmail={handleCopyEmail}
            theme={theme}
          />
        )}
      </main>

      {/* Footer with Scrolling Tech Text */}
      {route !== 'contact' && (
        <Footer theme={theme} showTechText={route !== 'about'} />
      )}

      {/* Resume Preview Modal */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        theme={theme}
      />
    </div>
  );
}
