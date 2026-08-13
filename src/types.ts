export type Language = 'en' | 'id' | 'cn' | 'ar';

export interface Scooter {
  id: string;
  name: string;
  cc: string;
  priceOriginal: number; // 24h normal price
  priceSameDay: number;  // 8h same day price
  category: 'Standard' | 'Premium';
  image: string;
  tag?: string;
  bestseller?: boolean;
  stockLeft: number;
  viewersCount: number;
}

export interface Review {
  id: number;
  name: string;
  cityOrCountry: string;
  avatar: string;
  rating: number;
  date: string;
  bikeRented: string;
  text: string;
  verified: boolean;
  transitDestination?: string;
}

export interface AddonItem {
  id: string;
  titleEn: string;
  titleId: string;
  priceOriginal: number;
  priceDiscounted: number;
  discountPercent: number;
  unit: string;
  noteEn: string;
  noteId: string;
  isPopular?: boolean;
}

export interface LiveBookingEvent {
  id: string;
  name: string;
  location: string;
  bike: string;
  duration: string;
  timeAgo: string;
  avatar: string;
  serviceType: string;
}
