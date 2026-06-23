import { ShieldCheck, CheckCircle2, Wrench, LifeBuoy, Truck, RefreshCw } from 'lucide-react';
import { BRAND_FEATURES } from '../data';

export default function WhyChooseUs() {
  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldAlert':
        return <ShieldCheck className="w-8 h-8 text-brand-accent shrink-0" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-8 h-8 text-brand-accent shrink-0" />;
      case 'Wrench':
        return <Wrench className="w-8 h-8 text-brand-accent shrink-0" />;
      case 'LifeBuoy':
        return <LifeBuoy className="w-8 h-8 text-brand-accent shrink-0" />;
      case 'Truck':
        return <Truck className="w-8 h-8 text-brand-accent shrink-0" />;
      case 'RefreshCw':
      default:
        return <RefreshCw className="w-8 h-8 text-brand-accent shrink-0" />;
    }
  };

  return (
    <section id="why-us" className="py-24 bg-white border-b border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>The Enginefisher Core Standard</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary">
            Why Choose Enginefisher
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl mx-auto">
            We operate an offline-focused dealer network and implement strict Quality Assurance (QA) checklists on our components to ensure they exceed mechanical standards on Indian roads.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="features-grid">
          {BRAND_FEATURES.map((feature, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-xl bg-slate-50 hover:bg-slate-900 border border-slate-200/50 hover:border-slate-950 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-2xl hover:-translate-y-1 relative"
              id={`feature-card-${idx}`}
            >
              <div className="space-y-6">
                
                {/* Icon Container with visual accent glow */}
                <div className="w-14 h-14 rounded-xl bg-white group-hover:bg-brand-accent/10 border border-slate-200/60 group-hover:border-transparent transition-all duration-300 flex items-center justify-center shadow-sm">
                  {getFeatureIcon(feature.icon)}
                </div>

                {/* Card Title */}
                <h3 className="font-heading font-extrabold text-lg text-brand-primary group-hover:text-white transition-colors">
                  {feature.title}
                </h3>

                {/* Card Description */}
                <p className="font-sans text-sm text-slate-500 group-hover:text-slate-300 leading-relaxed transition-colors">
                  {feature.description}
                </p>

              </div>

              {/* Small branding tick in bottom corner */}
              <div className="mt-6 flex justify-end">
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-300 group-hover:text-brand-accent transition-colors uppercase">
                  EQC Approved
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
