// src/types/product.ts
export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  tags?: string[];
  rating: number;
  
  // CAMBIA ESTO: reviews debe ser un ARRAY de Review, no un número
  reviews?: Review[];
  
  // AÑADE ESTO: reviewCount para el número de reseñas
  reviewCount?: number;
  
  stock: number;
  badge?: string;
  colors?: string[];
  sizes?: string[];
  createdAt?: string;
  updatedAt?: string;
  isNew?: boolean;
  isFeatured?: boolean;
  discount?: number;
}