import React, { useState } from 'react';
import { Instagram, Mail, MapPin, Share2 } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Signature Dishes', href: '#signature-dishes' },
  { label: 'Seasonal Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const [footerToast, setFooterToast] = useState<string | null>(null);

  const scrollToSection = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const triggerSocialDemo = (label: string) => {
    setFooterToast(`${label} · Demo portfolio link for BELLA VITA`);
    setTimeout(() => setFooterToast(null), 2800);
  };

  return (
    <footer className="bg-[#1F1A17] text-[#FAF6F0]">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#home');
              }}
              className="font-serif text-3xl font-medium tracking-[0.14em] text-[#FAF6F0]"
            >
              {RESTAURANT_INFO.brand}
            </a>
            <p className="mt-3 font-serif text-lg italic text-[#C7B8A5]">
              “{RESTAURANT_INFO.tagline}”
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EFE6D8]/75">
              An authentic Italian and Continental dining concept showcasing seasonal menus,
              hand-rolled pasta, and refined European hospitality.
            </p>
            <p className="mt-4 text-xs tracking-[0.14em] uppercase text-[#C7B8A5]">
              Demo Website · Portfolio Showcase
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#C7B8A5]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-[#EFE6D8]/85 transition-colors hover:text-[#FAF6F0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#C7B8A5]">
              Contact &amp; Hours (Demo)
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#EFE6D8]/85">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C7B8A5]" aria-hidden="true" />
                <span>
                  {RESTAURANT_INFO.addressLine1}, {RESTAURANT_INFO.addressLine2}
                </span>
              </p>
              <p className="tabular-nums">{RESTAURANT_INFO.phone}</p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#C7B8A5]" aria-hidden="true" />
                <span>{RESTAURANT_INFO.email}</span>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                aria-label="Bella Vita Instagram Demo"
                onClick={() => triggerSocialDemo('Instagram (@bellavita.ristorante)')}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF6F0]/20 text-[#FAF6F0] transition-colors hover:border-[#FAF6F0] hover:bg-[#FAF6F0]/10"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Bella Vita Culinary Journal Demo"
                onClick={() => triggerSocialDemo('Culinary Journal')}
                className="flex h-10 w-10 items-center justify-center rounded-sm border border-[#FAF6F0]/20 text-[#FAF6F0] transition-colors hover:border-[#FAF6F0] hover:bg-[#FAF6F0]/10"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href="#reservations"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#reservations');
                }}
                className="ml-1 inline-flex min-h-[40px] items-center rounded-sm bg-[#6E1D2A] px-4 py-2 text-xs font-medium tracking-wider uppercase text-[#FAF6F0] transition-colors hover:bg-[#822434]"
              >
                Reserve
              </a>
            </div>
            {footerToast && (
              <p role="status" aria-live="polite" className="mt-3 text-xs text-[#C7B8A5]">
                {footerToast}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Attribution Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#FAF6F0]/12 pt-8 text-xs text-[#C7B8A5] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BELLA VITA. Fictional Restaurant Demo Website.</p>
          <p className="font-medium tracking-wider text-[#EFE6D8]">
            Website crafted by {RESTAURANT_INFO.agency}
          </p>
        </div>
      </div>
    </footer>
  );
};
