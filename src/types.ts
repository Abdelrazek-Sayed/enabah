export type Lang = 'en' | 'ar' | 'fr';

export type PageRoute =
  | 'home'
  | 'catalog'
  | 'checkout'
  | 'deed'
  | 'dashboard'
  | 'verify'
  | 'governance'
  | 'about'
  | 'testimonials'
  | 'referral'
  | 'contact'
  | 'admin';

export type ServiceCategory = 'ritual' | 'expiation' | 'relief';

export interface LocalizedText {
  en: string;
  ar: string;
  fr: string;
}

export interface ServiceOption {
  id: string;
  label: LocalizedText;
  price: number;
}

export interface CountryOption {
  id: string;
  label: LocalizedText;
  surcharge: number;
}

export interface AmanaService {
  id: string;
  slug: string;
  category: ServiceCategory;
  homeGroup: 'ritual' | 'charity';
  featuredOnHome: boolean;
  index: number;
  title: LocalizedText;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  locationLabel: LocalizedText;
  proofLabel: LocalizedText;
  proofTone: 'success' | 'warning';
  basePrice: number;
  image: string;
  fallbackIcon: 'landmark' | 'leaf' | 'droplet' | 'book' | 'heart' | 'utensils';
  shariaRulingTitle: LocalizedText;
  shariaRulingBody: LocalizedText;
  shariaSource: LocalizedText;
  optionLabel: LocalizedText;
  options: ServiceOption[];
  countries: CountryOption[];
}

export type OrderStatus =
  | 'pending_video'
  | 'in_progress'
  | 'verified';

export interface OrderRecord {
  id: string;
  serviceId: string;
  serviceTitle: LocalizedText;
  optionLabel: LocalizedText;
  countryLabel: LocalizedText;
  delegatorName: string;
  beneficiaryName: string;
  email: string;
  phone: string;
  amount: number;
  discountApplied?: number;
  year: number;
  hijriYear: string;
  dateUtc: string;
  status: OrderStatus;
  scope: 'mine' | 'family';
  orderedBy?: string;
  privacyMasked?: boolean;
  gps?: string;
  videoReady?: boolean;
  thumbnail: string;
}

export interface CertificateRecord {
  id: string;
  orderId: string;
  ritualTitle: LocalizedText;
  customerName: string;
  country: string;
  issuedAtUtc: string;
  gps: string;
  frameLabel: string;
  thumbnail: string;
  privacyMasked: boolean;
  signedBy: string;
}

export interface TestimonialItem {
  id: string;
  type: 'video' | 'text';
  title: LocalizedText;
  quote: LocalizedText;
  author: LocalizedText;
  location: LocalizedText;
  orderId: string;
  image?: string;
  youtubeUrl?: string;
}

export interface ReferralEntry {
  id: string;
  friendName: string;
  serviceName: LocalizedText;
  points: number;
  status: 'completed' | 'pending';
  date: string;
}

export interface PartnerCampaign {
  id: string;
  name: string;
  delegations: number;
  volume: number;
  commission: number;
  status: 'settled' | 'scheduled';
}

export interface ReminderSettings {
  dhulHijjah: boolean;
  ramadan: boolean;
}

export interface UserProfile {
  name: string;
  country: string;
  email: string;
  signedIn: boolean;
}
