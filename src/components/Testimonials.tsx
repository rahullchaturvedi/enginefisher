import { Star, MessageSquare } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Hear From Our Partners</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary">
            Trusted by Business Networks
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Enginefisher operates on a long-term business strategy. Read the real-world experiences from our authorized state franchise managers, stockist distributors, and workshop dealers.
          </p>
        </div>

        {/* Testimonials Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="testimonials-grid">
          {TESTIMONIALS.map((test) => (
            <div
              key={test.id}
              className="bg-white p-8 rounded-xl border border-slate-200/55 shadow-sm hover:shadow-xl hover:border-brand-accent/20 transition-all duration-300 flex flex-col justify-between relative text-left group"
              id={`testimonial-card-${test.id}`}
            >
              
              {/* Card Quote Marks Accent */}
              <div className="absolute top-6 right-8 text-5xl font-serif text-orange-150 group-hover:text-brand-accent/15 select-none transition-colors">
                “
              </div>

              <div className="space-y-4">
                {/* 5 Stars Rating indicators */}
                <div className="flex items-center gap-1 text-brand-accent">
                  {[...Array(test.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="w-4 h-4 fill-brand-accent" />
                  ))}
                </div>

                {/* Actual quote */}
                <p className="font-sans text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Partner details */}
              <div className="mt-8 pt-4 border-t border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-brand-primary border border-slate-200/60 font-heading font-extrabold text-xs">
                  {test.author.split(' ').pop()?.slice(0, 2).toUpperCase() || 'EF'}
                </div>
                <div>
                  <h4 className="font-heading font-extrabold text-sm sm:text-base text-brand-primary">
                    {test.author}
                  </h4>
                  <div className="text-xs text-slate-500 font-medium flex items-center gap-1.5 flex-wrap">
                    <span className="text-brand-accent font-semibold">{test.businessType}</span>
                    <span className="text-slate-300">•</span>
                    <span>{test.location}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
