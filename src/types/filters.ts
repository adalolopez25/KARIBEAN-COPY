export interface PriceRange {
  label: string;
  min: number;
  max: number;
}

export interface FilterOption {
  label: string;
  value: string | number;
  count?: number;
}

export interface FilterGroup {
  id: string;
  name: string;
  type: 'checkbox' | 'radio' | 'range' | 'color' | 'size';
  options: FilterOption[];
  collapsed?: boolean;
}

export interface FilterState {
  [key: string]: string | string[] | number | boolean | null;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface SortOption {
  label: string;
  value: string;
  field: string;
  order: 'asc' | 'desc';
}