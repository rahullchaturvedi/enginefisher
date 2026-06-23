import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send, ShieldCheck } from 'lucide-react';
import { COMPANYS_INFO } from '../data';

export default function Contact() {
  const [quickMail, setQuickMail] = useState({ name: "", email: "", msg: "" });
  const [sentStatus, setSentStatus] = useState<boolean>(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickMail.name || !quickMail.email || !quickMail.msg) return;
    setSentStatus(true);
    setTimeout(() => {
      setQuickMail({ name: "", email: "", msg: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent/10 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <span>Corporate Head Office Context</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary">
            Contact Enginefisher
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Our central warehouse in Delhi oversees all manufacturing runs, national dealership allocations, and franchise replacement operations.
          </p>
        </div>

        {/* Contact Block Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="contact-grid">
          
          {/* Left Column: Coordinates & Operating Hours */}
          <div className="lg:col-span-4 space-y-8 text-left" id="contact-coordinates">
            
            <div className="space-y-6">
              <h3 className="font-heading font-extrabold text-xl text-brand-primary">
                Delhi Headquarters
              </h3>
              
              {/* Address MapPin */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 border border-brand-accent/15 flex items-center justify-center text-brand-accent shrink-0 select-none">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">Physical Address</h4>
                  <p className="text-sm font-semibold text-brand-primary mt-1 leading-relaxed">
                    {COMPANYS_INFO.headOffice}
                  </p>
                </div>
              </div>

              {/* Email ID */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 border border-brand-accent/15 flex items-center justify-center text-brand-accent shrink-0 select-none">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">Central Email ID</h4>
                  <a
                    href={`mailto:${COMPANYS_INFO.email}`}
                    className="text-sm font-bold text-brand-accent hover:underline mt-1 block"
                  >
                    {COMPANYS_INFO.email}
                  </a>
                </div>
              </div>

              {/* Operating Timeline */}
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-orange-50 border border-brand-accent/15 flex items-center justify-center text-brand-accent shrink-0 select-none">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-sans">Sadar Bazar Dispatch Timings</h4>
                  <p className="text-sm font-semibold text-brand-primary mt-1">
                    Monday – Saturday: 10:00 AM – 6:30 PM <br />
                    <span className="text-xs text-slate-400 font-normal">Closed on National/Holi Holidays</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Note on genuine distribution channel */}
            <div className="p-5 rounded-xl bg-orange-50 border border-brand-accent/20 text-xs text-slate-650 leading-relaxed font-sans space-y-2">
              <span className="font-bold text-brand-accent uppercase block tracking-wider">OFFLINE RESTRICTION NOTE</span>
              <span>
                Enginefisher is strictly an offline commercial partner. We protect our dealership territories. Stock catalog prices are provided strictly to verified physical operators.
              </span>
            </div>

          </div>

          {/* Right Column: Simulated Custom Vector Map & Quick Messaging */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8" id="contact-visuals-right">
            
            {/* Custom Interactive Map Box */}
            <div className="bg-brand-primary text-white p-6 rounded-2xl flex flex-col justify-between relative overflow-hidden h-[340px] md:h-auto border border-white/5 shadow-2xl">
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg className="w-full h-full text-brand-accent" fill="none" viewBox="0 0 100 100" stroke="currentColor" strokeWidth="0.5">
                  <path d="M 10,0 L 10,100 M 30,0 L 30,100 M 50,0 L 50,100 M 70,0 L 70,100 M 90,0 L 90,100" />
                  <path d="M 0,10 L 100,10 M 0,30 L 100,30 M 0,50 L 100,50 M 0,70 L 100,70 M 0,90 L 100,90" />
                  <circle cx="45" cy="40" r="3" fill="#F97316" />
                  <circle cx="45" cy="40" r="8" stroke="#F97316" strokeWidth="1" />
                </svg>
              </div>

              <div className="z-10 text-left">
                <span className="text-[10px] bg-white/10 px-2.5 py-1 rounded font-mono font-bold tracking-widest text-brand-accent uppercase border border-white/5">
                  Interactive Delhi Hub Map
                </span>
                <h4 className="font-heading font-extrabold text-lg mt-3 text-white">Saddar Bazar logistical Point</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Located strategically on 2nd Street in F-Block, Saddar Bazar. Rapidly linked to Old Delhi Railway Terminus for country-wide container cargo.
                </p>
              </div>

              {/* Landmark info tags */}
              <div className="z-10 space-y-2 text-left text-xs font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                  <span>Landmark: Near Main Bara Tooti Chowk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-brand-accent"></div>
                  <span>Metro access: Chawri Bazar / Chandni Chowk</span>
                </div>
              </div>

              {/* Externally safe Google Map routing trigger */}
              <div className="z-10 pt-4 border-t border-white/5 flex items-center justify-between text-xs">
                <span className="text-slate-400">COORDINATES: Delhi (DL) - 110006</span>
                <a
                  href="https://maps.google.com/?q=Sadar+Bazar+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-accent hover:bg-brand-accent-hover text-white px-3 py-1.5 rounded text-[10px] uppercase font-bold tracking-wider hover:underline select-none"
                >
                  Get Route Maps
                </a>
              </div>
            </div>

            {/* Quick Contact Form */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-lg text-left" id="contact-quick-form">
              <h4 className="font-heading font-extrabold text-base text-brand-primary mb-1">
                Drop Quick Note
              </h4>
              <p className="text-xs text-slate-500 mb-5 font-sans leading-relaxed">
                Short on time? Provide your coordinates and we'll ring you.
              </p>

              {sentStatus ? (
                <div className="h-44 flex flex-col items-center justify-center text-center space-y-2" id="quick-note-success">
                  <ShieldCheck className="w-12 h-12 text-emerald-500" />
                  <span className="text-xs font-bold text-slate-650">Note queued successfully!</span>
                  <button onClick={() => setSentStatus(false)} className="text-[10px] text-brand-accent hover:underline cursor-pointer">
                    Send another note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} className="space-y-3 font-sans">
                  <input
                    type="text"
                    required
                    maxLength={40}
                    placeholder="Your Name"
                    value={quickMail.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setQuickMail(prev => ({ ...prev, name: val }));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 hover:bg-white rounded p-2.5 text-xs focus:ring-2 focus:ring-brand-accent focus:outline-none"
                  />
                  <input
                    type="email"
                    required
                    maxLength={40}
                    placeholder="Email Address"
                    value={quickMail.email}
                    onChange={(e) => {
                      const val = e.target.value;
                      setQuickMail(prev => ({ ...prev, email: val }));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 hover:bg-white rounded p-2.5 text-xs focus:ring-2 focus:ring-brand-accent focus:outline-none"
                  />
                  <textarea
                    required
                    rows={3}
                    maxLength={200}
                    placeholder="Brief messages or callback number..."
                    value={quickMail.msg}
                    onChange={(e) => {
                      const val = e.target.value;
                      setQuickMail(prev => ({ ...prev, msg: val }));
                    }}
                    className="w-full bg-slate-50 border border-slate-200 hover:bg-white rounded p-2.5 text-xs focus:ring-2 focus:ring-brand-accent focus:outline-none resize-none"
                  ></textarea>
                  <button
                    type="submit"
                    className="w-full bg-brand-primary hover:bg-brand-accent text-white py-2 px-3 text-xs uppercase font-bold tracking-wider rounded transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send Note
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
