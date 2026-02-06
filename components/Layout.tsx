
import React from 'react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  userRole: UserRole | null;
  activeView: string;
  onRoleChange: (role: UserRole | null) => void;
  onNavigate: (view: any) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, userRole, activeView, onRoleChange, onNavigate }) => {
  const isArtist = userRole === UserRole.ARTIST;
  const isCustomer = userRole === UserRole.CUSTOMER;
  const isAdmin = userRole === UserRole.ADMIN;

  const NavLink = ({ 
    label, 
    view, 
    icon 
  }: { 
    label: string, 
    view: string,
    icon: string 
  }) => (
    <button 
      onClick={() => onNavigate(view)}
      className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all duration-300 font-bold text-sm whitespace-nowrap ${
        activeView === view 
          ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200' 
          : 'text-emerald-800/60 hover:text-emerald-900 hover:bg-emerald-50'
      }`}
    >
      <i className={`${icon} ${activeView === view ? 'scale-110' : 'opacity-70'}`}></i>
      <span className="hidden md:inline">{label}</span>
    </button>
  );

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-500 ${isAdmin ? 'bg-[#021d17]' : 'bg-[#F0FDF4]'} relative`}>
      {/* Mint Navigation Bar */}
      <header className={`sticky top-0 z-[100] ${isAdmin ? 'bg-[#022C22]/80 border-emerald-900/50' : 'bg-white/80 border-emerald-100'} backdrop-blur-xl border-b px-4 md:px-8 py-3`}>
        <div className="container mx-auto flex items-center justify-between gap-4">
          
          {/* Logo Section */}
          <div 
            className="flex items-center gap-3 cursor-pointer group flex-shrink-0"
            onClick={() => onNavigate('feed')}
          >
            <div className={`${isAdmin ? 'bg-amber-500 text-[#022C22]' : 'bg-emerald-600 text-white'} w-10 h-10 rounded-xl flex items-center justify-center font-serif italic text-2xl shadow-xl group-hover:rotate-6 transition-transform`}>
              H
            </div>
            <div className="hidden sm:block">
              <h1 className={`text-xl font-bold tracking-tight font-serif leading-none ${isAdmin ? 'text-white' : 'text-emerald-900'}`}>Henza</h1>
              <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${isAdmin ? 'text-amber-500/60' : 'text-emerald-400'}`}>Botanical Art</span>
            </div>
          </div>

          {/* Central Navigation Links */}
          <nav className={`flex items-center p-1.5 rounded-2xl border overflow-x-auto no-scrollbar ${isAdmin ? 'bg-black/20 border-white/5' : 'bg-emerald-50/50 border-emerald-100/50'}`}>
            <NavLink label="Explore" view="feed" icon="fa-solid fa-compass" />
            
            {isArtist && (
              <>
                <NavLink label="Gallery" view="profile" icon="fa-solid fa-chart-line" />
                <button 
                  onClick={() => onNavigate('upload')}
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-800 text-white hover:bg-emerald-950 transition-all font-black text-xs uppercase tracking-widest whitespace-nowrap"
                >
                  <i className="fa-solid fa-plus-circle"></i>
                  List New Art
                </button>
              </>
            )}
            
            {isCustomer && (
              <>
                <NavLink label="My Bookings" view="bookings" icon="fa-solid fa-calendar-days" />
                <NavLink label="Profile" view="profile" icon="fa-solid fa-circle-user" />
              </>
            )}

            {isAdmin && (
              <button 
                onClick={() => onNavigate('adminDashboard')}
                className={`flex items-center gap-2 px-5 py-2 rounded-xl transition-all duration-300 font-black text-xs uppercase tracking-widest whitespace-nowrap ${
                  activeView === 'adminDashboard'
                    ? 'bg-amber-500 text-[#022C22] shadow-lg shadow-amber-500/20' 
                    : 'bg-white/5 text-amber-500 hover:bg-white/10'
                }`}
              >
                <i className="fa-solid fa-crown"></i>
                Boss Portal
              </button>
            )}
          </nav>

          {/* User Actions / Auth Section */}
          <div className="flex items-center gap-3">
            {!userRole ? (
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => onNavigate('login')}
                  className="hidden sm:block text-emerald-800 px-4 py-2 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-all"
                >
                  Log In
                </button>
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-xl whitespace-nowrap"
                >
                  Sell Artistry
                </button>
              </div>
            ) : (
              <div className={`flex items-center gap-3 pl-3 border-l ${isAdmin ? 'border-white/10' : 'border-emerald-100'}`}>
                <div className="hidden md:block text-right cursor-pointer" onClick={() => onNavigate(isAdmin ? 'adminDashboard' : 'profile')}>
                  <p className={`text-[10px] font-bold uppercase tracking-tighter ${isAdmin ? 'text-amber-500' : 'text-emerald-400'}`}>
                    {isAdmin ? 'System Boss' : isArtist ? 'Verified Artist' : 'Premium Member'}
                  </p>
                  <p className={`text-sm font-bold truncate max-w-[100px] ${isAdmin ? 'text-white' : 'text-emerald-900'}`}>
                    {isAdmin ? 'Boss Administrator' : isArtist ? 'Zehra Mehndi' : 'Aarti Sharma'}
                  </p>
                </div>
                <div 
                  onClick={() => onNavigate(isAdmin ? 'adminDashboard' : 'profile')}
                  className={`w-10 h-10 rounded-full p-0.5 border shadow-sm cursor-pointer overflow-hidden transition-all ${isAdmin ? 'border-amber-500 ring-2 ring-amber-500/20' : 'border-emerald-100 ring-emerald-500'}`}
                >
                  <img 
                    src={isAdmin ? "https://api.dicebear.com/7.x/avataaars/svg?seed=boss" : isArtist ? "https://picsum.photos/seed/zehra/100" : `https://i.pravatar.cc/100?u=aarti.sharma@example.com`} 
                    className="w-full h-full object-cover rounded-full" 
                    alt="Profile" 
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className={`flex-grow container mx-auto px-4 py-8 ${isAdmin ? 'max-w-full' : ''}`}>
        {children}
      </main>

      {!isAdmin && (
        <footer className="bg-[#022C22] text-emerald-100 py-20 px-4">
          <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center font-bold">H</div>
                <h3 className="text-2xl font-bold font-serif">Henza</h3>
              </div>
              <p className="text-emerald-400 text-sm leading-relaxed max-w-xs italic">
                "Connecting artists with those who seek beauty in every line."
              </p>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Shop & Discover</h4>
              <ul className="space-y-3 text-sm text-emerald-400">
                <li className="hover:text-white cursor-pointer transition-colors">Bridal Patterns</li>
                <li className="hover:text-white cursor-pointer transition-colors">Arabic Collection</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">Business Center</h4>
              <ul className="space-y-3 text-sm text-emerald-400">
                <li className="hover:text-white cursor-pointer transition-colors">Artist Portal</li>
                <li className="hover:text-white cursor-pointer transition-colors">Boss Oversight</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-widest text-[10px]">The Studio</h4>
              <p className="text-xs text-emerald-500 mb-6">Join our newsletter for the latest design trends.</p>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default Layout;
