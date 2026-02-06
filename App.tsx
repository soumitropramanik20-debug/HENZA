
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import DesignCard from './components/DesignCard';
import DesignDetailView from './components/DesignDetailView';
import BookingFlow from './components/BookingFlow';
import ArtistDashboard from './components/ArtistDashboard';
import ArtistProfileView from './components/ArtistProfileView';
import UserProfileView from './components/UserProfileView';
import UploadForm from './components/UploadForm';
import EditDesignModal from './components/EditDesignModal';
import EditProfileModal from './components/EditProfileModal';
import HeroBanner from './components/HeroBanner';
import LoginPage from './components/LoginPage';
import ShareModal from './components/ShareModal';
import ReviewModal from './components/ReviewModal';
import AdminDashboard from './components/AdminDashboard';
import SearchFilters, { FilterState } from './components/SearchFilters';
import { UserRole, HennaDesign, Booking, ArtistProfile, Review, BannerSlide } from './types';
import { MOCK_DESIGNS, MOCK_ARTISTS, CATEGORIES } from './constants';

const FAVORITES_KEY = 'henna_favorites_list';
const FOLLOWED_KEY = 'henna_followed_artists';
const BANNERS_KEY = 'henna_marketplace_banners';

const DEFAULT_BANNERS: BannerSlide[] = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=90&w=1600',
    subtitle: 'Seasonal Masterpiece',
    title: 'The Royal Bridal Collection',
    cta: 'Shop the Look',
    target: { type: 'design', value: '1' },
    badge: 'Featured'
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1590422409022-38605df27d09?auto=format&fit=crop&q=90&w=1600',
    subtitle: 'Modern Minimalist',
    title: 'Contemporary Botanical Lines',
    cta: 'Explore Minimalist',
    target: { type: 'category', value: 'Minimalist' }
  }
];

