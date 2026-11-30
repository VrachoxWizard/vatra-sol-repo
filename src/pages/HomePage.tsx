import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  Flame,
  Leaf,
  Sparkles,
  Star,
  Wheat,
  Wine,
} from 'lucide-react';
import { ROUTES, type CulinaryPillar } from '../types';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import { FEATURED_DISHES } from '../data/menuData';
import { CULINARY_PILLARS, GUEST_REVIEWS } from '../data/aboutData';
import DishCard from '../components/DishCard';

const HeroBasilLeaf: React.FC<{ className?: string; idSuffix: string }> = ({
  className = '',
  idSuffix,
}) => (
  <svg
    viewBox="0 0 80 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id={`heroBasilGrad-${idSuffix}`}
        x1="14"
        y1="8"
        x2="66"
        y2="90"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#72cc3b" />
        <stop offset="55%" stopColor="#41941d" />
        <stop offset="100%" stopColor="#1e4f0b" />
      </linearGradient>
    </defs>
    <path
      d="M42 6C24 22 10 42 14 66C17 82 30 90 42 93C54 90 67 80 68 62C69 40 56 20 42 6Z"
      fill={`url(#heroBasilGrad-${idSuffix})`}
    />
    <path
      d="M42 12C41 38 41 64 42 92"
      stroke="#9ee66c"
      strokeOpacity="0.55"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M42 36C34 32 26 32 21 37M42 54C33 50 24 51 18 57M42 42C50 37 57 37 62 42M42 60C51 56 58 57 64 62"
      stroke="#9ee66c"
      strokeOpacity="0.35"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

const HeroCherryTomato: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 110 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="tomatoBody" cx="38%" cy="32%" r="68%">
        <stop offset="0%" stopColor="#ff5342" />
        <stop offset="45%" stopColor="#df1c1c" />
        <stop offset="100%" stopColor="#750609" />
      </radialGradient>
    </defs>
    <circle cx="55" cy="58" r="42" fill="url(#tomatoBody)" />
    {/* Gloss highlight */}
    <ellipse
      cx="40"
      cy="39"
      rx="10"
      ry="6"
      transform="rotate(-28 40 39)"
      fill="#ffffff"
      fillOpacity="0.35"
    />
    {/* Calyx leaves & stem */}
    <path
      d="M55 28C51 22 44 19 36 22C42 25 46 28 48 33C42 32 36 34 32 39C40 38 46 38 51 35C51 41 53 46 55 50C57 46 59 41 59 35C64 38 70 38 78 39C74 34 68 32 62 33C64 28 68 25 74 22C66 19 59 22 55 28Z"
      fill="#4ca824"
    />
    <path
      d="M55 28C55 20 57 14 61 10"
      stroke="#56b32c"
      strokeWidth="4"
      strokeLinecap="round"
    />
  </svg>
);

function renderPillarIcon(iconName: CulinaryPillar['iconName']) {
  const iconProps = { className: 'h-6 w-6 text-[#ff242e]', strokeWidth: 1.8 };
  switch (iconName) {
    case 'flame':
      return <Flame {...iconProps} />;
    case 'wheat':
      return <Wheat {...iconProps} />;
    case 'leaf':
      return <Leaf {...iconProps} />;
    case 'wine':
      return <Wine {...iconProps} />;
    case 'award':
      return <Award {...iconProps} />;
    default:
      return <Sparkles {...iconProps} />;
  }
}

function getVisibleCardsForWidth(width: number): number {
  if (width >= 1024) return 4;
  if (width >= 640) return 2;
  return 1;
}

