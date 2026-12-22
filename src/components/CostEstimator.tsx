import {
  ArrowRight,
  Check,
  MessageCircle,
  Minus,
  PhoneCall,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  ALL_AREAS,
  BRAND_INFO,
  buildWhatsAppBookingUrl,
  calculateShiftingEstimate,
  EstimatorState,
  formatBDT,
  formatDigits,
  getAreaLabel,
  isInterdistrictArea,
  Language,
  PROPERTY_SIZE_OPTIONS,
  PropertySizeId,
  RouteScopeId,
  SERVICE_CATEGORY_LABELS,
  ServiceCategoryId,
} from '../data/packngoData';
import { UI_COPY } from '../data/uiCopy';

interface CostEstimatorProps {
  lang: Language;
  state: EstimatorState;
  onChange: (patch: Partial<EstimatorState>) => void;
  onReset: () => void;
  onOpenBooking: () => void;
}

export function CostEstimator({
  lang,
  state,
  onChange,
  onReset,
  onOpenBooking,
}: CostEstimatorProps) {
  const t = UI_COPY[lang].estimator;
  const estimate = calculateShiftingEstimate(state, lang);
  const whatsappUrl = buildWhatsAppBookingUrl({ state, estimate, lang });

  const updateAddon = <K extends keyof EstimatorState['addons']>(
    key: K,
    value: EstimatorState['addons'][K],
  ) => {
    onChange({
      addons: {
        ...state.addons,
        [key]: value,
      },
    });
  };

  return (
    <section id="estimator" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0E1D5C] mb-2">{t.kicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2] tracking-[-0.015em]">
              {t.heading}
            </h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A5678] hover:text-[#07103F] transition-colors self-start sm:self-auto cursor-pointer py-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.reset}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Controls Panel */}
          <div className="lg:col-span-7 space-y-8 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5 sm:p-7">
            {/* Step 1: Service Category */}
            <div>
              <h3 className="text-base font-bold text-[#07103F] mb-3">{t.step1}</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategoryId[]).map((cat) => {
                  const active = state.serviceCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => onChange({ serviceCategory: cat })}
                      className={`px-3 py-2.5 rounded-lg text-sm font-bold border transition-colors duration-150 cursor-pointer whitespace-nowrap truncate ${
                        active
                          ? 'bg-[#07103F] text-[#FFC20E] border-[#07103F]'
                          : 'bg-white text-[#1E2B58] border-slate-200 hover:border-[#07103F]/40'
                      }`}
                    >
                      {SERVICE_CATEGORY_LABELS[cat][lang]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Property / Office Size */}
            <div>
              <h3 className="text-base font-bold text-[#07103F] mb-3">{t.step2}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                {PROPERTY_SIZE_OPTIONS.map((opt) => {
                  const active = state.propertySize === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => onChange({ propertySize: opt.id as PropertySizeId })}
                      className={`text-left p-3.5 rounded-xl border transition-colors duration-150 cursor-pointer ${
                        active
                          ? 'bg-[#07103F] text-white border-[#07103F]'
                          : 'bg-white text-[#0B1333] border-slate-200 hover:border-[#07103F]/40'
                      }`}
                    >
                      <span
                        className={`block text-sm font-bold ${
                          active ? 'text-[#FFC20E]' : 'text-[#07103F]'
                        }`}
                      >
                        {opt.label[lang]}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-slate-200' : 'text-[#4A5678]'
                        }`}
                      >
                        {opt.sublabel[lang]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Route & Areas */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#07103F]">{t.step3}</h3>

                <div className="inline-flex p-1 bg-white rounded-lg border border-slate-200">
                  {(
                    [
                      { id: 'dhaka', label: t.routeDhaka },
                      { id: 'interdistrict', label: t.routeInterdistrict },
                    ] as { id: RouteScopeId; label: string }[]
                  ).map((routeOpt) => (
                    <button
                      key={routeOpt.id}
                      type="button"
                      onClick={() => onChange({ routeScope: routeOpt.id })}
                      className={`px-3 py-1.5 rounded-md text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        state.routeScope === routeOpt.id
                          ? 'bg-[#07103F] text-[#FFC20E]'
                          : 'text-[#4A5678] hover:text-[#07103F]'
                      }`}
                    >
                      {routeOpt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="est-pickup-area"
                    className="block text-xs font-semibold text-[#4A5678] mb-1.5"
                  >
                    {t.pickupAreaLabel}
                  </label>
                  <select
                    id="est-pickup-area"
                    value={state.pickupAreaId}
                    onChange={(e) => {
                      const id = e.target.value;
                      onChange({
                        pickupAreaId: id,
                        routeScope:
                          isInterdistrictArea(id) || isInterdistrictArea(state.dropAreaId)
                            ? 'interdistrict'
                            : 'dhaka',
                      });
                    }}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                  >
                    {ALL_AREAS.map((area) => (
                      <option key={`est-p-${area.id}`} value={area.id}>
                        {area.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="est-drop-area"
                    className="block text-xs font-semibold text-[#4A5678] mb-1.5"
                  >
                    {t.dropAreaLabel}
                  </label>
                  <select
                    id="est-drop-area"
                    value={state.dropAreaId}
                    onChange={(e) => {
                      const id = e.target.value;
                      onChange({
                        dropAreaId: id,
                        routeScope:
                          isInterdistrictArea(id) || isInterdistrictArea(state.pickupAreaId)
                            ? 'interdistrict'
                            : 'dhaka',
                      });
                    }}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                  >
                    {ALL_AREAS.map((area) => (
                      <option key={`est-d-${area.id}`} value={area.id}>
                        {area.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Floor & Lift Controls */}
              {state.serviceCategory !== 'ac-cleaning' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  {/* Pickup floor */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#4A5678]">{t.pickupFloorLabel}</p>
                      <p className="font-mono-num text-base font-bold text-[#07103F] mt-0.5">
                        {state.pickupFloor === 0
                          ? t.groundFloor
                          : t.floorSuffix(formatDigits(state.pickupFloor, lang))}
                      </p>
                      <button
                        type="button"
                        onClick={() => onChange({ hasPickupLift: !state.hasPickupLift })}
                        className="mt-1.5 text-xs font-semibold text-[#0E1D5C] underline underline-offset-2 cursor-pointer"
                      >
                        {state.hasPickupLift ? t.liftYesToggle : t.liftNoToggle}
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={t.pickupFloorDec}
                        onClick={() =>
                          onChange({ pickupFloor: Math.max(0, state.pickupFloor - 1) })
                        }
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={t.pickupFloorInc}
                        onClick={() =>
                          onChange({ pickupFloor: Math.min(18, state.pickupFloor + 1) })
                        }
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Drop floor */}
                  <div className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#4A5678]">{t.dropFloorLabel}</p>
                      <p className="font-mono-num text-base font-bold text-[#07103F] mt-0.5">
                        {state.dropFloor === 0
                          ? t.groundFloor
                          : t.floorSuffix(formatDigits(state.dropFloor, lang))}
                      </p>
                      <button
                        type="button"
                        onClick={() => onChange({ hasDropLift: !state.hasDropLift })}
                        className="mt-1.5 text-xs font-semibold text-[#0E1D5C] underline underline-offset-2 cursor-pointer"
                      >
                        {state.hasDropLift ? t.liftYesToggle : t.liftNoToggle}
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label={t.dropFloorDec}
                        onClick={() => onChange({ dropFloor: Math.max(0, state.dropFloor - 1) })}
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label={t.dropFloorInc}
                        onClick={() => onChange({ dropFloor: Math.min(18, state.dropFloor + 1) })}
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Step 4: Add-on Services */}
            <div>
              <h3 className="text-base font-bold text-[#07103F] mb-3">{t.step4}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {state.serviceCategory !== 'ac-cleaning' && (
                  <>
                    <button
                      type="button"
                      onClick={() => updateAddon('fullPacking', !state.addons.fullPacking)}
                      aria-pressed={state.addons.fullPacking}
                      className={`text-left p-4 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        state.addons.fullPacking
                          ? 'bg-[#07103F] text-white border-[#07103F]'
                          : 'bg-white text-[#0B1333] border-slate-200 hover:border-[#07103F]/40'
                      }`}
                    >
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            state.addons.fullPacking ? 'text-[#FFC20E]' : 'text-[#07103F]'
                          }`}
                        >
                          {t.packingTitle}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            state.addons.fullPacking ? 'text-slate-200' : 'text-[#4A5678]'
                          }`}
                        >
                          {t.packingSub}
                        </p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                          state.addons.fullPacking
                            ? 'bg-[#FFC20E] border-[#FFC20E] text-[#07103F]'
                            : 'border-slate-300'
                        }`}
                      >
                        {state.addons.fullPacking && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => updateAddon('furnitureSetup', !state.addons.furnitureSetup)}
                      aria-pressed={state.addons.furnitureSetup}
                      className={`text-left p-4 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        state.addons.furnitureSetup
                          ? 'bg-[#07103F] text-white border-[#07103F]'
                          : 'bg-white text-[#0B1333] border-slate-200 hover:border-[#07103F]/40'
                      }`}
                    >
                      <div>
                        <p
                          className={`text-sm font-bold ${
                            state.addons.furnitureSetup ? 'text-[#FFC20E]' : 'text-[#07103F]'
                          }`}
                        >
                          {t.setupTitle}
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            state.addons.furnitureSetup ? 'text-slate-200' : 'text-[#4A5678]'
                          }`}
                        >
                          {t.setupSub}
                        </p>
                      </div>
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                          state.addons.furnitureSetup
                            ? 'bg-[#FFC20E] border-[#FFC20E] text-[#07103F]'
                            : 'border-slate-300'
                        }`}
                      >
                        {state.addons.furnitureSetup && (
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        )}
                      </span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => updateAddon('deepCleaning', !state.addons.deepCleaning)}
                  aria-pressed={state.addons.deepCleaning}
                  className={`text-left p-4 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                    state.addons.deepCleaning
                      ? 'bg-[#07103F] text-white border-[#07103F]'
                      : 'bg-white text-[#0B1333] border-slate-200 hover:border-[#07103F]/40'
                  }`}
                >
                  <div>
                    <p
                      className={`text-sm font-bold ${
                        state.addons.deepCleaning ? 'text-[#FFC20E]' : 'text-[#07103F]'
                      }`}
                    >
                      {t.cleaningTitle}
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        state.addons.deepCleaning ? 'text-slate-200' : 'text-[#4A5678]'
                      }`}
                    >
                      {t.cleaningSub}
                    </p>
                  </div>
                  <span
                    className={`w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                      state.addons.deepCleaning
                        ? 'bg-[#FFC20E] border-[#FFC20E] text-[#07103F]'
                        : 'border-slate-300'
                    }`}
                  >
                    {state.addons.deepCleaning && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </span>
                </button>

                {/* AC Count Stepper */}
                <div className="p-4 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold text-[#07103F]">{t.acTitle}</p>
                    <p className="text-xs text-[#4A5678] mt-0.5">{t.acSub}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label={t.acDec}
                      onClick={() =>
                        updateAddon('acCount', Math.max(0, state.addons.acCount - 1))
                      }
                      className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono-num text-base font-bold text-[#07103F] w-6 text-center">
                      {formatDigits(state.addons.acCount, lang)}
                    </span>
                    <button
                      type="button"
                      aria-label={t.acInc}
                      onClick={() =>
                        updateAddon('acCount', Math.min(6, state.addons.acCount + 1))
                      }
                      className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Midnight Navy Live Estimate Summary */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24 rounded-2xl bg-[#07103F] text-white p-6 sm:p-7 border border-[#07103F]">
            <p className="text-xs font-semibold text-[#FFC20E] mb-1.5">{t.summaryKicker}</p>
            <h3 className="text-xl font-bold text-white mb-5">
              {getAreaLabel(state.pickupAreaId, lang)} → {getAreaLabel(state.dropAreaId, lang)}
            </h3>

            {/* Live Tabular BDT Estimate */}
            <div className="pb-5 mb-5 border-b border-white/15">
              <p className="text-xs text-slate-300 mb-1">{t.budgetRange}</p>
              <p className="font-mono-num text-3xl sm:text-4xl font-bold text-[#FFC20E] tracking-tight">
                {formatBDT(estimate.minTotal, lang)} – {formatBDT(estimate.maxTotal, lang)}
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">{t.disclaimer}</p>
            </div>

            {/* Recommended Logistics Spec */}
            <div className="space-y-2 pb-5 mb-5 border-b border-white/15 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">{t.recVehicle}</span>
                <span className="font-semibold text-white text-right">
                  {estimate.recommendedVehicle}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">{t.recCrew}</span>
                <span className="font-semibold text-white text-right">
                  {estimate.recommendedCrew}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">{t.recTime}</span>
                <span className="font-semibold text-white text-right">
                  {estimate.estimatedTime}
                </span>
              </div>
            </div>

            {/* Itemized Breakdown */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-300 mb-3">{t.breakdown}</p>
              <ul className="space-y-2 text-sm">
                {estimate.lineItems.map((item) => (
                  <li key={item.label} className="flex items-start justify-between gap-4">
                    <span className="text-slate-200 leading-snug">{item.label}</span>
                    <span className="font-mono-num font-semibold text-white whitespace-nowrap shrink-0">
                      {formatBDT(item.amount, lang)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Conversion Actions */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={onOpenBooking}
                className="w-full py-3.5 px-5 rounded-lg bg-[#FFC20E] hover:bg-[#E6AB00] text-[#07103F] font-bold text-sm sm:text-base inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>{t.bookCallbackCta}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#FFC20E]" />
                <span>{t.sendWhatsappCta}</span>
              </a>

              <div className="pt-2 flex items-center justify-center gap-4 text-xs text-slate-300">
                <a
                  href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
                  className="inline-flex items-center gap-1.5 hover:text-[#FFC20E] transition-colors font-mono-num"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#FFC20E]" />
                  {BRAND_INFO.primaryPhoneDisplay}
                </a>
                <span aria-hidden="true">/</span>
                <a
                  href={`tel:${BRAND_INFO.secondaryPhoneRaw}`}
                  className="hover:text-[#FFC20E] transition-colors font-mono-num"
                >
                  {BRAND_INFO.secondaryPhoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
