import {ArrowUpRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useRestaurant} from '../context/RestaurantContext';
import type {MenuItem} from '../types/restaurant';
import {DishVisual} from './DishVisual';

interface SignatureExperiencesProps {
  onSelectDish: (dish: MenuItem) => void;
}

const REQUIRED_SIGNATURE_NAMES = [
  'Arabian Mandi',
  'Traditional Lamb Mandi',
  'Chicken Mandi',
  'Mixed Grill',
  'Shish Tawook',
  'Arabian Kebabs',
];

export function SignatureExperiences({onSelectDish}: SignatureExperiencesProps) {
  const {menuItems} = useRestaurant();

  const signatureDishes = menuItems
    .filter(
      (item) =>
        item.isSignature ||
        REQUIRED_SIGNATURE_NAMES.some(
          (name) => item.name.toLowerCase() === name.toLowerCase(),
        ),
    )
    .slice(0, 6);

  return (
    <section id="signatures" className="bg-[#10251F] py-20 lg:py-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#C6A46B]/25 pb-10 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
              <span>Signature Experiences</span>
              <span aria-hidden="true">·</span>
              <span lang="ar" dir="rtl" className="font-arabic text-base">
                أطباقنا المميزة
              </span>
            </div>
            <h2 className="font-display mt-3 text-4xl font-medium leading-tight text-[#F5F0E6] sm:text-5xl">
              Crafted for Unforgettable Gatherings.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#D8C8A9]">
            Six enduring classics defining the LAYALI table—from pit-steamed saffron mandi to
            charcoal-seared mashawi skewers. Select any dish to explore ingredients and notes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {signatureDishes.map((dish, idx) => (
            <motion.button
              key={dish.id}
              type="button"
              onClick={() => onSelectDish(dish)}
              initial={{opacity: 0, y: 18}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, margin: '-60px'}}
              transition={{duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1]}}
              className="group flex flex-col border border-[#C6A46B]/25 bg-[#151614]/70 text-left transition-colors duration-200 hover:border-[#C6A46B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#151614]">
                <DishVisual
                  src={dish.imageKey}
                  alt={`${dish.name} — ${dish.description}`}
                  title={dish.name}
                  arabicTitle={dish.arabicName}
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151614]/75 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      lang="ar"
                      dir="rtl"
                      className="font-arabic text-sm text-[#C6A46B]"
                    >
                      {dish.arabicName}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#C6A46B]/70 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6A46B]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display mt-2 text-2xl font-medium text-[#F5F0E6]">
                    {dish.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#D8C8A9]/85 line-clamp-3">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C6A46B]/15 pt-4 text-xs">
                  <span className="font-medium tracking-wide text-[#C6A46B] tabular-nums">
                    {dish.numericPrice > 0
                      ? `${dish.currency} ${dish.numericPrice}`
                      : dish.priceLabel}
                  </span>
                  <span className="uppercase tracking-[0.16em] text-[#D8C8A9]/75">
                    View Dish
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
