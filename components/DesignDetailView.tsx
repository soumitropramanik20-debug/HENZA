
import React, { useState, useEffect } from 'react';
import { HennaDesign, ArtistProfile } from '../types';
import DesignCard from './DesignCard';

interface DesignDetailViewProps {
  design: HennaDesign;
  artist: ArtistProfile;
  relatedDesigns: HennaDesign[];
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onBook: (design: HennaDesign) => void;
  onBack: () => void;
  onNavigateToArtist: (id: string) => void;
  onViewDesign: (id: string) => void;
  favoriteIds: string[];
}

const DesignDetailView: React.FC<DesignDetailViewProps> = ({
  design,
  artist,
  relatedDesigns,
  isFavorite,
  onToggleFavorite,
  onBook,
  onBack,
  onNavigateToArtist,
  onViewDesign,
  favoriteIds
}) => {
  const allImages = design.images && design.images.length > 0 ? design.images : [design.imageUrl];
  const [activeImage, setActiveImage] = useState(allImages[0]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImage(allImages[0]);
  }, [design.id]);

  const discountedPrice = design.discount 
    ? Math.floor(design.mrp * (1 - design.discount / 100))
    : design.mrp;

  return (
    <div className="max-w-7xl mx-auto pb-20 animate-in fade-in duration-500">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-emerald-700/50 mb-8 px-4">
        <button onClick={onBack} className="hover:text-emerald-900 transition-colors">Home</button>
        <i className="fa-solid fa-chevron-right text-[8px]"></i>
        <button onClick={() => onNavigateToArtist(artist.id)} className="hover:text-emerald-900 transition-colors">{artist.name}</button>
        <i className="fa-solid fa-chevron-right text-[8px]"></i>
        <span className="text-emerald-900">{design.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 px-4">
        {/* Left: Media Gallery */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white border border-emerald-100 shadow-sm group">
            {design.videoUrl && activeImage === design.imageUrl ? (
               <video 
                src={design.videoUrl} 
                autoPlay 
                muted 
                loop 
                playsInline 
                className="w-full h-full object-cover"
              />
            ) : (
              <img src={activeImage} className="w-full h-full object-cover transition-all duration-700" alt={design.title} />
            )}
            
            <button 
              onClick={() => onToggleFavorite(design.id)}
              className="absolute top-6 right-6 w-12 h-12 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-xl text-xl transition-all active:scale-90"
            >
              <i className={`${isFavorite ? 'fa-solid text-emerald-600 scale-110' : 'fa-regular text-emerald-200'} fa-heart`}></i>
            </button>
          </div>
          
          {/* Gallery Thumbnails Strip */}
          {allImages.length > 1 && (
            <div className="flex gap-4 overflow-x-auto py-2 no-scrollbar">
              {allImages.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-24 h-24 rounded-2xl overflow-hidden border-2 flex-shrink-0 transition-all ${activeImage === img ? 'border-emerald-700 shadow-lg scale-105' : 'border-transparent opacity-60 hover:opacity-100'}`}
                >
                  <img src={img} className="w-full h-full object-cover" alt={`Thumb ${idx + 1}`} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Info Panel */}
        <div className="lg:col-span-5">
          <div className="sticky top-28 space-y-8">
            <div className="space-y-2">
              <button 
                onClick={() => onNavigateToArtist(artist.id)}
                className="text-emerald-700 font-bold uppercase tracking-[0.2em] text-[10px] hover:underline"
              >
                {artist.name}
              </button>
              <h1 className="text-4xl md:text-5xl font-bold text-emerald-950 font-serif leading-tight">
                {design.title}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 bg-emerald-600 text-white px-2 py-1 rounded-lg shadow-sm">
                  <span className="font-black text-[11px]">{design.rating.toFixed(1)}</span>
                  <i className="fa-solid fa-star text-[8px]"></i>
                </div>
                <span className="text-emerald-500 text-[10px] font-black uppercase tracking-widest border-l border-emerald-100 pl-4">
                  Professional Henna Certified
                </span>
              </div>
            </div>

            <div className="border-y border-emerald-50 py-6 space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-black text-emerald-950">₹{discountedPrice}</span>
                {design.discount && (
                  <>
                    <span className="text-emerald-200 line-through text-lg font-medium">₹{design.mrp}</span>
                    <span className="text-emerald-600 font-black text-sm uppercase tracking-widest">Market Price</span>
                  </>
                )}
              </div>
              <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Pricing based on complexity & bulk views available</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mb-1">Pattern Coverage</p>
                <p className="text-sm font-bold text-emerald-900">Full Hand & Wrist</p>
              </div>
              <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                <p className="text-[10px] text-emerald-600 font-black uppercase tracking-widest mb-1">Style Collection</p>
                <p className="text-sm font-bold text-emerald-900">{design.category}</p>
              </div>
            </div>

            <div className="space-y-4 pt-4">
              <button 
                onClick={() => onBook(design)}
                className="w-full bg-emerald-900 text-white font-black py-5 rounded-2xl text-[11px] uppercase tracking-[0.4em] shadow-2xl shadow-emerald-950/20 hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-4"
              >
                <i className="fa-solid fa-calendar-plus text-lg"></i>
                Book This Pattern
              </button>
              
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onToggleFavorite(design.id)}
                  className="flex items-center justify-center gap-2 py-4 border border-emerald-200 rounded-2xl font-black text-[10px] uppercase tracking-widest text-emerald-900 hover:bg-emerald-50 transition-all"
                >
                  <i className={`${isFavorite ? 'fa-solid text-emerald-600' : 'fa-regular'} fa-heart`}></i>
                  {isFavorite ? 'Saved' : 'Add to Wishlist'}
                </button>
                <button className="flex items-center justify-center gap-2 py-4 border border-emerald-200 rounded-2xl font-black text-[10px] uppercase tracking-widest text-emerald-900 hover:bg-emerald-50 transition-all">
                  <i className="fa-solid fa-share-nodes"></i>
                  Share Art
                </button>
              </div>
            </div>

            <div className="pt-8 space-y-6 border-t border-emerald-50">
              <details className="group" open>
                <summary className="flex items-center justify-between font-black text-[10px] uppercase tracking-[0.3em] text-emerald-950 cursor-pointer list-none">
                  Detailed Artistry Specs
                  <i className="fa-solid fa-plus group-open:hidden text-[8px]"></i>
                  <i className="fa-solid fa-minus hidden group-open:block text-[8px]"></i>
                </summary>
                <div className="pt-4 text-emerald-800/80 text-sm leading-relaxed whitespace-pre-line font-medium italic">
                  {design.description}
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendation Section - Tira Style */}
      <section className="mt-32 pt-20 border-t border-emerald-100 px-4">
        <div className="text-center mb-16">
           {/* Header updated to remove italic styling as per user request */}
           <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-950 tracking-tight">You May Also Like</h2>
           <div className="w-16 h-1 bg-emerald-200 mx-auto mt-6 rounded-full opacity-50"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {relatedDesigns.length > 0 ? (
            relatedDesigns.slice(0, 4).map(item => (
              <DesignCard 
                key={item.id}
                design={item}
                isFavorite={favoriteIds.includes(item.id)}
                onBook={onBook}
                onToggleFavorite={onToggleFavorite}
                onViewDetails={onViewDesign}
              />
            ))
          ) : (
            <div className="col-span-full py-10 text-center text-emerald-300 italic">
               Finding similar masterpieces for you...
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DesignDetailView;
