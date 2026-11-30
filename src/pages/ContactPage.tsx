import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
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
const VATRA_SOL_COORDS: [number, number] = [45.8114, 15.9752];
const LANDMARK_COORDS: [number, number][] = [
  [45.8124, 15.9742], // Cvjetni trg
  [45.8104, 15.9783], // Park Zrinjevac
  [45.8121, 15.9731], // Garaža Cvjetni
];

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

  // Interactive neighborhood map landmark selection & Leaflet refs
  const [selectedLandmark, setSelectedLandmark] = useState<number | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const mainMarkerRef = useRef<L.Marker | null>(null);
  const landmarkMarkersRef = useRef<L.CircleMarker[]>([]);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: VATRA_SOL_COORDS,
      zoom: 16,
      scrollWheelZoom: false,
      zoomControl: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(map);

    const vatraIcon = L.divIcon({
      className: 'vatra-leaflet-pin',
      html: `
        <div style="position:relative;display:inline-flex;align-items:center;gap:6px;transform:translate(-50%,-100%);padding:6px 12px;border-radius:9999px;background:linear-gradient(135deg,#ff242e 0%,#b80d16 100%);color:#ffffff;font-family:'Playfair Display',Georgia,serif;font-weight:700;font-size:12px;white-space:nowrap;border:1px solid rgba(255,255,255,0.3);box-shadow:0 10px 24px rgba(0,0,0,0.65);">
          <span style="width:7px;height:7px;border-radius:9999px;background:#ffb400;display:inline-block;"></span>
          <span>Vatra &amp; Sol</span>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
      popupAnchor: [0, -34],
    });

    const mainMarker = L.marker(VATRA_SOL_COORDS, { icon: vatraIcon }).addTo(map);
    mainMarkerRef.current = mainMarker;

    const landmarkMarkers = LANDMARK_COORDS.map((coords) =>
      L.circleMarker(coords, {
        radius: 6,
        color: '#ffb400',
        weight: 2,
        fillColor: '#151515',
        fillOpacity: 0.9,
      }).addTo(map)
    );
    landmarkMarkersRef.current = landmarkMarkers;
    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      mainMarkerRef.current = null;
      landmarkMarkersRef.current = [];
    };
  }, []);

  useEffect(() => {
    const popupTitle =
      language === 'hr' ? 'Vatra &amp; Sol • Zagreb' : 'Vatra &amp; Sol • Zagreb';
    const popupAddress = 'Ulica Nikole Tesle 14, 10000 Zagreb';

    if (mainMarkerRef.current) {
      mainMarkerRef.current.bindPopup(
        `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:170px;padding:2px 0;">
          <div style="font-family:'Playfair Display',Georgia,serif;font-size:14px;font-weight:700;color:#ffffff;margin-bottom:3px;">${popupTitle}</div>
          <div style="font-size:12px;color:#bdbdbd;">${popupAddress}</div>
        </div>`
      );
    }

    landmarkMarkersRef.current.forEach((marker, idx) => {
      const label = tr.mapLandmarks[idx];
      if (!label) return;
      marker.bindPopup(
        `<div style="font-family:'Plus Jakarta Sans',sans-serif;font-size:12px;font-weight:600;color:#ffb400;">${label}</div>`
      );
    });
  }, [language, tr.mapLandmarks]);

  const handleSelectLandmark = (idx: number) => {
    setSelectedLandmark(idx);
    const map = mapInstanceRef.current;
    const coords = LANDMARK_COORDS[idx];
    if (map && coords) {
      map.panTo(coords, { animate: true });
      landmarkMarkersRef.current[idx]?.openPopup();
    }
  };

  const handleCenterOnRestaurant = () => {
    setSelectedLandmark(null);
    const map = mapInstanceRef.current;
    if (map) {
      map.setView(VATRA_SOL_COORDS, 16, { animate: true });
      mainMarkerRef.current?.openPopup();
    }
  };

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

            {/* Real Interactive Leaflet Map Card (Zagreb Donji Grad) */}
            <div className="card-luxury overflow-hidden rounded-3xl">
              <div className="relative h-64 w-full overflow-hidden border-b border-white/10 bg-[#131313] sm:h-72 [&_.leaflet-container]:bg-[#131313] [&_.leaflet-container]:font-sans [&_.leaflet-control-attribution]:!bg-[#151515]/85 [&_.leaflet-control-attribution]:!px-2 [&_.leaflet-control-attribution]:!py-0.5 [&_.leaflet-control-attribution]:!text-[10px] [&_.leaflet-control-attribution]:!text-[#8a8a8a] [&_.leaflet-control-attribution_a]:!text-[#bdbdbd] [&_.leaflet-control-zoom]:!overflow-hidden [&_.leaflet-control-zoom]:!rounded-xl [&_.leaflet-control-zoom]:!border [&_.leaflet-control-zoom]:!border-white/15 [&_.leaflet-control-zoom]:!shadow-lg [&_.leaflet-control-zoom_a]:!border-white/10 [&_.leaflet-control-zoom_a]:!bg-[#1c1c1c]/95 [&_.leaflet-control-zoom_a]:!text-white hover:[&_.leaflet-control-zoom_a]:!bg-[#2a2a2a] hover:[&_.leaflet-control-zoom_a]:!text-[#ffb400] [&_.leaflet-popup-close-button]:!text-[#9e9e9e] hover:[&_.leaflet-popup-close-button]:!text-white [&_.leaflet-popup-content-wrapper]:!rounded-2xl [&_.leaflet-popup-content-wrapper]:!border [&_.leaflet-popup-content-wrapper]:!border-white/15 [&_.leaflet-popup-content-wrapper]:!bg-[#1c1c1c] [&_.leaflet-popup-content-wrapper]:!text-white [&_.leaflet-popup-content-wrapper]:!shadow-2xl [&_.leaflet-popup-tip]:!bg-[#1c1c1c] [&_.leaflet-tile-pane]:brightness-90 [&_.leaflet-tile-pane]:contrast-95 [&_.leaflet-tile-pane]:hue-rotate-180 [&_.leaflet-tile-pane]:invert [&_.leaflet-tile-pane]:saturate-[0.35]">
                <div
                  ref={mapContainerRef}
                  className="h-full w-full"
                  aria-label={`${tr.mapTitle} — ${tr.mapBadge}`}
                />

                {/* Top Floating Badge */}
                <div className="pointer-events-none absolute right-3 top-3 z-[500] inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#151515]/90 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <Navigation className="h-3 w-3 text-[#ffb400]" />
                  {tr.mapBadge}
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <button
                      type="button"
                      onClick={handleCenterOnRestaurant}
                      className="text-left font-serif text-lg font-bold text-white transition-colors hover:text-[#ffb400]"
                    >
                      {tr.mapTitle}
                    </button>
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
                        onClick={() => handleSelectLandmark(idx)}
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
