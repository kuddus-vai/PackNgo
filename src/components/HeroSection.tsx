import { ArrowRight, Calculator, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import {
  ALL_AREAS,
  BRAND_INFO,
  EstimatorState,
  isInterdistrictArea,
  Language,
  SERVICE_CATEGORY_LABELS,
  ServiceCategoryId,
} from '../data/packngoData';
import { UI_COPY } from '../data/uiCopy';

interface HeroSectionProps {
  lang: Language;
  estimator: EstimatorState;
  onUpdateEstimator: (patch: Partial<EstimatorState>) => void;
  onJumpToEstimator: () => void;
  onOpenBooking: () => void;
}

export function HeroSection({
  lang,
  estimator,
  onUpdateEstimator,
  onJumpToEstimator,
  onOpenBooking,
}: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const t = UI_COPY[lang].hero;

  const handleQuickEstimateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onJumpToEstimator();
  };

  return (
    <section id="top" className="relative bg-[#07103F] text-white overflow-hidden">
      {/* Subtle architectural grid lines on Midnight Navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 pt-12 pb-10 lg:pt-16 lg:pb-14">
        {/* Balanced 2-Column Hero Split with items-stretch */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-1"
          >
            <div>
              {/* Quiet unboxed kicker metadata */}
              <p className="text-sm font-medium text-[#FFC20E] tracking-[0.01em] mb-4">
                {t.kicker}
              </p>

              <h1
                className="font-bold text-white leading-[1.15] tracking-[-0.02em] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.5rem)' }}
              >
                {t.headlineStart}
                <span className="text-[#FFC20E]">{t.headlineHighlight}</span>
                {t.headlineEnd}
              </h1>

              <p className="text-base sm:text-lg text-slate-200/95 leading-[1.7] max-w-[54ch] mb-7">
                {t.subtitle}
              </p>

              {/* Single Dominant Primary CTA + Clean Text Hotline */}
              <div className="flex flex-wrap items-center gap-5 mb-8">
                <button
                  type="button"
                  onClick={onOpenBooking}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#FFC20E] hover:bg-[#E6AB00] text-[#07103F] font-bold text-base transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-2.5 py-2 text-white hover:text-[#FFC20E] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <PhoneCall className="w-4 h-4 text-[#FFC20E]" />
                  <span className="text-sm text-slate-300">{t.directCall}</span>
                  <span className="font-mono-num text-base font-semibold tracking-tight">
                    {BRAND_INFO.primaryPhoneDisplay}
                  </span>
                </a>
              </div>
            </div>

            {/* Clean unboxed trust proof line separated by hairline */}
            <div className="pt-6 border-t border-white/12 grid grid-cols-3 gap-4">
              <div>
                <p className="font-mono-num text-xl sm:text-2xl font-bold text-[#FFC20E]">
                  {t.stat1Val}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{t.stat1Label}</p>
              </div>
              <div>
                <p className="font-mono-num text-xl sm:text-2xl font-bold text-white">
                  {t.stat2Val}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{t.stat2Label}</p>
              </div>
              <div>
                <p className="font-mono-num text-xl sm:text-2xl font-bold text-white">
                  {t.stat3Val}
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">{t.stat3Label}</p>
              </div>
            </div>
          </motion.div>

          {/* Right High-Impact Editorial Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/15 bg-[#0E1D5C] min-h-[320px] lg:min-h-[450px]"
          >
            {!heroImgFailed ? (
              <img
                src={BRAND_INFO.images.heroCrew}
                alt={t.heroImgAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0E1D5C] to-[#07103F]">
                <img
                  src={BRAND_INFO.logoPrimary}
                  alt={UI_COPY[lang].nav.logoAlt}
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 rounded-2xl object-cover mb-4 border border-white/20"
                />
                <p className="font-brand text-xl font-bold text-white">{BRAND_INFO.name}</p>
                <p className="text-sm text-[#FFC20E] mt-1">
                  {lang === 'bn' ? BRAND_INFO.taglineBn : BRAND_INFO.taglineEn}
                </p>
              </div>
            )}

            {/* Measured gradient scrim for WCAG AA legibility */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07103F]/90 via-[#07103F]/20 to-transparent"
            />

            {/* Authentic packNgo Brand Mark & Crew Caption */}
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_INFO.logoPrimary}
                  alt={UI_COPY[lang].nav.logoAlt}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-[#FFC20E]/50 shrink-0"
                />
                <div>
                  <p className="font-brand text-sm font-bold tracking-wide text-[#FFC20E]">
                    {BRAND_INFO.taglineEn}
                  </p>
                  <p className="text-sm text-white/95 font-medium">{t.badgeCaption}</p>
                </div>
              </div>
              <ShieldCheck
                className="w-6 h-6 text-[#FFC20E] shrink-0 hidden sm:block"
                aria-hidden="true"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Quick Shifting Starter Strip Directly Below Hero Split */}
        <form
          onSubmit={handleQuickEstimateSubmit}
          aria-label={t.quickFormAria}
          className="mt-8 lg:mt-10 bg-white text-[#0B1333] rounded-xl p-4 sm:p-5 border border-slate-200/90 shadow-lg shadow-black/20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label
                htmlFor="quick-service"
                className="block text-xs font-semibold text-[#4A5678] mb-1.5"
              >
                {t.quickServiceLabel}
              </label>
              <select
                id="quick-service"
                value={estimator.serviceCategory}
                onChange={(e) =>
                  onUpdateEstimator({ serviceCategory: e.target.value as ServiceCategoryId })
                }
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-[#F4F6FB] text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
              >
                {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategoryId[]).map((key) => (
                  <option key={key} value={key}>
                    {SERVICE_CATEGORY_LABELS[key][lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="quick-pickup"
                className="block text-xs font-semibold text-[#4A5678] mb-1.5"
              >
                {t.quickPickupLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#07103F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="quick-pickup"
                  value={estimator.pickupAreaId}
                  onChange={(e) => {
                    const id = e.target.value;
                    onUpdateEstimator({
                      pickupAreaId: id,
                      routeScope:
                        isInterdistrictArea(id) || isInterdistrictArea(estimator.dropAreaId)
                          ? 'interdistrict'
                          : 'dhaka',
                    });
                  }}
                  className="w-full h-11 pl-9 pr-3 rounded-lg border border-slate-300 bg-[#F4F6FB] text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                >
                  {ALL_AREAS.map((area) => (
                    <option key={`pickup-${area.id}`} value={area.id}>
                      {area.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="quick-drop"
                className="block text-xs font-semibold text-[#4A5678] mb-1.5"
              >
                {t.quickDropLabel}
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-[#E6AB00] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  id="quick-drop"
                  value={estimator.dropAreaId}
                  onChange={(e) => {
                    const id = e.target.value;
                    onUpdateEstimator({
                      dropAreaId: id,
                      routeScope:
                        isInterdistrictArea(id) || isInterdistrictArea(estimator.pickupAreaId)
                          ? 'interdistrict'
                          : 'dhaka',
                    });
                  }}
                  className="w-full h-11 pl-9 pr-3 rounded-lg border border-slate-300 bg-[#F4F6FB] text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                >
                  {ALL_AREAS.map((area) => (
                    <option key={`drop-${area.id}`} value={area.id}>
                      {area.label[lang]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-11 px-5 rounded-lg bg-[#07103F] hover:bg-[#112266] text-white font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              <Calculator className="w-4 h-4 text-[#FFC20E]" />
              <span>{t.quickSubmit}</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
