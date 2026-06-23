import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, ArrowRight } from 'lucide-react';
import { FAQS } from '../data';

interface FAQProps {
  onFormScrollTarget: () => void;
}

export default function FAQ({ onFormScrollTarget }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First one open by default

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 bg-white border-b border-slate-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-4 mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-brand-accent text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Partner Inquiries Support</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-primary">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
            Quick, official answers regarding warranty policies, commercial requirements, supply logistics, and replacements for manufacturing defects.
          </p>
        </div>

        {/* Accordion Questions List */}
        <div className="space-y-4" id="faq-accordion-container">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="border border-slate-200/80 rounded-xl overflow-hidden shadow-sm transition-all duration-300 hover:border-brand-accent/25"
                id={`faq-item-${idx}`}
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between p-5 text-left bg-slate-50 hover:bg-slate-100/50 text-brand-primary font-heading font-extrabold text-sm sm:text-base focus:outline-none transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <span className="text-brand-accent font-mono text-sm">Q{idx + 1}.</span>
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-brand-accent shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {/* Accordion Content body */}
                {isOpen && (
                  <div className="p-5 bg-white border-t border-slate-100 text-slate-600 text-xs sm:text-sm font-sans leading-relaxed text-left animate-slide-down">
                    <p>{faq.answer}</p>
                    
                    {faq.question.includes('how') || faq.question.includes('apply') ? (
                      <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
                        <button
                          onClick={onFormScrollTarget}
                          className="text-xs text-brand-accent font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          Scroll to Application Form <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    ) : null}
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Extra Support Prompt */}
        <div className="mt-12 text-center text-xs text-slate-500">
          Have an unrepresented query regarding regional dealership logistics? Write to us directly at{" "}
          <a href="mailto:enginefisher.info@gmail.com" className="font-bold text-brand-primary hover:text-brand-accent underline">
            enginefisher.info@gmail.com
          </a>
        </div>

      </div>
    </section>
  );
}
