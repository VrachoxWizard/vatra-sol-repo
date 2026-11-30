import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, Minus, Plus, Users, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { SeatingZone } from '../types';
import { translations } from '../i18n/translations';

const TIME_SLOTS = ['18:00', '19:00', '20:00', '20:30', '21:30'];
const ZONES: SeatingZone[] = ['glavna-sala', 'terasa', 'chefov-stol'];

export const ReservationModal: React.FC = () => {
  const { language, isReservationOpen, closeReservation, submitReservation, user } =
    useApp();
  const tr = translations[language].reservation;

  const today = new Date().toISOString().split('T')[0];

  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(today);
  const [time, setTime] = useState('20:00');
  const [guests, setGuests] = useState(2);
  const [zone, setZone] = useState<SeatingZone>('glavna-sala');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (user) {
      setName((prev) => prev || user.name);
      setEmail((prev) => prev || user.email);
    }
  }, [user]);

  useEffect(() => {
    if (!isReservationOpen) {
      setSubmitted(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeReservation();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isReservationOpen, closeReservation]);

  if (!isReservationOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitReservation({
      name: name.trim() || 'Gost',
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      zone,
      notes: notes.trim() || undefined,
    });
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={tr.title}
      onClick={closeReservation}
    >
      <div
        className="card-luxury relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeReservation}
          aria-label={tr.close}
          className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-[#bdbdbd] transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {submitted ? (
          <div className="py-6 text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mb-2 font-serif text-3xl font-bold text-white">
              {tr.confirmedTitle}
            </h2>
            <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-[#a3a3a3]">
              {tr.confirmedBody}
            </p>
            <div className="mx-auto mb-6 grid max-w-sm grid-cols-2 gap-3 rounded-2xl border border-white/10 bg-[#171717] p-4 text-left text-xs">
              <div>
                <span className="text-[#808080]">{tr.dateLabel}</span>
                <p className="mt-0.5 font-semibold text-white">{date}</p>
              </div>
              <div>
                <span className="text-[#808080]">{tr.timeLabel}</span>
                <p className="mt-0.5 font-semibold text-white">{time}</p>
              </div>
              <div>
                <span className="text-[#808080]">{tr.guestsLabel}</span>
                <p className="mt-0.5 font-semibold text-white">{guests}</p>
              </div>
              <div>
                <span className="text-[#808080]">{tr.zoneLabel}</span>
                <p className="mt-0.5 font-semibold text-white">{tr.zones[zone]}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeReservation}
              className="btn-crimson rounded-full px-8 py-3 text-sm font-semibold text-white"
            >
              {tr.close}
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                {tr.title}
              </h2>
              <p className="mt-1.5 text-sm text-[#9e9e9e]">{tr.subtitle}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                    {tr.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={tr.namePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                    {tr.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={tr.phonePlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                    {tr.emailLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={tr.emailPlaceholder}
                    className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                    <Calendar className="h-3.5 w-3.5 text-[#e51923]" />
                    <span>{tr.dateLabel}</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={today}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#e51923]"
                  />
                </div>
              </div>

              {/* Time & Guests */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                    <Clock className="h-3.5 w-3.5 text-[#e51923]" />
                    <span>{tr.timeLabel}</span>
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setTime(slot)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all ${
                          time === slot
                            ? 'bg-[#e51923] text-white'
                            : 'border border-white/10 bg-[#161616] text-[#a3a3a3] hover:text-white'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#bdbdbd]">
                    <Users className="h-3.5 w-3.5 text-[#e51923]" />
                    <span>{tr.guestsLabel}</span>
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#161616] px-3 py-2">
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-white hover:bg-white/15"
                      aria-label={language === 'hr' ? 'Smanji broj gostiju' : 'Decrease guests'}
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-sm font-bold text-white">{guests}</span>
                    <button
                      type="button"
                      onClick={() => setGuests((g) => Math.min(12, g + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white/[0.06] text-white hover:bg-white/15"
                      aria-label={language === 'hr' ? 'Povećaj broj gostiju' : 'Increase guests'}
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Seating Zone */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                  {tr.zoneLabel}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {ZONES.map((z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZone(z)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition-all ${
                        zone === z
                          ? 'border-[#e51923] bg-[#e51923]/15 text-white'
                          : 'border-white/10 bg-[#161616] text-[#a3a3a3] hover:text-white'
                      }`}
                    >
                      {tr.zones[z]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="mb-1.5 block text-xs font-medium text-[#bdbdbd]">
                  {tr.notesLabel}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={tr.notesPlaceholder}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#161616] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] outline-none focus:border-[#e51923]"
                />
              </div>

              <button
                type="submit"
                className="btn-crimson mt-2 w-full rounded-full py-3.5 text-sm font-semibold text-white"
              >
                {tr.submit}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ReservationModal;
