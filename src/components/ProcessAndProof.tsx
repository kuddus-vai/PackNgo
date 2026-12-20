import { ChevronDown, MapPin, Search } from 'lucide-react';
import { useState } from 'react';
import {
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  PROCESS_STEPS,
  SERVICE_ZONES,
  ServiceZone,
} from '../data/packngoData';

interface ProcessAndProofProps {
  onSelectArea: (area: string) => void;
}

export function ProcessAndProof({ onSelectArea }: ProcessAndProofProps) {
  const [selectedZone, setSelectedZone] = useState<'সব এলাকা' | ServiceZone['zone']>('সব এলাকা');
  const [areaQuery, setAreaQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const normalizedQuery = areaQuery.trim().toLowerCase();
  const filteredZones = SERVICE_ZONES.filter(
    (z) => selectedZone === 'সব এলাকা' || z.zone === selectedZone,
  )
    .map((z) => ({
      ...z,
      areas: z.areas.filter((a) => !normalizedQuery || a.toLowerCase().includes(normalizedQuery)),
    }))
    .filter((z) => z.areas.length > 0);

  return (
    <>
      {/* 1. Supervised 4-Step Process + Claim-Adjacent Dhaka Proof */}
      <section id="process" className="py-16 lg:py-24 bg-[#07103F] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-semibold text-[#FFC20E] mb-2">
              কাজের ধাপ · গোছানো ও সুপারভাইজড পদ্ধতি
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white leading-[1.2] tracking-[-0.015em]">
              যেভাবে ৪ ধাপে আপনার শিফটিং সম্পন্ন করে packNgo
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl p-6 bg-[#0E1D5C]/80 border border-white/12 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-num text-2xl font-bold text-[#FFC20E] block mb-4">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-bold text-white mb-2.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200/90 leading-[1.7]">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Adjacent Proof / Attributable Dhaka Customer Stories */}
          <div className="pt-12 border-t border-white/12">
            <div className="max-w-2xl mb-10">
              <p className="text-sm font-semibold text-[#FFC20E] mb-2">
                গ্রাহকদের অভিজ্ঞতা · ঢাকা জুড়ে সফল শিফটিং
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                যাঁরা দুশ্চিন্তা ছেড়ে packNgo-র ওপর ভরসা করেছেন
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="rounded-2xl p-6 bg-white text-[#0B1333] flex flex-col justify-between gap-5"
                >
                  <div>
                    <p className="text-xs font-semibold text-[#0E1D5C] mb-3">
                      {review.route} · {review.serviceUsed}
                    </p>
                    <blockquote className="text-[15px] text-[#1E2B58] leading-[1.75]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-[#07103F] mb-2">
                      ফলাফল: {review.outcome}
                    </p>
                    <p className="text-sm font-bold text-[#07103F]">{review.name}</p>
                    <p className="text-xs text-[#4A5678] mt-0.5">{review.roleAndArea}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Dhaka & Nationwide Coverage Explorer */}
      <section className="py-16 lg:py-24 bg-[#F4F6FB] border-b border-slate-200/80">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0E1D5C] mb-2">
                সার্ভিস এরিয়া · ঢাকা ও সারাদেশে কভারেজ
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2]">
                আপনার এলাকা বেছে নিয়ে সরাসরি শিফটিং হিসাব শুরু করুন
              </h2>
            </div>

            {/* Area Search */}
            <div className="relative w-full lg:w-72">
              <Search className="w-4 h-4 text-[#4A5678] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={areaQuery}
                onChange={(e) => setAreaQuery(e.target.value)}
                placeholder="এলাকার নাম খুঁজুন (যেমন: উত্তরা)"
                aria-label="সার্ভিস এলাকা খুঁজুন"
                className="w-full h-11 pl-10 pr-4 rounded-lg border border-slate-300 bg-white text-sm text-[#0B1333] placeholder:text-slate-400 focus:outline-none focus:border-[#07103F]"
              />
            </div>
          </div>

          {/* Zone Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {(['সব এলাকা', ...SERVICE_ZONES.map((z) => z.zone)] as const).map((zoneName) => {
              const active = selectedZone === zoneName;
              return (
                <button
                  key={zoneName}
                  type="button"
                  onClick={() => setSelectedZone(zoneName)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#07103F] text-[#FFC20E] border-[#07103F]'
                      : 'bg-white text-[#1E2B58] border-slate-200 hover:border-[#07103F]/40'
                  }`}
                >
                  {zoneName}
                </button>
              );
            })}
          </div>

          {filteredZones.length === 0 ? (
            <div className="rounded-xl bg-white border border-slate-200 p-8 text-center">
              <p className="text-base font-semibold text-[#07103F]">
                “{areaQuery}” নামে তালিকায় সরাসরি মিল পাওয়া যায়নি, তবে আমরা সারাদেশে সার্ভিস দিই।
              </p>
              <button
                type="button"
                onClick={() => setAreaQuery('')}
                className="mt-3 text-sm font-bold text-[#0E1D5C] underline underline-offset-4 cursor-pointer"
              >
                সব এলাকা আবার দেখুন
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredZones.map((group) => (
                <div
                  key={group.zone}
                  className="bg-white rounded-2xl p-6 border border-slate-200"
                >
                  <h3 className="text-base font-bold text-[#07103F] pb-3 mb-4 border-b border-slate-200">
                    {group.zone}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.areas.map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => onSelectArea(area)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F4F6FB] hover:bg-[#FFC20E] text-[#07103F] text-sm font-medium transition-colors duration-150 cursor-pointer"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{area}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Practical Bangla FAQ Section */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <p className="text-sm font-semibold text-[#0E1D5C] mb-2">
              সাধারণ জিজ্ঞাসা · পরিষ্কার উত্তর
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#07103F] leading-[1.2]">
              শিফটিং নিয়ে সবচেয়ে বেশি করা প্রশ্ন ও উত্তর
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-base sm:text-lg font-bold text-[#07103F] group-hover:text-[#0E1D5C]">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#07103F] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-[15px] text-[#4A5678] leading-[1.75]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
