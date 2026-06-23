import { ArrowRight, ShieldCheck, Sparkles, PhoneCall } from 'lucide-react';

interface HeroProps {
  onBecomeDealerClick: () => void;
  onContactClick: () => void;
}

export default function Hero({ onBecomeDealerClick, onContactClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-36 lg:pt-44 xl:pt-48 pb-20 flex items-center bg-brand-primary overflow-hidden"
    >
      {/* Decorative Automotive Schematic Grids & Light Effects */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(#F97316_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>
        {/* Soft Glowing Orbs in the Background */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-brand-accent/25 blur-3xl pulsing-glow"></div>
        <div className="absolute bottom-1/4 left-1/10 w-80 h-80 rounded-full bg-brand-accent/15 blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content Text */}
          <div className="lg:col-span-7 space-y-8 text-left" id="hero-content-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-accent text-xs font-semibold uppercase tracking-wider backdrop-blur-sm shadow-inner animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>India's Premium Automotive Spare Parts Brand</span>
            </div>

            <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Reliable Two-Wheeler <br />
              <span className="text-brand-accent">Spare Parts</span> You Can Trust
            </h1>

            <p className="font-sans text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Quality-tested automotive components backed by warranty, dependable dealer support, and a growing franchise network. Engineered for supreme performance and ultimate compatibility.
            </p>

            {/* Quick trust metrics */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-accent" />
                <span>15 Days Defect Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-accent" />
                <span>Double Batch Tested</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-brand-accent" />
                <span>Genuine OEM Clearance</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onBecomeDealerClick}
                className="bg-brand-accent hover:bg-brand-accent-hover text-white font-bold tracking-wide py-4 px-8 rounded-md transition-all duration-300 cursor-pointer text-center text-sm shadow-lg shadow-brand-accent/30 flex items-center justify-center gap-2 group-hover:translate-x-1"
                id="hero-dealer-btn"
              >
                Become a Dealer <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                onClick={onContactClick}
                className="bg-white/5 hover:bg-white/10 text-white font-semibold py-4 px-8 border border-white/20 rounded-md transition-all duration-300 cursor-pointer text-center text-sm flex items-center justify-center gap-2"
                id="hero-contact-btn"
              >
                <PhoneCall className="w-4 h-4 text-slate-400" />
                Contact Head Office
              </button>
            </div>
          </div>

          {/* Hero Right Visuals representing Spares & Engineering Integrity */}
          <div className="lg:col-span-5 relative" id="hero-graphics-right">
            <div className="relative mx-auto max-w-[420px] lg:max-w-none">
              
              {/* Main Decorative Visual Container */}
              <div className="relative z-10 overflow-hidden bg-brand-secondary/90 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-md">
                
                {/* Visual CAD-style wireframe motorcycle component graphic rendered with pure, beautiful CSS/SVGs */}
                <div className="border border-white/5 bg-black/40 rounded-xl p-4 aspect-video flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 flex items-center justify-center">
                    <svg className="w-48 h-48 text-white rotate-45" fill="none" viewBox="0 0 100 100" stroke="currentColor" strokeWidth="0.5">
                      <circle cx="50" cy="50" r="40" strokeDasharray="3,3" />
                      <circle cx="50" cy="50" r="28" />
                      <polygon points="50,15 58,40 85,50 58,60 50,85 42,60 15,50 42,40" />
                      <path d="M 0,50 L 100,50 M 50,0 L 50,100" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-start z-10">
                    <div className="px-2 py-1 rounded bg-brand-accent/20 border border-brand-accent/40 text-brand-accent text-[9px] font-mono font-bold tracking-widest uppercase">
                      Part: Cylinder Piston Kit
                    </div>
                    <span className="text-[10px] text-slate-500 font-mono">CODE: EF-PIS-12501</span>
                  </div>

                  {/* Elegant Technical Specs Overlay */}
                  <div className="space-y-1.5 z-10 relative">
                    <div className="text-white font-heading font-medium text-sm flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-accent"></div>
                      Alloy Cylinder System
                    </div>
                    <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                      Engineered with high-silicon eutectic raw alloys for extreme compression ratios and safe lubrication flow under peak operating heat.
                    </p>
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-t border-white/5 pt-2 mt-2">
                    <div>BATCH TESTED: 100% OK</div>
                    <div className="text-brand-accent">GENUINE FIT</div>
                  </div>
                </div>

                {/* Second Visual Overlay block - The Warranty Seal */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-left">
                    <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Warranty Duration</div>
                    <div className="text-white font-heading font-bold text-lg mt-0.5">15 DAYS</div>
                    <div className="text-[11px] text-brand-accent font-medium mt-1">Defect Replacement</div>
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-lg p-3 text-left">
                    <div className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Est. Market Value</div>
                    <div className="text-white font-heading font-bold text-lg mt-0.5">2025</div>
                    <div className="text-[11px] text-slate-400 font-medium mt-1">Growth Registered</div>
                  </div>
                </div>

                <div className="mt-6 border-t border-white/5 pt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-brand-accent/10 border border-brand-accent/30 flex items-center justify-center text-brand-accent shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <div className="text-xs text-slate-200 font-semibold font-heading">Certified Safe Components</div>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      Every production run undergoes high friction and micro tolerance checks at Saddar Bazar dispatch.
                    </p>
                  </div>
                </div>

              </div>

              {/* Behind decorative abstract frame highlights */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] border border-white/5 rounded-[2.5rem] rotate-3 pointer-events-none z-0"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[112%] h-[112%] border border-brand-accent/10 rounded-[3rem] -rotate-2 pointer-events-none z-0"></div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
