import {motion} from 'motion/react';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import {DishVisual} from './DishVisual';

const HERITAGE_PILLARS = [
  {
    index: '01',
    title: 'Subterranean Craft',
    detail: 'Whole lamb and free-range poultry steamed over glowing desert embers for tender, smoky depth.',
  },
  {
    index: '02',
    title: 'Rare Botanicals',
    detail: 'Single-origin saffron threads, green cardamom pods, aged basmati, and wild mountain sumac.',
  },
  {
    index: '03',
    title: 'Ceremonial Welcome',
    detail: 'Every table opens with warm Arabian gahwa and Medjool dates in the spirit of true majlis generosity.',
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="relative bg-[#F5F0E6] text-[#151614] py-20 lg:py-28 arabian-lattice-ivory"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Asymmetrical Portrait Image */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[420px] overflow-hidden border border-[#C6A46B]/40 p-3 bg-[#EFE8D8]">
              <div className="h-full w-full overflow-hidden">
                <DishVisual
                  src={LAYALI_IMAGES.storyChef}
                  alt="Master Arabian chef garnishing a copper mandi vessel with saffron threads over embers"
                  title="LAYALI Culinary Craft"
                  className="h-full w-full min-h-[400px]"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, margin: '-80px'}}
            transition={{duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#10251F]/70">
              <span>Our Story</span>
              <span aria-hidden="true" className="text-[#C6A46B]">
                ·
              </span>
              <span lang="ar" dir="rtl" className="font-arabic text-base text-[#10251F]">
                تراث من الكرم والأصالة
              </span>
            </div>

            <h2 className="font-display mt-4 text-4xl font-medium leading-[1.12] text-[#10251F] sm:text-5xl">
              A Heritage Served With Passion.
            </h2>

            <div className="mt-6 h-px w-20 bg-[#C6A46B]" />

            <p className="mt-6 text-base leading-relaxed text-[#151614]/80 sm:text-lg">
              Born from a reverence for the grand dining houses of the Arabian Peninsula, LAYALI
              unites centuries-old slow-cooking rituals with contemporary architectural poise. In our
              kitchen, spice blends are roasted and stone-ground each morning, meats are patiently
              marinated overnight, and copper mandi pots are sealed over aromatic wood coals.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#151614]/75">
              Hospitality in the Arab world is never hurried. It is an art of abundance, warmth,
              and thoughtful detail—from the first fragrant pour of cardamom coffee to the shared
              centerpiece platter crafted for family and celebration.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#10251F]/15 pt-8 sm:grid-cols-3">
              {HERITAGE_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-2">
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#C6A46B] tabular-nums">
                    {pillar.index}.
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#10251F]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#151614]/75">{pillar.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
