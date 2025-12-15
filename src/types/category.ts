import { Product } from "./product";

export interface Category {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
  count: number;
  color: string;
  parentId?: number;
  children?: Category[];
  featured?: boolean;
  metaTitle?: string;
  metaDescription?: string;
  sortOrder?: number;
  active?: boolean;
}

export interface CategoryFilters {
  featured?: boolean;
  active?: boolean;
  parentId?: number;
  search?: string;
}

export interface CategoriesResponse {
  success: boolean;
  data: Category[];
  total: number;
  message?: string;
  error?: string;
}

export interface CategoryWithProducts extends Category {
  products: Product[];
  subcategories: Category[];
}