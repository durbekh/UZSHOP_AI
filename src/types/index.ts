export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  plan: 'bepul' | 'biznes' | 'pro';
  isNewUser?: boolean;
  createdAt: string;
}

export type StoreStyle = 'minimal' | 'zamonaviy' | 'hashamatli' | 'milliy' | 'yorqin';

export type StoreCategory =
  | 'Kiyim'
  | 'Elektronika'
  | 'Kosmetika'
  | 'Oziq-ovqat'
  | 'Hunarmandchilik'
  | 'Uy-roʻzgʻor'
  | 'Boshqa';

export interface StoreColors {
  primary: string;
  accent: string;
  background: string;
  name?: string;
}

export interface Store {
  id: string;
  userId: string;
  name: string;
  slug: string;
  category: StoreCategory;
  description: string;
  style: StoreStyle;
  colors: StoreColors;
  logoText: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroCta: string;
  heroImage?: string;
  aboutTitle: string;
  aboutText: string;
  contact: {
    phone: string;
    telegram: string;
    instagram: string;
    city: string;
    address: string;
  };
  currency: 'UZS';
  language: 'uz';
  notifications: {
    newOrder: boolean;
    lowStock: boolean;
    aiTips: boolean;
  };
  createdAt: string;
}

export interface Product {
  id: string;
  storeId: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  category: string;
  image: string;
  gallery?: string[];
  stock: number;
  active: boolean;
  featured?: boolean;
  createdAt: string;
}

export type OrderStatus =
  | 'yangi'
  | 'tasdiqlangan'
  | 'yetkazilmoqda'
  | 'yetkazildi'
  | 'bekor_qilindi';

export type PaymentMethod = 'Click' | 'Payme' | 'Uzum' | 'Naqd pul';
export type DeliveryMethod = 'Kuryer' | 'Olib ketish';

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  storeId: string;
  customerName: string;
  customerPhone: string;
  city: string;
  address: string;
  deliveryMethod: DeliveryMethod;
  paymentMethod: PaymentMethod;
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  note?: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface StoreBuilderInput {
  storeName: string;
  category: StoreCategory;
  customPrompt?: string;
  style: StoreStyle;
  colors: StoreColors;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}
