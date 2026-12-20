import { useState, useEffect } from 'react';
import { CONTACT_INFO, NAV_ITEMS } from '../data/pensionData';
import { LogoMark } from './Logo';
import { Icon } from './Icon';

interface HeaderProps {
  activeSection: string;
  onRequestInquiry: () => void;
}

export function Header({ activeSection, onRequestInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-pure-white border-b border-border-subtle">
      <div className="max-w-[1240px] mx-auto px-page-margin-mobile md:px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand */}
        <a
          href="#startseite"
          className="flex items-center gap-gutter-sm text-forest-green focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm whitespace-nowrap shrink-0"
        >
          <LogoMark strokeColor="#23483C" size={28} />
          <span className="font-title text-title-lg text-charcoal tracking-tight">
            {CONTACT_INFO.brandName}
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Hauptnavigation"
          className="hidden lg:flex items-center gap-gutter-xl"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`font-label text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green rounded-sm ${
                  isActive
                    ? 'text-charcoal'
                    : 'text-muted-text hover:text-forest-green'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Header Actions */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onRequestInquiry}
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors duration-state-change whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="font-label text-label-lg">Jetzt anfragen</span>
            <Icon name="arrow_forward" className="text-title-md" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-border-subtle bg-pure-white text-charcoal hover:bg-sage-tint transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-forest-green cursor-pointer"
          >
            <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="text-headline-md" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden bg-pure-white border-t border-border-subtle px-page-margin-mobile py-gutter-md flex flex-col gap-gutter-xs"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-gutter-sm px-gutter-sm rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                  isActive
                    ? 'bg-sage-tint text-forest-green'
                    : 'text-charcoal hover:bg-warm-white hover:text-forest-green'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestInquiry();
            }}
            className="sm:hidden mt-gutter-sm inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-md bg-forest-green text-on-forest-green hover:bg-forest-green-hover transition-colors duration-state-change w-full cursor-pointer"
          >
            <span className="font-label text-label-lg">Jetzt anfragen</span>
            <Icon name="arrow_forward" className="text-title-md" />
          </button>
        </nav>
      )}
    </header>
  );
}
