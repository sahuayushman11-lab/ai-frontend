import { Menu, ShieldCheck, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { AnimatedLogo } from '../components/AnimatedLogo';
import { useAccessibility } from '../context/AccessibilityContext';
import { useAuth } from '../context/AuthContext';
import { SUPPORTED_LANGUAGES } from '../utils/i18n';

export function MainLayout() {
  const { user, logout } = useAuth();
  const { language, setLanguage, t } = useAccessibility();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-1.5 rounded-xl text-sm font-medium transition ${
      isActive
        ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-navy-950 text-slate-100 hero-grid-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-xl focus:bg-cyan-500 focus:text-navy-950 focus:font-semibold"
      >
        Skip to main content
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-navy-950/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 group">
            <AnimatedLogo size={38} />
            <div>
              <div className="font-display font-bold tracking-tight text-base sm:text-lg bg-gradient-to-r from-white via-cyan-200 to-teal-300 bg-clip-text text-transparent">
                JANSAHAYAK AI
              </div>
              <div className="text-[10px] uppercase tracking-widest text-slate-400 hidden sm:block">
                Intelligent Community Agent
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-1" aria-label="Primary Navigation">
            <NavLink to="/" className={navLinkClass} end>
              {t.nav.home}
            </NavLink>
            <NavLink to="/resources" className={navLinkClass}>
              {t.nav.resources}
            </NavLink>
            {user && (
              <>
                <NavLink to="/dashboard" className={navLinkClass}>
                  {t.nav.dashboard}
                </NavLink>
                <NavLink to="/chat" className={navLinkClass}>
                  {t.nav.assistant}
                </NavLink>
                <NavLink to="/approvals" className={navLinkClass}>
                  {t.nav.approvals}
                </NavLink>
              </>
            )}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <select
              aria-label="Select interface language"
              value={language}
              onChange={(e) => setLanguage(e.target.value as typeof language)}
              className="bg-navy-900 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs text-slate-200 focus:border-cyan-400"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.nativeLabel}
                </option>
              ))}
            </select>

            {user ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-300 hidden lg:inline">{user.fullName}</span>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700"
                >
                  {t.nav.logout}
                </button>
              </div>
            ) : (
              <Link
                to="/auth"
                className="px-4 py-1.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-glow-blue transition"
              >
                {t.nav.login}
              </Link>
            )}
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-xl border border-slate-800 text-slate-200"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-slate-800 bg-navy-900 px-4 py-3 space-y-2">
            <div className="flex flex-col gap-1">
              <NavLink to="/" className={navLinkClass} onClick={() => setMobileOpen(false)} end>
                {t.nav.home}
              </NavLink>
              <NavLink to="/resources" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                {t.nav.resources}
              </NavLink>
              {user && (
                <>
                  <NavLink to="/dashboard" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                    {t.nav.dashboard}
                  </NavLink>
                  <NavLink to="/chat" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                    {t.nav.assistant}
                  </NavLink>
                  <NavLink to="/approvals" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                    {t.nav.approvals}
                  </NavLink>
                </>
              )}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-800">
              <select
                aria-label="Mobile language selector"
                value={language}
                onChange={(e) => setLanguage(e.target.value as typeof language)}
                className="bg-navy-950 border border-slate-700 rounded-xl px-2.5 py-1.5 text-xs"
              >
                {SUPPORTED_LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.nativeLabel}
                  </option>
                ))}
              </select>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate('/');
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs bg-slate-800 text-slate-200"
                >
                  {t.nav.logout}
                </button>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 text-white"
                >
                  {t.nav.login}
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800/80 bg-navy-950/90 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-teal-400" />
            <span>
              JANSAHAYAK AI — Built for Madhya Pradesh & Rural Citizen Empowerment. Always verify final scheme
              deadlines on official .gov.in / .nic.in portals.
            </span>
          </div>
          <div className="text-slate-500">
            LangGraph • Gemini API • Supabase PostgreSQL • Open-Meteo • OpenStreetMap
          </div>
        </div>
      </footer>
    </div>
  );
}
