import {X} from 'lucide-react';
import {useEffect} from 'react';
import type {MenuCategory, MenuItem} from '../types/restaurant';
import {DishVisual} from './DishVisual';

interface DishDetailModalProps {
  dish: MenuItem | null;
  category?: MenuCategory;
  onClose: () => void;
}

export function DishDetailModal({dish, category, onClose}: DishDetailModalProps) {
  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [dish, onClose]);

  if (!dish) return null;

  const formattedPrice =
    dish.numericPrice > 0 ? `${dish.currency} ${dish.numericPrice}` : dish.priceLabel;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#151614]/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl overflow-hidden border border-[#C6A46B]/40 bg-[#10251F] text-[#F5F0E6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dish details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-[#C6A46B]/40 bg-[#151614]/80 text-[#F5F0E6] transition-colors hover:border-[#C6A46B] hover:text-[#C6A46B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="aspect-[4/3] md:aspect-auto md:col-span-6 bg-[#151614]">
            <DishVisual
              src={dish.imageKey}
              alt={`${dish.name} — ${dish.description}`}
              title={dish.name}
              arabicTitle={dish.arabicName}
              className="h-full min-h-[260px] w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#C6A46B]">
                <span>{category?.name || 'LAYALI Selection'}</span>
                {dish.isChefSpecial && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Chef&apos;s Special</span>
                  </>
                )}
                {dish.isPopular && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>Popular</span>
                  </>
                )}
              </div>

              {dish.arabicName && (
                <p
                  lang="ar"
                  dir="rtl"
                  className="font-arabic mt-3 text-lg text-[#D8C8A9]"
                >
                  {dish.arabicName}
                </p>
              )}

              <h3
                id="dish-modal-title"
                className="font-display mt-1 text-3xl font-medium leading-tight text-[#F5F0E6]"
              >
                {dish.name}
              </h3>

              <p className="mt-4 text-base font-semibold tracking-wide text-[#C6A46B] tabular-nums">
                {formattedPrice}
              </p>

              <div className="my-5 h-px w-full bg-[#C6A46B]/20" />

              <p className="text-sm leading-relaxed text-[#D8C8A9]">
                {dish.description}
              </p>

              <dl className="mt-6 space-y-2.5 border-t border-[#C6A46B]/15 pt-4 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.16em] text-[#D8C8A9]/70">Dietary</dt>
                  <dd className="font-medium text-[#F5F0E6]">
                    {dish.isVegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
                  </dd>
                </div>
                {dish.allergens && (
                  <div className="flex justify-between gap-4">
                    <dt className="uppercase tracking-[0.16em] text-[#D8C8A9]/70">Allergens</dt>
                    <dd className="text-right font-medium text-[#F5F0E6]">{dish.allergens}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-4">
                  <dt className="uppercase tracking-[0.16em] text-[#D8C8A9]/70">Availability</dt>
                  <dd className="font-medium text-[#F5F0E6]">
                    {dish.available ? 'Served Daily' : 'Currently Unavailable'}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#reservations"
                onClick={onClose}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center bg-[#C6A46B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] transition-colors hover:bg-[#D8C8A9]"
              >
                Reserve Your Table
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center border border-[#C6A46B]/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:border-[#C6A46B]"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
