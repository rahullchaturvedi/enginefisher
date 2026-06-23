import { Award, ShieldCheck, TrendingUp, Handshake, Truck, HelpCircle } from 'lucide-react';

interface OpportunityProps {
  onApplyClick: () => void;
}

export default function Opportunity({ onApplyClick }: OpportunityProps) {
  
  const benefits = [
    {
      title: "Growing Automotive Brand",
      description: "Established in 2025, Enginefisher has quickly registered as a preferred supplier for mechanics looking for alternative OEM quality without premium price tags.",
      icon: <Award className="w-6 h-6 text-brand-accent" />
    },
    {
      title: "Quality Products Tested Twice",
      description: "Our components are scrutinized via electronic friction and tolerance checkers. This extreme care results in happy mechanics and zero-hassle business flows.",
      icon: <ShieldCheck className="w-6 h-6 text-brand-accent" />
    },
    {
      title: "Active Local Dealer Support",
      description: "We provide physical brochures, authorized dealer boards, catalog flyers, and joint regional marketing campaigns to steer demand right to your shop counter.",
      icon: <HelpCircle className="w-6 h-6 text-brand-accent" />
    },
    {
      title: "Highly Lucrative Margins & Growth",
      description: "Our business framework guarantees attractive trade discount tierings, giving partners the visual room required to control local auto circles.",
      icon: <TrendingUp className="w-6 h-6 text-brand-accent" />
    },
    {
      title: "Reliable Supply Chain Logistics",
      description: "Leveraging our main franchise hubs in Delhi, Jaipur, and Chandigarh with organized dispatch systems to guarantee rapid stock fulfillment.",
      icon: <Truck className="w-6 h-6 text-brand-accent" />
    },
    {
      title: "Long-Term Corporate Partnership",
      description: "We work with our dealers and franchisees based on trust and collaborative growth, providing region-exclusivity agreements to protect your investment.",
      icon: <Handshake className="w-6 h-6 text-brand-accent" />
    }
  ];

  return (
    <section id="partnership" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Block: Business Proposal Headline & Context */}
          <div className="lg:col-span-5 space-y-6 text-left" id="partnership-intro">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-brand-secondary text-xs font-bold uppercase tracking-wider">
              <span>Wholesale Business Prospectus</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary leading-tight">
              Partner With <br />
              <span className="text-brand-accent">Enginefisher</span>
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
              We operate exclusively through physical commercial operations. By becoming an authorized sales channel, you join a robust brand ecosystem committed to high mechanical longevity and absolute support.
            </p>
            <div className="p-5 rounded-xl bg-slate-50 border border-slate-200/50 space-y-3">
              <span className="text-xs font-mono font-bold tracking-wider text-brand-accent uppercase block">MINIMUM PREREQUISITES</span>
              <ul className="space-y-2 text-xs text-slate-600 font-sans">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  Physical commercial location/shop layout and GSTIN
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  Understanding of 2-wheeler mechanics or retail spare networks
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-accent"></div>
                  Sufficient capital and commitment for territorial logistics
                </li>
              </ul>
            </div>
            <button
              onClick={onApplyClick}
              className="w-full sm:w-auto bg-brand-accent hover:bg-brand-accent-hover text-white text-xs font-bold uppercase tracking-wider py-4 px-8 rounded-md transition-all cursor-pointer shadow-lg inline-flex items-center justify-center gap-2"
              id="partnership-apply-btn"
            >
              Apply for Partnership Now
            </button>
          </div>

          {/* Right Block: Structured Benefits Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6" id="partnership-benefits-grid">
            {benefits.map((ben, bIdx) => (
              <div
                key={bIdx}
                className="p-6 rounded-xl bg-slate-50 border border-slate-200/50 hover:bg-white hover:shadow-xl hover:border-brand-accent/20 transition-all duration-300 space-y-3 text-left"
                id={`benefit-card-${bIdx}`}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-orange-50 border border-brand-accent/10">
                    {ben.icon}
                  </div>
                  <h3 className="font-heading font-extrabold text-sm sm:text-base text-brand-primary">
                    {ben.title}
                  </h3>
                </div>
                <p className="font-sans text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {ben.description}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
