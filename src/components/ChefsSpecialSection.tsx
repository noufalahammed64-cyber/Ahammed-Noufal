import {useRestaurant} from '../context/RestaurantContext';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import type {MenuItem} from '../types/restaurant';
import {DishVisual} from './DishVisual';

interface ChefsSpecialSectionProps {
  onSelectDish: (dish: MenuItem) => void;
}

export function ChefsSpecialSection({onSelectDish}: ChefsSpecialSectionProps) {
  const {menuItems, settings} = useRestaurant();

  const spotlightDish =
    menuItems.find((item) => item.id === settings.chefSpecialItemId) ||
    menuItems.find((item) => item.isChefSpecial && item.imageKey === LAYALI_IMAGES.chefSpecialRoyal) ||
    menuItems.find((item) => item.isChefSpecial) ||
    menuItems[0];

  if (!spotlightDish) return null;

  const formattedPrice =
    spotlightDish.numericPrice > 0
      ? `${spotlightDish.currency} ${spotlightDish.numericPrice}`
      : spotlightDish.priceLabel;

  return (
    <section className="bg-[#151614] py-20 lg:py-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch border border-[#C6A46B]/35 bg-[#10251F]/50 lg:grid-cols-12">
          <div className="relative aspect-[16/10] lg:aspect-auto lg:col-span-7 overflow-hidden bg-[#151614]">
            <DishVisual
              src={spotlightDish.imageKey || LAYALI_IMAGES.chefSpecialRoyal}
              alt={`${spotlightDish.name} — Chef's Special at LAYALI`}
              title={spotlightDish.name}
              arabicTitle={spotlightDish.arabicName}
              className="h-full min-h-[340px] w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
                <span>Chef&apos;s Recommendation</span>
                <span aria-hidden="true">·</span>
                <span lang="ar" dir="rtl" className="font-arabic text-base">
                  اختيار الشيف
                </span>
              </div>

              <h2 className="font-display mt-4 text-4xl font-medium leading-tight text-[#F5F0E6]">
                {spotlightDish.name}
              </h2>

              {spotlightDish.arabicName && (
                <p lang="ar" dir="rtl" className="font-arabic mt-1 text-lg text-[#D8C8A9]">
                  {spotlightDish.arabicName}
                </p>
              )}

              <div className="my-6 h-px w-16 bg-[#C6A46B]" />

              <p className="text-base leading-relaxed text-[#D8C8A9]">
                {spotlightDish.description}
              </p>

              <div className="mt-6 flex items-baseline justify-between border-t border-[#C6A46B]/20 pt-5">
                <span className="text-xs uppercase tracking-[0.18em] text-[#D8C8A9]/75">
                  Table Presentation
                </span>
                <span className="text-sm font-semibold tracking-wide text-[#C6A46B] tabular-nums">
                  {formattedPrice}
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reservations"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center bg-[#C6A46B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] transition-colors hover:bg-[#D8C8A9]"
              >
                Reserve for This Dish
              </a>
              <button
                type="button"
                onClick={() => onSelectDish(spotlightDish)}
                className="inline-flex min-h-[46px] items-center justify-center border border-[#C6A46B]/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:border-[#C6A46B]"
              >
                Tasting Notes
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
