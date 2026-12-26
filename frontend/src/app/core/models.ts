export interface Product {
  id: string;
  _id?: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  shortDescription?: string;
  highlights?: string[];
  image: string;
  affiliateUrl: string;
  featured: boolean;
  trending?: boolean;
  bestseller?: boolean;
  createdAt?: string;
}

export interface Category {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  banner: string;
}

export interface ProductListResponse {
  count: number;
  products: Product[];
  category?: string;
}

export interface ProductResponse {
  product: Product;
  message?: string;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
}

export interface LoginResponse {
  token: string;
  admin: AdminUser;
  message: string;
}

export interface ProductPayload {
  name: string;
  brand: string;
  category: string;
  price: number;
  description: string;
  shortDescription?: string;
  highlights?: string[];
  image: string;
  affiliateUrl: string;
  featured: boolean;
  trending?: boolean;
  bestseller?: boolean;
}

export const CATEGORY_LABELS: Record<string, string> = {
  'liquid-foundations': 'Liquid Foundations',
  eyeshadows: 'Eyeshadows',
  lipsticks: 'Lipsticks',
  'face-makeup': 'Face Makeup',
  skincare: 'Skincare',
  'beauty-essentials': 'Beauty Essentials'
};
