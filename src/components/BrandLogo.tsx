import React from 'react';

interface BrandLogoProps {
  className?: string;
  light?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function BrandLogo({ className = "", light = false, size = "md" }: BrandLogoProps) {
  // Define sizing scales based on the specified size prop
  let headingSize = "text-base sm:text-xl md:text-2xl";
  let taglineSize = "text-[4.8px] sm:text-[6.8px] md:text-[8.5px]";
  let spearheadSize = "w-5 sm:w-8 lg:w-9 h-1";

  if (size === 'sm') {
    headingSize = "text-sm sm:text-base md:text-lg";
    taglineSize = "text-[4px] sm:text-[5.5px] md:text-[7px]";
    spearheadSize = "w-4 sm:w-6 lg:w-8 h-0.75";
  } else if (size === 'lg') {
    headingSize = "text-lg sm:text-2xl md:text-3xl";
    taglineSize = "text-[5.5px] sm:text-[8px] md:text-[10px]";
    spearheadSize = "w-6 sm:w-10 lg:w-12 h-1";
  } else if (size === 'xl') {
    headingSize = "text-xl sm:text-3xl md:text-4xl";
    taglineSize = "text-[6.5px] sm:text-[9.5px] md:text-[12px]";
    spearheadSize = "w-8 sm:w-12 lg:w-14 h-1.5";
  }

  return (
    <div className={`flex flex-col items-center justify-center text-center ${className}`} id="enginefisher-brand-logo">
      {/* Main Wordmark */}
      <h1 className={`font-['Orbitron',_sans-serif] font-extrabold tracking-[0.05em] leading-none select-none ${headingSize}`}>
        <span className={light ? "text-slate-900" : "text-white"}>ENGINE</span>
        <span className="text-brand-accent">FISHER</span>
      </h1>

      {/* Tagline Row */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 mt-1 sm:mt-1.5 w-full select-none">
        {/* Left Decorative Spearhead */}
        <svg className={`${spearheadSize} shrink-0`} viewBox="0 0 50 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0 3 L 10 0.5 L 50 2.5 L 50 3.5 L 10 5.5 Z" fill="#F97316" />
        </svg>

        {/* Tagline Text */}
        <span className={`font-['Orbitron',_sans-serif] font-bold tracking-[0.1em] sm:tracking-[0.2em] uppercase whitespace-nowrap ${taglineSize} ${
          light ? "text-slate-800" : "text-slate-300"
        }`}>
          THE AUTOMOTIVE SPEAR COMPANY
        </span>

        {/* Right Decorative Spearhead */}
        <svg className={`${spearheadSize} shrink-0`} viewBox="0 0 50 6" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 50 3 L 40 0.5 L 0 2.5 L 0 3.5 L 40 5.5 Z" fill="#F97316" />
        </svg>
      </div>
    </div>
  );
}
