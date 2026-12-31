import { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { trackEvent, SECTION_TITLES } from '../utils/analytics';
import { gsap, useGSAP, EASE_PRIMARY, MOTION_QUERY } from '../utils/gsap';
import { IconSun, IconMoon, IconMenu, IconClose } from './Icons';

const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'videos', label: 'YouTube' },
  { id: 'certificates', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const THEME_STORAGE_KEY = 'theme-preference';

const getSavedTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
};

const getSystemTheme = () => {
  if (typeof window !== 'undefined' && window.matchMedia) {
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }
  return 'dark';
};

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState(() => getSavedTheme() || getSystemTheme());
  const navRef = useRef(null);
  const progressRef = useRef(null);
  const drawerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        gsap.from('.nav-logo, .nav-links li, .nav-controls .icon-btn', {
          y: -10,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.045,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
        });

        if (progressRef.current) {
          gsap.to(progressRef.current, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: document.body,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: navRef }
  );

  useGSAP(
    () => {
      if (!menuOpen || !drawerRef.current) return;
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        gsap.from(drawerRef.current, {
          y: -8,
          autoAlpha: 0,
          duration: 0.28,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
        });
        gsap.from(drawerRef.current.querySelectorAll('.nav-link'), {
          x: -10,
          autoAlpha: 0,
          duration: 0.28,
          stagger: 0.04,
          delay: 0.05,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
        });
      });

      return () => mm.revert();
    },
    { dependencies: [menuOpen] }
  );

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
      const sections = ['hero', 'work', 'experience', 'videos', 'certificates', 'contact'];
      let current = 'hero';
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && window.scrollY >= el.offsetTop - 140) {
          current = sectionId;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackEvent('section_view', {
        section_id: activeSection,
        section_name: SECTION_TITLES[activeSection] || activeSection,
      });
    }, 1200);
    return () => clearTimeout(timer);
  }, [activeSection]);

  useEffect(() => {
    const isLight = theme === 'light';
    document.documentElement.classList.toggle('light-mode', isLight);
    document.body.classList.toggle('light-mode', isLight);
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isLight ? '#f7f4ee' : '#151412');
    }
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: light)');
    const handleChange = (event) => {
      if (!getSavedTheme()) {
        setTheme(event.matches ? 'light' : 'dark');
      }
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage errors (e.g., restricted browsing contexts)
    }
    trackEvent('toggle_theme', { theme: nextTheme });
  };

  return (
    <>
      <nav ref={navRef} className={`site-nav ${scrolled ? 'scrolled' : ''}`} aria-label="Primary">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo">
            {portfolioData.profile.name}
          </a>

          <div className="nav-right">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="nav-controls">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                {theme === 'dark' ? <IconSun /> : <IconMoon />}
              </button>

              <button
                type="button"
                className="icon-btn mobile-menu-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
              >
                {menuOpen ? <IconClose /> : <IconMenu />}
              </button>
            </div>
          </div>
        </div>
        <span ref={progressRef} className="nav-scroll-progress" aria-hidden="true" />
      </nav>

      {menuOpen && (
        <div
          ref={drawerRef}
          className="mobile-nav-drawer"
          role="dialog"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
