import { Compass, Eye, Users, Calendar } from 'lucide-react';
import { COMPANYS_INFO } from '../data';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Visual: Technical Heritage Illustration */}
          <div className="lg:col-span-5 relative" id="about-visuals">
            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-8 relative overflow-hidden shadow-2xl">
              
              {/* Outer grid patterns */}
              <div className="absolute inset-0 opacity-10 p-4">
                <svg className="w-full h-full text-white" fill="none" viewBox="0 0 100 100" stroke="currentColor" strokeWidth="0.25">
                  <path d="M0,0 H100 V100 H0 Z M10,10 H90 V90 H10 Z" />
                  <circle cx="50" cy="50" r="45" />
                  <circle cx="50" cy="50" r="30" />
                </svg>
              </div>

              {/* Establishment Badge */}
              <div className="p-4 bg-brand-accent/10 border border-brand-accent/20 rounded-xl mb-8 flex items-center gap-3">
                <Calendar className="w-8 h-8 text-brand-accent" />
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 font-mono tracking-widest uppercase">ESTABLISHED YEAR</div>
                  <div className="text-white font-heading font-extrabold text-xl">{COMPANYS_INFO.established}</div>
                </div>
              </div>

              <div className="space-y-4 text-left">
                <span className="text-[11px] font-mono text-brand-accent font-bold tracking-widest uppercase">THE BRAND STATEMENT</span>
                <blockquote className="font-heading text-lg font-bold text-slate-100 leading-relaxed italic">
                  "Every single batch of spare components undergoes physical wear checks on micrometers because high speeds on Indian highways demand absolute performance."
                </blockquote>
                
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>HEADQUARTERS: Delhi Sadar</span>
                  <span className="text-brand-accent">100% REGULATORY OK</span>
                </div>
              </div>

            </div>
          </div>

          {/* Right Text Content */}
          <div className="lg:col-span-7 space-y-6 text-left" id="about-narrative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-brand-secondary text-xs font-bold uppercase tracking-wider">
              <span>Corporate Heritage</span>
            </div>
            
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary leading-tight">
              About <span className="text-brand-accent">Enginefisher</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
              {COMPANYS_INFO.about}
            </p>

            <p className="font-sans text-sm sm:text-base text-slate-600 leading-relaxed">
              We focus on bridging the gap between expensive OEM accessories and cheap, unvalidated replica products. Doing so requires a disciplined supply chain, state-level distributors who hold consistent depots, and regional shops who advise mechanics faithfully.
            </p>

            {/* Corporate Goals Counters */}
            <div className="grid grid-cols-2 gap-4 pt-4 text-xs font-mono">
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/50">
                <div className="text-brand-accent font-bold">STRICT TESTING METHODOLOGY</div>
                <p className="text-[11px] text-slate-500 mt-1">Tensile test limits checked twice.</p>
              </div>
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200/50">
                <div className="text-brand-accent font-bold">15-DAYS DEFECT RECOVERY</div>
                <p className="text-[11px] text-slate-500 mt-1">Simple reverse-stock pickup cover.</p>
              </div>
            </div>

          </div>

        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20" id="objectives-vision-mission">
          
          {/* Mission Card */}
          <div className="p-8 rounded-xl bg-slate-50 border border-slate-200/50 hover:border-slate-300 transition-all text-left space-y-4">
            <div className="w-12 h-12 rounded-lg bg-orange-50 border border-brand-accent/10 flex items-center justify-center text-brand-accent shadow-sm">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-primary">Our Mission</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-550 leading-relaxed">
              To empower offline automotive distributor startups and established spare dealers across the Indian subcontinent with highly predictable spare parts stock, eliminating long manufacturing lead times and ensuring mechanics receive sturdy parts.
            </p>
          </div>

          {/* Vision Card */}
          <div className="p-8 rounded-xl bg-slate-50 border border-slate-200/50 hover:border-slate-300 transition-all text-left space-y-4">
            <div className="w-12 h-12 rounded-lg bg-orange-50 border border-brand-accent/10 flex items-center justify-center text-brand-accent shadow-sm">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-extrabold text-lg text-brand-primary">Our Vision</h3>
            <p className="font-sans text-xs sm:text-sm text-slate-550 leading-relaxed">
              To build a comprehensive tier-2 and tier-3 automotive business ecosystem where Enginefisher becomes synonymous with durable, dependable, and high-clearance motorcycle components with robust local dealer support pipelines.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
