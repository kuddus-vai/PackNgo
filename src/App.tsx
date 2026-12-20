import { useCallback, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CostEstimator } from './components/CostEstimator';
import { FleetAndPackages } from './components/FleetAndPackages';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessAndProof } from './components/ProcessAndProof';
import { ServicesSection } from './components/ServicesSection';
import { DEFAULT_ESTIMATOR_STATE, EstimatorState } from './data/packngoData';

export default function App() {
  const [estimator, setEstimator] = useState<EstimatorState>(DEFAULT_ESTIMATOR_STATE);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 2600);
  }, []);

  const scrollToEstimator = useCallback(() => {
    const el = document.getElementById('estimator');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleUpdateEstimator = useCallback((patch: Partial<EstimatorState>) => {
    setEstimator((prev) => ({
      ...prev,
      ...patch,
      addons: patch.addons ? { ...prev.addons, ...patch.addons } : prev.addons,
    }));
  }, []);

  const handleApplyPresetAndScroll = useCallback(
    (patch: Partial<EstimatorState>) => {
      handleUpdateEstimator(patch);
      showToast('আপনার পছন্দের সেবা ক্যালকুলেটরে যুক্ত করা হয়েছে');
      scrollToEstimator();
    },
    [handleUpdateEstimator, scrollToEstimator, showToast],
  );

  const handleSelectAreaFromExplorer = useCallback(
    (area: string) => {
      const isInterdistrict = [
        'চট্টগ্রাম',
        'সিলেট',
        'রাজশাহী',
        'খুলনা',
        'কুমিল্লা',
        'ময়মনসিংহ',
        'বগুড়া',
        'রংপুর ও বরিশাল',
      ].includes(area);

      handleUpdateEstimator({
        pickupArea: area,
        routeScope: isInterdistrict ? 'interdistrict' : 'dhaka',
      });
      showToast(`পিকআপ এলাকা “${area}” নির্বাচন করা হয়েছে`);
      scrollToEstimator();
    },
    [handleUpdateEstimator, scrollToEstimator, showToast],
  );

  const handleResetEstimator = useCallback(() => {
    setEstimator(DEFAULT_ESTIMATOR_STATE);
    showToast('ক্যালকুলেটর রিসেট করা হয়েছে');
  }, [showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1333]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FFC20E] focus:text-[#07103F] focus:font-bold focus:rounded-lg"
      >
        মূল কন্টেন্টে যান
      </a>

      <Navbar onOpenBooking={() => setBookingModalOpen(true)} />

      <main id="main-content" className="flex-1">
        <HeroSection
          estimator={estimator}
          onUpdateEstimator={handleUpdateEstimator}
          onJumpToEstimator={scrollToEstimator}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        <ServicesSection onApplyServicePreset={handleApplyPresetAndScroll} />

        <FleetAndPackages onSelectPreset={handleApplyPresetAndScroll} />

        <CostEstimator
          state={estimator}
          onChange={handleUpdateEstimator}
          onReset={handleResetEstimator}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        <ProcessAndProof onSelectArea={handleSelectAreaFromExplorer} />
      </main>

      <Footer onOpenBooking={() => setBookingModalOpen(true)} />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        estimator={estimator}
      />

      {/* Non-intrusive Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-16 md:bottom-6 right-4 z-50 px-4 py-3 rounded-xl bg-[#07103F] text-[#FFC20E] text-sm font-bold border border-[#FFC20E]/40 shadow-xl"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