export const HomePage: React.FC = () => {
  const { language, t, openReservation } = useApp();
  const tr = translations[language];
  const home = tr.home;

  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCardsForWidth(window.innerWidth) : 4
  );
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCardsForWidth(window.innerWidth);
      setVisibleCount(nextCount);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, FEATURED_DISHES.length - visibleCount);

  useEffect(() => {
    setSlideIndex((prev) => Math.min(prev, maxIndex));
  }, [maxIndex]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <div className="relative overflow-x-hidden pb-20">
      {/* =========================================================
          HERO + FEATURED CAROUSEL (Matches ui.webp composition)
          ========================================================= */}
      <section className="relative mx-auto max-w-7xl px-5 pt-4 sm:px-8 sm:pt-8 lg:px-12 lg:pt-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Hero Copy + CTAs + Reviews */}
          <div className="lg:col-span-6">
            <h1 className="font-serif text-[42px] font-bold leading-[1.07] tracking-[-0.015em] text-white sm:text-[56px] xl:text-[64px]">
              <span className="block">{home.heroHeadlineLine1}</span>
              <span className="block">{home.heroHeadlineLine2}</span>
              <span className="block">{home.heroHeadlineLine3}</span>
            </h1>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                to={ROUTES.MENU}
                className="btn-crimson inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-white"
              >
                {home.heroPrimaryCta}
              </Link>
              <button
                type="button"
                onClick={openReservation}
                className="inline-flex cursor-pointer items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#151515] shadow-[0_12px_28px_-10px_rgba(255,255,255,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f4f4f4]"
              >
                {home.heroSecondaryCta}
              </button>
            </div>

            {/* Reviews Avatar Stack + Gold Stars */}
            <div className="mt-8">
              <p className="text-xs font-medium tracking-wide text-white/80">
                {tr.common.reviewsLabel}
              </p>

              <div className="mt-2.5 flex items-center gap-3">
                <div className="flex items-center -space-x-2.5">
                  {GUEST_REVIEWS.slice(0, 4).map((review) => (
                    <img
                      key={review.id}
                      src={review.avatar}
                      alt={review.author}
                      className="h-9 w-9 rounded-full border-2 border-[#181818] object-cover shadow-md"
                    />
                  ))}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#262626] text-[10px] font-semibold text-white shadow-md">
                    {home.reviewsBadgeCount}
                  </span>
                </div>
                <span className="hidden text-xs text-[#9b9b9b] sm:inline">
                  {home.reviewsRatingText}
                </span>
              </div>

              <div
                className="mt-2.5 flex items-center gap-1"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-[#ffb400] text-[#ffb400]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right Hero Slate Salad Bowl + Floating Garnish */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end">
            <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[380px] sm:w-[380px] lg:h-[430px] lg:w-[430px]">
              {/* Soft radial studio backlight */}
              <div
                className="pointer-events-none absolute -inset-10 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.085)_0%,rgba(229,25,35,0.055)_42%,transparent_72%)] blur-xl"
                aria-hidden="true"
              />

              {/* Cherry tomato peeking behind right edge of the bowl */}
              <div
                className="animate-float-reverse pointer-events-none absolute -right-4 top-[31%] z-0 h-20 w-20 sm:-right-7 sm:h-24 sm:w-24"
                aria-hidden="true"
              >
                <HeroCherryTomato className="h-full w-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.75)]" />
              </div>

              {/* Circular Dark Slate Hero Salad Bowl */}
              <div className="relative z-10 h-full w-full overflow-hidden rounded-full bg-[#1a1a1a] shadow-[0_34px_80px_rgba(0,0,0,0.9)] ring-1 ring-white/[0.08]">
                <img
                  src="/images/hero-salad.jpg"
                  alt="Vatra & Sol — Svježa vrtna salata"
                  className="h-full w-full scale-[1.43] object-cover"
                />
              </div>

              {/* Softly blurred basil leaf on lower-left edge */}
              <div
                className="animate-float-slow pointer-events-none absolute -left-7 bottom-16 z-20 blur-[1.2px] sm:-left-9 sm:bottom-20"
                aria-hidden="true"
              >
                <HeroBasilLeaf
                  idSuffix="blur"
                  className="h-14 w-12 -rotate-[24deg] drop-shadow-[0_14px_18px_rgba(0,0,0,0.65)] sm:h-16 sm:w-14"
                />
              </div>

              {/* Crisp basil leaf accent near bottom-left */}
              <div
                className="animate-float-reverse pointer-events-none absolute bottom-3 left-5 z-20 sm:bottom-4 sm:left-7"
                aria-hidden="true"
              >
                <HeroBasilLeaf
                  idSuffix="crisp"
                  className="h-9 w-8 rotate-[20deg] drop-shadow-[0_12px_14px_rgba(0,0,0,0.75)] sm:h-11 sm:w-9"
                />
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================
            FEATURED DISHES 4-CARD CAROUSEL
            ========================================================= */}
        <div className="mt-6 sm:mt-8">
          <div className="mb-1 flex items-center justify-between px-12 sm:px-14">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b9b9b]">
              {home.featuredEyebrow}
            </span>
            <Link
              to={ROUTES.MENU}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/80 transition-colors hover:text-[#ff242e]"
            >
              <span>{home.featuredViewAll}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="relative flex items-center gap-2 sm:gap-4">
            {/* Left Grey Circular Arrow */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label={home.prevSlideLabel}
              className="mt-12 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-[#3a3a3a]/85 text-white shadow-lg transition-all duration-200 hover:scale-105 hover:bg-[#4a4a4a] focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-11 sm:w-11"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={2.2} />
            </button>

            {/* Sliding Track Window (pt-24 preserves protruding plate tops!) */}
            <div className="flex-1 overflow-hidden">
              <div
                className="flex pb-4 pt-24 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: `translateX(-${slideIndex * (100 / visibleCount)}%)`,
                }}
              >
                {FEATURED_DISHES.map((dish) => (
                  <div
                    key={dish.id}
                    className="shrink-0 px-2 sm:px-3"
                    style={{ width: `${100 / visibleCount}%` }}
                  >
                    <DishCard dish={dish} className="h-full" />
                  </div>
                ))}
              </div>
            </div>

            {/* Right Vibrant Red Circular Arrow */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={home.nextSlideLabel}
              className="btn-crimson mt-12 flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-11 sm:w-11"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>

          {/* Subtle Carousel Pagination Dots */}
          {maxIndex > 0 && (
            <div className="mt-2 flex items-center justify-center gap-2">
              {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    slideIndex === idx
                      ? 'w-6 bg-[#ff242e]'
                      : 'w-1.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          BELOW THE FOLD — A) CULINARY PILLARS STRIP
          ========================================================= */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:mt-24 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff242e]">
              {home.pillarsEyebrow}
            </span>
            <h2 className="font-serif mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {home.pillarsTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9b9b9b]">
            {home.pillarsSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {CULINARY_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="card-luxury card-luxury-hover flex flex-col justify-between rounded-[24px] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#ff242e]/25 bg-[#ff242e]/10">
                    {renderPillarIcon(pillar.iconName)}
                  </div>
                  {pillar.metric && (
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold tracking-wider text-white/80">
                      {pillar.metric}
                    </span>
                  )}
                </div>

                <h3 className="font-serif mt-6 text-xl font-bold text-white">
                  {t(pillar.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#a0a0a0]">
                  {t(pillar.description)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          BELOW THE FOLD — B) CHEF'S TASTING SPOTLIGHT SPLIT CARD
          ========================================================= */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:mt-24 sm:px-8 lg:px-12">
        <div className="card-luxury relative overflow-hidden rounded-[28px] p-7 sm:p-10 lg:p-12">
          {/* Subtle ambient glow */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#e51923]/10 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Narrative */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#ff242e]/30 bg-[#ff242e]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#ff242e]">
                <Sparkles className="h-3.5 w-3.5" />
                {home.spotlightEyebrow}
              </span>

              <h2 className="font-serif mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                {home.spotlightTitle}
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#a8a8a8] sm:text-[15px]">
                {home.spotlightDescription}
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {home.spotlightHighlights.map((highlight, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-white/90"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff242e]/15 text-[#ff242e]">
                      <Check className="h-3 w-3" strokeWidth={2.6} />
                    </span>
                    <span className="leading-snug text-[#d0d0d0]">{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={openReservation}
                  className="btn-crimson inline-flex cursor-pointer items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold text-white"
                >
                  {home.spotlightCtaBook}
                </button>
                <Link
                  to={ROUTES.MENU}
                  className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-[#151515] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#f2f2f2]"
                >
                  {home.spotlightCtaMenu}
                </Link>
              </div>
            </div>

            {/* Right Plate Visual + Tasting Price Callout */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative h-64 w-64 sm:h-80 sm:w-80">
                <div
                  className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle,rgba(229,25,35,0.16)_0%,transparent_70%)] blur-xl"
                  aria-hidden="true"
                />
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#191919] shadow-[0_28px_60px_rgba(0,0,0,0.85)] ring-1 ring-white/15">
                  <img
                    src="/images/dish-steak.jpg"
                    alt={home.spotlightTitle}
                    className="h-full w-full scale-[1.35] object-cover"
                  />
                </div>

                {/* Floating Price Badge */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-2xl border border-white/15 bg-[#1b1b1b]/95 px-5 py-2.5 text-center shadow-[0_18px_36px_rgba(0,0,0,0.8)] backdrop-blur-md">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[#9b9b9b]">
                    {home.spotlightCourseLabel}
                  </p>
                  <p className="font-serif mt-0.5 text-xl font-bold text-[#ff242e]">
                    {home.spotlightPrice}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          BELOW THE FOLD — C) GUEST VOICES / REVIEWS SHOWCASE GRID
          ========================================================= */}
      <section className="mx-auto mt-20 max-w-7xl px-5 sm:mt-24 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#ff242e]">
              {home.reviewsEyebrow}
            </span>
            <h2 className="font-serif mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {home.reviewsTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9b9b9b]">
            {home.reviewsSubtitle}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {GUEST_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="card-luxury card-luxury-hover flex flex-col justify-between rounded-[24px] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-0.5" aria-label={`${review.rating} stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-3.5 w-3.5 fill-[#ffb400] text-[#ffb400]"
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-[#7d7d7d]">
                    {t(review.date)}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#d4d4d4]">
                  &ldquo;{t(review.quote)}&rdquo;
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="h-10 w-10 shrink-0 rounded-full border border-white/15 object-cover"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">
                    {review.author}
                  </p>
                  <p className="truncate text-xs text-[#9b9b9b]">
                    {t(review.role)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
