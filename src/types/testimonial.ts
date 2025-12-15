export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  date?: string;
  verified?: boolean;
  productId?: number;
  productName?: string;
  helpful?: number;
}

export interface TestimonialFilters {
  rating?: number;
  verified?: boolean;
  productId?: number;
  dateFrom?: string;
  dateTo?: string;
}

export interface TestimonialsResponse {
  success: boolean;
  data: Testimonial[];
  total: number;
  message?: string;
  error?: string;
}