import React, { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { ROUTES } from './types';
import { useApp } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ReservationModal from './components/ReservationModal';
import AuthModal from './components/AuthModal';
import FloatingGarnish from './components/FloatingGarnish';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  const { toastMessage } = useApp();

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-hidden bg-[#151515] text-white">
      <ScrollToTop />
      <FloatingGarnish />
      <Navbar />

      <main className="relative z-10 flex-1">
        <Routes>
          <Route path={ROUTES.HOME} element={<HomePage />} />
          <Route path={ROUTES.MENU} element={<MenuPage />} />
          <Route path={ROUTES.ABOUT} element={<AboutPage />} />
          <Route path={ROUTES.CONTACT} element={<ContactPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>

      <Footer />

      <CartDrawer />
      <ReservationModal />
      <AuthModal />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-full border border-white/15 bg-[#222222]/95 px-5 py-3 text-sm font-medium text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#ff242e]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default App;
