import React from 'react';
import { motion } from 'motion/react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import { ResilientImage } from './ResilientImage';
import { CulinaryEmblem } from './CulinaryEmblem';

export const SignatureDishesSection: React.FC = () => {
  return (
    <section
      id="signature-dishes"
      aria-labelledby="signature-dishes-heading"
      className="border-b border-[#1F1A17]/8 bg-[#F3ECE1] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#1F1A17]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              Curated Classics
            </p>
            <h2
              id="signature-dishes-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Signature Dishes
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5B5149]">
            Six beloved creations from our wood-fired oven, pasta bench, and pastry kitchen,
            prepared fresh for lunch and evening service.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_DISHES.map((dish, index) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col overflow-hidden rounded-sm border border-[#1F1A17]/10 bg-[#FAF6F0] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE0D0]">
                {dish.image ? (
                  <ResilientImage
                    src={dish.image}
                    alt={dish.imageAlt || dish.name}
                    fallbackTitle={dish.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <CulinaryEmblem
                    type={dish.emblemType || 'alfredo'}
                    title={dish.name}
                    subtitle={dish.italianSubtitle}
                  />
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs tracking-wide text-[#4A5D3F]">{dish.originNote}</p>
                  <div className="mt-2 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl font-medium text-[#1F1A17]">
                      {dish.name}
                    </h3>
                    <span className="font-serif text-xl font-semibold text-[#6E1D2A] tabular-nums shrink-0">
                      ${dish.price.toFixed(2)}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B5149]">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-[#1F1A17]/8 pt-3.5 text-xs italic text-[#5B5149]">
                  {dish.italianSubtitle}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
