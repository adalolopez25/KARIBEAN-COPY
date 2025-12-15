"use client";

import { useState, useEffect, useCallback } from "react";
import { Filter, Grid, List, Star, ChevronDown, X, Zap } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductCard from "@/src/components/products/features/ProductCard";
import type { Product } from "@/src/types/product";

// Datos de ejemplo
const allProducts: Product[] = [
  // Electrónica
  {
    id: 1, name: "iPhone 15 Pro Max", price: 1299, originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=800&h=600&fit=crop",
    badge: "Nuevo", category: "Electrónica", rating: 4.8, stock: 25
  },
  {
    id: 2, name: "MacBook Air M2", price: 1199, originalPrice: 1399,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop",
    badge: "Oferta", category: "Electrónica", rating: 4.7, stock: 15
  },
  // Moda Hombre
  {
    id: 3, name: "Chaqueta Casual Hombre", price: 89, originalPrice: 120,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=600&fit=crop",
    badge: "Más Vendido", category: "Hombre", rating: 4.5, stock: 40
  },
  {
    id: 4, name: "Zapatos Formales", price: 129, originalPrice: 180,
    image: "https://images.unsplash.com/photo-1560343090-f0409e92791a?w=800&h=600&fit=crop",
    category: "Hombre", rating: 4.3, stock: 30
  },
  // Moda Mujer
  {
    id: 5, name: "Vestido Elegante", price: 79, originalPrice: 99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&h=600&fit=crop",
    badge: "Nuevo", category: "Mujer", rating: 4.6, stock: 35
  },
  {
    id: 6, name: "Bolso de Mano", price: 69, originalPrice: 89,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=600&fit=crop",
    category: "Mujer", rating: 4.4, stock: 45
  },
  // Niños
  {
    id: 7, name: "Juego de Lego", price: 49, originalPrice: 69,
    image: "https://images.unsplash.com/photo-1587654780298-8c6d6b2c8b2a?w=800&h=600&fit=crop",
    badge: "Oferta", category: "Niños", rating: 4.8, stock: 60
  },
  {
    id: 8, name: "Ropa Infantil Set", price: 39, originalPrice: 59,
    image: "https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?w=800&h=600&fit=crop",
    category: "Niños", rating: 4.2, stock: 50
  },
  // Cosméticos
  {
    id: 9, name: "Kit Maquillaje Profesional", price: 89, originalPrice: 129,
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=600&fit=crop",
    badge: "Super Oferta", category: "Cosméticos", rating: 4.9, stock: 20
  },
  {
    id: 10, name: "Perfume Elegante", price: 59, originalPrice: 79,
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=600&fit=crop",
    category: "Cosméticos", rating: 4.7, stock: 25
  },
  // Accesorios
  {
    id: 11, name: "Reloj Inteligente", price: 199, originalPrice: 249,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=600&fit=crop",
    badge: "Tecnología", category: "Accesorios", rating: 4.6, stock: 30
  },
  {
    id: 12, name: "Audífonos Bluetooth", price: 89, originalPrice: 129,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop",
    category: "Accesorios", rating: 4.4, stock: 40
  },
  // Más productos...
  {
    id: 13, name: "Tablet Samsung S9", price: 699, originalPrice: 899,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&h=600&fit=crop",
    badge: "Nuevo", category: "Electrónica", rating: 4.5, stock: 20
  },
  {
    id: 14, name: "Camisa Casual Hombre", price: 45, originalPrice: 65,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&h=600&fit=crop",
    category: "Hombre", rating: 4.3, stock: 55
  },
  {
    id: 15, name: "Zapatillas Deportivas", price: 99, originalPrice: 149,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop",
    badge: "Oferta", category: "Mujer", rating: 4.7, stock: 35
  },
  {
    id: 16, name: "Juguetes Educativos", price: 29, originalPrice: 49,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=600&fit=crop",
    category: "Niños", rating: 4.8, stock: 70
  }
];

