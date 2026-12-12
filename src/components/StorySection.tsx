import React from 'react';
import { motion } from 'motion/react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="border-b border-[#1F1A17]/8 bg-[#FAF6F0] py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Interior Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-sm bg-[#EAE0D0]">
              <ResilientImage
                src={IMAGES.interior}
                alt="Sunlit Bella Vita restaurant interior with olive wood dining tables, cream limewashed walls, and burgundy velvet banquettes"
                fallbackTitle="Bella Vita Dining Room"
                className="h-full w-full object-cover object-center lg:h-full"
              />
            </div>
          </motion.div>

          {/* Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-6 lg:py-4"
          >
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Our Story · Emilia-Romagna Heritage
            </p>

            <h2
              className="mt-3 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)' }}
            >
              A Little Taste of Italy.
            </h2>

            <p className="mt-6 text-base leading-[1.75] text-[#5B5149]">
              Born from a lifelong devotion to regional Italian kitchens and Continental dining
              traditions, <strong className="font-medium text-[#1F1A17]">BELLA VITA</strong>{' '}
              celebrates the quiet beauty of unhurried meals shared around linen-draped tables. Every
              morning begins with heirloom stone-milled flour, farm-fresh eggs, and wild herbs
              gathered at first light.
            </p>

            <p className="mt-4 text-base leading-[1.75] text-[#5B5149]">
              From our oak-fired pizza hearth to slow-simmered sauces infused with Chianti and
              sweet basil, our culinary philosophy remains simple: honour authentic Italian
              technique, elevate seasonal ingredients, and welcome every guest like family.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[#1F1A17]/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="font-serif text-2xl font-medium text-[#6E1D2A] tabular-nums">72 hrs</p>
                <p className="mt-1 text-xs text-[#5B5149]">Sourdough Fermentation</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-medium text-[#4A5D3F] tabular-nums">Daily</p>
                <p className="mt-1 text-xs text-[#5B5149]">Hand-Rolled Pasta</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="font-serif text-2xl font-medium text-[#1F1A17]">Cellar</p>
                <p className="mt-1 text-xs text-[#5B5149]">{RESTAURANT_INFO.tagline}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
