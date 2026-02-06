
import React, { useState } from 'react';
import { ArtistProfile, HennaDesign, Booking, BannerSlide } from '../types';

interface AdminDashboardProps {
  artists: ArtistProfile[];
  designs: HennaDesign[];
  bookings: Booking[];
  bannerSlides: BannerSlide[];
  onUpdateBanners: (banners: BannerSlide[]) => void;
  onToggleFeatureArtist: (id: string) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  artists, 
  designs, 
  bookings, 
  bannerSlides, 
  onUpdateBanners, 
  onToggleFeatureArtist, 
  onLogout 
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'artists' | 'implant'>('overview');
  const [showImplantForm, setShowImplantForm] = useState(false);

  // Form states for new banner
  const [newBanner, setNewBanner] = useState<Partial<BannerSlide>>({
    title: '',
    subtitle: '',
    image: '',
    cta: 'Explore Now',
    badge: '',
    target: { type: 'category', value: 'Bridal' }
  });

  const totalRevenue = bookings.reduce((acc, curr) => acc + curr.totalPrice, 0);
  const marketplaceCommission = Math.floor(totalRevenue * 0.15);

  const handleAddBanner = (e: React.FormEvent) => {
    e.preventDefault();
    const banner: BannerSlide = {
      id: Math.random().toString(36).substr(2, 9),
      title: newBanner.title || 'Untitled',
      subtitle: newBanner.subtitle || '',
      image: newBanner.image || 'https://via.placeholder.com/1600x900',
      cta: newBanner.cta || 'View Details',
      badge: newBanner.badge,
      target: newBanner.target || { type: 'category', value: 'All' }
    };
    onUpdateBanners([...bannerSlides, banner]);
    setShowImplantForm(false);
    setNewBanner({ title: '', subtitle: '', image: '', cta: 'Explore Now', target: { type: 'category', value: 'Bridal' } });
  };

