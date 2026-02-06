
import React, { useState } from 'react';
import { ArtistProfile, HennaDesign, Booking } from '../types';
import DesignCard from './DesignCard';
import ContactModal from './ContactModal';

interface ArtistProfileViewProps {
  artist: ArtistProfile;
  isFollowed: boolean;
  onFollowToggle: (artistId: string) => void;
  onBook: (design: HennaDesign) => void;
  onShare: (artist: ArtistProfile) => void;
  onBack: () => void;
  favoriteIds: string[];
  onToggleFavorite: (designId: string) => void;
  onShareDesign?: (design: HennaDesign) => void;
  bookings: Booking[];
  onReviewBooking: (booking: Booking) => void;
}

const ArtistProfileView: React.FC<ArtistProfileViewProps> = ({ 
  artist, 
  isFollowed, 
  onFollowToggle, 
  onBook, 
  onShare, 
  onBack,
  favoriteIds,
  onToggleFavorite,
  onShareDesign,
  bookings,
  onReviewBooking
}) => {
  const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews'>('portfolio');
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  return (
    <div className="max-w-7xl mx-auto pb-24 animate-in fade-in duration-700">
      {/* Cinematic Banner Header */}
      <div className="relative w-full h-[350px] md:h-[450px] bg-emerald-950 overflow-hidden mb-20 md:rounded-[3rem] shadow-2xl">
        {artist.coverBannerUrl ? (
          <img 
            src={artist.coverBannerUrl} 
            className="w-full h-full object-cover opacity-60 grayscale-[0.3]" 
            alt="Storefront Banner" 
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-800 via-emerald-950 to-black"></div>
        )}
        
        <div className="absolute top-6 left-6 md:top-10 md:left-10 z-20">
          <button 
            onClick={onBack}
            className="w-12 h-12 bg-white/20 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-all shadow-lg"
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-16">
          <div className="flex flex-col md:flex-row items-end gap-8 md:gap-12">
            <div className="w-32 h-32 md:w-44 md:h-44 rounded-[2.5rem] border-4 border-white shadow-2xl overflow-hidden flex-shrink-0 relative z-30 translate-y-12">
              <img src={artist.avatar} className="w-full h-full object-cover" alt={artist.name} />
            </div>
            
            <div className="flex-grow pb-4 md:pb-6 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                 <span className="bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">Verified Artist</span>
                 <p className="text-emerald-300 text-xs font-bold uppercase tracking-widest">{artist.location}</p>
              </div>
              <h1 className="text-5xl md:text-7xl font-serif italic font-bold text-white tracking-tighter drop-shadow-2xl">
                {artist.name}
              </h1>
            </div>

            <div className="flex gap-4 pb-6">
               <button 
                onClick={() => onFollowToggle(artist.id)}
                className={`px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] transition-all shadow-xl active:scale-95 flex items-center gap-2 ${
                  isFollowed 
                    ? 'bg-emerald-900/50 backdrop-blur-xl text-white border border-emerald-500 shadow-emerald-500/20' 
                    : 'bg-emerald-500 text-white hover:bg-emerald-400'
                }`}
              >
                {isFollowed && <i className="fa-solid fa-check text-[8px] animate-in zoom-in duration-300"></i>}
                {isFollowed ? 'Following' : 'Follow'}
              </button>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="w-12 h-12 md:w-auto md:px-6 bg-white/10 backdrop-blur-xl text-white border border-white/20 rounded-2xl flex items-center justify-center gap-3 hover:bg-white/20 transition-all shadow-lg"
              >
                <i className="fa-solid fa-paper-plane"></i>
                <span className="hidden md:inline text-[10px] font-black uppercase tracking-widest">Message</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4 space-y-10">
            {/* Sidebar Stats */}
            <div className="bg-white p-10 rounded-[2.5rem] border border-emerald-50 shadow-sm space-y-8">
              <div>
                <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-800 mb-6">About the Artist</h3>
                <p className="text-emerald-950 font-light leading-relaxed italic text-lg">"{artist.bio}"</p>
              </div>
              <div className="h-px bg-emerald-50"></div>
              <div className="grid grid-cols-2 gap-8">
                 <div>
                   <p className="text-[9px] font-black text-emerald-300 uppercase tracking-widest mb-1">Rating</p>
                   <p className="text-xl font-bold font-serif text-emerald-950">{artist.rating} / 5</p>
                 </div>
                 <div>
                   <p className="text-[9px] font-black text-emerald-300 uppercase tracking-widest mb-1">Followers</p>
                   <p key={isFollowed ? 'inc' : 'dec'} className="text-xl font-bold font-serif text-emerald-950 animate-in fade-in slide-in-from-bottom-1 duration-300">
                    {artist.followersCount + (isFollowed ? 1 : 0)}
                   </p>
                 </div>
              </div>
            </div>

            {/* Availability Sidebar Card */}
            <div className="bg-[#06241c] p-10 rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl transition-transform group-hover:scale-150"></div>
              <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400 mb-8">Weekly Availability</h3>
              <div className="grid grid-cols-2 gap-3">
                {artist.availableSlots?.slice(0, 4).map(slot => (
                  <div key={slot} className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[9px] text-white font-black uppercase tracking-widest text-center">
                    {slot}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="w-full mt-8 bg-emerald-500 text-white py-4 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-lg"
              >
                Inquire Special Slot
              </button>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex gap-12 border-b border-emerald-100 mb-10 overflow-x-auto no-scrollbar">
               <button 
                onClick={() => setActiveTab('portfolio')}
                className={`pb-5 text-[11px] font-black uppercase tracking-[0.4em] transition-all relative ${
                  activeTab === 'portfolio' ? 'text-emerald-950' : 'text-emerald-200 hover:text-emerald-400'
                }`}
              >
                Gallery Collection
                {activeTab === 'portfolio' && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-emerald-700 rounded-full" />}
              </button>
              <button 
                onClick={() => setActiveTab('reviews')}
                className={`pb-5 text-[11px] font-black uppercase tracking-[0.4em] transition-all relative ${
                  activeTab === 'reviews' ? 'text-emerald-950' : 'text-emerald-200 hover:text-emerald-400'
                }`}
              >
                Reviews & Feedback
                {activeTab === 'reviews' && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-emerald-700 rounded-full" />}
              </button>
            </div>

            {activeTab === 'portfolio' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {artist.portfolio.map(design => (
                  <DesignCard 
                    key={design.id}
                    design={design}
                    isFavorite={favoriteIds.includes(design.id)}
                    onBook={onBook}
                    onToggleFavorite={onToggleFavorite}
                    onShare={onShareDesign}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
                {artist.reviews && artist.reviews.length > 0 ? (
                  artist.reviews.map(review => (
                    <div key={review.id} className="bg-white p-8 rounded-[2.5rem] border border-emerald-50 shadow-sm space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-bold text-emerald-950">{review.customerName}</p>
                          <p className="text-[10px] text-emerald-300 font-bold uppercase tracking-widest">{review.date}</p>
                        </div>
                        <div className="flex gap-1 text-emerald-500 text-xs">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <i key={i} className={`${i < review.rating ? 'fa-solid' : 'fa-regular'} fa-star`}></i>
                          ))}
                        </div>
                      </div>
                      <p className="text-emerald-800 text-sm leading-relaxed italic">"{review.comment}"</p>
                    </div>
                  ))
                ) : (
                  <div className="py-20 text-center opacity-30 italic text-emerald-950">
                    No reviews yet for this artist.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {isContactModalOpen && (
        <ContactModal 
          artistName={artist.name} 
          onClose={() => setIsContactModalOpen(false)} 
          onSend={(msg) => console.log('Message sent:', msg)} 
        />
      )}
    </div>
  );
};

export default ArtistProfileView;
