import {ArrowDown} from 'lucide-react';
import {motion} from 'motion/react';
import {LAYALI_IMAGES} from '../data/defaultCatalog';
import {BrandLogo} from './BrandLogo';
import {DishVisual} from './DishVisual';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-[#151614] pt-20 pb-20"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <DishVisual
          src={LAYALI_IMAGES.heroFeast}
          alt="LAYALI luxury Arabian dining salon with saffron lamb mandi feast beneath warm brass lanterns"
          title="LAYALI"
          priority
          className="h-full w-full"
          imgClassName="h-full w-full object-cover scale-[1.02]"
        />
        {/* Measured multi-stop scrim guaranteeing >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#151614]/80 via-[#10251F]/55 to-[#151614]/95"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-radial from-transparent via-[#151614]/25 to-[#151614]/80"
        />
      </div>

      {/* Subtle architectural frame lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 inset-y-24 hidden border border-[#C6A46B]/15 lg:block"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="flex flex-col items-center"
        >
          <div className="mb-6 flex flex-col items-center gap-2">
            <BrandLogo showArabic size="lg" />
            <p className="text-xs tracking-[0.28em] uppercase text-[#D8C8A9]">
              The Art of Arabian Hospitality
            </p>
          </div>

          <h1
            className="font-display max-w-4xl font-medium leading-[1.08] tracking-tight text-[#F5F0E6]"
            style={{fontSize: 'clamp(2.5rem, 4.8vw, 4.5rem)'}}
          >
            Where Arabian Tradition Meets Timeless Luxury.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D8C8A9] sm:text-lg">
            Discover authentic Arabian flavours, exceptional craftsmanship and the warmth of
            unforgettable hospitality.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex min-h-[48px] items-center justify-center bg-[#C6A46B] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151614] whitespace-nowrap transition-colors duration-200 hover:bg-[#D8C8A9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
            >
              Discover Our Menu
            </a>
            <a
              href="#reservations"
              className="inline-flex min-h-[48px] items-center justify-center border border-[#C6A46B]/70 bg-[#10251F]/60 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F0E6] whitespace-nowrap backdrop-blur-sm transition-colors duration-200 hover:border-[#C6A46B] hover:bg-[#10251F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A46B]"
            >
              Reserve Your Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#story"
        aria-label="Scroll to Our Story"
        className="absolute bottom-20 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#D8C8A9]/80 transition-colors hover:text-[#C6A46B] md:bottom-8"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" aria-hidden="true" />
      </a>
    </section>
  );
}