// Opciones de filtro
const categories = ["Todos", "Electrónica", "Hombre", "Mujer", "Niños", "Cosméticos", "Accesorios"];
const priceRanges = [
  { label: "Todos los precios", min: 0, max: Infinity },
  { label: "Menos de $50", min: 0, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "Más de $200", min: 200, max: Infinity }
];
const sortOptions = [
  { label: "Recomendados", value: "recommended" },
  { label: "Precio: Menor a Mayor", value: "price_asc" },
  { label: "Precio: Mayor a Menor", value: "price_desc" },
  { label: "Más Nuevos", value: "newest" },
  { label: "Más Vendidos", value: "popular" },
  { label: "Mejor Valorados", value: "rating" }
];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(allProducts);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(allProducts);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState({
    category: "Todos",
    priceRange: "Todos los precios",
    minPrice: "",
    maxPrice: "",
    sortBy: "recommended",
    rating: 0,
    inStock: false
  });
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Aplicar filtros
  const applyFilters = useCallback(() => {
    setLoading(true);
    
    let result = [...products];
    
    // Filtrar por categoría
    if (filters.category !== "Todos") {
      result = result.filter(p => p.category === filters.category);
    }
    
    // Filtrar por rango de precio
    if (filters.priceRange !== "Todos los precios") {
      const range = priceRanges.find(r => r.label === filters.priceRange);
      if (range) {
        result = result.filter(p => p.price >= range.min && p.price <= range.max);
      }
    }
    
    // Filtrar por precio personalizado
    if (filters.minPrice) {
      const min = parseFloat(filters.minPrice);
      result = result.filter(p => p.price >= min);
    }
    if (filters.maxPrice) {
      const max = parseFloat(filters.maxPrice);
      result = result.filter(p => p.price <= max);
    }
    
    // Filtrar por rating
    if (filters.rating > 0) {
      result = result.filter(p => p.rating! >= filters.rating);
    }
    
    // Filtrar por stock
    if (filters.inStock) {
      result = result.filter(p => p.stock! > 0);
    }
    
    // Ordenar
    switch (filters.sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      case "popular":
        // Simular popularidad
        result.sort((a, b) => (b.rating! * 10 + (b.badge ? 5 : 0)) - (a.rating! * 10 + (a.badge ? 5 : 0)));
        break;
      case "rating":
        result.sort((a, b) => b.rating! - a.rating!);
        break;
    }
    
    setTimeout(() => {
      setFilteredProducts(result);
      setLoading(false);
    }, 300);
  }, [filters, products]);

  useEffect(() => {
    applyFilters();
  }, [applyFilters]);

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      category: "Todos",
      priceRange: "Todos los precios",
      minPrice: "",
      maxPrice: "",
      sortBy: "recommended",
      rating: 0,
      inStock: false
    });
  };

  const activeFiltersCount = Object.entries(filters).filter(([key, value]) => {
    if (key === 'category') return value !== "Todos";
    if (key === 'priceRange') return value !== "Todos los precios";
    if (key === 'minPrice' || key === 'maxPrice') return value !== "";
    if (key === 'rating') return (value as number) > 0;
    if (key === 'inStock') return value;
    if (key === 'sortBy') return value !== "recommended";
    return false;
  }).length;

  return (
    <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-linear-to-r from-blue-600 to-purple-600 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center text-white" data-aos="fade-up">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Todos los Productos
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Descubre nuestra amplia selección de productos con la mejor calidad y precio
            </p>
            <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
              <Zap className="w-5 h-5" />
              <span className="font-medium">+{allProducts.length} productos disponibles</span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar de Filtros */}
          <aside className={`lg:w-1/4 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6" data-aos="fade-right">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filtros
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Limpiar todos
                  </button>
                )}
              </div>

              {/* Categorías */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Categorías</h3>
                <div className="space-y-2">
                  {categories.map(cat => (
                    <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="category"
                        checked={filters.category === cat}
                        onChange={() => handleFilterChange('category', cat)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className={`text-gray-700 group-hover:text-gray-900 ${filters.category === cat ? 'font-medium' : ''}`}>
                        {cat}
                      </span>
                      <span className="ml-auto text-sm text-gray-500">
                        ({allProducts.filter(p => cat === "Todos" ? true : p.category === cat).length})
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Rango de Precio */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Rango de Precio</h3>
                <div className="space-y-2">
                  {priceRanges.map(range => (
                    <label key={range.label} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="priceRange"
                        checked={filters.priceRange === range.label}
                        onChange={() => handleFilterChange('priceRange', range.label)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span className={`text-gray-700 group-hover:text-gray-900 ${filters.priceRange === range.label ? 'font-medium' : ''}`}>
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <input
                    type="number"
                    placeholder="Mín"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                  <input
                    type="number"
                    placeholder="Máx"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Calificación</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map(rating => (
                    <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.rating === rating}
                        onChange={() => handleFilterChange('rating', rating)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">y más</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Disponibilidad */}
              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Mostrar solo en stock</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Contenido Principal */}
          <div className="lg:w-3/4">
            {/* Barra de herramientas */}
            <div className="bg-white rounded-2xl shadow-lg p-4 mb-6" data-aos="fade-up">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700"
                  >
                    <Filter className="w-4 h-4" />
                    Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
                  </button>
                  
                  <div className="text-sm text-gray-600">
                    Mostrando <span className="font-semibold text-gray-900">{filteredProducts.length}</span> de{" "}
                    <span className="font-semibold text-gray-900">{allProducts.length}</span> productos
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  {/* Modo de vista */}
                  <div className="flex bg-gray-100 rounded-lg p-1">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded ${viewMode === "grid" ? "bg-white shadow-sm" : ""}`}
                    >
                      <Grid className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded ${viewMode === "list" ? "bg-white shadow-sm" : ""}`}
                    >
                      <List className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Ordenar */}
                  <div className="relative">
                    <select
                      value={filters.sortBy}
                      onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                      className="appearance-none bg-gray-100 border-none rounded-lg pl-4 pr-10 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                    >
                      {sortOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Filtros activos */}
              {activeFiltersCount > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {filters.category !== "Todos" && (
                    <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                      {filters.category}
                      <button onClick={() => handleFilterChange('category', 'Todos')}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {filters.priceRange !== "Todos los precios" && (
                    <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {filters.priceRange}
                      <button onClick={() => handleFilterChange('priceRange', 'Todos los precios')}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {filters.rating > 0 && (
                    <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                      {filters.rating}+ estrellas
                      <button onClick={() => handleFilterChange('rating', 0)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                  {filters.inStock && (
                    <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                      En stock
                      <button onClick={() => handleFilterChange('inStock', false)}>
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Grid de Productos */}
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm" data-aos="fade-up">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-500 mb-6">
                  Intenta con otros filtros o categorías
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Limpiar todos los filtros
                </button>
              </div>
            ) : (
              <div className={viewMode === "grid" 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-6"
              }>
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    data-aos="fade-up"
                    data-aos-delay={index % 3 * 100}
                  />
                ))}
              </div>
            )}

            {/* Paginación */}
            {filteredProducts.length > 0 && (
              <div className="mt-12 flex justify-center" data-aos="fade-up">
                <nav className="flex items-center gap-2">
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    Anterior
                  </button>
                  {[1, 2, 3, 4, 5].map(num => (
                    <button
                      key={num}
                      className={`px-4 py-2 rounded-lg ${num === 1 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                  <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                    Siguiente
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}