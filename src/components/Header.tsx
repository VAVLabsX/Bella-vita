import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavLinkItem {
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Our Story', href: '#story' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reservations', href: '#reservations' },
  { label: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#FAF6F0]/95 backdrop-blur-md border-b border-[#1F1A17]/10 shadow-[0_1px_12px_rgba(31,26,23,0.04)]'
          : 'bg-[#FAF6F0]/90 backdrop-blur-sm border-b border-[#1F1A17]/8'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="font-serif text-2xl font-semibold tracking-[0.14em] text-[#1F1A17] whitespace-nowrap shrink-0 hover:text-[#6E1D2A] transition-colors duration-150"
        >
          BELLA VITA
        </a>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.href);
              }}
              className="relative py-1 text-sm font-medium text-[#5B5149] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1A17] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#6E1D2A] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#reservations"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#reservations');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[#6E1D2A] px-5 py-2.5 text-xs font-medium tracking-wider uppercase text-[#FAF6F0] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#54141F] min-h-[40px]"
          >
            Reserve a Table
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-[#1F1A17]/15 text-[#1F1A17] transition-colors hover:bg-[#F3ECE1] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#1F1A17]/10 bg-[#FAF6F0] px-5 py-5 lg:hidden"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="flex min-h-[44px] items-center border-b border-[#1F1A17]/6 px-2 text-base font-medium text-[#1F1A17] transition-colors hover:text-[#6E1D2A]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#reservations"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#reservations');
                }}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#6E1D2A] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[#FAF6F0] transition-colors hover:bg-[#54141F]"
              >
                Reserve a Table
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
