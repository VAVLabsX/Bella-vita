import React from 'react';
import { EXPERIENCE_PILLARS } from '../data/restaurantData';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      aria-labelledby="experience-heading"
      className="border-b border-[#1F1A17]/8 bg-[#F3ECE1] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#1F1A17]/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#4A5D3F]">
              The Bella Vita Standard
            </p>
            <h2
              id="experience-heading"
              className="mt-2 font-serif font-medium leading-[1.12] text-[#1F1A17]"
              style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)' }}
            >
              Crafted with Intention
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5B5149]">
            Three quiet commitments guide every plate that leaves our kitchen.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {EXPERIENCE_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="flex flex-col border-t border-[#4A5D3F]/30 pt-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-3xl font-medium text-[#6E1D2A] tabular-nums">
                  {pillar.index}
                </span>
                <span className="text-xs tracking-wider uppercase text-[#4A5D3F]">
                  {pillar.subtitle}
                </span>
              </div>

              <h3 className="mt-4 font-serif text-2xl font-medium text-[#1F1A17]">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#5B5149]">{pillar.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
