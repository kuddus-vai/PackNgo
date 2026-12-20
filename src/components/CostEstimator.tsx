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
  ALL_POPULAR_AREAS,
  BRAND_INFO,
  buildWhatsAppBookingUrl,
  calculateShiftingEstimate,
  EstimatorState,
  formatBDT,
  PROPERTY_SIZE_OPTIONS,
  PropertySizeId,
  RouteScopeId,
  SERVICE_CATEGORY_LABELS,
  ServiceCategoryId,
  toBanglaDigits,
} from '../data/packngoData';

interface CostEstimatorProps {
  state: EstimatorState;
  onChange: (patch: Partial<EstimatorState>) => void;
  onReset: () => void;
  onOpenBooking: () => void;
}

export function CostEstimator({ state, onChange, onReset, onOpenBooking }: CostEstimatorProps) {
  const estimate = calculateShiftingEstimate(state);
  const whatsappUrl = buildWhatsAppBookingUrl({ state, estimate });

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
            <p className="text-sm font-semibold text-[#0E1D5C] mb-2">
              ইনস্ট্যান্ট কস্ট ক্যালকুলেটর · স্বচ্ছ হিসাব
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2] tracking-[-0.015em]">
              ১ মিনিটে আপনার শিফটিংয়ের আনুমানিক খরচ হিসাব করুন
            </h2>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4A5678] hover:text-[#07103F] transition-colors self-start sm:self-auto cursor-pointer py-2"
          >
            <RotateCcw className="w-4 h-4" />
            <span>রিসেট করুন</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Interactive Controls Panel */}
          <div className="lg:col-span-7 space-y-8 rounded-2xl border border-slate-200 bg-[#F8FAFD] p-5 sm:p-7">
            {/* Step 1: Service Category */}
            <div>
              <h3 className="text-base font-bold text-[#07103F] mb-3">
                ০১. সেবার ধরন নির্বাচন করুন
              </h3>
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
                      {SERVICE_CATEGORY_LABELS[cat]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Property / Office Size */}
            <div>
              <h3 className="text-base font-bold text-[#07103F] mb-3">
                ০২. বাসা বা অফিসের আকার
              </h3>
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
                        {opt.label}
                      </span>
                      <span
                        className={`block text-xs mt-0.5 ${
                          active ? 'text-slate-200' : 'text-[#4A5678]'
                        }`}
                      >
                        {opt.sublabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Route & Areas */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-base font-bold text-[#07103F]">
                  ০৩. লোকেশন ও ফ্লোরের তথ্য
                </h3>

                <div className="inline-flex p-1 bg-white rounded-lg border border-slate-200">
                  {(
                    [
                      { id: 'dhaka', label: 'ঢাকার ভেতরে' },
                      { id: 'interdistrict', label: 'আন্তঃজেলা (ঢাকার বাইরে)' },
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
                    পিকআপ এলাকা (বর্তমান ঠিকানা)
                  </label>
                  <select
                    id="est-pickup-area"
                    value={state.pickupArea}
                    onChange={(e) => onChange({ pickupArea: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                  >
                    {ALL_POPULAR_AREAS.map((area) => (
                      <option key={`est-p-${area}`} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="est-drop-area"
                    className="block text-xs font-semibold text-[#4A5678] mb-1.5"
                  >
                    ড্রপ এলাকা (নতুন ঠিকানা)
                  </label>
                  <select
                    id="est-drop-area"
                    value={state.dropArea}
                    onChange={(e) => onChange({ dropArea: e.target.value })}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-semibold text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                  >
                    {ALL_POPULAR_AREAS.map((area) => (
                      <option key={`est-d-${area}`} value={area}>
                        {area}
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
                      <p className="text-xs font-semibold text-[#4A5678]">পিকআপ ফ্লোর</p>
                      <p className="font-mono-num text-base font-bold text-[#07103F] mt-0.5">
                        {state.pickupFloor === 0
                          ? 'নিচতলা'
                          : `${toBanglaDigits(state.pickupFloor)} তলা`}
                      </p>
                      <button
                        type="button"
                        onClick={() => onChange({ hasPickupLift: !state.hasPickupLift })}
                        className="mt-1.5 text-xs font-semibold text-[#0E1D5C] underline underline-offset-2 cursor-pointer"
                      >
                        {state.hasPickupLift ? 'লিফট আছে (বদলান)' : 'লিফট নেই (বদলান)'}
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="পিকআপ ফ্লোর কমান"
                        onClick={() =>
                          onChange({ pickupFloor: Math.max(0, state.pickupFloor - 1) })
                        }
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="পিকআপ ফ্লোর বাড়ান"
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
                      <p className="text-xs font-semibold text-[#4A5678]">নতুন বাসার ফ্লোর</p>
                      <p className="font-mono-num text-base font-bold text-[#07103F] mt-0.5">
                        {state.dropFloor === 0
                          ? 'নিচতলা'
                          : `${toBanglaDigits(state.dropFloor)} তলা`}
                      </p>
                      <button
                        type="button"
                        onClick={() => onChange({ hasDropLift: !state.hasDropLift })}
                        className="mt-1.5 text-xs font-semibold text-[#0E1D5C] underline underline-offset-2 cursor-pointer"
                      >
                        {state.hasDropLift ? 'লিফট আছে (বদলান)' : 'লিফট নেই (বদলান)'}
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="ড্রপ ফ্লোর কমান"
                        onClick={() => onChange({ dropFloor: Math.max(0, state.dropFloor - 1) })}
                        className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="ড্রপ ফ্লোর বাড়ান"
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
              <h3 className="text-base font-bold text-[#07103F] mb-3">
                ০৪. অতিরিক্ত প্রফেশনাল সাপোর্ট যোগ করুন
              </h3>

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
                          ফুল প্যাকিং ম্যাটেরিয়াল
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            state.addons.fullPacking ? 'text-slate-200' : 'text-[#4A5678]'
                          }`}
                        >
                          বাবল র‍্যাপ, স্ট্রেচ ফিল্ম, কার্টন ও লেবেলিং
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
                          ফার্নিচার খোলা ও ফিটিং
                        </p>
                        <p
                          className={`text-xs mt-0.5 ${
                            state.addons.furnitureSetup ? 'text-slate-200' : 'text-[#4A5678]'
                          }`}
                        >
                          খাট, আলমারি, ডাইনিং ও ওয়াল টিভি সেটআপ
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
                      মুভ-ইন / মুভ-আউট ডিপ ক্লিনিং
                    </p>
                    <p
                      className={`text-xs mt-0.5 ${
                        state.addons.deepCleaning ? 'text-slate-200' : 'text-[#4A5678]'
                      }`}
                    >
                      ফ্লোর, কিচেন, বাথরুম ও গ্লাস সম্পূর্ণ পরিষ্কার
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
                    <p className="text-sm font-bold text-[#07103F]">এসি সার্ভিসিং / শিফটিং</p>
                    <p className="text-xs text-[#4A5678] mt-0.5">
                      গ্যাস লক খোলা, ওয়াশ ও ফিটিং
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      aria-label="এসি সংখ্যা কমান"
                      onClick={() =>
                        updateAddon('acCount', Math.max(0, state.addons.acCount - 1))
                      }
                      className="w-9 h-9 rounded-lg border border-slate-300 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-mono-num text-base font-bold text-[#07103F] w-6 text-center">
                      {toBanglaDigits(state.addons.acCount)}
                    </span>
                    <button
                      type="button"
                      aria-label="এসি সংখ্যা বাড়ান"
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
            <p className="text-xs font-semibold text-[#FFC20E] mb-1.5">
              আনুমানিক খরচের সারসংক্ষেপ
            </p>
            <h3 className="text-xl font-bold text-white mb-5">
              {state.pickupArea} → {state.dropArea}
            </h3>

            {/* Live Tabular BDT Estimate */}
            <div className="pb-5 mb-5 border-b border-white/15">
              <p className="text-xs text-slate-300 mb-1">সম্ভাব্য বাজেট রেঞ্জ</p>
              <p className="font-mono-num text-3xl sm:text-4xl font-bold text-[#FFC20E] tracking-tight">
                {formatBDT(estimate.minTotal)} – {formatBDT(estimate.maxTotal)}
              </p>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                মালামালের চূড়ান্ত তালিকা দেখে ফ্রি ফিক্সড কোটেশন নিশ্চিত করা হবে।
              </p>
            </div>

            {/* Recommended Logistics Spec */}
            <div className="space-y-2 pb-5 mb-5 border-b border-white/15 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">প্রস্তাবিত গাড়ি</span>
                <span className="font-semibold text-white text-right">
                  {estimate.recommendedVehicle}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">টিম সাপোর্ট</span>
                <span className="font-semibold text-white text-right">
                  {estimate.recommendedCrew}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-300">সম্ভাব্য সময়</span>
                <span className="font-semibold text-white text-right">
                  {estimate.estimatedTime}
                </span>
              </div>
            </div>

            {/* Itemized Breakdown */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-slate-300 mb-3">খরচের বিভাজন</p>
              <ul className="space-y-2 text-sm">
                {estimate.lineItems.map((item) => (
                  <li key={item.label} className="flex items-start justify-between gap-4">
                    <span className="text-slate-200 leading-snug">{item.label}</span>
                    <span className="font-mono-num font-semibold text-white whitespace-nowrap shrink-0">
                      {formatBDT(item.amount)}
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
                <span>বুকিং ও ফ্রি কল ব্যাক নিন</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#FFC20E]" />
                <span>হোয়াটসঅ্যাপে এই হিসাব পাঠান</span>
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
