
import React, { useState, useEffect } from 'react';
import { UserRole, HennaDesign, Booking } from '../types';
import DesignCard from './DesignCard';

interface UserProfileViewProps {
  userName: string;
  userEmail: string;
  favorites: HennaDesign[];
  bookings: Booking[];
  favoriteIds: string[];
  onToggleFavorite: (id: string) => void;
  onBook: (design: HennaDesign) => void;
  onViewDesign: (id: string) => void;
  onReviewBooking: (booking: Booking) => void;
  onLogout?: () => void;
  onEditProfile?: () => void;
  defaultTab?: 'favorites' | 'bookings';
}

const UserProfileView: React.FC<UserProfileViewProps> = ({
  userName,
  userEmail,
  favorites,
  bookings,
  favoriteIds,
  onToggleFavorite,
  onBook,
  onViewDesign,
  onReviewBooking,
  onLogout,
  onEditProfile,
  defaultTab = 'favorites'
}) => {
  const [activeTab, setActiveTab] = useState<'favorites' | 'bookings'>(defaultTab);

  useEffect(() => {
    setActiveTab(defaultTab);
  }, [defaultTab]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return {
        classes: 'bg-emerald-600 text-white border-emerald-500 shadow-lg shadow-emerald-600/20',
        icon: 'fa-check-double',
        label: 'Approved'
      };
      case 'rejected': return {
        classes: 'bg-rose-100 text-rose-800 border-rose-200',
        icon: 'fa-ban',
        label: 'Declined'
      };
      case 'completed': return {
        classes: 'bg-indigo-600 text-white border-indigo-500 shadow-lg shadow-indigo-600/20',
        icon: 'fa-circle-check',
        label: 'Service Finished'
      };
      case 'pending': return {
        classes: 'bg-amber-50 text-amber-800 border-amber-200 animate-pulse',
        icon: 'fa-clock',
        label: 'Awaiting Artist'
      };
      default: return {
        classes: 'bg-gray-100 text-gray-700 border-gray-200',
        icon: 'fa-info-circle',
        label: status.toUpperCase()
      };
    }
  };

  return (
    <div className="max-w-6xl mx-auto pb-20 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Profile Header */}
      <section className="bg-white rounded-[4rem] p-12 shadow-2xl border border-emerald-50 mb-16 flex flex-col md:flex-row items-center gap-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-100 via-emerald-600 to-emerald-100"></div>
        <div className="relative flex-shrink-0">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full p-1.5 bg-gradient-to-tr from-emerald-100 via-emerald-400 to-emerald-600 shadow-2xl">
            <img 
              src={`https://i.pravatar.cc/200?u=${userEmail}`} 
              className="w-full h-full object-cover rounded-full border-8 border-white" 
              alt={userName} 
            />
          </div>
          <div className="absolute bottom-4 right-4 w-12 h-12 bg-white rounded-full flex items-center justify-center text-emerald-600 shadow-xl border border-emerald-50 cursor-pointer hover:scale-110 transition-transform">
            <i className="fa-solid fa-camera text-sm"></i>
          </div>
        </div>
        
        <div className="flex-grow text-center md:text-left space-y-4">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            <h2 className="text-5xl font-bold text-emerald-950 font-serif italic tracking-tight">{userName}</h2>
            <span className="bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-1.5 rounded-full border border-emerald-100 self-center">
              Elite Member
            </span>
          </div>
          <p className="text-emerald-600 text-lg font-medium">{userEmail}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-8 pt-4">
            <div className="text-center md:text-left">
              <p className="text-3xl font-bold text-emerald-950 font-serif">{favorites.length}</p>
              <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Wishlist Items</p>
            </div>
            <div className="text-center md:text-left border-l border-emerald-50 pl-8">
              <p className="text-3xl font-bold text-emerald-950 font-serif">{bookings.length}</p>
              <p className="text-[10px] text-emerald-400 font-black uppercase tracking-widest">Appointments</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <button 
            onClick={onEditProfile}
            className="px-10 py-4 bg-emerald-50 border border-emerald-100 rounded-2xl font-black text-emerald-900 hover:bg-emerald-100 transition-all text-[10px] uppercase tracking-widest shadow-sm"
          >
            Update Profile
          </button>
          <button 
            onClick={onLogout}
            className="px-10 py-4 bg-rose-50 text-rose-600 rounded-2xl font-black hover:bg-rose-100 transition-all flex items-center justify-center gap-3 text-[10px] uppercase tracking-widest border border-rose-100"
          >
            <i className="fa-solid fa-power-off"></i>
            Log Out
          </button>
        </div>
      </section>

      {/* Action Banners */}
      {bookings.some(b => b.status === 'rejected') && (
        <div className="mb-12 p-6 bg-rose-950 text-white rounded-[2.5rem] flex flex-col md:flex-row items-center gap-6 shadow-2xl animate-in slide-in-from-top-6 duration-700 border border-rose-800">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0 border border-white/20">
            <i className="fa-solid fa-bell-concierge text-2xl text-rose-300"></i>
          </div>
          <div className="flex-grow text-center md:text-left space-y-1">
            <p className="text-[11px] font-black uppercase tracking-[0.4em] text-rose-400">Ledger Notification</p>
            <p className="text-sm font-medium opacity-90">Some of your artistry bookings were declined. View the details in your History for artist feedback.</p>
          </div>
          <button 
            onClick={() => setActiveTab('bookings')}
            className="bg-white text-rose-950 px-8 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-100 transition-all whitespace-nowrap"
          >
            View History
          </button>
        </div>
      )}

      {/* Tab Navigation */}
      <div className="flex justify-center md:justify-start gap-16 border-b border-emerald-100 mb-12 px-8 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('favorites')}
          className={`pb-5 text-[11px] font-black uppercase tracking-[0.4em] transition-all relative ${
            activeTab === 'favorites' ? 'text-emerald-950' : 'text-emerald-200 hover:text-emerald-400'
          }`}
        >
          My Curations
          {activeTab === 'favorites' && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-emerald-700 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveTab('bookings')}
          className={`pb-5 text-[11px] font-black uppercase tracking-[0.4em] transition-all relative ${
            activeTab === 'bookings' ? 'text-emerald-950' : 'text-emerald-200 hover:text-emerald-400'
          }`}
        >
          Order Ledger
          {activeTab === 'bookings' && <div className="absolute bottom-0 left-0 w-full h-1.5 bg-emerald-700 rounded-full" />}
        </button>
      </div>

      <div className="px-4">
        {activeTab === 'favorites' ? (
          favorites.length > 0 ? (
            <div className="masonry-grid">
              {favorites.map(design => (
                <DesignCard 
                  key={design.id} design={design} isFavorite={true}
                  onBook={onBook} onToggleFavorite={onToggleFavorite}
                  onViewDetails={onViewDesign}
                />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center space-y-6">
              <div className="w-24 h-24 bg-emerald-50 text-emerald-200 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner">
                <i className="fa-regular fa-bookmark"></i>
              </div>
              <h3 className="text-2xl font-bold text-emerald-950 font-serif italic">Empty Curations</h3>
              <p className="text-emerald-400 max-w-xs mx-auto text-sm italic">Start bookmarking your favorite patterns to build your dream henna collection.</p>
            </div>
          )
        ) : (
          <div className="space-y-8">
            {bookings.length > 0 ? (
              bookings.map(booking => {
                const statusInfo = getStatusBadge(booking.status);
                return (
                  <div key={booking.id} className={`bg-white rounded-[3rem] p-8 shadow-sm border-2 transition-all group ${booking.status === 'rejected' ? 'border-rose-100 bg-rose-50/10' : 'border-emerald-50 hover:border-emerald-200 hover:shadow-xl'}`}>
                    <div className="flex flex-col md:flex-row items-center gap-10">
                      <div className="w-32 h-32 md:w-48 md:h-48 rounded-[2.5rem] overflow-hidden shadow-lg flex-shrink-0 relative border border-emerald-50">
                        <img src={booking.designImage} className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${booking.status === 'rejected' ? 'grayscale opacity-50' : ''}`} alt="" />
                        {booking.status === 'rejected' && (
                          <div className="absolute inset-0 flex items-center justify-center">
                            <i className="fa-solid fa-ban text-white text-4xl drop-shadow-lg"></i>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-grow text-center md:text-left space-y-4">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                          <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-400">Appointment Ledger</p>
                            <h4 className="text-3xl font-bold font-serif text-emerald-950 italic tracking-tight">{booking.designTitle}</h4>
                          </div>
                          <span className={`text-[10px] font-black uppercase tracking-[0.1em] px-6 py-2.5 rounded-xl border flex items-center gap-2 ${statusInfo.classes}`}>
                            <i className={`fa-solid ${statusInfo.icon}`}></i>
                            {statusInfo.label}
                          </span>
                        </div>
                        
                        <div className="flex flex-wrap justify-center md:justify-start gap-8">
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-emerald-400 mb-1">Artist</p>
                            <p className="text-sm font-bold text-emerald-900 border-b border-emerald-50">{booking.artistName}</p>
                          </div>
                          <div className="border-l border-emerald-50 pl-8">
                            <p className="text-[9px] font-black uppercase tracking-widest text-emerald-400 mb-1">Schedule</p>
                            <p className="text-sm font-bold text-emerald-900">{booking.date} @ {booking.timeSlot}</p>
                          </div>
                          <div className="border-l border-emerald-50 pl-8">
                            <p className="text-[9px] font-black uppercase tracking-widest text-emerald-400 mb-1">Total Paid</p>
                            <p className="text-sm font-bold text-emerald-900">₹{booking.totalPrice}</p>
                          </div>
                        </div>

                        {booking.status === 'rejected' && (
                          <div className="mt-6 p-6 bg-rose-950 text-white rounded-3xl space-y-3 relative overflow-hidden border border-rose-900 shadow-xl">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                              <i className="fa-solid fa-comment-slash text-6xl"></i>
                            </div>
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-rose-400">Rejection Feedback</p>
                            <p className="text-xs italic font-medium leading-relaxed opacity-90">"{booking.rejectionReason || 'The artist is unable to facilitate this slot.'}"</p>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex flex-col gap-3 w-full md:w-auto">
                        {booking.status === 'completed' && !booking.isReviewed && (
                          <button 
                            onClick={() => onReviewBooking(booking)}
                            className="bg-indigo-600 text-white px-10 py-4 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-indigo-700 transition-all active:scale-95"
                          >
                            <i className="fa-solid fa-star mr-2"></i>
                            Rate Service
                          </button>
                        )}
                        
                        <button 
                          onClick={() => onViewDesign(booking.designId)}
                          className="px-10 py-4 border-2 border-emerald-100 rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] text-emerald-950 hover:bg-emerald-50 transition-all active:scale-95"
                        >
                          View Artistry
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-32 text-center space-y-6">
                <div className="w-24 h-24 bg-emerald-50 text-emerald-200 rounded-full flex items-center justify-center mx-auto text-4xl shadow-inner">
                  <i className="fa-solid fa-calendar-xmark"></i>
                </div>
                <h3 className="text-2xl font-bold text-emerald-950 font-serif italic">No Appointments</h3>
                <p className="text-emerald-400 max-w-xs mx-auto text-sm italic">You haven't booked any artistry sessions yet. Explore the marketplace to begin.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserProfileView;
