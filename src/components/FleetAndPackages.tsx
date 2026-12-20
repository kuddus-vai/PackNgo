import { ArrowRight, Check, PackageCheck, Truck } from 'lucide-react';
import { useState } from 'react';
import {
  EstimatorState,
  FLEET_VEHICLES,
  FleetVehicle,
  formatBDT,
  SHIFTING_PACKAGES,
} from '../data/packngoData';

interface FleetAndPackagesProps {
  onSelectPreset: (patch: Partial<EstimatorState>) => void;
}

function VehicleSchematicSvg({ type }: { type: FleetVehicle['svgType'] }) {
  if (type === 'pickup-7ft') {
    return (
      <svg
        viewBox="0 0 280 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24"
        aria-hidden="true"
      >
        {/* Ground line */}
        <line x1="18" y1="94" x2="262" y2="94" stroke="#CBD5E1" strokeWidth="2" />
        {/* Cargo bed */}
        <rect x="44" y="42" width="118" height="36" rx="4" fill="#07103F" />
        <rect x="52" y="48" width="102" height="6" rx="2" fill="#FFC20E" />
        {/* Cab */}
        <path d="M166 36H202L222 56V78H166V36Z" fill="#0E1D5C" />
        <path d="M174 42H198L212 56H174V42Z" fill="#E2E8F0" />
        {/* Wheels */}
        <circle cx="84" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
        <circle cx="194" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
        {/* Dimension callout */}
        <line x1="44" y1="26" x2="162" y2="26" stroke="#4A5678" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x="103" y="20" textAnchor="middle" fill="#07103F" fontSize="11" fontWeight="700">
          7 FT · 1 TON
        </text>
      </svg>
    );
  }

  if (type === 'covered-12ft') {
    return (
      <svg
        viewBox="0 0 280 110"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24"
        aria-hidden="true"
      >
        <line x1="14" y1="94" x2="266" y2="94" stroke="#CBD5E1" strokeWidth="2" />
        {/* Covered Box */}
        <rect x="30" y="24" width="144" height="54" rx="5" fill="#07103F" />
        <rect x="30" y="62" width="144" height="7" fill="#FFC20E" />
        <line x1="66" y1="24" x2="66" y2="62" stroke="#1E3385" strokeWidth="1.5" />
        <line x1="102" y1="24" x2="102" y2="62" stroke="#1E3385" strokeWidth="1.5" />
        <line x1="138" y1="24" x2="138" y2="62" stroke="#1E3385" strokeWidth="1.5" />
        {/* Cab */}
        <path d="M178 34H214L236 56V78H178V34Z" fill="#0E1D5C" />
        <path d="M186 41H210L226 56H186V41Z" fill="#E2E8F0" />
        {/* Wheels */}
        <circle cx="76" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
        <circle cx="206" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
        <text x="102" y="16" textAnchor="middle" fill="#07103F" fontSize="11" fontWeight="700">
          12 FT COVERED · 2 TON
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-24"
      aria-hidden="true"
    >
      <line x1="10" y1="94" x2="270" y2="94" stroke="#CBD5E1" strokeWidth="2" />
      {/* Large Covered Box */}
      <rect x="18" y="20" width="166" height="58" rx="5" fill="#07103F" />
      <rect x="18" y="62" width="166" height="8" fill="#FFC20E" />
      <line x1="58" y1="20" x2="58" y2="62" stroke="#1E3385" strokeWidth="1.5" />
      <line x1="98" y1="20" x2="98" y2="62" stroke="#1E3385" strokeWidth="1.5" />
      <line x1="138" y1="20" x2="138" y2="62" stroke="#1E3385" strokeWidth="1.5" />
      {/* Cab */}
      <path d="M188 32H224L248 56V78H188V32Z" fill="#0E1D5C" />
      <path d="M196 39H220L236 56H196V39Z" fill="#E2E8F0" />
      {/* Dual rear wheels + front */}
      <circle cx="56" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
      <circle cx="88" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
      <circle cx="218" cy="82" r="12" fill="#07103F" stroke="#FFC20E" strokeWidth="4" />
      <text x="102" y="13" textAnchor="middle" fill="#07103F" fontSize="11" fontWeight="700">
        14–16 FT HEAVY COVERED · 3–5 TON
      </text>
    </svg>
  );
}

export function FleetAndPackages({ onSelectPreset }: FleetAndPackagesProps) {
  const [activeTab, setActiveTab] = useState<'packages' | 'fleet'>('packages');

  return (
    <section id="fleet-packages" className="py-16 lg:py-24 bg-[#F4F6FB] border-y border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#0E1D5C] mb-2">
              স্বচ্ছ প্যাকেজ ও গাড়ির তালিকা · কোনো দরদামের ঝামেলা নেই
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2] tracking-[-0.015em]">
              আপনার বাসা বা অফিসের মাপ অনুযায়ী গাড়ি ও প্যাকেজ বেছে নিন
            </h2>
          </div>

          {/* Functional Segmented Tab Control */}
          <div
            role="tablist"
            aria-label="প্যাকেজ এবং গাড়ির ধরন পরিবর্তন"
            className="inline-flex items-center p-1 bg-white rounded-xl border border-slate-200 self-start md:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'packages'}
              onClick={() => setActiveTab('packages')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'packages'
                  ? 'bg-[#07103F] text-[#FFC20E]'
                  : 'text-[#4A5678] hover:text-[#07103F]'
              }`}
            >
              <PackageCheck className="w-4 h-4" />
              <span>সার্ভিস প্যাকেজ</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'fleet'}
              onClick={() => setActiveTab('fleet')}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                activeTab === 'fleet'
                  ? 'bg-[#07103F] text-[#FFC20E]'
                  : 'text-[#4A5678] hover:text-[#07103F]'
              }`}
            >
              <Truck className="w-4 h-4" />
              <span>গাড়ির ধরন (ফ্লিট)</span>
            </button>
          </div>
        </div>

        {/* Packages View */}
        {activeTab === 'packages' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5 items-stretch">
            {SHIFTING_PACKAGES.map((pkg, idx) => {
              const isFeatured = Boolean(pkg.featured);
              const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

              return (
                <div
                  key={pkg.id}
                  className={`rounded-2xl p-6 flex flex-col justify-between border transition-colors duration-200 ${spanClass} ${
                    isFeatured
                      ? 'bg-[#07103F] text-white border-[#07103F]'
                      : 'bg-white text-[#0B1333] border-slate-200 hover:border-[#07103F]/30'
                  }`}
                >
                  <div>
                    <p
                      className={`text-xs font-semibold mb-2 ${
                        isFeatured ? 'text-[#FFC20E]' : 'text-[#4A5678]'
                      }`}
                    >
                      {pkg.audience}
                    </p>
                    <h3
                      className={`text-xl font-bold leading-snug mb-4 ${
                        isFeatured ? 'text-white' : 'text-[#07103F]'
                      }`}
                    >
                      {pkg.name}
                    </h3>

                    <div className="pb-4 mb-4 border-b border-current/12">
                      <span
                        className={`text-xs block mb-0.5 ${
                          isFeatured ? 'text-slate-300' : 'text-[#4A5678]'
                        }`}
                      >
                        আনুমানিক শুরু
                      </span>
                      <div className="flex items-baseline gap-1.5">
                        <span
                          className={`font-mono-num text-3xl font-bold ${
                            isFeatured ? 'text-[#FFC20E]' : 'text-[#07103F]'
                          }`}
                        >
                          {formatBDT(pkg.startingPrice)}
                          {pkg.priceSuffix ?? ''}
                        </span>
                        <span
                          className={`text-xs ${isFeatured ? 'text-slate-300' : 'text-[#4A5678]'}`}
                        >
                          / ঢাকার ভেতরে
                        </span>
                      </div>
                    </div>

                    {/* Clean unboxed spec metadata */}
                    <p
                      className={`text-xs font-medium mb-4 leading-relaxed ${
                        isFeatured ? 'text-slate-200' : 'text-[#4A5678]'
                      }`}
                    >
                      {pkg.vehicleLabel} · {pkg.crewLabel} · {pkg.durationLabel}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 text-sm leading-snug">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#FFC20E]' : 'text-[#0E1D5C]'
                            }`}
                          />
                          <span className={isFeatured ? 'text-slate-100' : 'text-[#1E2B58]'}>
                            {inc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPreset(pkg.preset)}
                    className={`w-full py-3 px-4 rounded-lg text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isFeatured
                        ? 'bg-[#FFC20E] text-[#07103F] hover:bg-[#E6AB00]'
                        : 'bg-[#F4F6FB] text-[#07103F] hover:bg-[#07103F] hover:text-white'
                    }`}
                  >
                    <span>প্যাকেজ নির্বাচন করুন</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          /* Fleet Vehicles View */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {FLEET_VEHICLES.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#07103F]/30 flex flex-col justify-between transition-colors duration-200"
              >
                <div>
                  <div className="bg-[#F4F6FB] rounded-xl p-4 mb-5 border border-slate-200/70">
                    <VehicleSchematicSvg type={vehicle.svgType} />
                  </div>

                  <p className="text-xs font-semibold text-[#4A5678] mb-1">
                    {vehicle.capacity} · {vehicle.dimensions}
                  </p>
                  <h3 className="text-xl font-bold text-[#07103F] mb-2">{vehicle.name}</h3>
                  <p className="text-sm text-[#4A5678] mb-4">{vehicle.idealFor}</p>

                  <div className="flex items-baseline justify-between py-3 mb-4 border-y border-slate-200">
                    <span className="text-xs font-medium text-[#4A5678]">ভ্যান ভাড়া শুরু</span>
                    <span className="font-mono-num text-2xl font-bold text-[#07103F]">
                      {formatBDT(vehicle.startingPrice)}
                    </span>
                  </div>

                  <p className="text-xs font-semibold text-[#0E1D5C] mb-3">{vehicle.crewIncluded}</p>

                  <ul className="space-y-2 mb-6">
                    {vehicle.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2 text-sm text-[#1E2B58]">
                        <Check className="w-4 h-4 text-[#0E1D5C] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onSelectPreset({
                      serviceCategory: 'transport',
                      propertySize: vehicle.presetSize,
                    })
                  }
                  className="w-full py-3 px-4 rounded-lg bg-[#07103F] hover:bg-[#112266] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <span>এই গাড়িতে খরচ হিসাব করুন</span>
                  <ArrowRight className="w-4 h-4 text-[#FFC20E]" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
