export type SupportedLang = 'pt' | 'en' | 'es' | 'fr' | 'zh-CN';

export type LocalizedString = Record<SupportedLang, string>;

export type MenuCategory = 'starters' | 'fish' | 'meat' | 'vegetarian' | 'desserts' | 'drinks';

export type ReservationStatus = 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled';

export type OrderStatus = 'pending' | 'confirmed' | 'ready' | 'completed' | 'cancelled';

export type MessageStatus = 'new' | 'read' | 'replied';

export type TranslationStatus = 'translated' | 'pending' | 'in_review' | 'published';

export type RoutePage =
  | 'home'
  | 'menu'
  | 'about'
  | 'gallery'
  | 'reservations'
  | 'contact'
  | 'account'
  | 'admin';

export interface MenuItem {
  id: string;
  category: MenuCategory;
  priceEur: number;
  imageUrl?: string;
  featured: boolean;
  available: boolean;
  vegetarian?: boolean;
  order: number;
  name: LocalizedString;
  description: LocalizedString;
  updatedAt?: string;
}

export interface BagItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationRecord {
  id?: string;
  referenceCode: string;
  userId?: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  date: string;
  time: string;
  partySize: number;
  seating: 'indoor' | 'terrace' | 'any';
  notes: string;
  language: SupportedLang;
  status: ReservationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface TakeawayOrderItem {
  menuItemId: string;
  namePt: string;
  quantity: number;
  priceEur: number;
}

export interface TakeawayOrderRecord {
  id?: string;
  referenceCode: string;
  userId?: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  pickupDate: string;
  pickupTime: string;
  items: TakeawayOrderItem[];
  totalEur: number;
  notes: string;
  language: SupportedLang;
  status: OrderStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessageRecord {
  id?: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  language: SupportedLang;
  status: MessageStatus;
  createdAt?: unknown;
}

export interface TranslationOverrideRecord {
  id?: string;
  key: string;
  namespace: 'common' | 'home' | 'menu' | 'pages' | 'admin';
  values: LocalizedString;
  status: TranslationStatus;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface SiteSettings {
  brandName: string;
  logoUrl: string;
  instagramUrl: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  defaultLanguage: SupportedLang;
  enabledLanguages: SupportedLang[];
}
