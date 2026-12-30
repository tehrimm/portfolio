import { useState, useRef, useEffect } from 'react';
import { Palette, Check, FileText, Menu, X } from 'lucide-react';
import { THEMES } from '../../data/themes';
import { NAV_ITEMS, PROFILE } from '../../data/profile';

export function Header({
  route,
  theme,
  themeKey,
  onSelectTheme,
  onNavigate,
  onOpenResume,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const themeMenuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target)) {
        setThemeMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (id) => {
    setMobileMenuOpen(false);
    setThemeMenuOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#07070b]/70 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Monogram Logo */}
        <button
          onClick={() => handleNav('home')}
          className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-0.5"
        >
          {PROFILE.monogram}
          <span style={{ color: theme.secondary }}>.</span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 bg-white/[0.03] border border-white/[0.08] rounded-full px-1.5 py-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              route === item.id || (route === 'project' && item.id === 'projects');
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive ? 'text-white shadow-sm' : 'text-zinc-400 hover:text-white'
                }`}
                style={isActive ? { backgroundColor: `${theme.primary}38` } : undefined}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Theme Switcher + Resume + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Theme Palette Switcher */}
          <div className="relative" ref={themeMenuRef}>
            <button
              onClick={() => setThemeMenuOpen((v) => !v)}
              aria-label="Customize theme"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] text-xs text-zinc-200 transition-colors"
            >
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: theme.swatch }}
              />
              <Palette className="w-3.5 h-3.5 hidden sm:block" />
            </button>
            {themeMenuOpen && (
              <div className="absolute right-0 mt-2 w-52 rounded-xl border border-white/15 bg-[#0e0e15]/95 backdrop-blur-xl p-2 shadow-2xl animate-fade-in">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 px-2.5 py-1.5">
                  Accent Palette
                </p>
                {Object.values(THEMES).map((t) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      onSelectTheme(t.id);
                      setThemeMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 rounded-lg text-xs transition-colors ${
                      themeKey === t.id
                        ? 'bg-white/10 text-white'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20"
                        style={{ background: t.swatch }}
                      />
                      {t.name}
                    </span>
                    {themeKey === t.id && <Check className="w-3.5 h-3.5 text-white" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Resume Button */}
          <button
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium text-white border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] transition-all"
          >
            <FileText className="w-3.5 h-3.5" style={{ color: theme.secondary }} />
            Resume
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden w-9 h-9 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#07070b]/95 backdrop-blur-xl px-4 py-4 space-y-1 animate-fade-in">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNav(item.id)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium ${
                route === item.id ? 'bg-white/10 text-white' : 'text-zinc-400'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium flex items-center gap-2"
            style={{ color: theme.secondary }}
          >
            <FileText className="w-4 h-4" /> View Resume
          </button>
        </div>
      )}
    </header>
  );
}
