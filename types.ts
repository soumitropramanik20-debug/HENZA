
export enum UserRole {
  ARTIST = 'ARTIST',
  CUSTOMER = 'CUSTOMER',
  ADMIN = 'ADMIN'
}

export type BookingStatus = 'pending' | 'confirmed' | 'rejected' | 'completed' | 'cancelled';

export interface BannerSlide {
  id: string;
  image: string;
  subtitle: string;
  title: string;
  cta: string;
  target: { type: 'category' | 'design', value: string };
  badge?: string;
}

export interface HennaDesign {
  id: string;
  artistId: string;
  artistName: string;
  title: string;
  description: string;
  images: string[];
  imageUrl: string; 
  videoUrl?: string;
  mrp: number;
  discount?: number;
  reviewCount?: number;
  category: 'Bridal' | 'Arabic' | 'Minimalist' | 'Indian' | 'Contemporary';
  rating: number;
}

export interface Review {
  id: string;
  customerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ArtistProfile {
  id: string;
  name: string;
  bio: string;
  location: string;
  rating: number;
  portfolio: HennaDesign[];
  avatar: string;
  coverBannerUrl?: string;
  availableSlots?: string[];
  reviews?: Review[];
  followersCount: number;
  status?: 'active' | 'pending' | 'suspended';
}

export interface User {
  id: string;
  role: UserRole;
  name: string;
  email: string;
  profilePic?: string;
  followingIds: string[];
}

export interface Booking {
  id: string;
  customerId: string;
  customerName: string;
  artistId: string;
  artistName: string;
  designId: string;
  designTitle: string;
  designImage: string;
  date: string;
  timeSlot: string;
  status: BookingStatus;
  totalPrice: number;
  paymentStatus: 'unpaid' | 'paid';
  address: string;
  isReviewed?: boolean;
  rejectionReason?: string;
}
