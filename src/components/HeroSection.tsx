import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES, RESTAURANT_INFO } from '../data/restaurantData';

export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-label="Welcome to Bella Vita"
      className="relative flex min-h-[78vh] w-full items-center overflow-hidden bg-[#1F1A17]"
    >
      {/* Full-width cinematic Italian dining backdrop */}
      <img
        src={IMAGES.hero}
        alt="Intimate candlelit Italian terrace dinner with handmade pasta, wood-fired Margherita pizza, and Chianti wine"
        referrerPolicy="no-referrer"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured contrast scrim for 4.5:1+ legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#17120E]/88 via-[#17120E]/68 to-[#17120E]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#17120E]/70 via-transparent to-[#17120E]/25"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 py-20 sm:px-8 md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          {/* Subtle DEMO WEBSITE label & Tagline */}
          <div className="mb-5 flex flex-wrap items-center gap-3 text-xs tracking-[0.16em] uppercase text-[#E8DFD1]">
            <span className="font-medium text-[#FAF6F0]">Demo Website</span>
            <span aria-hidden="true" className="text-[#C7B8A5]">
              ·
            </span>
            <span>{RESTAURANT_INFO.tagline}</span>
          </div>

          <h1
            className="font-serif font-medium leading-[1.08] tracking-[-0.015em] text-[#FAF6F0]"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
          >
            Discover the Art of Italian Dining.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#EFE6D8]/92 sm:text-lg">
            Authentic Flavours. Timeless Memories. Seasonal handmade pasta, wood-fired Neapolitan
            pies, and old-world European hospitality served in a warm, unhurried setting.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#menu');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#6E1D2A] px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF6F0] whitespace-nowrap transition-colors duration-150 hover:bg-[#54141F]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#reservations"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#reservations');
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-[#FAF6F0]/65 bg-[#1F1A17]/35 px-7 py-3 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF6F0] whitespace-nowrap backdrop-blur-xs transition-colors duration-150 hover:border-[#FAF6F0] hover:bg-[#FAF6F0]/15"
            >
              Book Your Table
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
