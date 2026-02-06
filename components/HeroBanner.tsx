
import React, { useState, useEffect } from 'react';
import { BannerSlide } from '../types';

interface HeroBannerProps {
  slides: BannerSlide[];
  onBannerClick: (target: { type: 'category' | 'design', value: string }) => void;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ slides, onBannerClick }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (slides.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  return (
    <div className="relative w-full aspect-[16/8] md:aspect-[21/9] min-h-[400px] overflow-hidden bg-emerald-100 group rounded-[2.5rem] shadow-2xl mb-12 border border-emerald-50">
      {slides.map((slide, index) => (
        <div 
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out cursor-pointer ${
            index === current ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'
          }`}
          onClick={() => onBannerClick(slide.target)}
        >
          <img 
            src={slide.image} 
            className="w-full h-full object-cover brightness-[0.85] transition-transform duration-[6000ms] ease-linear transform scale-110 group-hover:scale-100" 
            alt={slide.title} 
          />
          
          {/* Gradients for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/30 via-transparent to-transparent"></div>
          
          <div className="absolute inset-x-0 bottom-0 md:inset-y-0 md:left-0 md:w-1/2 p-8 md:p-20 flex flex-col justify-end md:justify-center items-center md:items-start text-center md:text-left">
            {slide.badge && (
              <span className="bg-emerald-500 text-white text-[10px] font-black uppercase tracking-[0.4em] px-4 py-1.5 rounded-xl mb-5 shadow-lg animate-in zoom-in duration-500">
                {slide.badge}
              </span>
            )}
            <span className="text-[10px] md:text-sm font-black uppercase tracking-[0.5em] text-emerald-300 mb-4 animate-in slide-in-from-bottom-2 duration-500">
              {slide.subtitle}
            </span>
            <h2 className="text-4xl md:text-7xl font-serif font-bold text-white mb-10 leading-tight animate-in slide-in-from-bottom-4 duration-700">
              {slide.title}
            </h2>
            <div className="flex items-center gap-6 animate-in slide-in-from-bottom-6 duration-1000">
              <button 
                className="bg-white text-emerald-950 px-10 py-5 rounded-2xl text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl hover:bg-emerald-50 active:scale-95 transition-all"
              >
                {slide.cta}
              </button>
              <div className="hidden md:flex items-center gap-3 text-white/60 font-black text-[10px] uppercase tracking-widest group-hover:text-white transition-colors">
                <span>View Now</span>
                <i className="fa-solid fa-arrow-right-long animate-pulse"></i>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Slide Indicators - Pinterest Style */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {slides.map((_, i) => (
          <button 
            key={i} 
            onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
            className={`transition-all duration-500 rounded-full h-2 ${
              i === current ? 'w-12 bg-white' : 'w-2 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
      
      {/* Normalized "Medium" Navigation Arrows */}
      <button 
        onClick={(e) => { e.stopPropagation(); setCurrent((prev) => (prev - 1 + slides.length) % slides.length); }}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all z-20 hidden md:flex items-center justify-center hover:bg-white/20 shadow-xl"
      >
        <i className="fa-solid fa-chevron-left text-base"></i>
      </button>
      <button 
        onClick={(e) => { e.stopPropagation(); setCurrent((prev) => (prev + 1) % slides.length); }}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-all z-20 hidden md:flex items-center justify-center hover:bg-white/20 shadow-xl"
      >
        <i className="fa-solid fa-chevron-right text-base"></i>
      </button>
    </div>
  );
};

export default HeroBanner;
