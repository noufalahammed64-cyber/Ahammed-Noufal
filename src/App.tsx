import {useEffect, useMemo, useState} from 'react';
import {AdminPortalModal} from './components/AdminPortalModal';
import {ChefsSpecialSection} from './components/ChefsSpecialSection';
import {CustomerExperiencesSection} from './components/CustomerExperiencesSection';
import {DigitalMenuSection} from './components/DigitalMenuSection';
import {DiningExperienceSection} from './components/DiningExperienceSection';
import {DishDetailModal} from './components/DishDetailModal';
import {ErrorBoundary} from './components/ErrorBoundary';
import {Footer} from './components/Footer';
import {GrillingSection} from './components/GrillingSection';
import {HeroSection} from './components/HeroSection';
import {LocationContactSection} from './components/LocationContactSection';
import {Navbar} from './components/Navbar';
import {ReservationsSection} from './components/ReservationsSection';
import {SignatureExperiences} from './components/SignatureExperiences';
import {StorySection} from './components/StorySection';
import {RestaurantProvider, useRestaurant} from './context/RestaurantContext';
import type {MenuItem} from './types/restaurant';

function LayaliExperience({mapsQuotaExceeded}: {mapsQuotaExceeded: boolean}) {
  const {categories} = useRestaurant();
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [adminOpen, setAdminOpen] = useState(false);

  const selectedDishCategory = useMemo(
    () => categories.find((c) => c.id === selectedDish?.categoryId),
    [categories, selectedDish],
  );

  const handleSelectCategoryAndScroll = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-[#151614] text-[#F5F0E6]">
      <Navbar />

      <main>
        <HeroSection />
        <StorySection />
        <SignatureExperiences onSelectDish={setSelectedDish} />
        <DigitalMenuSection
          onSelectDish={setSelectedDish}
          selectedCategoryId={selectedCategoryId}
          onSelectCategory={setSelectedCategoryId}
        />
        <GrillingSection />
        <DiningExperienceSection />
        <ChefsSpecialSection onSelectDish={setSelectedDish} />
        <CustomerExperiencesSection />
        <ReservationsSection />
        <LocationContactSection mapsQuotaExceeded={mapsQuotaExceeded} />
      </main>

      <Footer
        onSelectCategoryAndScroll={handleSelectCategoryAndScroll}
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <DishDetailModal
        dish={selectedDish}
        category={selectedDishCategory}
        onClose={() => setSelectedDish(null)}
      />

      <AdminPortalModal open={adminOpen} onClose={() => setAdminOpen(false)} />
    </div>
  );
}

export default function App() {
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  return (
    <ErrorBoundary>
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <RestaurantProvider>
        <LayaliExperience mapsQuotaExceeded={mapsQuotaExceeded} />
      </RestaurantProvider>
    </ErrorBoundary>
  );
}
