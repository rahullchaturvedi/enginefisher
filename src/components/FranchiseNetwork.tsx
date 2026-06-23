import { MapPin, Award, Building2, User } from 'lucide-react';
import { FRANCHISES } from '../data';

interface FranchiseNetworkProps {
  onApplyClick: (location?: string) => void;
}

export default function FranchiseNetwork({ onApplyClick }: FranchiseNetworkProps) {
  
  // High-quality seeded picsum images representing automotive centers, spare parts warehouses, and storefronts
  const getFranchiseImage = (seed: string) => {
    switch (seed) {
      case 'delhi-storefront':
        return "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=600&q=80"; // Office / Storefront
      case 'jaipur-automotive':
        return "https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&w=600&q=80"; // Modern parts assembly / warehouse
      case 'chandigarh-spareparts':
      default:
        return "https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=600&q=80"; // Retail counter
    }
  };

  return (
    <section id="franchise" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      
      {/* Structural background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-brand-accent/20 blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/20 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <Building2 className="w-3.5 h-3.5" />
            <span>Authorized Network centers</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold">
            Our Franchise Network
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Enginefisher is steadily expanding its presence through trusted franchise partners. Our current regional state hubs handle high-volume parts warehousing and dealer inventory dispatch.
          </p>
        </div>

        {/* 3 Franchise Image Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-center" id="franchise-grid">
          {FRANCHISES.map((fran) => (
            <div
              key={fran.id}
              className="bg-brand-secondary border border-white/5 rounded-xl hover:border-brand-accent/50 overflow-hidden shadow-2xl hover:shadow-brand-accent/10 transition-all duration-300 flex flex-col justify-between group"
              id={`franchise-card-${fran.id}`}
            >
              
              {/* Franchise Image Container */}
              <div className="relative aspect-video overflow-hidden bg-slate-950 shrink-0">
                <img
                  src={getFranchiseImage(fran.imageSeed)}
                  alt={fran.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Overlay Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Authorized Badge Badge label */}
                <div className="absolute top-4 left-4 bg-brand-accent text-white text-[10px] uppercase font-bold tracking-wider px-3 py-1.5 rounded-md shadow flex items-center gap-1">
                  <Award className="w-3 h-3 text-white" />
                  {fran.authorizedBadge}
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-slate-300">
                  <MapPin className="w-4 h-4 text-brand-accent shrink-0" />
                  <span className="text-xs font-semibold">{fran.state}</span>
                </div>
              </div>

              {/* Card Body Content */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                
                <div className="space-y-3 mb-6">
                  <h3 className="font-heading font-extrabold text-xl text-white group-hover:text-brand-accent transition-colors">
                    {fran.name}
                  </h3>
                  <p className="font-sans text-xs text-slate-400 leading-relaxed">
                    Our authorized wholesale hub serving {fran.city} and surrounding districts. Restocked bi-weekly from Delhi headquarters with defect-warranty spare components.
                  </p>
                </div>

                {/* Card Action Link */}
                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={() => onApplyClick(fran.city)}
                    className="w-full text-center bg-white/5 hover:bg-brand-accent text-white hover:text-white transition-all text-xs font-bold uppercase tracking-wider py-2.5 rounded-md cursor-pointer"
                  >
                    Partner with {fran.city} hub
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

        {/* Call to Franchise Expansion */}
        <div className="mt-16 bg-white/5 border border-white/10 rounded-xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 shadow-3xl text-left">
          <div className="space-y-2">
            <h4 className="font-heading font-extrabold text-lg text-white">
              Expand Your Business in Unrepresented Terrains
            </h4>
            <p className="font-sans text-sm text-slate-400 max-w-2xl">
              We are actively vetting automobile business partners in major tier-2 and tier-3 cities across India. Establish a secure state or district logistics center.
            </p>
          </div>
          <button
            onClick={() => onApplyClick()}
            className="bg-brand-accent hover:bg-brand-accent-hover text-white text-xs font-bold uppercase tracking-wider px-6 py-4 rounded-md transition-all shrink-0 cursor-pointer shadow-lg"
          >
            Apply for expansion prospectus
          </button>
        </div>

      </div>
    </section>
  );
}