  const handleDeleteBanner = (id: string) => {
    onUpdateBanners(bannerSlides.filter(b => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#022C22] text-white p-4 md:p-10 rounded-[3rem] shadow-3xl border border-emerald-900/50 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16">
        <div>
          <div className="flex items-center gap-3 mb-2">
             <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(245,158,11,0.5)]"></div>
             <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.4em]">Boss Control Center</span>
          </div>
          <h1 className="text-5xl font-serif italic font-bold text-white">Platform Oversight</h1>
        </div>
        
        <div className="flex gap-4">
           <button className="bg-emerald-900/50 hover:bg-emerald-800 text-emerald-400 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-emerald-800/50">
             <i className="fa-solid fa-download mr-2"></i> Export Data
           </button>
           <button 
             onClick={onLogout}
             className="bg-amber-500 hover:bg-amber-600 text-[#022C22] px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-amber-500/20"
           >
             Secure Sign Out
           </button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
         {[
           { label: 'Total Marketplace Value', value: `₹${totalRevenue.toLocaleString()}`, icon: 'fa-gem', color: 'text-amber-400' },
           { label: 'Platform Profit (15%)', value: `₹${marketplaceCommission.toLocaleString()}`, icon: 'fa-chart-pie', color: 'text-emerald-400' },
           { label: 'Verified Artists', value: artists.length, icon: 'fa-user-check', color: 'text-blue-400' },
           { label: 'Live Listings', value: designs.length, icon: 'fa-palette', color: 'text-rose-400' }
         ].map((stat, i) => (
           <div key={i} className="bg-white/5 border border-white/10 p-8 rounded-[2.5rem] hover:bg-white/10 transition-all group">
              <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 text-xl ${stat.color} group-hover:scale-110 transition-transform`}>
                <i className={`fa-solid ${stat.icon}`}></i>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-1">{stat.label}</p>
              <h4 className="text-3xl font-bold font-serif">{stat.value}</h4>
           </div>
         ))}
      </div>

      {/* Tab Nav */}
      <div className="flex gap-10 border-b border-white/5 mb-10 overflow-x-auto no-scrollbar">
        {['overview', 'artists', 'implant'].map(tab => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab as any)}
            className={`pb-5 text-[10px] font-black uppercase tracking-[0.4em] transition-all relative ${activeTab === tab ? 'text-amber-400' : 'text-white/30 hover:text-white'}`}
          >
            {tab === 'implant' ? 'Banner Implant' : tab}
            {activeTab === tab && <div className="absolute bottom-0 left-0 w-full h-1 bg-amber-400 rounded-full" />}
          </button>
        ))}
      </div>

      {/* Content Area */}
      {activeTab === 'artists' ? (
        <div className="bg-white/5 rounded-[3rem] border border-white/10 overflow-hidden">
          <table className="w-full text-left">
             <thead className="bg-black/20 text-[10px] font-black uppercase tracking-widest text-white/40">
                <tr>
                   <th className="p-8">Artist Identity</th>
                   <th className="p-8">Location</th>
                   <th className="p-8">Performance</th>
                   <th className="p-8">Status</th>
                   <th className="p-8 text-right">Actions</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-white/5">
                {artists.map(artist => (
                  <tr key={artist.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-8">
                       <div className="flex items-center gap-4">
                          <img src={artist.avatar} className="w-12 h-12 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all" alt="" />
                          <div>
                             <p className="font-bold text-lg">{artist.name}</p>
                             <p className="text-[9px] text-white/30 font-black uppercase tracking-widest">{artist.followersCount} Followers</p>
                          </div>
                       </div>
                    </td>
                    <td className="p-8 text-sm text-white/60">{artist.location}</td>
                    <td className="p-8">
                       <div className="flex items-center gap-2">
                          <span className="text-amber-400 font-bold">{artist.rating}</span>
                          <div className="flex gap-0.5 text-[8px] text-amber-500">
                             {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
                          </div>
                       </div>
                    </td>
                    <td className="p-8">
                       <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-black uppercase tracking-widest">
                         Verified
                       </span>
                    </td>
                    <td className="p-8 text-right">
                       <div className="flex justify-end gap-3">
                          <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-amber-500 hover:text-white transition-all flex items-center justify-center text-white/40">
                             <i className="fa-solid fa-bolt"></i>
                          </button>
                          <button className="w-10 h-10 rounded-xl bg-white/5 hover:bg-rose-500 hover:text-white transition-all flex items-center justify-center text-white/40">
                             <i className="fa-solid fa-ban"></i>
                          </button>
                       </div>
                    </td>
                  </tr>
                ))}
             </tbody>
          </table>
        </div>
      ) : activeTab === 'implant' ? (
        <div className="space-y-10 animate-in fade-in duration-500">
          <div className="flex justify-between items-center">
             <div>
                <h3 className="text-3xl font-serif italic text-white mb-2">Banner Visual Management</h3>
                <p className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Control the storefront's first impression.</p>
             </div>
             <button 
                onClick={() => setShowImplantForm(true)}
                className="bg-amber-500 text-[#022C22] px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:bg-amber-600 transition-all"
             >
                Implant New Banner
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {bannerSlides.map(banner => (
               <div key={banner.id} className="bg-white/5 rounded-[2.5rem] overflow-hidden border border-white/10 group">
                  <div className="aspect-video relative">
                     <img src={banner.image} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all" alt="" />
                     <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleDeleteBanner(banner.id)}
                          className="w-12 h-12 bg-rose-600 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform"
                        >
                           <i className="fa-solid fa-trash-can"></i>
                        </button>
                     </div>
                  </div>
                  <div className="p-8 space-y-3">
                     <p className="text-[9px] font-black text-amber-500 uppercase tracking-[0.3em]">{banner.subtitle}</p>
                     <h4 className="text-xl font-bold font-serif">{banner.title}</h4>
                     <p className="text-[10px] text-white/40 uppercase font-black tracking-widest">Target: {banner.target.type} - {banner.target.value}</p>
                  </div>
               </div>
             ))}
          </div>

          {showImplantForm && (
            <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in">
              <div className="bg-[#022C22] border border-white/10 rounded-[3rem] w-full max-w-2xl p-12 shadow-[0_0_100px_rgba(245,158,11,0.1)]">
                <div className="flex justify-between items-center mb-10">
                   <h3 className="text-3xl font-serif italic text-amber-500">New Visual Implant</h3>
                   <button onClick={() => setShowImplantForm(false)} className="text-white/30 hover:text-white">
                      <i className="fa-solid fa-xmark text-2xl"></i>
                   </button>
                </div>

                <form onSubmit={handleAddBanner} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Slide Title</label>
                      <input 
                        required
                        type="text" 
                        value={newBanner.title}
                        onChange={(e) => setNewBanner({...newBanner, title: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Sub-Headline</label>
                      <input 
                        required
                        type="text" 
                        value={newBanner.subtitle}
                        onChange={(e) => setNewBanner({...newBanner, subtitle: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">High-Res Image URL</label>
                    <input 
                      required
                      type="url" 
                      value={newBanner.image}
                      onChange={(e) => setNewBanner({...newBanner, image: e.target.value})}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">CTA Label</label>
                      <input 
                        type="text" 
                        value={newBanner.cta}
                        onChange={(e) => setNewBanner({...newBanner, cta: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Target Value</label>
                      <input 
                        required
                        type="text" 
                        value={newBanner.target?.value}
                        onChange={(e) => setNewBanner({...newBanner, target: { ...newBanner.target!, value: e.target.value }})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none focus:border-amber-500"
                        placeholder="e.g. Bridal or 1"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-amber-500 text-[#022C22] font-black py-5 rounded-3xl text-[10px] uppercase tracking-[0.3em] shadow-2xl hover:bg-amber-600 transition-all mt-6"
                  >
                    Confirm Implant
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           <div className="bg-white/5 p-10 rounded-[3rem] border border-white/10 space-y-8">
              <h3 className="text-2xl font-serif italic mb-6">Real-time Platform Activity</h3>
              <div className="space-y-6">
                 {bookings.slice(0, 5).map(b => (
                   <div key={b.id} className="flex items-center justify-between p-6 bg-black/20 rounded-[2rem] border border-white/5">
                      <div className="flex items-center gap-4">
                         <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                         <div>
                            <p className="text-sm font-bold">{b.customerName} booked {b.designTitle}</p>
                            <p className="text-[9px] text-white/30 uppercase font-black tracking-widest">₹{b.totalPrice} • {b.date}</p>
                         </div>
                      </div>
                      <i className="fa-solid fa-arrow-right-long text-white/20"></i>
                   </div>
                 ))}
              </div>
           </div>
           
           <div className="bg-amber-500 p-12 rounded-[3rem] text-[#022C22] flex flex-col justify-between relative overflow-hidden group">
              <i className="fa-solid fa-crown absolute -top-10 -right-10 text-[15rem] opacity-10 rotate-12 transition-transform group-hover:scale-110"></i>
              <div className="relative z-10">
                 <h3 className="text-4xl font-serif font-bold italic mb-4">Boss Priority Support</h3>
                 <p className="text-lg opacity-80 leading-relaxed font-medium">Platform monitoring is currently nominal. Total ecosystem health is 98.4%. No critical alerts detected.</p>
              </div>
              <div className="mt-12 flex items-center gap-6 relative z-10">
                 <div className="w-16 h-16 bg-[#022C22] text-amber-500 rounded-full flex items-center justify-center text-3xl shadow-2xl">
                    <i className="fa-solid fa-shield-halved"></i>
                 </div>
                 <div>
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-60">System Core Status</p>
                    <p className="text-xl font-bold">LOCKED & ENCRYPTED</p>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
