import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, ShoppingBag, X, LogOut, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../types';
import { translations } from '../i18n/translations';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    cartCount,
    openCart,
    openAuth,
    openReservation,
    user,
    signOut,
  } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const tr = translations[language].nav;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { to: ROUTES.HOME, label: tr.home, end: true },
    { to: ROUTES.MENU, label: tr.menu, end: false },
    { to: ROUTES.ABOUT, label: tr.about, end: false },
    { to: ROUTES.CONTACT, label: tr.contact, end: false },
  ];

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-[#151515]/90 backdrop-blur-md border-b border-white/[0.06] shadow-[0_12px_32px_-18px_rgba(0,0,0,0.85)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
        {/* Brand Logo */}
        <Link
          to={ROUTES.HOME}
          className="font-serif text-2xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-[27px]"
          aria-label="Vatra & Sol"
        >
          Vatra <span className="text-[#e51923]">&amp;</span> Sol
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `relative text-sm font-medium tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#9b9b9b] hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute -bottom-1.5 left-0 right-0 mx-auto h-0.5 w-4 rounded-full bg-[#e51923]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Language Switcher HR | EN */}
          <div
            className="hidden items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 sm:inline-flex"
            role="group"
            aria-label={tr.languageLabel}
          >
            <button
              type="button"
              onClick={() => setLanguage('hr')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-all ${
                language === 'hr'
                  ? 'bg-white text-[#151515] shadow-sm'
                  : 'text-[#a3a3a3] hover:text-white'
              }`}
              aria-pressed={language === 'hr'}
            >
              HR
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-all ${
                language === 'en'
                  ? 'bg-white text-[#151515] shadow-sm'
                  : 'text-[#a3a3a3] hover:text-white'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          {/* Bag / Cart Trigger */}
          <button
            type="button"
            onClick={openCart}
            aria-label={tr.openCart}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors hover:border-white/25 hover:bg-white/[0.08]"
          >
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.8} />
            {cartCount > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#ff242e] px-1 text-[10px] font-bold text-white shadow-[0_2px_8px_rgba(255,36,46,0.65)]">
                {cartCount}
              </span>
            ) : (
              <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#e51923]" />
            )}
          </button>

          {/* Auth / Sign Up Pill */}
          {user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#222222] px-3.5 py-1.5 text-xs font-medium text-white">
                <User className="h-3.5 w-3.5 text-[#ff242e]" />
                <span className="max-w-[100px] truncate">{user.name}</span>
              </div>
              <button
                type="button"
                onClick={signOut}
                title={tr.signOut}
                aria-label={tr.signOut}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#a3a3a3] transition-colors hover:border-white/25 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={openAuth}
              className="btn-crimson hidden rounded-full px-6 py-2.5 text-sm font-semibold text-white sm:inline-flex"
            >
              {tr.signUp}
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? language === 'hr'
                  ? 'Zatvori izbornik'
                  : 'Close menu'
                : language === 'hr'
                ? 'Otvori izbornik'
                : 'Open menu'
            }
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#181818]/98 backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6">
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-white'
                        : 'text-[#a3a3a3] hover:bg-white/[0.04] hover:text-white'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center justify-between border-t border-white/10 pt-4">
              <span className="text-xs font-medium uppercase tracking-wider text-[#9b9b9b]">
                {tr.languageLabel}
              </span>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5">
                <button
                  type="button"
                  onClick={() => setLanguage('hr')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    language === 'hr'
                      ? 'bg-white text-[#151515]'
                      : 'text-[#a3a3a3]'
                  }`}
                >
                  HR
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    language === 'en'
                      ? 'bg-white text-[#151515]'
                      : 'text-[#a3a3a3]'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openReservation();
                }}
                className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#151515] transition-opacity hover:opacity-90"
              >
                {tr.bookTable}
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={() => {
                    signOut();
                    setMobileOpen(false);
                  }}
                  className="rounded-full border border-white/15 bg-[#242424] px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {tr.signOut}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openAuth();
                  }}
                  className="btn-crimson rounded-full px-4 py-2.5 text-sm font-semibold text-white"
                >
                  {tr.signUp}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
