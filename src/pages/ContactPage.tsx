import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Minus,
  Navigation,
  Phone,
  Plus,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import type { SeatingZone } from '../types';

const TIME_SLOTS = ['17:30', '18:30', '19:30', '20:00', '20:30', '21:30'];
const SEATING_ZONES: SeatingZone[] = ['glavna-sala', 'terasa', 'chefov-stol'];

export const ContactPage: React.FC = () => {
  const { language, user, submitReservation, showToast } = useApp();
  const tr = translations[language].contact;
  const resTr = translations[language].reservation;
  const footerTr = translations[language].footer;

  const today = new Date().toISOString().split('T')[0];

  // Reservation form state
  const [resName, setResName] = useState(user?.name ?? '');
  const [resEmail, setResEmail] = useState(user?.email ?? '');
  const [resPhone, setResPhone] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState<SeatingZone>('glavna-sala');
  const [notes, setNotes] = useState('');
  const [reservationConfirmed, setReservationConfirmed] = useState(false);

  // Contact inquiry form state
  const [inqName, setInqName] = useState(user?.name ?? '');
  const [inqEmail, setInqEmail] = useState(user?.email ?? '');
  const [inqSubject, setInqSubject] = useState('');
  const [inqMessage, setInqMessage] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  // Interactive neighborhood map landmark selection
  const [selectedLandmark, setSelectedLandmark] = useState<number>(0);

  useEffect(() => {
    if (user) {
      setResName((prev) => prev || user.name);
      setResEmail((prev) => prev || user.email);
      setInqName((prev) => prev || user.name);
      setInqEmail((prev) => prev || user.email);
    }
  }, [user]);

  const handleReservationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReservation({
      name: resName.trim() || 'Gost',
      email: resEmail.trim(),
      phone: resPhone.trim(),
      date,
      time,
      guests,
      zone,
      notes: notes.trim() || undefined,
    });
    setReservationConfirmed(true);
    showToast(resTr.confirmedTitle);
  };

  const handleResetReservation = () => {
    setReservationConfirmed(false);
    setNotes('');
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    showToast(tr.inquirySentTitle);
  };

  const handleResetInquiry = () => {
    setInquirySent(false);
    setInqSubject('');
    setInqMessage('');
  };

  const landmarkPositions = [
    { top: '26%', left: '22%' },
    { top: '64%', left: '72%' },
    { top: '34%', left: '76%' },
  ];

  return (
    <div className="relative pb-24">
      {/* Page Header */}
      <section className="mx-auto max-w-7xl px-5 pb-10 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffb400]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e51923]" />
            {tr.eyebrow}
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl">
            {tr.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a3a3a3] sm:text-lg">
            {tr.subtitle}
          </p>
        </div>
      </section>

      {/* Two-Column Luxury Split */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* LEFT COLUMN: Interactive Table Reservation Panel */}
          <div className="card-luxury rounded-3xl p-6 sm:p-8 lg:col-span-7">
            {reservationConfirmed ? (
              <div className="py-8 text-center sm:py-12">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-400/30">
                  <CheckCircle2 className="h-9 w-9" />
                </div>
                <h2 className="font-serif text-3xl font-bold text-white">
                  {resTr.confirmedTitle}
                </h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#a3a3a3]">
                  {resTr.confirmedBody}
                </p>

                <div className="mx-auto mt-7 grid max-w-lg grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#151515] p-5 text-left text-xs sm:grid-cols-4">
                  <div>
                    <span className="text-[#808080]">{resTr.dateLabel}</span>
                    <p className="mt-1 font-semibold text-white">{date}</p>
                  </div>
                  <div>
                    <span className="text-[#808080]">{resTr.timeLabel}</span>
                    <p className="mt-1 font-semibold text-white">{time}</p>
                  </div>
                  <div>
                    <span className="text-[#808080]">{resTr.guestsLabel}</span>
                    <p className="mt-1 font-semibold text-white">
                      {guests}{' '}
                      {guests === 1 ? tr.guestsSuffixSingle : tr.guestsSuffixPlural}
                    </p>
                  </div>
                  <div>
                    <span className="text-[#808080]">{resTr.zoneLabel}</span>
                    <p className="mt-1 font-semibold text-white">{resTr.zones[zone]}</p>
                  </div>
                </div>

                <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#8c8c8c]">
                  {tr.reservationSuccessNote}
                </p>

                <button
                  type="button"
                  onClick={handleResetReservation}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#151515] transition-colors hover:bg-white/90"
                >
                  {tr.newReservationBtn}
                </button>
              </div>
            ) : (
              <>
                <div className="mb-7 border-b border-white/10 pb-5">
                  <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                    {tr.reservationCardTitle}
                  </h2>
                  <p className="mt-1.5 text-sm text-[#9e9e9e]">
                    {tr.reservationCardSubtitle}
                  </p>
                </div>

                <form onSubmit={handleReservationSubmit} className="space-y-6">
                  {/* Guest Info */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="contact-res-name"
                        className="mb-1.5 block text-xs font-medium text-[#bdbdbd]"
                      >
                        {resTr.nameLabel}
                      </label>
                      <input
                        id="contact-res-name"
                        type="text"
                        required
                        value={resName}
                        onChange={(e) => setResName(e.target.value)}
                        placeholder={resTr.namePlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none transition-colors focus:border-[#e51923]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-res-email"
                        className="mb-1.5 block text-xs font-medium text-[#bdbdbd]"
                      >
                        {resTr.emailLabel}
                      </label>
                      <input
                        id="contact-res-email"
                        type="email"
                        required
                        value={resEmail}
                        onChange={(e) => setResEmail(e.target.value)}
                        placeholder={resTr.emailPlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none transition-colors focus:border-[#e51923]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-res-phone"
                        className="mb-1.5 block text-xs font-medium text-[#bdbdbd]"
                      >
                        {resTr.phoneLabel}
                      </label>
                      <input
                        id="contact-res-phone"
                        type="tel"
                        required
                        value={resPhone}
                        onChange={(e) => setResPhone(e.target.value)}
                        placeholder={resTr.phonePlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none transition-colors focus:border-[#e51923]"
                      />
                    </div>
                  </div>

                  {/* Date & Guest Counter */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-res-date"
                        className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]"
                      >
                        <Calendar className="h-3.5 w-3.5 text-[#ffb400]" />
                        {resTr.dateLabel}
                      </label>
                      <input
                        id="contact-res-date"
                        type="date"
                        min={today}
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-[#e51923]"
                      />
                    </div>

                    <div>
                      <span className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                        <Users className="h-3.5 w-3.5 text-[#ffb400]" />
                        {resTr.guestsLabel}
                      </span>
                      <div className="flex h-[42px] items-center justify-between rounded-xl border border-white/10 bg-[#161616] px-3">
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.max(1, g - 1))}
                          aria-label="Decrease guests"
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] text-white transition-colors hover:bg-white/15"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-semibold text-white">
                          {guests}{' '}
                          <span className="font-normal text-[#9e9e9e]">
                            {guests === 1
                              ? tr.guestsSuffixSingle
                              : tr.guestsSuffixPlural}
                          </span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuests((g) => Math.min(12, g + 1))}
                          aria-label="Increase guests"
                          className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/[0.06] text-white transition-colors hover:bg-white/15"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                      <Clock className="h-3.5 w-3.5 text-[#ffb400]" />
                      {tr.timeSlotLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                      {TIME_SLOTS.map((slot) => {
                        const active = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTime(slot)}
                            aria-pressed={active}
                            className={`rounded-xl border py-2.5 text-xs font-semibold transition-all ${
                              active
                                ? 'border-[#e51923] bg-[#e51923]/20 text-white shadow-sm'
                                : 'border-white/10 bg-[#161616] text-[#a3a3a3] hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Seating Zone Selector */}
                  <div>
                    <span className="mb-2 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                      <Sparkles className="h-3.5 w-3.5 text-[#ffb400]" />
                      {resTr.zoneLabel}
                    </span>
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {SEATING_ZONES.map((z) => {
                        const active = zone === z;
                        return (
                          <button
                            key={z}
                            type="button"
                            onClick={() => setZone(z)}
                            aria-pressed={active}
                            className={`rounded-xl border px-4 py-3 text-left text-xs font-semibold transition-all ${
                              active
                                ? 'border-white bg-white text-[#151515]'
                                : 'border-white/10 bg-[#161616] text-[#b3b3b3] hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {resTr.zones[z]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Special Notes */}
                  <div>
                    <label
                      htmlFor="contact-res-notes"
                      className="mb-1.5 block text-xs font-medium text-[#bdbdbd]"
                    >
                      {resTr.notesLabel}
                    </label>
                    <textarea
                      id="contact-res-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={resTr.notesPlaceholder}
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none transition-colors focus:border-[#e51923]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-crimson w-full rounded-full py-3.5 text-sm font-semibold text-white"
                  >
                    {resTr.submit}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* RIGHT COLUMN: Inquiry Form + Info + Stylized Interactive Neighborhood Map */}
          <div className="space-y-6 lg:col-span-5">
            {/* Contact Inquiry Form Card */}
            <div className="card-luxury rounded-3xl p-6 sm:p-7">
              {inquirySent ? (
                <div className="py-6 text-center">
                  <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {tr.inquirySentTitle}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">
                    {tr.inquirySentBody}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetInquiry}
                    className="mt-5 rounded-full bg-white px-6 py-2.5 text-xs font-semibold text-[#151515] transition-colors hover:bg-white/90"
                  >
                    {tr.inquirySendAnother}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-serif text-2xl font-bold text-white">
                    {tr.inquiryTitle}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#9e9e9e]">
                    {tr.inquirySubtitle}
                  </p>

                  <form onSubmit={handleInquirySubmit} className="mt-5 space-y-3.5">
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-inq-name"
                          className="mb-1 block text-xs font-medium text-[#bdbdbd]"
                        >
                          {tr.inquiryNameLabel}
                        </label>
                        <input
                          id="contact-inq-name"
                          type="text"
                          required
                          value={inqName}
                          onChange={(e) => setInqName(e.target.value)}
                          placeholder={tr.inquiryNamePlaceholder}
                          className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="contact-inq-email"
                          className="mb-1 block text-xs font-medium text-[#bdbdbd]"
                        >
                          {tr.inquiryEmailLabel}
                        </label>
                        <input
                          id="contact-inq-email"
                          type="email"
                          required
                          value={inqEmail}
                          onChange={(e) => setInqEmail(e.target.value)}
                          placeholder={tr.inquiryEmailPlaceholder}
                          className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-inq-subject"
                        className="mb-1 block text-xs font-medium text-[#bdbdbd]"
                      >
                        {tr.inquirySubjectLabel}
                      </label>
                      <input
                        id="contact-inq-subject"
                        type="text"
                        required
                        value={inqSubject}
                        onChange={(e) => setInqSubject(e.target.value)}
                        placeholder={tr.inquirySubjectPlaceholder}
                        className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-inq-msg"
                        className="mb-1 block text-xs font-medium text-[#bdbdbd]"
                      >
                        {tr.inquiryMessageLabel}
                      </label>
                      <textarea
                        id="contact-inq-msg"
                        rows={3}
                        required
                        value={inqMessage}
                        onChange={(e) => setInqMessage(e.target.value)}
                        placeholder={tr.inquiryMessagePlaceholder}
                        className="w-full resize-none rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white py-3 text-xs font-semibold text-[#151515] transition-colors hover:bg-white/90"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {tr.inquirySubmit}
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Location & Hours Info Card */}
            <div className="card-luxury rounded-3xl p-6 sm:p-7">
              <h2 className="font-serif text-xl font-bold text-white">
                {tr.infoTitle}
              </h2>
              <div className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#808080]">
                      {tr.addressLabel}
                    </span>
                    <span className="text-white/90">{footerTr.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#808080]">
                      {tr.phoneLabel}
                    </span>
                    <a
                      href={`tel:${footerTr.phone.replace(/\s+/g, '')}`}
                      className="text-white/90 transition-colors hover:text-[#ffb400]"
                    >
                      {footerTr.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#e51923]" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#808080]">
                      {tr.emailLabel}
                    </span>
                    <a
                      href={`mailto:${footerTr.email}`}
                      className="text-white/90 transition-colors hover:text-[#ffb400]"
                    >
                      {footerTr.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-white/10 pt-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#ffb400]" />
                  <div className="space-y-1 text-xs text-[#b3b3b3]">
                    <span className="block text-[11px] uppercase tracking-[0.14em] text-[#808080]">
                      {tr.hoursLabel}
                    </span>
                    <p>{footerTr.hoursWeek}</p>
                    <p>{footerTr.hoursWeekend}</p>
                    <p>{footerTr.hoursSunday}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Stylized Dark Interactive Neighborhood Map Card */}
            <div className="card-luxury overflow-hidden rounded-3xl">
              <div className="relative h-56 w-full overflow-hidden border-b border-white/10 bg-[#131313]">
                {/* Architectural Zagreb Lower Town Street Grid */}
                <svg
                  viewBox="0 0 400 220"
                  className="h-full w-full opacity-55"
                  aria-hidden="true"
                >
                  <defs>
                    <pattern
                      id="zagreb-grid"
                      width="40"
                      height="40"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 40 0 L 0 0 0 40"
                        fill="none"
                        stroke="rgba(255,255,255,0.06)"
                        strokeWidth="1"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="220" fill="url(#zagreb-grid)" />
                  {/* Main avenues */}
                  <line
                    x1="20"
                    y1="112"
                    x2="380"
                    y2="104"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="4"
                  />
                  <line
                    x1="196"
                    y1="12"
                    x2="202"
                    y2="208"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="3"
                  />
                  <line
                    x1="65"
                    y1="40"
                    x2="345"
                    y2="46"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2"
                  />
                  <line
                    x1="50"
                    y1="170"
                    x2="355"
                    y2="165"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="2"
                  />
                  {/* Park Zrinjevac soft block */}
                  <rect
                    x="275"
                    y="120"
                    width="58"
                    height="72"
                    rx="8"
                    fill="rgba(255,180,0,0.06)"
                    stroke="rgba(255,180,0,0.18)"
                    strokeWidth="1"
                  />
                </svg>

                {/* Top Badge */}
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151515]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <Navigation className="h-3 w-3 text-[#ffb400]" />
                  {tr.mapBadge}
                </div>

                {/* Central Vatra & Sol Pin */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="absolute -inset-3 animate-ping rounded-full bg-[#e51923]/35" />
                  <div className="relative flex items-center gap-1.5 rounded-full border border-white/25 bg-gradient-to-r from-[#ff242e] to-[#b80d16] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
                    <MapPin className="h-3.5 w-3.5" />
                    Vatra &amp; Sol
                  </div>
                </div>

                {/* Interactive Landmark Pins */}
                {tr.mapLandmarks.map((landmark, idx) => {
                  const pos = landmarkPositions[idx] ?? { top: '25%', left: '25%' };
                  const isActive = selectedLandmark === idx;
                  return (
                    <button
                      key={landmark}
                      type="button"
                      onClick={() => setSelectedLandmark(idx)}
                      style={{ top: pos.top, left: pos.left }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2.5 py-1 text-[10px] font-medium transition-all ${
                        isActive
                          ? 'border-[#ffb400] bg-[#ffb400] text-[#151515] shadow-md'
                          : 'border-white/15 bg-[#1c1c1c]/90 text-white/80 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {landmark.split('•')[0].trim()}
                    </button>
                  );
                })}
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">
                      {tr.mapTitle}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#9e9e9e]">
                      {tr.mapSubtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {tr.mapLandmarks.map((landmark, idx) => {
                    const isActive = selectedLandmark === idx;
                    return (
                      <button
                        key={landmark}
                        type="button"
                        onClick={() => setSelectedLandmark(idx)}
                        className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                          isActive
                            ? 'border-[#ffb400]/60 bg-[#ffb400]/15 text-[#ffb400]'
                            : 'border-white/10 bg-white/[0.03] text-[#a3a3a3] hover:text-white'
                        }`}
                      >
                        {landmark}
                      </button>
                    );
                  })}
                </div>

                <a
                  href="https://maps.google.com/?q=Ulica+Nikole+Tesle+14,+Zagreb"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  {tr.mapDirectionsCta}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
