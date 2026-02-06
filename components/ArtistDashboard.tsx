
import React, { useState } from 'react';
import { ArtistProfile, HennaDesign, Booking } from '../types';
import { TIME_SLOTS } from '../constants';

interface ArtistDashboardProps {
  profile: ArtistProfile;
  bookings: Booking[];
  onUpdateBookingStatus: (bookingId: string, status: 'confirmed' | 'rejected' | 'completed', reason?: string) => void;
  onEditDesign: (design: HennaDesign) => void;
  onDeleteDesign: (id: string) => void;
  onAddNew: () => void;
  onLogout?: () => void;
  onEditProfile?: () => void;
  onUpdateAvailability?: (slots: string[]) => void;
}

const REJECTION_REASONS = [
  "Time slot no longer available",
  "Outside my service radius",
  "Emergency/Personal reasons",
  "Health issues",
  "Design too complex for this slot"
];

const ArtistDashboard: React.FC<ArtistDashboardProps> = ({ 
  profile, 
  bookings, 
  onUpdateBookingStatus,
  onEditDesign, 
  onDeleteDesign,
  onAddNew,
  onLogout,
  onEditProfile,
  onUpdateAvailability
}) => {
  const [activeMainTab, setActiveMainTab] = useState<'overview' | 'history' | 'availability'>('overview');
  const [showConfirmAdd, setShowConfirmAdd] = useState(false);
  const [rejectingBookingId, setRejectingBookingId] = useState<string | null>(null);
  
  const myBookings = bookings.filter(b => b.artistId === profile.id);
  const incomingBookings = myBookings.filter(b => b.status === 'pending');

  const handleToggleSlot = (slot: string) => {
    const currentSlots = profile.availableSlots || [];
    const nextSlots = currentSlots.includes(slot)
      ? currentSlots.filter(s => s !== slot)
      : [...currentSlots, slot];
    onUpdateAvailability?.(nextSlots);
  };

  const handleReject = (reason: string) => {
    if (rejectingBookingId) {
      onUpdateBookingStatus(rejectingBookingId, 'rejected', reason);
      setRejectingBookingId(null);
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed': return {
        classes: 'bg-emerald-100 text-emerald-800 border-emerald-200 shadow-sm shadow-emerald-100',
        icon: 'fa-check-double',
        label: 'Confirmed'
      };
      case 'rejected': return {
        classes: 'bg-rose-100 text-rose-800 border-rose-200 shadow-sm shadow-rose-100',
        icon: 'fa-ban',
        label: 'Declined'
      };
      case 'completed': return {
        classes: 'bg-indigo-100 text-indigo-800 border-indigo-200 shadow-sm shadow-indigo-100',
        icon: 'fa-circle-check',
        label: 'Finished'
      };
      case 'pending': return {
        classes: 'bg-amber-100 text-amber-800 border-amber-300 shadow-sm shadow-amber-100 animate-pulse',
        icon: 'fa-clock',
        label: 'Pending Approval'
      };
      default: return {
        classes: 'bg-gray-100 text-gray-600 border-gray-200',
        icon: 'fa-question',
        label: status
      };
    }
  };

  return (
    <div className="space-y-12 animate-in fade-in duration-500">
      {/* Dynamic Banner Header */}
      <section className="relative rounded-[3rem] p-10 min-h-[350px] flex flex-col md:flex-row items-center gap-10 shadow-2xl overflow-hidden bg-emerald-950 group">
        {profile.coverBannerUrl ? (
          <img src={profile.coverBannerUrl} className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[2px] transition-transform duration-700 group-hover:scale-105" alt="" />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 to-black opacity-80"></div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 via-emerald-900/60 to-transparent"></div>
        
        <button 
          onClick={onEditProfile}
          className="absolute top-6 right-6 z-20 w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-all opacity-0 group-hover:opacity-100"
          title="Update Storefront Banner"
        >
          <i className="fa-solid fa-camera text-xs"></i>
        </button>
        
        <div className="w-40 h-40 rounded-[2.5rem] overflow-hidden border-4 border-white/20 flex-shrink-0 relative z-10 shadow-2xl">
          <img src={profile.avatar} className="w-full h-full object-cover" alt={profile.name} />
        </div>
        
        <div className="flex-grow text-center md:text-left relative z-10 text-white">
          <p className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.4em] mb-2">Merchant Dashboard</p>
          <h2 className="text-5xl font-bold mb-3 font-serif italic tracking-tight">{profile.name}</h2>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <span className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest">{profile.location}</span>
            <span className="bg-white/10 backdrop-blur-md border border-white/10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest"><i className="fa-solid fa-star mr-2 text-emerald-400"></i>{profile.rating} Rating</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 relative z-10 w-full md:w-auto">
          <button 
            onClick={onEditProfile}
            className="bg-white text-emerald-900 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-emerald-50 transition-all shadow-xl active:scale-95"
          >
            Store Settings
          </button>
          <button 
            onClick={onLogout}
            className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-rose-600 transition-all flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-right-from-bracket"></i>
            Exit Portal
          </button>
        </div>
      </section>

      {/* Main Tabs Navigation */}
      <div className="flex border-b border-emerald-100 mb-6 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveMainTab('overview')}
          className={`px-8 pb-4 text-sm font-bold uppercase tracking-widest transition-all relative flex-shrink-0 ${activeMainTab === 'overview' ? 'text-emerald-950' : 'text-emerald-300'}`}
        >
          Gallery
          {activeMainTab === 'overview' && <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-600 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveMainTab('availability')}
          className={`px-8 pb-4 text-sm font-bold uppercase tracking-widest transition-all relative flex-shrink-0 ${activeMainTab === 'availability' ? 'text-emerald-950' : 'text-emerald-300'}`}
        >
          Availability
          {activeMainTab === 'availability' && <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-600 rounded-full" />}
        </button>
        <button 
          onClick={() => setActiveMainTab('history')}
          className={`px-8 pb-4 text-sm font-bold uppercase tracking-widest transition-all relative flex-shrink-0 ${activeMainTab === 'history' ? 'text-emerald-950' : 'text-emerald-300'} flex items-center gap-2`}
        >
          Orders
          <span className="bg-emerald-100 text-emerald-600 text-[9px] px-2 py-0.5 rounded-full font-black">{myBookings.length}</span>
          {activeMainTab === 'history' && <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-600 rounded-full" />}
        </button>
      </div>

      {activeMainTab === 'overview' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Branding Tip Card */}
            <div className="relative group overflow-hidden bg-white rounded-[3rem] border border-emerald-100 shadow-xl p-0 flex flex-col md:flex-row animate-in slide-in-from-top-6 duration-1000">
               <div className="md:w-1/3 h-56 md:h-auto bg-emerald-950 relative overflow-hidden">
                 <img src="https://images.unsplash.com/photo-1590422409022-38605df27d09?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover opacity-30" alt="Guide" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                    <div className="w-16 h-16 border-2 border-emerald-500 rounded-full mb-3 flex items-center justify-center">
                      <i className="fa-solid fa-store text-2xl"></i>
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Pro Tip</p>
                    <p className="text-sm font-serif italic mt-1 font-medium">"Keep your schedule updated."</p>
                 </div>
               </div>

               <div className="p-10 md:p-12 flex-grow space-y-6">
                  <div>
                    <h3 className="text-3xl font-bold text-emerald-950 font-serif italic mb-2">Elevate Your Brand</h3>
                    <p className="text-emerald-700 text-xs font-medium leading-relaxed max-w-lg">
                      Updating your availability helps customers book with confidence. Artists with complete schedules get featured in discovery lists.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4">
                    <button 
                      onClick={onEditProfile}
                      className="bg-emerald-800 text-white px-10 py-5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] hover:bg-emerald-950 transition-all shadow-xl shadow-emerald-900/10 flex items-center gap-3 active:scale-95"
                    >
                      <i className="fa-solid fa-camera-rotate"></i>
                      {profile.coverBannerUrl ? "Update Banner Art" : "Add Cover Banner"}
                    </button>
                  </div>
               </div>
            </div>

            <section>
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="text-3xl font-bold text-emerald-950 font-serif italic">My Collection</h3>
                  <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest">Active Listings</p>
                </div>
                <button 
                  onClick={() => setShowConfirmAdd(true)}
                  className="bg-emerald-800 text-white px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-emerald-950 transition-all flex items-center gap-2 shadow-xl shadow-emerald-900/20"
                >
                  <i className="fa-solid fa-plus-circle"></i>
                  List New Art
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {profile.portfolio.map(design => (
                  <div key={design.id} className="group bg-white rounded-[2.5rem] border border-emerald-50 overflow-hidden shadow-sm flex flex-col hover:shadow-2xl transition-all duration-500">
                    <div className="h-64 overflow-hidden relative">
                      <img src={design.imageUrl} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={design.title} />
                      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 text-[8px] font-black uppercase tracking-widest text-emerald-900 rounded-full border border-emerald-50">
                        {design.category}
                      </div>
                    </div>
                    <div className="p-8 flex-grow flex flex-col">
                      <h4 className="font-bold text-emerald-950 text-xl font-serif mb-4 truncate italic">{design.title}</h4>
                      <div className="flex justify-between items-center mt-auto">
                        <span className="text-emerald-600 font-black text-sm uppercase tracking-widest">₹{design.mrp}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => onEditDesign(design)} 
                            className="w-10 h-10 flex items-center justify-center bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-xl transition-all"
                          >
                            <i className="fa-solid fa-pen-to-square text-xs"></i>
                          </button>
                          <button 
                            onClick={() => onDeleteDesign(design.id)} 
                            className="w-10 h-10 flex items-center justify-center bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white rounded-xl transition-all"
                          >
                            <i className="fa-solid fa-trash-can text-xs"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="bg-white p-8 rounded-[3rem] border border-emerald-50 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                 <i className="fa-solid fa-inbox text-8xl"></i>
              </div>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold text-emerald-950 font-serif italic">Order Requests</h3>
                {incomingBookings.length > 0 && (
                  <span className="bg-amber-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg animate-pulse">
                    Action Required
                  </span>
                )}
              </div>
              
              <div className="space-y-4">
                {incomingBookings.length === 0 ? (
                  <div className="bg-emerald-50/50 rounded-2xl p-10 text-center text-emerald-200 border border-dashed border-emerald-100">
                    <i className="fa-solid fa-check-circle text-3xl mb-3 opacity-30 text-emerald-500"></i>
                    <p className="text-xs font-bold uppercase tracking-widest">Inbox is clear</p>
                  </div>
                ) : (
                  incomingBookings.map(booking => (
                    <div key={booking.id} className="bg-amber-50/30 p-5 rounded-3xl border border-amber-100 space-y-4 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-4">
                        <img src={booking.designImage} className="w-14 h-14 rounded-2xl object-cover shadow-sm border border-amber-200" alt="" />
                        <div className="flex-grow">
                          <h4 className="text-sm font-black text-amber-950 uppercase tracking-tight">{booking.customerName}</h4>
                          <p className="text-[10px] text-amber-600 font-bold tracking-widest uppercase">{booking.date} • {booking.timeSlot}</p>
                        </div>
                        <div className="bg-amber-100 text-amber-800 p-2 rounded-lg text-xs font-black">
                           ₹{booking.totalPrice}
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onUpdateBookingStatus(booking.id, 'confirmed')}
                          className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[9px] font-black uppercase tracking-widest py-3 rounded-xl transition-all shadow-lg active:scale-95"
                        >
                          Approve
                        </button>
                        <button 
                          onClick={() => setRejectingBookingId(booking.id)}
                          className="flex-1 border border-amber-200 text-amber-800 text-[9px] font-black uppercase tracking-widest py-3 rounded-xl hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-all"
                        >
                          Decline
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          </div>
        </div>
      ) : activeMainTab === 'availability' ? (
        <section className="bg-white rounded-[3rem] p-12 border border-emerald-50 shadow-xl animate-in slide-in-from-bottom-6 duration-500">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-12">
            <div>
              <h3 className="text-3xl font-bold text-emerald-950 font-serif italic mb-2">Weekly Working Hours</h3>
              <p className="text-emerald-500 text-xs font-bold uppercase tracking-widest">Toggle your available time slots for customers to book.</p>
            </div>
            <div className="bg-emerald-50 px-6 py-3 rounded-2xl border border-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-widest shadow-inner">
              {(profile.availableSlots?.length || 0)} Slots Active
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {TIME_SLOTS.map(slot => {
              const isActive = profile.availableSlots?.includes(slot);
              return (
                <button
                  key={slot}
                  onClick={() => handleToggleSlot(slot)}
                  className={`group relative h-24 rounded-2xl border-2 transition-all flex flex-col items-center justify-center gap-2 overflow-hidden ${
                    isActive 
                      ? 'border-emerald-500 bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                      : 'border-emerald-50 bg-white text-emerald-300 hover:border-emerald-200'
                  }`}
                >
                  <i className={`fa-solid ${isActive ? 'fa-check-circle' : 'fa-circle-plus'} text-lg`}></i>
                  <span className="text-[10px] font-black uppercase tracking-widest">{slot}</span>
                  {isActive && (
                    <div className="absolute top-0 right-0 w-8 h-8 bg-white/20 -translate-y-1/2 translate-x-1/2 rotate-45"></div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-12 p-8 bg-emerald-950 text-white rounded-[2.5rem] flex items-center gap-6 shadow-2xl">
            <div className="w-12 h-12 rounded-full bg-emerald-800 flex items-center justify-center text-emerald-400">
              <i className="fa-solid fa-lightbulb"></i>
            </div>
            <p className="text-xs font-medium opacity-80 leading-relaxed">
              <strong>Tip:</strong> Most customers book between 12:00 PM and 4:00 PM. Make sure you have these slots open if you're available!
            </p>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-[3rem] p-10 border border-emerald-50 shadow-xl overflow-hidden relative">
          <h3 className="text-3xl font-bold text-emerald-950 mb-10 font-serif italic">Merchant Ledger</h3>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-emerald-100 text-[10px] font-black uppercase tracking-widest text-emerald-300">
                  <th className="pb-6 px-4">Customer</th>
                  <th className="pb-6 px-4">Artistry</th>
                  <th className="pb-6 px-4">Schedule</th>
                  <th className="pb-6 px-4 text-center">Status Tracking</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {myBookings.map(booking => {
                  const statusInfo = getStatusBadge(booking.status);
                  return (
                    <tr key={booking.id} className="border-b border-emerald-50 hover:bg-emerald-50/30 transition-all group">
                      <td className="py-6 px-4">
                        <p className="font-bold text-emerald-950 group-hover:text-emerald-700 transition-colors">{booking.customerName}</p>
                        <p className="text-[9px] text-emerald-300 font-black uppercase tracking-tighter">ID: {booking.id.toUpperCase()}</p>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex items-center gap-3">
                          <img src={booking.designImage} className="w-10 h-10 rounded-xl object-cover border border-emerald-100" alt="" />
                          <span className="font-bold text-emerald-900 truncate max-w-[120px]">{booking.designTitle}</span>
                        </div>
                      </td>
                      <td className="py-6 px-4">
                        <p className="font-black text-[10px] text-emerald-950 uppercase tracking-widest">{booking.date}</p>
                        <p className="text-emerald-400 text-[10px]">{booking.timeSlot}</p>
                      </td>
                      <td className="py-6 px-4">
                        <div className="flex justify-center">
                          <span className={`text-[10px] font-black uppercase tracking-[0.1em] px-4 py-2 rounded-xl border flex items-center gap-2 ${statusInfo.classes}`}>
                            <i className={`fa-solid ${statusInfo.icon} text-[10px]`}></i>
                            {statusInfo.label}
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Rejection Modal */}
      {rejectingBookingId && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-sm p-10 shadow-2xl border border-rose-50 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-rose-500"></div>
            <h3 className="text-2xl font-bold text-emerald-950 mb-4 font-serif italic">Decline Order</h3>
            <p className="text-xs text-emerald-400 mb-8 font-bold uppercase tracking-widest">Select Reason:</p>
            <div className="space-y-3 mb-10">
              {REJECTION_REASONS.map(reason => (
                <button 
                  key={reason}
                  onClick={() => handleReject(reason)}
                  className="w-full text-left p-4 rounded-2xl border border-emerald-50 text-[10px] font-black uppercase tracking-widest text-emerald-800 hover:bg-rose-50 hover:border-rose-100 transition-all active:scale-95"
                >
                  {reason}
                </button>
              ))}
            </div>
            <button 
              onClick={() => setRejectingBookingId(null)}
              className="w-full py-4 text-emerald-300 font-black uppercase text-[9px] tracking-widest"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* New Listing Modal */}
      {showConfirmAdd && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-[3rem] w-full max-w-sm overflow-hidden shadow-2xl border border-emerald-50 p-10 text-center">
            <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl mb-6">
              <i className="fa-solid fa-cloud-arrow-up"></i>
            </div>
            <h3 className="text-2xl font-bold text-emerald-950 mb-3 font-serif italic">Create Listing</h3>
            <p className="text-emerald-400 text-xs font-bold uppercase tracking-widest mb-10">Upload your latest artistry</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { setShowConfirmAdd(false); onAddNew(); }}
                className="w-full bg-emerald-800 text-white font-black uppercase tracking-widest py-5 rounded-[2rem] hover:bg-emerald-950 transition-all shadow-xl active:scale-95"
              >
                Go to Studio
              </button>
              <button 
                onClick={() => setShowConfirmAdd(false)}
                className="w-full text-emerald-200 font-bold py-4 text-[10px] uppercase tracking-widest"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ArtistDashboard;
