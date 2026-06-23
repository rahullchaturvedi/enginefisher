import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import BrandLogo from './BrandLogo';

interface HeaderProps {
  onPartnerClick: (businessType?: string) => void;
}

export default function Header({ onPartnerClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Products', href: '#products' },
    { label: 'Franchise Network', href: '#franchise' },
    { label: 'Partnership', href: '#partnership' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      // Offset matches desktop two-row header height (~136px) or mobile height (~76px)
      const isDesktop = window.innerWidth >= 1024;
      const headerOffset = isDesktop ? 140 : 80;
      
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-brand-primary border-b border-slate-800 shadow-md ${
        isScrolled ? 'shadow-xl' : ''
      }`}
    >
      {/* ========================================================================= */}
      {/* DESKTOP HEADER (2-Row Layout, lg:block, hidden on mobile/tablet)         */}
      {/* ========================================================================= */}
      <div className="hidden lg:block w-full">
        {/* ROW 1: Logo & CTA Button Section */}
        <div className="w-full flex items-center justify-between py-3.5 px-10 sm:px-12 lg:px-14 xl:px-16 border-b border-slate-800/70">
          
          {/* Left: Enginefisher logo (25% visual layout allocation) */}
          <div className="w-[25%] flex justify-start">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              className="flex items-center group transition-transform duration-200 hover:scale-[1.015]"
              id="brand-logo-desktop"
              aria-label="Enginefisher Home"
            >
              {/* Sized to "md" (reduced by 15-20% from "lg" for balanced elegance) */}
              <BrandLogo size="md" />
            </a>
          </div>

          {/* Centered spacer filler / decorative element for balance (60% equivalent center zone) */}
          <div className="w-[60%] flex justify-center text-center">
            <div className="text-[10px] tracking-[0.25em] font-sans font-semibold text-slate-500 uppercase select-none">
              Premium 2-Wheeler Genuine Spare Components
            </div>
          </div>

          {/* Right: CTA Button Section (15% visual layout allocation) */}
          <div className="w-[15%] flex justify-end">
            <button
              onClick={() => onPartnerClick('Franchise Partner')}
              className="bg-brand-accent hover:bg-brand-accent-hover text-white text-[11px] font-bold uppercase tracking-widest py-2.5 px-5 rounded-md transition-all duration-200 cursor-pointer shadow-md hover:shadow-brand-accent/25 flex items-center gap-1.5 shrink-0 whitespace-nowrap"
              id="cta-join-network"
            >
              Become a Partner <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>

        {/* ROW 2: Navigation Bar (Directly Below, centered navigation links) */}
        <div className="w-full bg-[#0b101f]/90 py-3 px-10 sm:px-12 lg:px-14 xl:px-16 flex items-center justify-center">
          <nav className="flex items-center gap-5 xl:gap-8 justify-center" id="nav-desktop">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-sans text-[11.5px] xl:text-[13px] font-bold uppercase tracking-widest hover:text-brand-accent transition-colors duration-200 py-1 px-1.5 relative group text-slate-300 whitespace-nowrap"
              >
                {item.label}
                <span className="absolute -bottom-1 left-1 right-1 h-0.5 bg-brand-accent scale-x-0 transition-transform duration-300 origin-left group-hover:scale-x-100"></span>
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE & TABLET HEADER (1-Row Compact, lg:hidden)                       */}
      {/* ========================================================================= */}
      <div className="lg:hidden w-full px-4 sm:px-6 py-4 flex items-center justify-between">
        
        {/* Left: Compact brand logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center group transition-transform duration-200 hover:scale-[1.01]"
          id="brand-logo-mobile"
          aria-label="Enginefisher Home"
        >
          {/* Uses size="sm" or custom "md" on mobile for compact layout */}
          <BrandLogo size="sm" />
        </a>

        {/* Right: Hamburger button & optional small CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onPartnerClick('Dealer')}
            className="hidden sm:inline-flex bg-brand-accent hover:bg-brand-accent-hover text-white text-[10px] font-bold uppercase tracking-wider py-2 px-3.5 rounded transition-all duration-200 whitespace-nowrap"
          >
            Become Partner
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-brand-accent focus:outline-none focus:ring-2 focus:ring-brand-accent rounded p-1"
            id="mobile-menu-burger"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MOBILE DRAWER DRAWER NAV (lg:hidden)                                      */}
      {/* ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-brand-primary border-t border-slate-800 shadow-2xl animate-fade-in" id="nav-mobile-drawer">
          <div className="px-4 pt-2 pb-6 space-y-1.5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="block px-3 py-2.5 rounded-md text-sm font-bold uppercase tracking-wider text-slate-200 hover:bg-brand-accent/10 hover:text-brand-accent transition-all"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4 px-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onPartnerClick('Dealer');
                }}
                className="w-full text-center bg-brand-accent hover:bg-brand-accent-hover text-white font-bold py-3 px-4 rounded-md transition-all uppercase tracking-widest text-xs flex items-center justify-center gap-2 shadow-lg"
              >
                Become a Partner <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
