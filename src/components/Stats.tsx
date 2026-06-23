import { Calendar, Building2, ShieldCheck, CheckSquare } from 'lucide-react';
import { STATISTICS } from '../data';

export default function Stats() {
  // Let's pair the static counter values to beautiful corresponding icons
  const getIcon = (label: string) => {
    switch (label) {
      case 'Established':
        return <Calendar className="w-8 h-8 text-brand-accent" />;
      case 'Active Franchises':
        return <Building2 className="w-8 h-8 text-brand-accent" />;
      case 'Replacement Warranty':
        return <ShieldCheck className="w-8 h-8 text-brand-accent" />;
      case 'Quality Tested':
      default:
        return <CheckSquare className="w-8 h-8 text-brand-accent" />;
    }
  };

  return (
    <section className="relative bg-white py-16 border-b border-slate-100" id="statistics">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATISTICS.map((stat, i) => (
            <div
              key={i}
              className="group p-6 rounded-xl bg-slate-50 border border-slate-200/60 hover:bg-slate-900 hover:border-slate-900 hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center relative overflow-hidden"
              id={`stat-card-${i}`}
            >
              {/* Background glowing absolute ring effect on hover */}
              <div className="absolute -right-8 -bottom-8 w-24 h-24 rounded-full bg-brand-accent/5 group-hover:bg-brand-accent/10 transition-colors duration-300"></div>
              
              {/* Icon Container */}
              <div className="mb-4 p-3 bg-white group-hover:bg-brand-accent/10 rounded-lg shadow-sm border border-slate-200/50 group-hover:border-transparent transition-colors duration-300">
                {getIcon(stat.label)}
              </div>

              {/* Counter Big Text */}
              <div
                className="font-heading text-4xl sm:text-5xl font-black text-brand-primary group-hover:text-brand-accent transition-colors duration-300"
                id={`stat-value-${i}`}
              >
                {stat.value}
              </div>

              {/* Title label */}
              <div className="font-heading text-sm font-bold text-slate-700 group-hover:text-white uppercase tracking-wider mt-2 transition-colors duration-300">
                {stat.label}
              </div>

              {/* Description body */}
              <p className="font-sans text-xs text-slate-500 group-hover:text-slate-400 mt-2 leading-relaxed transition-colors duration-300 max-w-[210px]">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
