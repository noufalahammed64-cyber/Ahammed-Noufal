import {motion} from 'motion/react';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import {DishVisual} from './DishVisual';

const ATMOSPHERE_FACETS = [
  {
    index: '01',
    title: 'Arabian-Inspired Seating',
    detail: 'Deep emerald velvet banquettes and carved walnut mashrabiya privacy screens.',
  },
  {
    index: '02',
    title: 'Warm Ambient Lighting',
    detail: 'Hand-pierced brass lanterns casting intimate evening warmth across linen tables.',
  },
  {
    index: '03',
    title: 'Family & Majlis Dining',
    detail: 'Dedicated private salons arranged for multi-generational gatherings and celebrations.',
  },
];

export function DiningExperienceSection() {
  return (
    <section
      id="dining"
      className="bg-[#10251F] py-20 lg:py-28 text-[#F5F0E6] arabian-lattice-dark"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#C6A46B]">
            <span>The Dining Experience</span>
            <span aria-hidden="true">·</span>
            <span lang="ar" dir="rtl" className="font-arabic text-base">
              أجواء الضيافة الراقية
            </span>
          </div>
          <h2 className="font-display mt-3 text-4xl font-medium leading-tight text-[#F5F0E6] sm:text-5xl">
            Designed Around Warmth, Serenity &amp; Presence.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#D8C8A9]">
            Every architectural detail at LAYALI—from hammered brass table settings to calm majlis
            alcoves—invites unhurried conversation and gracious family hospitality.
          </p>
        </div>

        {/* Main Architectural Salon Frame */}
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, margin: '-80px'}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="mt-12 border border-[#C6A46B]/30 p-3 bg-[#151614]/60"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <DishVisual
              src={LAYALI_IMAGES.interiorSalon}
              alt="LAYALI luxury Arabian restaurant dining hall with velvet seating, walnut screens, and brass lanterns"
              title="LAYALI Dining Salon"
              className="h-full w-full"
              imgClassName="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>
        </motion.div>

        {/* Three Editorial Atmosphere Vignettes */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ATMOSPHERE_FACETS.map((facet) => (
            <div
              key={facet.index}
              className="border border-[#C6A46B]/20 bg-[#151614]/70 p-6 transition-colors hover:border-[#C6A46B]/50"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[#C6A46B] tabular-nums">
                {facet.index}.
              </p>
              <h3 className="font-display mt-2 text-2xl font-medium text-[#F5F0E6]">
                {facet.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#D8C8A9]/85">{facet.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
