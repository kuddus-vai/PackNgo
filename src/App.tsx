import { useCallback, useEffect, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { CostEstimator } from './components/CostEstimator';
import { FleetAndPackages } from './components/FleetAndPackages';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessAndProof } from './components/ProcessAndProof';
import { ServicesSection } from './components/ServicesSection';
import {
  DEFAULT_ESTIMATOR_STATE,
  EstimatorState,
  getAreaLabel,
  isInterdistrictArea,
  Language,
} from './data/packngoData';
import { UI_COPY } from './data/uiCopy';

const LANG_STORAGE_KEY = 'packngo_lang';

function readInitialLang(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'bn' || saved === 'en') return saved;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'en';
}

export default function App() {
  const [lang, setLang] = useState<Language>(readInitialLang);
  const [estimator, setEstimator] = useState<EstimatorState>(DEFAULT_ESTIMATOR_STATE);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = UI_COPY[lang].pageTitle;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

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
      showToast(UI_COPY[lang].toasts.presetAdded);
      scrollToEstimator();
    },
    [handleUpdateEstimator, lang, scrollToEstimator, showToast],
  );

  const handleSelectAreaFromExplorer = useCallback(
    (areaId: string) => {
      handleUpdateEstimator({
        pickupAreaId: areaId,
        routeScope: isInterdistrictArea(areaId) ? 'interdistrict' : 'dhaka',
      });
      showToast(UI_COPY[lang].toasts.areaSelected(getAreaLabel(areaId, lang)));
      scrollToEstimator();
    },
    [handleUpdateEstimator, lang, scrollToEstimator, showToast],
  );

  const handleResetEstimator = useCallback(() => {
    setEstimator(DEFAULT_ESTIMATOR_STATE);
    showToast(UI_COPY[lang].toasts.resetDone);
  }, [lang, showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1333]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#FFC20E] focus:text-[#07103F] focus:font-bold focus:rounded-lg"
      >
        {UI_COPY[lang].skipToContent}
      </a>

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        onOpenBooking={() => setBookingModalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          lang={lang}
          estimator={estimator}
          onUpdateEstimator={handleUpdateEstimator}
          onJumpToEstimator={scrollToEstimator}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        <ServicesSection lang={lang} onApplyServicePreset={handleApplyPresetAndScroll} />

        <FleetAndPackages lang={lang} onSelectPreset={handleApplyPresetAndScroll} />

        <CostEstimator
          lang={lang}
          state={estimator}
          onChange={handleUpdateEstimator}
          onReset={handleResetEstimator}
          onOpenBooking={() => setBookingModalOpen(true)}
        />

        <ProcessAndProof lang={lang} onSelectArea={handleSelectAreaFromExplorer} />
      </main>

      <Footer lang={lang} onOpenBooking={() => setBookingModalOpen(true)} />

      <BookingModal
        lang={lang}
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
