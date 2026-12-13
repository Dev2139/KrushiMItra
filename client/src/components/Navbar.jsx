import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Sprout,
  Menu,
  X,
  ChevronDown,
  FlaskConical,
  Calculator,
  Calendar,
  TrendingUp,
  Landmark,
  Droplets,
  Layers,
  Beaker,
  BookOpen,
  School,
  Bug,
  Compass,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Navbar() {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const primaryLinks = [
    { to: '/', label: t('nav.home') },
    { to: '/crops', label: t('nav.crops') },
    { to: '/recommendation', label: t('nav.recommendation') },
    { to: '/diseases', label: t('nav.diseases') },
    { to: '/soil', label: t('nav.soil') },
    { to: '/calculators', label: t('nav.calculators') },
  ];

  const moreLinks = [
    { to: '/fertilizers', label: t('nav.fertilizers'), icon: Beaker },
    { to: '/irrigation', label: t('nav.irrigation'), icon: Droplets },
    { to: '/market-prices', label: t('nav.market'), icon: TrendingUp },
    { to: '/calendar', label: t('nav.calendar'), icon: Calendar },
    { to: '/schemes', label: t('nav.schemes'), icon: Landmark },
    { to: '/knowledge', label: t('nav.knowledge'), icon: BookOpen },
    { to: '/science', label: t('nav.science'), icon: FlaskConical },
    { to: '/about', label: t('nav.about'), icon: School },
  ];

  const allMobileLinks = [
    { to: '/', label: t('nav.home'), icon: Sprout },
    { to: '/crops', label: t('nav.crops'), icon: Sprout },
    { to: '/recommendation', label: t('nav.recommendation'), icon: Compass },
    { to: '/diseases', label: t('nav.diseases'), icon: Bug },
    { to: '/soil', label: t('nav.soil'), icon: Layers },
    { to: '/fertilizers', label: t('nav.fertilizers'), icon: Beaker },
    { to: '/irrigation', label: t('nav.irrigation'), icon: Droplets },
    { to: '/market-prices', label: t('nav.market'), icon: TrendingUp },
    { to: '/calendar', label: t('nav.calendar'), icon: Calendar },
    { to: '/calculators', label: t('nav.calculators'), icon: Calculator },
    { to: '/schemes', label: t('nav.schemes'), icon: Landmark },
    { to: '/knowledge', label: t('nav.knowledge'), icon: BookOpen },
    { to: '/science', label: t('nav.science'), icon: FlaskConical },
    { to: '/about', label: t('nav.about'), icon: School },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-green-900/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8 gap-3">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm group-hover:bg-primary-dark transition">
            <Sprout className="h-6 w-6" />
          </div>
          <div className="leading-tight">
            <div className="text-sm sm:text-base font-extrabold text-primary-dark tracking-tight">
              {t('brand.title')}
            </div>
            <div className="text-[11px] font-bold text-earth">
              {t('brand.subtitle')} • {t('brand.school')}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" aria-label="Main navigation">
          {primaryLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-2.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-light-green text-primary-dark'
                    : 'text-gray-700 hover:bg-green-50 hover:text-primary'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-semibold transition ${
                moreLinks.some((m) => m.to === location.pathname)
                  ? 'bg-light-green text-primary-dark'
                  : 'text-gray-700 hover:bg-green-50 hover:text-primary'
              }`}
              aria-expanded={moreOpen}
            >
              {t('nav.more')}
              <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? 'rotate-180' : ''}`} />
            </button>

            {moreOpen && (
              <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-white p-2 shadow-xl border border-green-900/10">
                {moreLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-light-green text-primary-dark'
                            : 'text-gray-700 hover:bg-green-50 hover:text-primary'
                        }`
                      }
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      {item.label}
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Right: Language Switcher + Mobile toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden rounded-xl border border-gray-200 p-2 text-primary hover:bg-light-green transition"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-green-900/10 bg-white px-4 py-3 shadow-lg max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {allMobileLinks.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      isActive ? 'bg-light-green text-primary-dark' : 'text-gray-700 hover:bg-green-50'
                    }`
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </NavLink>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
