
import { Product, ProductsResponse } from '@/src/types/product';
import { Category, CategoriesResponse } from '@/src/types/category';
import { Testimonial, TestimonialsResponse } from '@/src/types/testimonial';

// Configuración
const API_CONFIG = {
  MODE: process.env.NEXT_PUBLIC_API_MODE || 'local',
  JAVA_API_URL: process.env.NEXT_PUBLIC_JAVA_API_URL || 'http://localhost:8080/api',
  LOCAL_API_URL: process.env.NEXT_PUBLIC_LOCAL_API_URL || 'http://localhost:3000/api',
  JAVA_API_KEY: process.env.NEXT_PUBLIC_JAVA_API_KEY || '',
  TIMEOUT: parseInt(process.env.NEXT_PUBLIC_API_TIMEOUT || '10000', 10)
};

// Helper para determinar URL base
const getBaseUrl = () => {
  return API_CONFIG.MODE === 'java' ? API_CONFIG.JAVA_API_URL : API_CONFIG.LOCAL_API_URL;
};

// Headers comunes
const getHeaders = () => {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (API_CONFIG.MODE === 'java' && API_CONFIG.JAVA_API_KEY) {
    headers['Authorization'] = `Bearer ${API_CONFIG.JAVA_API_KEY}`;
  }

  return headers;
};

// Cliente HTTP con timeout
const fetchWithTimeout = async (url: string, options: RequestInit = {}) => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), API_CONFIG.TIMEOUT);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        ...getHeaders(),
        ...options.headers,
      },
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
};

// Interceptores de respuesta
const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `API Error ${response.status}: ${errorData.message || response.statusText}`
    );
  }
  return response.json();
};

// Servicio de Productos
export const productService = {
  // Obtener todos los productos
  async getProducts(filters?: any): Promise<ProductsResponse> {
    const baseUrl = getBaseUrl();
    let url = `${baseUrl}/products`;
    
    // Construir query params para Java o Next.js
    if (filters) {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    try {
      const response = await fetchWithTimeout(url);
      return handleResponse<ProductsResponse>(response);
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Obtener producto por ID
  async getProductById(id: number): Promise<{ success: boolean; data: Product; message?: string }> {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/products/${id}`;
    
    try {
      const response = await fetchWithTimeout(url);
      return handleResponse(response);
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Crear producto (solo en modo admin/Java)
  async createProduct(productData: Partial<Product>) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/products`;
    
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify(productData),
    });
    
    return handleResponse(response);
  },

  // Actualizar producto
  async updateProduct(id: number, productData: Partial<Product>) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/products/${id}`;
    
    const response = await fetchWithTimeout(url, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
    
    return handleResponse(response);
  },

  // Eliminar producto
  async deleteProduct(id: number) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/products/${id}`;
    
    const response = await fetchWithTimeout(url, {
      method: 'DELETE',
    });
    
    return handleResponse(response);
  }
};

// Servicio de Categorías
export const categoryService = {
  async getCategories(filters?: any): Promise<CategoriesResponse> {
    const baseUrl = getBaseUrl();
    let url = `${baseUrl}/categories`;
    
    if (filters) {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    const response = await fetchWithTimeout(url);
    return handleResponse<CategoriesResponse>(response);
  },

  async getCategoryBySlug(slug: string) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/categories/${slug}`;
    
    const response = await fetchWithTimeout(url);
    return handleResponse(response);
  }
};

// Servicio de Testimonios
export const testimonialService = {
  async getTestimonials(filters?: any): Promise<TestimonialsResponse> {
    const baseUrl = getBaseUrl();
    let url = `${baseUrl}/testimonials`;
    
    if (filters) {
      const params = new URLSearchParams();
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
      if (params.toString()) {
        url += `?${params.toString()}`;
      }
    }

    const response = await fetchWithTimeout(url);
    return handleResponse<TestimonialsResponse>(response);
  }
};

// Servicio de Autenticación (especial para Java)
export const authService = {
  async login(credentials: { email: string; password: string }) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/auth/login`;
    
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
    
    return handleResponse(response);
  },

  async register(userData: any) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/auth/register`;
    
    const response = await fetchWithTimeout(url, {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    
    return handleResponse(response);
  },

  async getCurrentUser(token: string) {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}/auth/me`;
    
    const response = await fetchWithTimeout(url, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    
    return handleResponse(response);
  }
};

// Hook personalizado para datos
export const useApi = () => {
  const fetchData = async <T>(endpoint: string, options: RequestInit = {}) => {
    const baseUrl = getBaseUrl();
    const url = `${baseUrl}${endpoint}`;
    
    try {
      const response = await fetchWithTimeout(url, options);
      return handleResponse<T>(response);
    } catch (error) {
      console.error(`Error fetching ${endpoint}:`, error);
      throw error;
    }
  };

  return { fetchData };
};

// Fallback para datos mock cuando la API falle
export const mockData = {
  products: [
    // Tus productos mock aquí
  ],
  categories: [
    // Tus categorías mock aquí
  ],
  testimonials: [
    // Tus testimonios mock aquí
  ]
};