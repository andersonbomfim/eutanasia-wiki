import { Link, NavLink } from 'react-router-dom';
import SearchBar from '../Search/SearchBar';
import LanguagePicker from './LanguagePicker';
import { useI18n } from '../../i18n/I18nContext';
import { useAuth } from '../../auth/AuthContext';

export default function Header({ sidebarOpen = false, onOpenMenu }) {
  const { t } = useI18n();
  const { user } = useAuth();
  const navClass = ({ isActive }) =>
    `text-sm tracking-wide whitespace-nowrap transition ${
      isActive ? 'text-gray-100' : 'text-gray-400 hover:text-gray-100'
    }`;

  return (
    <header className="bg-dark-overlay-2 backdrop-blur-md border-b border-dark-border sticky top-0 z-40">
      {/* full-width: hambúrguer na extrema esquerda e auth na extrema direita */}
      <div className="w-full px-0 py-4">
        {/* grid mantém o título 100% central, e distribui o resto sem sobras estranhas */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* esquerda: hambúrguer + busca */}
          <div className="flex items-center min-w-0 justify-start">
            {!sidebarOpen && (
              <button
                type="button"
                onClick={onOpenMenu}
                className="shrink-0 p-3 rounded-xl border border-white/10 bg-black/35 backdrop-blur-sm hover:bg-black/50 transition duration-200 ease-snappy"
                aria-label={t('ui.openMenu')}
              >
                <svg className="w-6 h-6 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            )}

            {/* desktop: busca centralizada no espaço ENTRE hambúrguer e título */}
            <div className="hidden md:flex flex-1 items-center justify-center min-w-0 px-4">
              <SearchBar className="w-[420px] max-w-full" />
            </div>
          </div>

          {/* centro: título */}
          <Link
            to="/"
            className="justify-self-center text-xl md:text-2xl font-black text-gray-100 tracking-[0.08em]"
            aria-label={t('nav.home', 'Início')}
          >
            EUTANÁSIA
          </Link>

          {/* direita: navegação + idioma + auth (desktop) */}
          <div className="hidden md:flex items-center justify-self-stretch w-full min-w-0 justify-end">
            <nav className="hidden lg:flex items-center gap-4 min-w-0 mr-4">
              <NavLink to="/families" className={navClass}>
                {t('nav.families')}
              </NavLink>
              <NavLink to="/characters" className={navClass}>
                {t('nav.characters')}
              </NavLink>
              <NavLink to="/books" className={navClass}>
                {t('nav.books')}
              </NavLink>
              <NavLink to="/aura" className={navClass}>
                {t('nav.aura', 'Aura')}
              </NavLink>
              <NavLink to="/timeline" className={navClass}>
                {t('nav.timeline')}
              </NavLink>
            </nav>

            <div className="flex items-center gap-3 shrink-0 mr-3">
              <LanguagePicker />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {!user ? (
                <>
                  <Link
                    to="/register"
                    className="px-4 py-2 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition whitespace-nowrap"
                  >
                    {t('auth.registerBtn')}
                  </Link>
                  <Link
                    to="/login"
                    className="px-4 py-2 rounded-xl border border-white/20 bg-transparent text-white hover:bg-white/5 transition whitespace-nowrap"
                  >
                    {t('auth.loginBtn')}
                  </Link>
                </>
              ) : (
                <Link
                  to="/account"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-black/20 hover:bg-black/30 transition"
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-black/40 border border-white/10 flex items-center justify-center">
                    {user.avatarUrl ? (
                      <img src={user.avatarUrl} alt="avatar" className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-gray-200 text-xs font-bold">
                        {(user.name || 'U').slice(0, 1).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-100 font-semibold whitespace-nowrap">
                    {t('nav.account')}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
