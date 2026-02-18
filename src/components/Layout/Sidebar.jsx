import { NavLink } from 'react-router-dom';
import { useEffect } from 'react';
import SearchBar from '../Search/SearchBar';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../auth/AuthContext';
import LanguagePicker from './LanguagePicker';

export default function Sidebar({ isOpen, onClose }) {
  const { t } = useI18n();
  const { user } = useAuth();
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const linkClass = ({ isActive }) =>
    `e-navlink ${isActive ? 'active' : ''}`;

  return (
    <>
      <div
        className={`fixed inset-0 z-40 backdrop-blur-overlay transition-opacity duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed left-0 top-0 h-screen w-80 bg-[#070A0F] border-r border-dark-border z-50 transform transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] will-change-transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-black text-gray-100 tracking-tight">
              {t('ui.menu')}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/5 transition"
              aria-label={t('ui.closeMenu')}
            >
              <svg className="w-6 h-6 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="mb-6">
            <SearchBar onNavigate={onClose} fullWidth />
          </div>

          <div className="mb-8 flex items-center justify-between">
            <div className="text-xs text-gray-500 tracking-wider uppercase">{t('ui.language')}</div>
            <LanguagePicker />
          </div>

          {user && (
            <div className="mb-6">
            <NavLink to="/account" onClick={onClose} className="flex items-center gap-3 px-3 py-3 rounded-2xl border border-white/10 bg-black/20 hover:bg-black/30 transition">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center">
            {user.avatarUrl ? (
            <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
            ) : (
            <span className="text-gray-200 text-sm font-bold">{(user.name || 'U').slice(0,1).toUpperCase()}</span>
            )}
            </div>
            <div className="min-w-0">
            <div className="text-sm text-gray-100 font-semibold truncate">{t('nav.account')}</div>
            <div className="text-xs text-gray-500 truncate">{user.email}</div>
            </div>
            </NavLink>
            </div>
          )}

          <nav className="space-y-2">
            <NavLink to="/" onClick={onClose} className={linkClass}>
              {t('nav.home')}
            </NavLink>
            <NavLink to="/families" onClick={onClose} className={linkClass}>
              {t('nav.familiesLong')}
            </NavLink>
            <NavLink to="/characters" onClick={onClose} className={linkClass}>
              {t('nav.characters')}
            </NavLink>
            <NavLink to="/books" onClick={onClose} className={linkClass}>
              {t('nav.books')}
            </NavLink>
            <NavLink to="/aura" onClick={onClose} className={linkClass}>
              {t('nav.aura', 'Aura')}
            </NavLink>
            <NavLink to="/timeline" onClick={onClose} className={linkClass}>
              {t('nav.timeline')}
            </NavLink>

            {!user && (
              <div className="mt-4 grid grid-cols-2 gap-2">
                <NavLink to="/register" onClick={onClose} className="px-4 py-2 rounded-xl bg-white text-black font-semibold text-center hover:bg-gray-200 transition">
                  {t('auth.registerBtn')}
                </NavLink>
                <NavLink to="/login" onClick={onClose} className="px-4 py-2 rounded-xl border border-white/20 bg-transparent text-white text-center hover:bg-white/5 transition">
                  {t('auth.loginBtn')}
                </NavLink>
              </div>
            )}
          </nav>

          <div className="mt-auto pt-6 border-t border-dark-border">
            <p className="text-xs text-dim italic">
              &quot;A Aura nunca esquece&quot;
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
