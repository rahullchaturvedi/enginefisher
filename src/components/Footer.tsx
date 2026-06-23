import React from 'react';
import { ShieldCheck, Mail, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const currentYear = 2025; // Locked to 2025 based on requirements

  const handleFooterScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const headerOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-primary text-slate-400 border-t border-white/5 font-sans" id="app-footer">
      
      {/* Top Footer Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Col 1: Bio Branding */}
          <div className="lg:col-span-4 space-y-6 text-left" id="footer-branding">
            <a
              href="#home"
              onClick={(e) => handleFooterScroll(e, '#home')}
              className="flex items-center gap-2 group transition-transform duration-200 hover:scale-[1.02]"
              aria-label="Enginefisher Home"
            >
              <BrandLogo />
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              Enginefisher is a growing automotive spare parts company focused on providing reliable and quality-tested two-wheeler spare parts through an expanding network of dealers, distributors, and franchise partners.
            </p>

            <div className="flex items-center gap-2 text-xs text-brand-accent font-semibold pt-1">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Saddar Bazar, Delhi Dispatch Quality Checked</span>
            </div>
          </div>

          {/* Col 2: Products Links */}
          <div className="lg:col-span-2 space-y-4 text-left" id="footer-products">
            <h4 className="text-white font-heading font-extrabold text-xs uppercase tracking-wider">
              Genuine Products
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="#products"
                  onClick={(e) => handleFooterScroll(e, '#products')}
                  className="hover:text-white transition-colors"
                >
                  Piston Cylinder Assemblies
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => handleFooterScroll(e, '#products')}
                  className="hover:text-white transition-colors"
                >
                  Engine Valve Assemblies
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => handleFooterScroll(e, '#products')}
                  className="hover:text-white transition-colors"
                >
                  Ceramic Brake Shoe Sets
                </a>
              </li>
              <li>
                <a
                  href="#products"
                  onClick={(e) => handleFooterScroll(e, '#products')}
                  className="hover:text-white transition-colors"
                >
                  Ignition & Headlamp Coils
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Business Portal Channels */}
          <div className="lg:col-span-3 space-y-4 text-left" id="footer-opportunities">
            <h4 className="text-white font-heading font-extrabold text-xs uppercase tracking-wider">
              Channel Partnerships
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <span className="text-slate-500 block">Delhi Central Hub:</span>
                <a
                  href="#franchise"
                  onClick={(e) => handleFooterScroll(e, '#franchise')}
                  className="text-slate-300 hover:text-white transition-colors block mt-0.5 font-medium"
                >
                  Enginefisher Capital Network
                </a>
              </li>
              <li>
                <span className="text-slate-500 block">Jaipur Regional Depot:</span>
                <a
                  href="#franchise"
                  onClick={(e) => handleFooterScroll(e, '#franchise')}
                  className="text-slate-300 hover:text-white transition-colors block mt-0.5 font-medium"
                >
                  Enginefisher Rajasthan Depot
                </a>
              </li>
              <li>
                <span className="text-slate-500 block">Chandigarh Depot:</span>
                <a
                  href="#franchise"
                  onClick={(e) => handleFooterScroll(e, '#franchise')}
                  className="text-slate-300 hover:text-white transition-colors block mt-0.5 font-medium"
                >
                  Enginefisher Punjab/Haryana Hub
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Core Coordinates */}
          <div className="lg:col-span-3 space-y-4 text-left" id="footer-contact-details">
            <h4 className="text-white font-heading font-extrabold text-xs uppercase tracking-wider">
              Corporate Office Details
            </h4>
            <ul className="space-y-3.5 text-xs inline-block">
              <li className="flex gap-2 items-start justify-start">
                <MapPin className="w-4 h-4 text-brand-accent shrink-0 mt-0.5" />
                <span>
                  F-Block, 2nd Street, Sadar Bazar, Delhi, India
                </span>
              </li>
              <li className="flex gap-2 items-center justify-start">
                <Mail className="w-4 h-4 text-brand-accent shrink-0" />
                <a href="mailto:enginefisher.info@gmail.com" className="hover:text-white transition-colors font-semibold text-brand-accent">
                  enginefisher.info@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom copyright and legal disclosures */}
      <div className="border-t border-white/5 py-8 text-xs bg-slate-950/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="text-center md:text-left">
            <span>© {currentYear} Enginefisher. All Rights Reserved.</span>
            <div 
              className="text-[10px] text-slate-500 mt-1 uppercase tracking-widest leading-none font-mono"
              title="Certified ISO 9001:2015 Ready Supplier Pipeline"
            >
              Certified ISO 9001:2015 Ready Supplier Pipeline
            </div>
          </div>

          {/* Security & SEO friendly legal tags */}
          <div className="flex flex-wrap justify-center gap-6 text-[11px] text-slate-500 font-sans">
            <span className="hover:text-slate-300">Terms of Territorial Exclusivity</span>
            <span className="hover:text-slate-300">Secure AES-256 Storage</span>
            <span className="hover:text-slate-300">Delhi Jurisdiction Only</span>
          </div>

        </div>
      </div>

    </footer>
  );
}
