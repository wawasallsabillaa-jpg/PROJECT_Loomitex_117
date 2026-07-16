export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  stock: number;
  category: string;
  rating: number;
  supplierName: string;
  minOrder?: number; // Minimum order in meters
  description: string;
}

export interface Supplier {
  id: string;
  name: string;
  city: string;
  rating: number;
  contact: string;
  specialty: string[];
  isVerified: boolean;
  image: string;
}

export interface FashionInspiration {
  id: string;
  title: string;
  category: 'Kemeja' | 'Hoodie' | 'Dress' | 'Kaos' | 'Seragam' | 'Sweater' | 'Jas';
  image: string;
  likes: number;
  description: string;
  recommendedFabrics: string[];
}

export type ActiveTab = 'home' | 'marketplace' | 'suppliers' | 'fashion' | 'reseller' | 'login' | 'dashboard-admin' | 'dashboard-user';
