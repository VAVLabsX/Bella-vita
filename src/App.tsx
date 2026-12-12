/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { StorySection } from './components/StorySection';
import { SignatureDishesSection } from './components/SignatureDishesSection';
import { InteractiveMenuSection } from './components/InteractiveMenuSection';
import { ChefsSpecialSection } from './components/ChefsSpecialSection';
import { ExperienceSection } from './components/ExperienceSection';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import { ReservationSection } from './components/ReservationSection';
import { NewsletterSection } from './components/NewsletterSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#1F1A17]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-[#6E1D2A] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[#FAF6F0]"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <HeroSection />
        <StorySection />
        <SignatureDishesSection />
        <InteractiveMenuSection />
        <ChefsSpecialSection />
        <ExperienceSection />
        <GallerySection />
        <ReviewsSection />
        <ReservationSection />
        <NewsletterSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
