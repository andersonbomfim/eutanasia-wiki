import { Routes, Route, useLocation } from 'react-router-dom';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Footer from './components/Layout/Footer';
import { useI18n } from './i18n/I18nContext';
import RequireAuth from './auth/RequireAuth';

const HomePage = lazy(() => import('./pages/HomePage'));
const FamiliesPage = lazy(() => import('./pages/FamiliesPage'));
const FamilyDetailPage = lazy(() => import('./pages/FamilyDetailPage'));
const CharactersPage = lazy(() => import('./pages/CharactersPage'));
const CharacterDetailPage = lazy(() => import('./pages/CharacterDetailPage'));
const BooksPage = lazy(() => import('./pages/BooksPage'));
const BookDetailPage = lazy(() => import('./pages/BookDetailPage'));
const TimelinePage = lazy(() => import('./pages/TimelinePage'));
const TimelineDetailPage = lazy(() => import('./pages/TimelineDetailPage'));
const AuraPage = lazy(() => import('./pages/AuraPage'));
const AuraDetailPage = lazy(() => import('./pages/AuraDetailPage'));
const SisaPage = lazy(() => import('./pages/SisaPage'));
const SisaDetailPage = lazy(() => import('./pages/SisaDetailPage'));

const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const ForgotPasswordPage = lazy(() => import('./pages/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/ResetPasswordPage'));
const AccountPage = lazy(() => import('./pages/AccountPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));


function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { t } = useI18n();

  // Fecha a sidebar em qualquer navegação (inclusive back/forward)
  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  // Spotlight sutil seguindo o mouse (sombrio + vivo, sem virar circo)
  const raf = useRef(null);
  const last = useRef({ x: 0, y: 0, target: null });

  useEffect(() => {
    const update = () => {
      raf.current = null;
      const { x, y, target } = last.current;

      document.documentElement.style.setProperty('--mx', `${x}px`);
      document.documentElement.style.setProperty('--my', `${y}px`);

      // Highlight local em cards (efeito só aparece quando faz sentido)
      const card = target && target.closest ? target.closest('.e-card') : null;
      if (card) {
        const rect = card.getBoundingClientRect();
        const cx = x - rect.left;
        const cy = y - rect.top;
        card.style.setProperty('--cx', `${cx}px`);
        card.style.setProperty('--cy', `${cy}px`);
      }
    };

    const onMove = (e) => {
      last.current = { x: e.clientX, y: e.clientY, target: e.target };
      if (!raf.current) raf.current = requestAnimationFrame(update);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-dark-bg">
      <Header
        sidebarOpen={sidebarOpen}
        onOpenMenu={() => setSidebarOpen(true)}
      />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-[60vh]">
              <div className="text-ink text-lg">{t('ui.loading')}</div>
            </div>
          }
        >
          <div key={location.pathname} className="page-enter">
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
              <Route path="/verify-email" element={<RequireAuth><VerifyEmailPage /></RequireAuth>} />
              <Route path="/account" element={<RequireAuth><AccountPage /></RequireAuth>} />

              <Route path="/families" element={<FamiliesPage />} />
              <Route path="/families/:id" element={<FamilyDetailPage />} />
              <Route path="/characters" element={<CharactersPage />} />
              <Route path="/characters/:id" element={<CharacterDetailPage />} />
              <Route path="/books" element={<BooksPage />} />
              <Route path="/books/:id" element={<BookDetailPage />} />
              <Route path="/aura" element={<AuraPage />} />
              <Route path="/aura/:kind/:id" element={<AuraDetailPage />} />
              <Route path="/sisa" element={<SisaPage />} />
              <Route path="/sisa/:kind/:id" element={<SisaDetailPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/timeline/:id" element={<TimelineDetailPage />} />
            </Routes>
          </div>
        </Suspense>
      </main>

      <Footer />
    </div>
  );
}

export default App;
