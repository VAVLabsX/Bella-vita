import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export const ChefsSpecialSection: React.FC = () => {
  const scrollToMenu = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const menuEl = document.querySelector('#menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      aria-labelledby="chefs-special-heading"
      className="border-b border-[#1F1A17]/8 bg-[#1F1A17] py-20 text-[#FAF6F0] sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-5"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#C7B8A5]">
              Chef’s Special · Evening Tasting Feature
            </p>

            <h2
              id="chefs-special-heading"
              className="mt-3 font-serif font-medium leading-[1.1] text-[#FAF6F0]"
              style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)' }}
            >
              Tagliatelle al Tartufo Nero
            </h2>

            <p className="mt-5 text-base leading-[1.75] text-[#EFE6D8]/85">
              Hand-cut each afternoon from pasture-raised golden egg yolks and fine Italian tipo
              “00” flour, our signature tagliatelle is gently emulsified with roasted wild porcini
              stock, cultured mountain butter, and aged Pecorino.
            </p>

            <p className="mt-4 text-base leading-[1.75] text-[#EFE6D8]/85">
              Finished tableside with freshly shaved Umbrian black winter truffle and crisp thyme, it
              captures the quiet luxury of northern Italian autumn cuisine.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-6 border-t border-[#FAF6F0]/15 pt-6 text-sm">
              <div>
                <span className="block text-xs tracking-wider uppercase text-[#C7B8A5]">
                  Featured Course
                </span>
                <span className="mt-1 block font-serif text-2xl font-medium text-[#FAF6F0] tabular-nums">
                  $32.00
                </span>
              </div>
              <div className="h-9 w-[1px] bg-[#FAF6F0]/15" aria-hidden="true" />
              <div>
                <span className="block text-xs tracking-wider uppercase text-[#C7B8A5]">
                  Sommelier Pairing
                </span>
                <span className="mt-1 block font-serif text-lg italic text-[#EFE6D8]">
                  2019 Barbaresco Nebbiolo
                </span>
              </div>
            </div>

            <div className="mt-8">
              <a
                href="#menu"
                onClick={scrollToMenu}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#6E1D2A] px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF6F0] whitespace-nowrap transition-colors duration-150 hover:bg-[#822434]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* Large Editorial Food Photography */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative aspect-[4/3] h-full overflow-hidden rounded-sm bg-[#2B241F]">
              <ResilientImage
                src={IMAGES.trufflePasta}
                alt="Chef's Special handmade Tagliatelle al Tartufo Nero with shaved black Umbrian truffle and roasted porcini mushrooms"
                fallbackTitle="Tagliatelle al Tartufo Nero"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
