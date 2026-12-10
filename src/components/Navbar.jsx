import { useEffect, useId, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { profileData, uiText } from '../data/portfolioData';
import { navigateWithViewTransition } from '../utils/interactions';

export default function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const location = useLocation();
  const navigate = useNavigate();
  const mobileMenuId = useId();
  const menuButtonRef = useRef(null);
  const navRef = useRef(null);

  const navItems = [
    { id: 'about', label: t(uiText.nav.about) },
    { id: 'skills', label: t(uiText.nav.skills) },
    { id: 'projects', label: t(uiText.nav.projects) },
    { id: 'experience', label: t(uiText.nav.experience) },
    { id: 'certificates', label: t(uiText.nav.certificates) },
    { id: 'contact', label: t(uiText.nav.contact) },
  ];

  useEffect(() => {
    if (!menuOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  // Fallback scroll progress for browsers without animation-timeline: scroll()
  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    if (window.CSS?.supports?.('animation-timeline: scroll()')) return undefined;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      document.documentElement.style.setProperty('--scroll-progress', String(ratio));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, [location.pathname]);

  // Scrollspy sync (native scroll-target-group when supported, IntersectionObserver fallback otherwise)
  useEffect(() => {
    if (location.pathname !== '/') {
      return undefined;
    }

    const supportsNativeScrollspy =
      typeof window !== 'undefined' && window.CSS?.supports?.('scroll-target-group: auto');

    if (supportsNativeScrollspy) {
      const syncNative = () => {
        const nav = navRef.current;
        if (!nav) return;
        const currentLink = nav.querySelector('a:target-current');
        const href = currentLink?.getAttribute('href') || '';
        setActiveSection(href.startsWith('#') ? href.slice(1) : '');
      };

      syncNative();
      document.addEventListener('scrollend', syncNative);
      return () => document.removeEventListener('scrollend', syncNative);
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [location.pathname]);

  const handleNavClick = (event, sectionId) => {
    setMenuOpen(false);
    if (location.pathname !== '/') {
      event.preventDefault();
      navigateWithViewTransition(navigate, `/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'auto' });
      }, 120);
    }
  };

  const currentActiveSection = location.pathname === '/' ? activeSection : '';

  const langToggleLabel =
    lang === 'id' ? 'Switch language to English' : 'Ganti bahasa ke Indonesia';

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-[#B8F255] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0C0D0F] focus:shadow-lg"
      >
        {lang === 'id' ? 'Lewati ke konten utama' : 'Skip to main content'}
      </a>

      <header className="sticky top-0 z-50 border-b border-[#232730] bg-[#0C0D0F]/85 backdrop-blur-md">
        {/* Scroll Progress Bar */}
        <div
          aria-hidden="true"
          className="scroll-progress-bar pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#B8F255]"
        />

        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              if (location.pathname !== '/') {
                navigateWithViewTransition(navigate, '/');
              } else {
                window.scrollTo({ top: 0, behavior: 'auto' });
              }
            }}
            className="flex items-center gap-2.5 text-left font-mono text-sm font-semibold tracking-tight text-[#EAEAE6] transition hover:text-[#B8F255]"
          >
            <span className="h-2.5 w-2.5 bg-[#B8F255]" aria-hidden="true" />
            <span>{profileData.shortName}</span>
          </button>

          {/* Desktop Scrollspy Nav */}
          <nav
            ref={navRef}
            aria-label="Primary"
            className="scrollspy-nav hidden items-center gap-7 md:flex"
          >
            <ul role="list" className="flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = currentActiveSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`scrollspy-link inline-flex items-center gap-1.5 text-sm font-medium transition hover:text-[#EAEAE6] ${
                        isActive ? 'target-current text-[#EAEAE6]' : 'text-[#9A9CA2]'
                      }`}
                    >
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={langToggleLabel}
              className="flex items-center gap-1.5 rounded-md border border-[#232730] bg-[#131519] px-2.5 py-1.5 font-mono text-xs font-medium text-[#9A9CA2] transition hover:border-[#3A404E] hover:text-[#EAEAE6]"
            >
              <span className={lang === 'id' ? 'text-[#B8F255]' : 'text-[#6E717A]'}>ID</span>
              <span className="text-[#3A404E]" aria-hidden="true">/</span>
              <span className={lang === 'en' ? 'text-[#B8F255]' : 'text-[#6E717A]'}>EN</span>
            </button>
          </nav>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={toggleLang}
              aria-label={langToggleLabel}
              className="rounded-md border border-[#232730] bg-[#131519] px-2.5 py-1.5 font-mono text-xs font-medium text-[#EAEAE6]"
            >
              {lang.toUpperCase()}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={menuOpen}
              aria-controls={mobileMenuId}
              className="rounded-md border border-[#232730] bg-[#131519] p-2 text-[#EAEAE6] transition hover:border-[#3A404E]"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav
            id={mobileMenuId}
            aria-label="Mobile"
            className="border-t border-[#232730] bg-[#131519] px-4 py-3 md:hidden"
          >
            <ul role="list" className="flex flex-col divide-y divide-[#232730]">
              {navItems.map((item) => {
                const isActive = currentActiveSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`block w-full py-3 text-left text-sm font-medium transition hover:text-[#B8F255] ${
                        isActive ? 'text-[#B8F255]' : 'text-[#EAEAE6]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
