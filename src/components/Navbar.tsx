import { Menu, PhoneCall, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_INFO } from '../data/packngoData';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { href: '#services', label: 'সেবাসমূহ' },
  { href: '#fleet-packages', label: 'গাড়ি ও প্যাকেজ' },
  { href: '#estimator', label: 'খরচ হিসাব' },
  { href: '#process', label: 'কাজের ধাপ' },
  { href: '#contact', label: 'যোগাযোগ' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#07103F]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Lockup */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC20E] rounded-md"
        >
          <img
            src={BRAND_INFO.logoPrimary}
            alt="packNgo লোগো"
            referrerPolicy="no-referrer"
            className="w-9 h-9 rounded-lg object-cover border border-white/15 shrink-0"
          />
          <span className="font-brand text-xl font-extrabold tracking-tight text-white">
            packN<span className="text-[#FFC20E]">go</span>
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Bangla Navigation Links */}
        <nav
          aria-label="মূল নেভিগেশন"
          className="hidden md:flex items-center gap-7 text-[15px] font-medium text-slate-200"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#FFC20E] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FFC20E] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBooking}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-[#07103F] bg-[#FFC20E] hover:bg-[#E6AB00] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            এখনই বুক করুন
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#07103F] border-t border-white/10 px-4 py-4 space-y-2">
          <nav aria-label="মোবাইল নেভিগেশন" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-base font-medium text-slate-100 hover:bg-white/10 hover:text-[#FFC20E] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 px-4 rounded-lg bg-[#FFC20E] text-[#07103F] font-bold text-base text-center cursor-pointer"
            >
              ফ্রি কোটেশন ও বুকিং করুন
            </button>
            <a
              href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
              className="w-full py-2.5 px-4 rounded-lg border border-white/20 text-white font-semibold text-sm flex items-center justify-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-[#FFC20E]" />
              <span className="font-mono-num">{BRAND_INFO.primaryPhoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
