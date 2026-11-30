import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  Flame,
  Leaf,
  Sparkles,
  Wheat,
  Wine,
  ArrowRight,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { translations } from '../i18n/translations';
import {
  CULINARY_PILLARS,
  HERITAGE_TIMELINE,
  SOURCING_STATS,
  TEAM_MEMBERS,
} from '../data/aboutData';
import { ROUTES, type CulinaryPillar } from '../types';

const PILLAR_ICONS: Record<CulinaryPillar['iconName'], React.FC<{ className?: string }>> = {
  flame: Flame,
  wheat: Wheat,
  leaf: Leaf,
  wine: Wine,
  award: Award,
  sparkles: Sparkles,
};

export const AboutPage: React.FC = () => {
  const { language, t, openReservation } = useApp();
  const tr = translations[language].about;

  const [activeYear, setActiveYear] = useState<string>(
    HERITAGE_TIMELINE[HERITAGE_TIMELINE.length - 1]?.year ?? '2026'
  );

  const activeMilestone =
    HERITAGE_TIMELINE.find((m) => m.year === activeYear) ?? HERITAGE_TIMELINE[0];

  return (
    <div className="relative pb-24">
      {/* Editorial Hero Header */}
      <section className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ffb400]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e51923]" />
            {tr.eyebrow}
          </span>
          <h1 className="mt-5 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[56px]">
            {tr.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a3a3a3] sm:text-lg">
            {tr.subtitle}
          </p>
        </div>
      </section>

      {/* Asymmetric Editorial Story Split */}
      <section className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Moody Interior Image + Floating Stat Badge */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#1c1c1c] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)]">
              <img
                src="/images/about-interior.jpg"
                alt="Vatra & Sol interior"
                className="h-[340px] w-full object-cover sm:h-[440px] lg:h-[500px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151515]/80 via-transparent to-black/20"
              />
            </div>

            {/* Floating Stat Badge */}
            <div className="card-luxury mt-4 flex items-center gap-4 rounded-2xl p-4 sm:absolute sm:-bottom-6 sm:right-6 sm:mt-0 sm:max-w-xs sm:p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff242e] to-[#b80d16] font-serif text-xl font-bold text-white shadow-lg shadow-[#e51923]/30">
                {tr.statBadgeValue}
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#ffb400]">
                  Vatra &amp; Sol
                </p>
                <p className="mt-0.5 text-sm font-medium leading-snug text-white/90">
                  {tr.statBadgeLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Editorial Story Copy */}
          <div className="space-y-6 lg:col-span-5 lg:pl-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e51923]">
                {tr.storyEyebrow}
              </p>
              <h2 className="mt-2.5 font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                {tr.storyTitle}
              </h2>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-[#b3b3b3]">
              {tr.storyParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={openReservation}
                className="btn-crimson inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                {tr.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to={ROUTES.MENU}
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#151515] transition-colors hover:bg-white/90"
              >
                {tr.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Column Culinary Philosophy Cards */}
      <section className="mx-auto mt-14 max-w-7xl px-5 py-10 sm:px-8 lg:mt-20 lg:px-12">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e51923]">
              {tr.pillarsEyebrow}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              {tr.pillarsTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9e9e9e]">
            {tr.pillarsSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CULINARY_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.iconName] ?? Flame;
            return (
              <article
                key={pillar.id}
                className="card-luxury card-luxury-hover flex flex-col justify-between rounded-3xl p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#e51923]/30 bg-[#e51923]/10 text-[#ff242e]">
                      <Icon className="h-5 w-5" />
                    </div>
                    {pillar.metric && (
                      <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs font-semibold tracking-wider text-[#ffb400]">
                        {pillar.metric}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-bold text-white">
                    {t(pillar.title)}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a3a3a3]">
                    {t(pillar.description)}
                  </p>
                </div>
                <div className="mt-6 h-px w-12 bg-gradient-to-r from-[#e51923] to-transparent" />
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Heritage Timeline */}
      <section className="mx-auto mt-10 max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="card-luxury rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb400]">
                {tr.timelineEyebrow}
              </p>
              <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                {tr.timelineTitle}
              </h2>
            </div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#8f8f8f]">
              {tr.timelineHint}
            </p>
          </div>

          {/* Year Selector Rail */}
          <div
            className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4"
            role="tablist"
            aria-label={tr.timelineTitle}
          >
            {HERITAGE_TIMELINE.map((milestone) => {
              const isSelected = milestone.year === activeMilestone.year;
              return (
                <button
                  key={milestone.year}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveYear(milestone.year)}
                  className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-[#e51923] bg-gradient-to-br from-[#e51923]/20 to-[#1a1a1a] shadow-[0_12px_28px_-12px_rgba(229,25,35,0.45)]'
                      : 'border-white/10 bg-[#171717]/80 hover:border-white/25 hover:bg-[#1f1f1f]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span
                      className={`font-serif text-2xl font-bold ${
                        isSelected ? 'text-white' : 'text-[#9e9e9e] group-hover:text-white'
                      }`}
                    >
                      {milestone.year}
                    </span>
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isSelected ? 'bg-[#ff242e]' : 'bg-white/15 group-hover:bg-white/40'
                      }`}
                    />
                  </div>
                  <span className="mt-2 line-clamp-1 text-xs font-medium text-[#a3a3a3]">
                    {t(milestone.title)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Milestone Panel */}
          <div
            role="tabpanel"
            className="mt-8 grid grid-cols-1 items-center gap-8 rounded-2xl border border-white/10 bg-[#151515]/90 p-6 sm:p-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-3">
              <div className="inline-flex items-baseline gap-2">
                <span className="font-serif text-5xl font-bold text-[#ff242e] sm:text-6xl">
                  {activeMilestone.year}
                </span>
              </div>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffb400]">
                {t(activeMilestone.subtitle)}
              </p>
            </div>

            <div className="space-y-4 lg:col-span-9 lg:border-l lg:border-white/10 lg:pl-8">
              <h3 className="font-serif text-2xl font-bold text-white sm:text-3xl">
                {t(activeMilestone.title)}
              </h3>
              <p className="text-[15px] leading-relaxed text-[#b3b3b3]">
                {t(activeMilestone.description)}
              </p>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-xs font-semibold text-white">
                <ChevronRight className="h-3.5 w-3.5 text-[#ffb400]" />
                {t(activeMilestone.highlight)}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef & Sommelier Team Showcase */}
      <section className="mx-auto mt-10 max-w-7xl px-5 py-10 sm:px-8 lg:px-12">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e51923]">
            {tr.teamEyebrow}
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
            {tr.teamTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#9e9e9e]">
            {tr.teamSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="card-luxury card-luxury-hover flex flex-col justify-between rounded-3xl p-7"
            >
              <div>
                <div className="flex items-center gap-4">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-16 w-16 shrink-0 rounded-full border border-white/15 object-cover shadow-md"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#ffb400]">
                      {t(member.role)}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#a3a3a3]">
                  {t(member.bio)}
                </p>
              </div>

              <div className="mt-6 rounded-2xl border border-white/[0.07] bg-[#161616] px-4 py-3">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#808080]">
                  {tr.specialtyLabel}
                </span>
                <span className="mt-1 block text-xs font-medium text-white/90">
                  {t(member.specialty)}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Sourcing & Craft Numbers Strip */}
      <section className="mx-auto mt-8 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="rounded-3xl border border-white/10 bg-[#191919] p-6 sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#ffb400]">
                {tr.sourcingEyebrow}
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl">
                {tr.sourcingTitle}
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SOURCING_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-white/[0.08] bg-[#141414] p-5"
              >
                <div className="font-serif text-4xl font-bold text-white">
                  {stat.value}
                </div>
                <p className="mt-2 text-sm font-semibold text-[#ff242e]">
                  {t(stat.label)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#8f8f8f]">
                  {t(stat.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Invitation Banner */}
      <section className="mx-auto mt-12 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="card-luxury flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:p-10 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-bold text-white sm:text-3xl">
              {tr.ctaTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a3a3a3]">
              {tr.ctaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={openReservation}
              className="btn-crimson rounded-full px-7 py-3 text-sm font-semibold text-white"
            >
              {tr.ctaPrimary}
            </button>
            <Link
              to={ROUTES.MENU}
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-[#151515] transition-colors hover:bg-white/90"
            >
              {tr.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
