export type ReservationStatus = 'pending' | 'confirmed' | 'seated' | 'cancelled';
export type ReviewStatus = 'pending' | 'approved' | 'rejected';

export interface MenuCategory {
  id: string;
  name: string;
  arabicName: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export interface MenuItem {
  id: string;
  categoryId: string;
  name: string;
  arabicName: string;
  description: string;
  priceLabel: string;
  numericPrice: number;
  currency: string;
  isVegetarian: boolean;
  isChefSpecial: boolean;
  isPopular: boolean;
  isSignature: boolean;
  allergens: string;
  imageKey: string;
  available: boolean;
  sortOrder: number;
}

export interface Reservation {
  id: string;
  customerName: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: number;
  specialRequests: string;
  status: ReservationStatus;
  referenceCode: string;
  createdAt?: unknown;
}

export interface GuestReview {
  id: string;
  guestName: string;
  visitContext: string;
  rating: number;
  comment: string;
  status: ReviewStatus;
  createdAt?: unknown;
}

export interface RestaurantSettings {
  brandName: string;
  tagline: string;
  addressPlaceholder: string;
  cityCountry: string;
  phonePlaceholder: string;
  whatsappNumber: string;
  instagramUrl: string;
  openingHours: string;
  currencyCode: string;
  latitude: number;
  longitude: number;
  chefSpecialItemId: string;
}
