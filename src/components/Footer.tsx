import { Facebook, Mail, MessageCircle, PhoneCall } from 'lucide-react';
import { BRAND_INFO, Language } from '../data/packngoData';
import { UI_COPY } from '../data/uiCopy';

interface FooterProps {
  lang: Language;
  onOpenBooking: () => void;
}

export function Footer({ lang, onOpenBooking }: FooterProps) {
  const t = UI_COPY[lang].footer;

  return (
    <>
      {/* Direct Conversion Callout Band */}
      <section id="contact" className="bg-[#FFC20E] text-[#07103F] py-14 lg:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-[#07103F]/80 mb-2">{t.ctaKicker}</p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.2] text-[#07103F]">
              {t.ctaHeading}
            </h2>
            <p className="text-base text-[#07103F]/85 mt-3 leading-relaxed">
              {BRAND_INFO.serviceHours[lang]} · {t.ctaNote}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <a
              href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
              className="px-6 py-3.5 rounded-lg bg-[#07103F] hover:bg-[#112266] text-white font-bold text-base inline-flex items-center justify-center gap-2.5 transition-colors whitespace-nowrap"
            >
              <PhoneCall className="w-4 h-4 text-[#FFC20E]" />
              <span className="font-mono-num">{BRAND_INFO.primaryPhoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={onOpenBooking}
              className="px-6 py-3.5 rounded-lg bg-white hover:bg-slate-50 text-[#07103F] font-bold text-base border border-[#07103F]/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.onlineFormBtn}
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Deep Midnight Navy Footer */}
      <footer className="bg-[#07103F] text-slate-300 pt-14 pb-24 md:pb-12 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <img
                  src={BRAND_INFO.logoPrimary}
                  alt={UI_COPY[lang].nav.logoAlt}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-xl object-cover border border-[#FFC20E]/40"
                />
                <div>
                  <span className="font-brand text-2xl font-extrabold text-white block leading-none">
                    packN<span className="text-[#FFC20E]">go</span>
                  </span>
                  <span className="font-brand text-xs font-bold tracking-wider text-[#FFC20E] mt-1 block">
                    {BRAND_INFO.taglineEn}
                  </span>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-[1.75] max-w-md">{t.brandSummary}</p>
            </div>

            {/* Quick Links */}
            <div className="md:col-span-3">
              <h3 className="text-sm font-bold text-white mb-4">{t.quickLinksTitle}</h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a href="#services" className="hover:text-[#FFC20E] transition-colors">
                    {t.linkShifting}
                  </a>
                </li>
                <li>
                  <a href="#fleet-packages" className="hover:text-[#FFC20E] transition-colors">
                    {t.linkFleet}
                  </a>
                </li>
                <li>
                  <a href="#estimator" className="hover:text-[#FFC20E] transition-colors">
                    {t.linkEstimator}
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#FFC20E] transition-colors">
                    {t.linkProcess}
                  </a>
                </li>
              </ul>
            </div>

            {/* Direct Contact Details */}
            <div className="md:col-span-4 space-y-3">
              <h3 className="text-sm font-bold text-white mb-4">{t.contactTitle}</h3>

              <a
                href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
                className="flex items-center gap-2.5 text-sm hover:text-[#FFC20E] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#FFC20E] shrink-0" />
                <span className="font-mono-num font-semibold text-white">
                  {BRAND_INFO.primaryPhoneDisplay}
                </span>
                <span className="text-xs text-slate-400">{t.callWhatsappTag}</span>
              </a>

              <a
                href={`tel:${BRAND_INFO.secondaryPhoneRaw}`}
                className="flex items-center gap-2.5 text-sm hover:text-[#FFC20E] transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-[#FFC20E] shrink-0" />
                <span className="font-mono-num font-semibold text-white">
                  {BRAND_INFO.secondaryPhoneDisplay}
                </span>
                <span className="text-xs text-slate-400">{t.hotline2Tag}</span>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="flex items-center gap-2.5 text-sm hover:text-[#FFC20E] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#FFC20E] shrink-0" />
                <span className="font-brand text-slate-200">{BRAND_INFO.email}</span>
              </a>

              <a
                href={BRAND_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm hover:text-[#FFC20E] transition-colors"
              >
                <Facebook className="w-4 h-4 text-[#FFC20E] shrink-0" />
                <span className="font-brand text-slate-200">{BRAND_INFO.facebookHandle}</span>
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>{t.copyright(new Date().getFullYear())}</p>
            <p>{t.coverageNote}</p>
          </div>
        </div>
      </footer>

      {/* Compact Mobile-Only Sticky Action Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#07103F] border-t border-white/15 px-3 flex items-center gap-2.5">
        <a
          href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
          className="flex-1 h-10 rounded-lg bg-[#FFC20E] text-[#07103F] font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <PhoneCall className="w-4 h-4" />
          <span>{t.mobileCall}</span>
        </a>
        <a
          href={`https://wa.me/${BRAND_INFO.primaryWhatsapp}?text=${encodeURIComponent(
            t.mobileWhatsappMsg,
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 rounded-lg bg-white/12 border border-white/20 text-white font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <MessageCircle className="w-4 h-4 text-[#FFC20E]" />
          <span>{t.mobileWhatsapp}</span>
        </a>
      </div>
    </>
  );
}
