import {
  CheckCircle2,
  Copy,
  MessageCircle,
  PhoneCall,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BRAND_INFO,
  buildWhatsAppBookingUrl,
  calculateShiftingEstimate,
  EstimatorState,
  formatBDT,
  PROPERTY_SIZE_OPTIONS,
  SERVICE_CATEGORY_LABELS,
  validateBangladeshPhone,
} from '../data/packngoData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  estimator: EstimatorState;
}

function getTomorrowIsoDate(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  return tomorrow.toISOString().split('T')[0];
}

function generateReferenceId(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  return `PNG-${digits}`;
}

export function BookingModal({ isOpen, onClose, estimator }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(getTomorrowIsoDate);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const estimate = calculateShiftingEstimate(estimator);
  const sizeObj =
    PROPERTY_SIZE_OPTIONS.find((item) => item.id === estimator.propertySize) ??
    PROPERTY_SIZE_OPTIONS[1];

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'অনুগ্রহ করে আপনার নাম লিখুন (কমপক্ষে ২ অক্ষর)।';
    }

    const phoneValidation = validateBangladeshPhone(phone);
    if (!phoneValidation.valid) {
      nextErrors.phone = phoneValidation.message;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedRef(generateReferenceId());
  };

  const whatsappUrl = buildWhatsAppBookingUrl({
    customerName: name,
    customerPhone: phone,
    preferredDate,
    referenceId: submittedRef ?? undefined,
    notes,
    state: estimator,
    estimate,
  });

  const handleCopySummary = async () => {
    const summaryText = [
      `packNgo বুকিং রেফারেন্স: ${submittedRef ?? 'N/A'}`,
      `নাম: ${name.trim()}`,
      `মোবাইল: ${phone.trim()}`,
      `তারিখ: ${preferredDate}`,
      `সেবা: ${SERVICE_CATEGORY_LABELS[estimator.serviceCategory]} (${sizeObj.label})`,
      `রুট: ${estimator.pickupArea} → ${estimator.dropArea}`,
      `আনুমানিক বাজেট: ${formatBDT(estimate.minTotal)} – ${formatBDT(estimate.maxTotal)}`,
      `হটলাইন: ${BRAND_INFO.primaryPhoneDisplay}, ${BRAND_INFO.secondaryPhoneDisplay}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setCopied(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#07103F]/75 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleResetAndClose();
      }}
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-white text-[#0B1333] border border-slate-200 shadow-2xl max-h-[92vh] overflow-y-auto">
        {/* Modal Header */}
        <div className="bg-[#07103F] text-white px-6 py-5 flex items-center justify-between gap-4 rounded-t-2xl">
          <div className="flex items-center gap-3">
            <img
              src={BRAND_INFO.logoPrimary}
              alt="packNgo লোগো"
              referrerPolicy="no-referrer"
              className="w-10 h-10 rounded-lg object-cover border border-[#FFC20E]/40"
            />
            <div>
              <h2 id="booking-modal-title" className="text-lg font-bold text-white">
                {submittedRef ? 'বুকিং অনুরোধ প্রস্তুত হয়েছে' : 'ফ্রি কোটেশন ও বুকিং অনুরোধ'}
              </h2>
              <p className="text-xs text-[#FFC20E]">
                সুপারভাইজার দ্রুত কল করে সময় ও চূড়ান্ত ভাড়া নিশ্চিত করবেন
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="বন্ধ করুন"
            className="w-9 h-9 rounded-lg text-slate-200 hover:bg-white/10 hover:text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Estimate Snapshot */}
        <div className="px-6 py-3.5 bg-[#F4F6FB] border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#07103F]">
            {SERVICE_CATEGORY_LABELS[estimator.serviceCategory]} · {sizeObj.label} ·{' '}
            {estimator.pickupArea} → {estimator.dropArea}
          </span>
          <span className="font-mono-num font-bold text-[#0E1D5C]">
            {formatBDT(estimate.minTotal)} – {formatBDT(estimate.maxTotal)}
          </span>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-[#F4F6FB] border border-slate-200">
                <CheckCircle2 className="w-6 h-6 text-[#0E1D5C] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#07103F]">
                    ধন্যবাদ, {name}! আপনার বুকিং স্লিপ তৈরি হয়েছে।
                  </p>
                  <p className="text-xs text-[#4A5678] mt-1 leading-relaxed">
                    দ্রুত কনফার্মেশনের জন্য নিচের বাটনে ক্লিক করে হোয়াটসঅ্যাপে আপনার বুকিং বিবরণ
                    পাঠান অথবা সরাসরি আমাদের হটলাইনে কল করুন।
                  </p>
                  <p className="font-mono-num text-sm font-bold text-[#07103F] mt-2">
                    রেফারেন্স আইডি: {submittedRef}
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-5 rounded-lg bg-[#FFC20E] hover:bg-[#E6AB00] text-[#07103F] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>হোয়াটসঅ্যাপে বুকিং পাঠান ({BRAND_INFO.primaryPhoneDisplay})</span>
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="py-2.5 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 text-[#07103F] font-semibold text-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copied ? 'বুকিং বিবরণ কপি হয়েছে' : 'বুকিং বিবরণ কপি করুন'}</span>
                  </button>

                  <a
                    href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
                    className="py-2.5 px-4 rounded-lg bg-[#07103F] hover:bg-[#112266] text-white font-semibold text-xs inline-flex items-center justify-center gap-1.5"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-[#FFC20E]" />
                    <span className="font-mono-num">কল: {BRAND_INFO.primaryPhoneDisplay}</span>
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="w-full text-center text-xs font-semibold text-[#4A5678] hover:text-[#07103F] cursor-pointer py-1"
              >
                তথ্য পরিবর্তন করতে চান? ফিরে যান
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="booking-name" className="block text-sm font-bold text-[#07103F] mb-1">
                  আপনার নাম <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="যেমন: তানভীর আহমেদ"
                  className={`w-full h-11 px-3.5 rounded-lg border text-sm text-[#0B1333] focus:outline-none ${
                    errors.name
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-slate-300 focus:border-[#07103F]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="text-xs font-medium text-red-600 mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-phone"
                  className="block text-sm font-bold text-[#07103F] mb-1"
                >
                  মোবাইল নম্বর (কল / হোয়াটসঅ্যাপ) <span className="text-red-600">*</span>
                </label>
                <input
                  id="booking-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                  }}
                  placeholder="01XXXXXXXXX"
                  className={`w-full h-11 px-3.5 rounded-lg border text-sm font-mono-num text-[#0B1333] focus:outline-none ${
                    errors.phone
                      ? 'border-red-500 bg-red-50/40'
                      : 'border-slate-300 focus:border-[#07103F]'
                  }`}
                />
                {errors.phone && (
                  <p role="alert" className="text-xs font-medium text-red-600 mt-1">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-date"
                  className="block text-sm font-bold text-[#07103F] mb-1"
                >
                  সম্ভাব্য শিফটিং তারিখ
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={new Date().toISOString().split('T')[0]}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm font-mono-num text-[#0B1333] focus:outline-none focus:border-[#07103F]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-sm font-bold text-[#07103F] mb-1"
                >
                  মালামাল বা বিশেষ নির্দেশনা (ঐচ্ছিক)
                </label>
                <textarea
                  id="booking-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="যেমন: ২টি খাট, ১টি ডাবল ডোর ফ্রিজ, ১টি এসি খুলতে ও নতুন বাসায় লাগাতে হবে..."
                  className="w-full p-3.5 rounded-lg border border-slate-300 text-sm text-[#0B1333] focus:outline-none focus:border-[#07103F] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-lg bg-[#FFC20E] hover:bg-[#E6AB00] text-[#07103F] font-bold text-base transition-colors cursor-pointer"
              >
                বুকিং স্লিপ তৈরি করুন
              </button>

              <p className="text-center text-xs text-[#4A5678]">
                অথবা সরাসরি কল করুন:{' '}
                <a
                  href={`tel:${BRAND_INFO.primaryPhoneRaw}`}
                  className="font-mono-num font-bold text-[#07103F] underline"
                >
                  {BRAND_INFO.primaryPhoneDisplay}
                </a>{' '}
                /{' '}
                <a
                  href={`tel:${BRAND_INFO.secondaryPhoneRaw}`}
                  className="font-mono-num font-bold text-[#07103F] underline"
                >
                  {BRAND_INFO.secondaryPhoneDisplay}
                </a>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
