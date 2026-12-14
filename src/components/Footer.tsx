import {Instagram, Lock} from 'lucide-react';
import {useRestaurant} from '../context/RestaurantContext';
import {BrandLogo} from './BrandLogo';

interface FooterProps {
  onSelectCategoryAndScroll: (categoryId: string) => void;
  onOpenAdmin: () => void;
}

export function Footer({onSelectCategoryAndScroll, onOpenAdmin}: FooterProps) {
  const {categories, settings} = useRestaurant();

  return (
    <footer className="border-t border-[#C6A46B]/30 bg-[#10251F] pb-20 pt-16 text-[#F5F0E6] md:pb-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-[#C6A46B]/20 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <BrandLogo showArabic size="md" />
            <p className="text-sm leading-relaxed text-[#D8C8A9]">
              {settings.tagline}
            </p>
            <p className="text-xs leading-relaxed text-[#D8C8A9]/75">
              {settings.addressPlaceholder}
            </p>
            <p className="text-xs text-[#D8C8A9]/75 tabular-nums">
              {settings.phonePlaceholder}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
              Experience
            </p>
            <ul className="space-y-2.5 text-sm text-[#D8C8A9]">
              <li>
                <a href="#story" className="hover:text-[#F5F0E6] transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#signatures" className="hover:text-[#F5F0E6] transition-colors">
                  Signature Dishes
                </a>
              </li>
              <li>
                <a href="#grilling" className="hover:text-[#F5F0E6] transition-colors">
                  Arabian Grilling
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-[#F5F0E6] transition-colors">
                  The Dining Salon
                </a>
              </li>
              <li>
                <a href="#reservations" className="hover:text-[#F5F0E6] transition-colors">
                  Table Reservations
                </a>
              </li>
              <li>
                <a href="#location" className="hover:text-[#F5F0E6] transition-colors">
                  Location &amp; Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Menu Chapters Column */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A46B]">
              Menu Chapters
            </p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#D8C8A9]">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategoryAndScroll(cat.id)}
                  className="text-left hover:text-[#F5F0E6] transition-colors truncate"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Row */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-[#D8C8A9]/75 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {settings.brandName}. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <a
              href={settings.instagramUrl || 'https://instagram.com'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#C6A46B] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instagram</span>
            </a>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 hover:text-[#C6A46B] transition-colors"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