const App: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole | null>(null);
  const [currentView, setCurrentView] = useState<'feed' | 'profile' | 'upload' | 'bookings' | 'artistProfile' | 'designDetail' | 'login' | 'adminDashboard'>('feed');
  const [profileTab, setProfileTab] = useState<'favorites' | 'bookings'>('favorites');
  
  // Dynamic State for Profiles
  const [currentUser, setCurrentUser] = useState({
    name: 'Aarti Sharma',
    email: 'aarti.sharma@example.com',
    avatar: 'https://i.pravatar.cc/150?u=aarti.sharma@example.com',
    bio: 'Lover of traditional art and botanical patterns.'
  });

  const [designs, setDesigns] = useState<HennaDesign[]>(MOCK_DESIGNS);
  const [artists, setArtists] = useState<ArtistProfile[]>(MOCK_ARTISTS);
  const [bannerSlides, setBannerSlides] = useState<BannerSlide[]>(() => {
    try {
      const saved = localStorage.getItem(BANNERS_KEY);
      return saved ? JSON.parse(saved) : DEFAULT_BANNERS;
    } catch { return DEFAULT_BANNERS; }
  });
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Edit State
  const [editingDesign, setEditingDesign] = useState<HennaDesign | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Advanced Filter State
  const [filters, setFilters] = useState<FilterState>({
    minPrice: '',
    maxPrice: '',
    minRating: 0,
    location: 'All Locations',
    sortBy: 'relevance'
  });

  const [selectedDesignForBooking, setSelectedDesignForBooking] = useState<HennaDesign | null>(null);
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);
  const [bookingToReview, setBookingToReview] = useState<Booking | null>(null);
  const [sharingDesign, setSharingDesign] = useState<HennaDesign | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [notification, setNotification] = useState<{ message: string, type: 'success' | 'alert' } | null>(null);
  
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [followedArtistIds, setFollowedArtistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FOLLOWED_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  useEffect(() => {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  useEffect(() => {
    localStorage.setItem(FOLLOWED_KEY, JSON.stringify(followedArtistIds));
  }, [followedArtistIds]);

  useEffect(() => {
    localStorage.setItem(BANNERS_KEY, JSON.stringify(bannerSlides));
  }, [bannerSlides]);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const availableLocations = useMemo(() => {
    const locs = Array.from(new Set(artists.map(a => a.location)));
    return locs.sort();
  }, [artists]);

  const toggleFavorite = (designId: string) => {
    setFavoriteIds(prev => {
      const isAlreadyFav = prev.includes(designId);
      if (isAlreadyFav) {
        setNotification({ message: 'Removed from favorites', type: 'success' });
        return prev.filter(id => id !== designId);
      } else {
        setNotification({ message: 'Added to favorites!', type: 'success' });
        return [...prev, designId];
      }
    });
  };

  const handleFollowToggle = (artistId: string) => {
    if (!userRole) {
      setCurrentView('login');
      return;
    }

    setFollowedArtistIds(prev => {
      const isFollowing = prev.includes(artistId);
      const artist = artists.find(a => a.id === artistId);
      
      if (isFollowing) {
        setNotification({ 
          message: `Unfollowed ${artist?.name || 'Artist'}`, 
          type: 'success' 
        });
        return prev.filter(id => id !== artistId);
      } else {
        setNotification({ 
          message: `Now following ${artist?.name || 'Artist'}!`, 
          type: 'success' 
        });
        return [...prev, artistId];
      }
    });
  };

  const filteredDesigns = useMemo(() => {
    let result = designs.filter(design => {
      if (selectedCategory === 'Favorites') {
        if (!favoriteIds.includes(design.id)) return false;
      } else if (selectedCategory !== 'All' && design.category !== selectedCategory) {
        return false;
      }

      const q = searchQuery.toLowerCase().trim();
      if (q) {
        const matchesSearch = 
          design.title.toLowerCase().includes(q) || 
          design.description.toLowerCase().includes(q) || 
          design.artistName.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      if (filters.minPrice !== '' && design.mrp < filters.minPrice) return false;
      if (filters.maxPrice !== '' && design.mrp > filters.maxPrice) return false;
      if (filters.minRating > 0 && design.rating < filters.minRating) return false;

      if (filters.location !== 'All Locations') {
        const artist = artists.find(a => a.id === design.artistId);
        if (artist?.location !== filters.location) return false;
      }

      return true;
    });

    switch (filters.sortBy) {
      case 'price_low': result.sort((a, b) => a.mrp - b.mrp); break;
      case 'price_high': result.sort((a, b) => b.mrp - a.mrp); break;
      case 'top_rated': result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return result;
  }, [designs, selectedCategory, searchQuery, favoriteIds, filters, artists]);

  const handleBookingComplete = (bookingDetails: Partial<Booking>) => {
    if (selectedDesignForBooking) {
      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        customerId: 'c1',
        customerName: currentUser.name,
        artistId: selectedDesignForBooking.artistId,
        artistName: selectedDesignForBooking.artistName,
        designId: selectedDesignForBooking.id,
        designTitle: selectedDesignForBooking.title,
        designImage: selectedDesignForBooking.imageUrl,
        date: bookingDetails.date!,
        timeSlot: bookingDetails.timeSlot!,
        address: bookingDetails.address!,
        status: 'pending',
        totalPrice: selectedDesignForBooking.mrp,
        paymentStatus: 'paid',
        isReviewed: false
      };
      setBookings([newBooking, ...bookings]);
      setNotification({ message: 'Booking request sent to artist!', type: 'success' });
    }
  };

  const handleUpdateDesign = (id: string, updatedData: Partial<HennaDesign>) => {
    setDesigns(prev => prev.map(d => d.id === id ? { ...d, ...updatedData } : d));
    setNotification({ message: 'Product updated successfully!', type: 'success' });
  };

  const handleUpdateProfile = (data: { name: string; bio: string; avatar: string; banner?: string }) => {
    if (userRole === UserRole.ARTIST) {
      setArtists(prev => prev.map(a => a.id === 'a1' ? { 
        ...a, 
        name: data.name, 
        bio: data.bio, 
        avatar: data.avatar,
        coverBannerUrl: data.banner 
      } : a));
    } else {
      setCurrentUser(prev => ({ ...prev, name: data.name, bio: data.bio, avatar: data.avatar }));
    }
    setNotification({ message: 'Profile updated!', type: 'success' });
  };

  const handleUpdateAvailability = (slots: string[]) => {
    setArtists(prev => prev.map(a => a.id === 'a1' ? { ...a, availableSlots: slots } : a));
    setNotification({ message: 'Schedule updated!', type: 'success' });
  };

  const handleReviewSubmit = (rating: number, comment: string) => {
    if (bookingToReview) {
      setBookings(prev => prev.map(b => 
        b.id === bookingToReview.id ? { ...b, isReviewed: true } : b
      ));
      
      setArtists(prev => prev.map(a => {
        if (a.id === bookingToReview.artistId) {
          const newReview: Review = {
            id: Math.random().toString(36).substr(2, 9),
            customerName: currentUser.name,
            rating,
            comment,
            date: new Date().toISOString().split('T')[0]
          };
          return { ...a, reviews: [newReview, ...(a.reviews || [])] };
        }
        return a;
      }));

      setNotification({ message: 'Review submitted! Thank you.', type: 'success' });
      setBookingToReview(null);
    }
  };

  const handleNavigation = (view: any) => {
    if (view === 'bookings') {
      setProfileTab('bookings');
      setCurrentView('profile');
    } else if (view === 'profile') {
      setProfileTab('favorites');
      setCurrentView('profile');
    } else {
      setCurrentView(view);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBannerClick = (target: { type: 'category' | 'design', value: string }) => {
    if (target.type === 'category') {
      setSelectedCategory(target.value);
      const feedElement = document.getElementById('design-feed');
      if (feedElement) {
        feedElement.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 600, behavior: 'smooth' });
      }
    } else if (target.type === 'design') {
      setSelectedDesignId(target.value);
      setCurrentView('designDetail');
    }
  };

  const renderContent = () => {
    switch (currentView) {
      case 'login':
        return <LoginPage onLogin={(role) => { 
          setUserRole(role); 
          setCurrentView(role === UserRole.ADMIN ? 'adminDashboard' : 'feed'); 
        }} onBack={() => setCurrentView('feed')} />;

      case 'adminDashboard':
        if (userRole !== UserRole.ADMIN) return <LoginPage onLogin={(role) => { setUserRole(role); setCurrentView('feed'); }} onBack={() => setCurrentView('feed')} />;
        return (
          <AdminDashboard 
            artists={artists} 
            designs={designs} 
            bookings={bookings} 
            bannerSlides={bannerSlides}
            onUpdateBanners={setBannerSlides}
            onToggleFeatureArtist={(id) => console.log('Feature artist:', id)}
            onLogout={() => { setUserRole(null); setCurrentView('feed'); }}
          />
        );

      case 'upload':
        const activeArtist = artists.find(a => a.id === 'a1') || artists[0];
        return (
          <UploadForm 
            onUpload={(newDesignData) => { 
              const newDesign: HennaDesign = {
                id: Math.random().toString(36).substr(2, 9),
                artistId: activeArtist.id, 
                artistName: activeArtist.name,
                title: newDesignData.title!,
                description: newDesignData.description!,
                images: newDesignData.images || [newDesignData.imageUrl!],
                imageUrl: newDesignData.imageUrl!,
                mrp: newDesignData.mrp!,
                category: newDesignData.category! as any,
                rating: 5.0
              };
              setDesigns([newDesign, ...designs]); 
              setNotification({ message: 'Design listed successfully!', type: 'success' });
              setCurrentView('profile'); 
            }} 
            onCancel={() => setCurrentView('profile')} 
          />
        );

      case 'designDetail':
        const design = designs.find(d => d.id === selectedDesignId);
        const artistForDesign = artists.find(a => a.id === design?.artistId);
        if (!design || !artistForDesign) return <div className="py-20 text-center font-serif text-emerald-950">Design not found</div>;
        return (
          <DesignDetailView 
            design={design} 
            artist={artistForDesign} 
            relatedDesigns={designs.filter(d => d.artistId === design.artistId && d.id !== design.id)}
            isFavorite={favoriteIds.includes(design.id)}
            onToggleFavorite={toggleFavorite}
            onBook={(d) => {
              if (!userRole) {
                setCurrentView('login');
                return;
              }
              setSelectedDesignForBooking(d);
            }} 
            onBack={() => setCurrentView('feed')}
            onNavigateToArtist={(id) => { setSelectedArtistId(id); setCurrentView('artistProfile'); }}
            onViewDesign={(id) => { setSelectedDesignId(id); setCurrentView('designDetail'); }}
            favoriteIds={favoriteIds}
          />
        );

      case 'artistProfile':
        const baseArtist = artists.find(a => a.id === selectedArtistId);
        if (!baseArtist) return <div className="py-20 text-center font-serif text-emerald-950">Artist not found</div>;
        const artistWithFullPortfolio = {
          ...baseArtist,
          portfolio: designs.filter(d => d.artistId === baseArtist.id)
        };
        return (
          <ArtistProfileView 
            artist={artistWithFullPortfolio} 
            isFollowed={followedArtistIds.includes(baseArtist.id)}
            onFollowToggle={handleFollowToggle}
            onBook={(d) => {
              if (!userRole) {
                setCurrentView('login');
                return;
              }
              setSelectedDesignForBooking(d);
            }} 
            onShareDesign={(d) => setSharingDesign(d)}
            onShare={() => {}} 
            onBack={() => setCurrentView('feed')}
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            bookings={bookings}
            onReviewBooking={(b) => setBookingToReview(b)}
          />
        );

      case 'profile':
        if (!userRole) return <LoginPage onLogin={(role) => { setUserRole(role); setCurrentView('feed'); }} onBack={() => setCurrentView('feed')} />;
        if (userRole === UserRole.ARTIST) {
          const myProfile = artists.find(a => a.id === 'a1') || artists[0];
          return (
            <ArtistDashboard 
              profile={{...myProfile, portfolio: designs.filter(d => d.artistId === myProfile.id)}} 
              bookings={bookings}
              onUpdateBookingStatus={(id, status, reason) => {
                setBookings(prev => prev.map(b => b.id === id ? { ...b, status, rejectionReason: reason } : b));
                setNotification({ message: `Booking ${status}!`, type: status === 'rejected' ? 'alert' : 'success' });
              }}
              onEditDesign={(design) => setEditingDesign(design)} 
              onDeleteDesign={(id) => setDesigns(designs.filter(d => d.id !== id))}
              onAddNew={() => setCurrentView('upload')}
              onLogout={() => { setUserRole(null); setCurrentView('feed'); }}
              onEditProfile={() => setIsEditingProfile(true)}
              onUpdateAvailability={handleUpdateAvailability}
            />
          );
        } else if (userRole === UserRole.ADMIN) {
          setCurrentView('adminDashboard');
          return null;
        } else {
          return (
            <UserProfileView 
              userName={currentUser.name}
              userEmail={currentUser.email}
              favorites={designs.filter(d => favoriteIds.includes(d.id))}
              bookings={bookings}
              favoriteIds={favoriteIds}
              onToggleFavorite={toggleFavorite}
              onBook={(d) => setSelectedDesignForBooking(d)}
              onViewDesign={(id) => { setSelectedDesignId(id); setCurrentView('designDetail'); }}
              onReviewBooking={(b) => setBookingToReview(b)}
              onLogout={() => { setUserRole(null); setCurrentView('feed'); }}
              onEditProfile={() => setIsEditingProfile(true)}
              defaultTab={profileTab}
            />
          );
        }

      case 'feed':
      default:
        return (
          <div className="animate-in fade-in duration-700">
            <HeroBanner slides={bannerSlides} onBannerClick={handleBannerClick} />
            <div id="design-feed">
              <SearchFilters filters={filters} onFilterChange={setFilters} searchQuery={searchQuery} onSearchChange={setSearchQuery} availableLocations={availableLocations} />
              <div className="px-0 pt-4">
                <div className="w-full bg-[#f0fdf4] pb-6 pt-2">
                  <div className="flex gap-10 px-8 overflow-x-auto custom-mobile-scrollbar pb-3">
                    {CATEGORIES.map(cat => (
                      <button key={cat} onClick={() => setSelectedCategory(cat)} className={`whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.25em] transition-all relative pb-3 ${selectedCategory === cat ? 'text-emerald-900' : 'text-emerald-300'}`}>
                        {cat}
                        {selectedCategory === cat && <div className="absolute bottom-0 left-0 w-full h-[3px] bg-emerald-600"></div>}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="masonry-grid pb-24 mt-4">
                  {filteredDesigns.map(design => (
                    <DesignCard 
                      key={design.id} design={design} isFavorite={favoriteIds.includes(design.id)} 
                      onBook={setSelectedDesignForBooking} onToggleFavorite={toggleFavorite} 
                      onShare={setSharingDesign} onViewArtist={(id) => { setSelectedArtistId(id); setCurrentView('artistProfile'); }}
                      onViewDetails={(id) => { setSelectedDesignId(id); setCurrentView('designDetail'); }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  const bookingArtist = selectedDesignForBooking 
    ? artists.find(a => a.id === selectedDesignForBooking.artistId) 
    : undefined;

  return (
    <Layout userRole={userRole} activeView={currentView} onRoleChange={setUserRole} onNavigate={handleNavigation}>
      {notification && (
        <div className={`fixed top-24 left-1/2 -translate-x-1/2 z-[300] px-8 py-4 rounded-3xl text-[10px] font-black uppercase tracking-widest animate-in slide-in-from-top-12 duration-500 shadow-2xl border flex items-center gap-4 min-w-[320px] max-w-md ${notification.type === 'alert' ? 'bg-rose-900 text-white border-rose-400/30' : 'bg-emerald-900 text-white border-emerald-400/30'}`}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${notification.type === 'alert' ? 'bg-rose-600' : 'bg-emerald-600'}`}>
            <i className={`fa-solid ${notification.type === 'alert' ? 'fa-bell' : 'fa-check'}`}></i>
          </div>
          <span>{notification.message}</span>
        </div>
      )}
      
      {renderContent()}

      {editingDesign && <EditDesignModal design={editingDesign} onClose={() => setEditingDesign(null)} onSave={handleUpdateDesign} />}
      
      {isEditingProfile && (
        <EditProfileModal 
          initialName={userRole === UserRole.ARTIST ? (artists.find(a => a.id === 'a1')?.name || '') : currentUser.name}
          initialBio={userRole === UserRole.ARTIST ? (artists.find(a => a.id === 'a1')?.bio || '') : currentUser.bio}
          initialAvatar={userRole === UserRole.ARTIST ? (artists.find(a => a.id === 'a1')?.avatar || '') : currentUser.avatar}
          initialBanner={userRole === UserRole.ARTIST ? (artists.find(a => a.id === 'a1')?.coverBannerUrl || '') : ''}
          onClose={() => setIsEditingProfile(false)}
          onSave={handleUpdateProfile}
        />
      )}

      {selectedDesignForBooking && (
        <BookingFlow 
          design={selectedDesignForBooking} 
          artist={bookingArtist}
          onClose={() => setSelectedDesignForBooking(null)} 
          onComplete={handleBookingComplete} 
        />
      )}
      {sharingDesign && <ShareModal title={sharingDesign.title} url={`${window.location.origin}/design/${sharingDesign.id}`} imageUrl={sharingDesign.imageUrl} onClose={() => setSharingDesign(null)} />}
      {bookingToReview && <ReviewModal artistName={bookingToReview.artistName} onClose={() => setBookingToReview(null)} onSubmit={(r, c) => { handleReviewSubmit(r, c); }} />}
    </Layout>
  );
};

export default App;
