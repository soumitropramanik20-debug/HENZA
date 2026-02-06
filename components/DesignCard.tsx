
import React, { useState, useRef } from 'react';
import { HennaDesign } from '../types';

interface DesignCardProps {
  design: HennaDesign;
  isFavorite: boolean;
  onBook: (design: HennaDesign) => void;
  onToggleFavorite: (designId: string) => void;
  onViewArtist?: (artistId: string) => void;
  onShare?: (design: HennaDesign) => void;
  onViewDetails?: (designId: string) => void;
}

const DesignCard: React.FC<DesignCardProps> = ({ 
  design, 
  isFavorite, 
  onBook, 
  onToggleFavorite, 
  onViewArtist, 
  onShare,
  onViewDetails
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(err => console.debug("Autoplay blocked", err));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const discountedPrice = design.discount 
    ? Math.floor(design.mrp * (1 - design.discount / 100))
    : design.mrp;

  return (
    <div 
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col mb-6 animate-in fade-in duration-500 group"
    >
      <div 
        className="relative aspect-[3/4] overflow-hidden bg-white rounded-2xl shadow-sm active:scale-[0.98] transition-all border border-emerald-50 cursor-pointer"
        onClick={() => onViewDetails?.(design.id)}
      >
        <img 
          src={design.imageUrl} 
          alt={design.title}
          className={`w-full h-full object-cover transition-opacity duration-500 ${isHovered && design.videoUrl ? 'opacity-0' : 'opacity-100'}`}
        />

        {design.videoUrl && (
          <video
            ref={videoRef}
            src={design.videoUrl}
            muted
            loop
            playsInline
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
          />
        )}

        {/* Discount Badge - Optimized to Medium */}
        {design.discount && (
          <div className="absolute top-3 right-3 z-20">
             <div className="bg-[#D1FAE5] text-emerald-800 text-[10px] font-black uppercase px-3 py-1 rounded-lg border border-emerald-200 shadow-md">
                {design.discount}% Off
             </div>
          </div>
        )}

        {/* Categories Badge - Optimized to Medium */}
        <div className="absolute top-3 left-3 bg-emerald-600/90 backdrop-blur px-3 py-1 text-[9px] font-black uppercase tracking-widest rounded-full border border-emerald-400 shadow-md z-10 text-white">
          {design.category}
        </div>

        {/* Favorite Button - Adjusted to a standard Medium size */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
          {!design.discount && (
            <button 
              onClick={(e) => { e.stopPropagation(); onToggleFavorite(design.id); }}
              className="w-9 h-9 bg-white/95 backdrop-blur rounded-full flex items-center justify-center shadow-lg active:scale-110 transition-all border border-emerald-50"
            >
              <i 
                key={isFavorite ? 'fav' : 'unfav'}
                className={`fa-heart text-xs transition-colors duration-300 animate-heart-pop ${isFavorite ? 'fa-solid text-emerald-600' : 'fa-regular text-emerald-300'}`}
              ></i>
            </button>
          )}
        </div>

        {/* Quick Action Overlay */}
        <div className="absolute bottom-3 left-0 right-0 px-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={(e) => { e.stopPropagation(); onBook(design); }}
            className="w-full bg-emerald-800 text-white py-2.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-xl shadow-xl active:bg-emerald-950 transition-colors"
          >
            Book Now
          </button>
        </div>
      </div>

      {/* Details Section */}
      <div className="mt-4 px-1 space-y-2">
        <h3 className="text-[14px] font-bold text-emerald-950 uppercase tracking-tight leading-tight truncate">
          {design.title}
        </h3>
        
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-[10px] text-emerald-300 line-through font-medium">₹{design.mrp}</span>
            <span className="text-[15px] font-black text-emerald-900">₹{discountedPrice}</span>
            {design.discount && (
              <span className="text-[10px] font-bold text-emerald-600 tracking-wide">({design.discount}% Off)</span>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between pt-1">
          <div className="flex items-center gap-2">
             <div className="bg-emerald-600 text-white flex items-center gap-1.5 px-2 py-0.5 rounded-lg text-xs font-black shadow-sm">
                <span>{design.rating.toFixed(1)}</span>
                <i className="fa-solid fa-star text-[8px]"></i>
             </div>
             <span className="text-[10px] text-emerald-300 font-bold tracking-widest uppercase">({design.reviewCount || 0} reviews)</span>
          </div>

          <div 
            className="flex items-center gap-1.5 cursor-pointer opacity-80 hover:opacity-100 transition-opacity"
            onClick={(e) => { e.stopPropagation(); onViewArtist?.(design.artistId); }}
            title={design.artistName}
          >
            <span className="text-[10px] text-emerald-600 font-black uppercase tracking-tighter truncate max-w-[70px] border-b border-emerald-200">
              {design.artistName}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DesignCard;
