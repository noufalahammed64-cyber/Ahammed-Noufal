import {motion} from 'motion/react';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import {DishVisual} from './DishVisual';

const GRILL_ELEMENTS = [
  {
    title: 'Charcoal Grilling',
    detail: 'Seasoned oak and natural lump charcoal maintained at peak radiant heat.',
  },
  {
    title: 'Smoky Kebabs',
    detail: 'Hand-minced lamb and sumac skewers seared over open flame for crisp edges.',
  },
  {
    title: 'Grilled Lamb',
    detail: 'Prime cutlets marinated with rosemary, garlic, and crushed black cardamom.',
  },
  {
    title: 'Chicken Tikka & Mixed Platters',
    detail: 'Yogurt-tenderized poultry and royal sharing platters carved tableside.',
  },
];

export function GrillingSection() {
  return (
    <section id="grilling" className="bg-[#151614] py-20 lg:py-28 text-[#F5F0E6]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
              <span>The Art of Arabian Grilling</span>
              <span aria-hidden="true">·</span>
              <span lang="ar" dir="rtl" className="font-arabic text-base">
                فن الشواء على الفحم
              </span>
            </div>

            <h2 className="font-display mt-4 text-4xl font-medium leading-[1.1] text-[#F5F0E6] sm:text-5xl">
              Fire, Flavour &amp; Tradition.
            </h2>

            <div className="mt-6 h-px w-20 bg-[#C6A46B]" />

            <p className="mt-6 text-base leading-relaxed text-[#D8C8A9]">
              At the heart of LAYALI lies our live charcoal hearth. Every skewer is shaped by
              hand, basted with saffron-herb oil, and kissed by fragrant wood smoke before
              arriving steaming at your table.
            </p>

            <div className="mt-8 divide-y divide-[#C6A46B]/15 border-y border-[#C6A46B]/15">
              {GRILL_ELEMENTS.map((item) => (
                <div key={item.title} className="py-4">
                  <h3 className="font-display text-xl font-medium text-[#F5F0E6]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#D8C8A9]/80">{item.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[380px] overflow-hidden border border-[#C6A46B]/30">
              <DishVisual
                src={LAYALI_IMAGES.charcoalGrill}
                alt="Close-up of charcoal grilling Arabian kebabs, grilled lamb chops, and shish tawook over glowing embers"
                title="Charcoal Grill Hearth"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#151614]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-[#C6A46B]/30 pt-4">
                <p className="font-display text-2xl text-[#F5F0E6]">
                  Live Oak Charcoal Hearth
                </p>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C6A46B]">
                  Mashawi Craft
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
