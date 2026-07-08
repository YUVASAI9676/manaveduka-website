export type Category = 'Halls' | 'Catering' | 'Photography' | 'Decoration' | 'Makeup Art' | 'Music & Entertainment';

export interface Package {
  id: string;
  name: string;
  price: number;
  inclusions: string[];
  isPopular?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: Category;
  rating: number;
  reviewsCount: number;
  location: string;
  priceValue: number;
  priceUnit: string;
  image: string;
  images: string[];
  about: string;
  tags: string[];
  packages: Package[];
  reviews: Review[];
}

export interface Booking {
  id: string;
  vendorId: string;
  vendorName: string;
  vendorCategory: string;
  image: string;
  date: string;
  time: string;
  location: string;
  status: 'confirmed' | 'pending' | 'cancelled';
}

export interface Payment {
  id: string;
  description: string;
  date: string;
  amount: string;
  status: 'success' | 'failed';
}

export interface Enquiry {
  id: string;
  clientName: string;
  category: string;
  date: string;
  status: 'urgent' | 'new' | 'responded' | 'declined';
}

export type ViewScreen = 
  | 'explore' 
  | 'vendor-detail' 
  | 'client-dashboard' 
  | 'vendor-landing' 
  | 'vendor-registration' 
  | 'vendor-dashboard' 
  | 'auth-client' 
  | 'auth-vendor';
