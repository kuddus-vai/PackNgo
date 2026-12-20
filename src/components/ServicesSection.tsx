import { ArrowUpRight, Check } from 'lucide-react';
import { useState } from 'react';
import { BRAND_INFO, EstimatorState, SERVICE_PILLARS, ServicePillar } from '../data/packngoData';

interface ServicesSectionProps {
  onApplyServicePreset: (patch: Partial<EstimatorState>) => void;
}

export function ServicesSection({ onApplyServicePreset }: ServicesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const renderCardMedia = (service: ServicePillar) => {
    if (service.usesTruckBrandArt) {
      return (
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#07103F] border border-[#07103F]/10 flex items-center justify-center p-4">
          <img
            src={BRAND_INFO.logoTruck}
            alt="packNgo সেফ কাভার্ড ভ্যান ট্রান্সপোর্টেশন ব্র্যান্ড লোগো"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain max-h-[220px]"
          />
        </div>
      );
    }

    if (service.image && !failedImages[service.id]) {
      return (
        <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0E1D5C]">
          <img
            src={service.image}
            alt={service.imageAlt ?? service.title}
            referrerPolicy="no-referrer"
            loading="lazy"
            onError={() => markImageFailed(service.id)}
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      );
    }

    return (
      <div className="aspect-[16/10] w-full rounded-xl bg-gradient-to-br from-[#07103F] to-[#1A2D7A] flex flex-col items-center justify-center p-6 text-center text-white">
        <span className="font-mono-num text-3xl font-bold text-[#FFC20E]">{service.number}</span>
        <span className="text-base font-semibold mt-2">{service.title}</span>
      </div>
    );
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Editorial Section Header */}
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#0E1D5C] mb-2">
            আমাদের মূল সেবাসমূহ · এক ঠিকানায় সম্পূর্ণ সমাধান
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2] tracking-[-0.015em]">
            আলাদা গাড়ি, মিস্ত্রি বা ক্লিনার খোঁজার ঝামেলা নেই
          </h2>
          <p className="text-base text-[#4A5678] leading-[1.7] mt-3">
            বাসা বদল থেকে শুরু করে এসি খোলা-লাগানো এবং নতুন ঘর পরিষ্কার করা—সব দায়িত্ব সামলাবে
            packNgo-র নিজস্ব অভিজ্ঞ টিম।
          </p>
        </div>

        {/* Asymmetric 12-Column Editorial Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {SERVICE_PILLARS.map((service, index) => {
            const spanClass =
              index === 0 || index === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            const isDarkHighlight = index === 1;

            return (
              <article
                key={service.id}
                className={`group rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6 border transition-colors duration-200 ${spanClass} ${
                  isDarkHighlight
                    ? 'bg-[#07103F] text-white border-[#07103F]'
                    : 'bg-[#F8FAFD] text-[#0B1333] border-slate-200 hover:border-[#07103F]/30'
                }`}
              >
                <div className="space-y-5">
                  {renderCardMedia(service)}

                  <div>
                    <div className="flex items-baseline gap-2.5 mb-2">
                      <span
                        className={`font-mono-num text-sm font-bold ${
                          isDarkHighlight ? 'text-[#FFC20E]' : 'text-[#0E1D5C]'
                        }`}
                      >
                        {service.number}.
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          isDarkHighlight ? 'text-slate-300' : 'text-[#4A5678]'
                        }`}
                      >
                        {service.subtitle}
                      </span>
                    </div>

                    <h3
                      className={`text-2xl font-bold leading-snug mb-2.5 ${
                        isDarkHighlight ? 'text-white' : 'text-[#07103F]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`text-[15px] leading-[1.7] ${
                        isDarkHighlight ? 'text-slate-200' : 'text-[#4A5678]'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-current/10">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-1 ${
                            isDarkHighlight ? 'text-[#FFC20E]' : 'text-[#0E1D5C]'
                          }`}
                        />
                        <span className={isDarkHighlight ? 'text-slate-100' : 'text-[#1E2B58]'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onApplyServicePreset(service.presetPatch)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                      isDarkHighlight
                        ? 'bg-[#FFC20E] text-[#07103F] hover:bg-[#E6AB00]'
                        : 'bg-[#07103F] text-white hover:bg-[#112266]'
                    }`}
                  >
                    <span>{service.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
