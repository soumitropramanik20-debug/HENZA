
import { HennaDesign, ArtistProfile, Review } from './types';

export const CATEGORIES = ['All', 'Bridal', 'Arabic', 'Minimalist', 'Indian', 'Contemporary'];

export const TIME_SLOTS = [
  "09:00 AM", "10:30 AM", "12:00 PM", 
  "01:30 PM", "03:00 PM", "04:30 PM", 
  "06:00 PM", "07:30 PM"
];

const MOCK_REVIEWS: Review[] = [
  { id: 'r1', customerName: 'Amrita K.', rating: 5, comment: 'Absolutely stunning work! The patterns were so intricate.', date: '2024-03-15' },
  { id: 'r2', customerName: 'Sanya M.', rating: 4, comment: 'Very professional and quick. Loved the Arabic style.', date: '2024-03-10' },
  { id: 'r3', customerName: 'Priya R.', rating: 5, comment: 'Zehra is a magician with henna. Highly recommended!', date: '2024-02-28' },
];

export const MOCK_DESIGNS: HennaDesign[] = [
  {
    id: '1',
    artistId: 'a1',
    artistName: 'Zehra Mehndi',
    title: 'Traditional Bridal Elegance',
    description: 'Full hand and leg intricate bridal patterns featuring peacock motifs. This package includes a 3-hour session with organic henna.',
    imageUrl: 'https://images.unsplash.com/photo-1590422409022-38605df27d09?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1590422409022-38605df27d09?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1620589125156-fd5028c5e05b?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hand-being-decorated-with-henna-4054-large.mp4',
    mrp: 5000,
    discount: 15,
    reviewCount: 42,
    category: 'Bridal',
    rating: 4.9
  },
  {
    id: '2',
    artistId: 'a2',
    artistName: 'Farah Arts',
    title: 'Bold Arabic Strokes',
    description: 'Modern Arabic design with thick outlines and floral patterns.',
    imageUrl: 'https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1505934333218-8ee07989938d?auto=format&fit=crop&q=80&w=800'
    ],
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-close-up-of-henna-art-on-a-hand-4055-large.mp4',
    mrp: 1200,
    discount: 10,
    reviewCount: 18,
    category: 'Arabic',
    rating: 4.7
  },
  {
    id: '3',
    artistId: 'a1',
    artistName: 'Zehra Mehndi',
    title: 'Minimalist Cuff',
    description: 'Delicate wrist patterns perfect for small celebrations.',
    imageUrl: 'https://images.unsplash.com/photo-1505934333218-8ee07989938d?auto=format&fit=crop&q=80&w=800',
    images: [
      'https://images.unsplash.com/photo-1505934333218-8ee07989938d?auto=format&fit=crop&q=80&w=800'
    ],
    mrp: 600,
    discount: 5,
    reviewCount: 12,
    category: 'Minimalist',
    rating: 4.8
  },
  {
    id: '4',
    artistId: 'a2',
    artistName: 'Farah Arts',
    title: 'Contemporary Floral Hand',
    description: 'Modern fusion style for parties.',
    imageUrl: 'https://images.unsplash.com/photo-1620589125156-fd5028c5e05b?auto=format&fit=crop&q=80&w=800',
    images: ['https://images.unsplash.com/photo-1620589125156-fd5028c5e05b?auto=format&fit=crop&q=80&w=800'],
    mrp: 850,
    discount: 22,
    reviewCount: 31,
    category: 'Contemporary',
    rating: 4.6
  }
];

export const MOCK_ARTISTS: ArtistProfile[] = [
  {
    id: 'a1',
    name: 'Zehra Mehndi',
    bio: 'Specializing in intricate bridal work for over 10 years. My art tells stories of heritage and modern elegance.',
    location: 'Mumbai, India',
    rating: 4.9,
    avatar: 'https://picsum.photos/seed/zehra/200',
    coverBannerUrl: 'https://images.unsplash.com/photo-1560613247-497d5a570c94?auto=format&fit=crop&q=80&w=1600',
    portfolio: MOCK_DESIGNS.filter(d => d.artistId === 'a1'),
    availableSlots: ["09:00 AM", "12:00 PM", "03:00 PM", "06:00 PM"],
    reviews: MOCK_REVIEWS,
    followersCount: 1240
  },
  {
    id: 'a2',
    name: 'Farah Arts',
    bio: 'Contemporary henna artist blending modern and traditional styles. I focus on clean lines and bold floral aesthetics.',
    location: 'Dubai, UAE',
    rating: 4.7,
    avatar: 'https://picsum.photos/seed/farah/200',
    coverBannerUrl: 'https://images.unsplash.com/photo-1590422409022-38605df27d09?auto=format&fit=crop&q=80&w=1600',
    portfolio: MOCK_DESIGNS.filter(d => d.artistId === 'a2'),
    availableSlots: ["10:30 AM", "01:30 PM", "04:30 PM", "07:30 PM"],
    reviews: MOCK_REVIEWS.slice(0, 2),
    followersCount: 850
  }
];
