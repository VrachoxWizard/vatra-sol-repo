import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ROUTES } from '../types';
import { translations } from '../i18n/translations';

export const Footer: React.FC = () => {
  const { language, setLanguage, openReservation } = useApp();
  const tr = translations[language].footer;
  const nav = translations[language].nav;

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#111111]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link
              to={ROUTES.HOME}
              className="inline-block font-serif text-2xl font-bold tracking-tight text-white"
            >
              Vatra <span className="text-[#e51923]">&amp;</span> Sol
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[#9e9e9e]">
              {tr.tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#bdbdbd] transition-colors hover:border-[#e51923]/60 hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-[#bdbdbd] transition-colors hover:border-[#e51923]/60 hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              {tr.exploreTitle}
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to={ROUTES.HOME}
                  className="text-[#a3a3a3] transition-colors hover:text-white"
                >
                  {nav.home}
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.MENU}
                  className="text-[#a3a3a3] transition-colors hover:text-white"
                >
                  {nav.menu}
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.ABOUT}
                  className="text-[#a3a3a3] transition-colors hover:text-white"
                >
                  {nav.about}
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.CONTACT}
                  className="text-[#a3a3a3] transition-colors hover:text-white"
                >
                  {nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              {tr.visitTitle}
            </h3>
            <ul className="space-y-3 text-sm text-[#a3a3a3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                <span>{tr.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#e51923]" />
                <span>{tr.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#e51923]" />
                <span>{tr.email}</span>
              </li>
            </ul>
          </div>

          {/* Hours & CTA Column */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              {tr.hoursTitle}
            </h3>
            <ul className="space-y-2 text-sm text-[#a3a3a3]">
              <li className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#ffb400]" />
                <span>{tr.hoursWeek}</span>
              </li>
              <li className="pl-6.5 text-[#a3a3a3]">{tr.hoursWeekend}</li>
              <li className="pl-6.5 text-[#7d7d7d]">{tr.hoursSunday}</li>
            </ul>
            <button
              type="button"
              onClick={openReservation}
              className="btn-crimson mt-2 inline-flex rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide text-white"
            >
              {tr.bookCta}
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/[0.07] pt-7 text-xs text-[#7c7c7c] sm:flex-row">
          <p>{tr.rights}</p>
          <div className="flex items-center gap-4">
            <span>{tr.craftedIn}</span>
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5">
              <button
                type="button"
                onClick={() => setLanguage('hr')}
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  language === 'hr' ? 'bg-white text-[#151515]' : 'text-[#8c8c8c]'
                }`}
              >
                HR
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                  language === 'en' ? 'bg-white text-[#151515]' : 'text-[#8c8c8c]'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
