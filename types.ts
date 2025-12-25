
export type ViewState = 
  | 'home' 
  | 'wallet' 
  | 'orders' 
  | 'verification' 
  | 'category-detail' 
  | 'recharge' 
  | 'login' 
  | 'signup' 
  | 'admin-dashboard'
  | 'products-list'
  | 'product-detail'
  | 'wishlist';

export interface SiteSettings {
  siteName: string;
  primaryColor: string;
  bannerUrl: string;
  marqueeText: string;
  maintenanceMode: boolean;
  logoLetter: string;
  footerText: string;
}

export interface Category {
  id: string;
  title: string;
  image: string;
  order: number;
}

export interface ProductOption {
  id: string;
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  discountPrice?: number;
  image: string;
  count: number;
  categoryId: string;
  description: string;
  features?: string[];
  options?: ProductOption[];
}

// Added CartItem interface to fix "Module '../types' has no exported member 'CartItem'" error
export interface CartItem extends Product {
  quantity: number;
}

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  balance: number;
  status: 'active' | 'blocked';
  role: 'user' | 'admin';
}

export interface StoreOrder {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  price: number;
  status: 'pending' | 'completed' | 'cancelled';
  date: string;
  playerDetails: string;
}

export interface RechargeRequest {
  id: string;
  user: string;
  amount: number;
  method: string;
  date: string;
  status: 'pending' | 'approved' | 'rejected';
}

export interface SubCategory {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}
