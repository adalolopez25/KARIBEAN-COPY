"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/src/types/product";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import { ShoppingBag, Star, Zap, Loader2, Tag } from "lucide-react";
import Link from "next/link";

// Datos mock como fallback
const mockProducts: Product[] = [
  {
    id: 1,
    name: "Smartphone Galaxy S24 Ultra",
    price: 1299,
    originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&h=600&fit=crop&auto=format",
    badge: "Nuevo",
    category: "Smartphones",
    description: "Pantalla Dynamic AMOLED 2X, cámara 200MP, S Pen integrado"
  },
  {
    id: 2,
    name: "MacBook Pro 16\" M3 Pro",
    price: 2499,
    originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&h=600&fit=crop&auto=format",
    badge: "Oferta",
    category: "Laptops",
    description: "Chip Apple M3 Pro, 18GB RAM, SSD 512GB, pantalla XDR"
  },
  {
    id: 3,
    name: "Sony PlayStation 5",
    price: 499,
    originalPrice: 549,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=800&h=600&fit=crop&auto=format",
    badge: "Más Vendido",
    category: "Gaming",
    description: "Consola con SSD ultrarrápido y Ray Tracing"
  },
  {
    id: 4,
    name: "Apple Watch Series 9",
    price: 399,
    originalPrice: 429,
    image: "https://images.unsplash.com/photo-1434493650001-5d43a6fea0a5?w=800&h=600&fit=crop&auto=format",
    badge: "Nuevo",
    category: "Wearables",
    description: "Monitor de salud avanzado con detección de caídas"
  },
  {
    id: 5,
    name: "Samsung QLED 4K 65\"",
    price: 899,
    originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&h=600&fit=crop&auto=format",
    badge: "Super Oferta",
    category: "TV & Home",
    description: "Smart TV con Quantum HDR y Alexa integrada"
  },
  {
    id: 6,
    name: "Bose QuietComfort 45",
    price: 329,
    originalPrice: 379,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=600&fit=crop&auto=format",
    badge: "Audio Premium",
    category: "Audífonos",
    description: "Cancelación de ruido líder, 24h de batería"
  },
  {
    id: 7,
    name: "Dyson V15 Detect",
    price: 699,
    originalPrice: 799,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop&auto=format",
    badge: "Tecnología",
    category: "Hogar",
    description: "Aspiradora con detección de polvo láser"
  },
  {
    id: 8,
    name: "Nike Air Max 270",
    price: 149,
    originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&h=600&fit=crop&auto=format",
    badge: "Oferta",
    category: "Calzado",
    description: "Zapatillas con amortiguación Air Max visible"
  }
];

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch("/api/products?limit=8");
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudieron cargar los productos`);
      }
      
      const data = await response.json();
      
      if (data.success && data.data) {
        setProducts(data.data);
      } else {
        throw new Error(data.error || "Error desconocido");
      }
    } catch (err) {
      console.error("Error al cargar productos:", err);
      setError(err instanceof Error ? err.message : "Error al cargar productos");
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  // Calcular estadísticas
  const calculateStats = () => {
    if (products.length === 0) return { total: 0, averageDiscount: 0 };
    
    const totalOriginal = products.reduce((sum, p) => sum + (p.originalPrice || p.price), 0);
    const totalCurrent = products.reduce((sum, p) => sum + p.price, 0);
    const averageDiscount = ((totalOriginal - totalCurrent) / totalOriginal) * 100;
    
    return {
      total: products.length,
      averageDiscount: parseFloat(averageDiscount.toFixed(1))
    };
  };

  const stats = calculateStats();

  // Loading state
  if (loading) {
    return (
      <section className="py-16 bg-linear-to-br from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
              <Zap className="w-8 h-8 text-blue-600" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Productos Destacados
            </h2>
            <p className="text-gray-600">Cargando productos...</p>
          </div>
          
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-linear-to-br from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <p className="text-yellow-800">
              {error} (Mostrando datos de ejemplo)
            </p>
            <button
              onClick={fetchProducts}
              className="mt-2 text-sm text-yellow-700 hover:text-yellow-800 underline"
            >
              Reintentar
            </button>
          </div>
        )}

        <div className="text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-r from-blue-500 to-purple-500 rounded-full mb-4 shadow-lg">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Productos Destacados
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Descubre nuestra selección especial de productos con la mejor calidad y precio garantizado
          </p>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hay productos disponibles
            </h3>
            <p className="text-gray-500">
              Pronto agregaremos nuevos productos destacados
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {products.map((product, index) => (
                <div
                  key={product.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {/* Contenedor de imagen */}
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      quality={85}
                      priority={index < 4}
                    />
                    
                    {/* Badge */}
                    {product.badge && (
                      <div className="absolute top-4 left-4 z-20">
                        <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-lg ${
                          product.badge === "Nuevo" 
                            ? "bg-linear-to-r from-green-500 to-emerald-500" 
                            : product.badge === "Oferta" || product.badge === "Super Oferta"
                            ? "bg-linear-to-r from-red-500 to-pink-500"
                            : product.badge === "Más Vendido"
                            ? "bg-linear-to-r from-orange-500 to-amber-500"
                            : "bg-linear-to-r from-blue-500 to-purple-500"
                        }`}>
                          {product.badge}
                        </span>
                      </div>
                    )}
                    
                    {/* Categoría */}
                    <div className="absolute top-4 right-4 z-20">
                      <span className="inline-flex items-center bg-black/70 text-white text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm">
                        <Tag className="w-3 h-3 mr-1" />
                        {product.category}
                      </span>
                    </div>
                    
                    {/* Overlay hover */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Quick view button */}
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                      <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium text-sm shadow-lg hover:bg-gray-50 transition-colors">
                        Vista rápida
                      </button>
                    </div>
                  </div>

                  {/* Contenido del producto */}
                  <div className="p-5">
                    {/* Nombre y descripción */}
                    <div className="mb-4">
                      <Link href={`/productos/${product.id}`}>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1 hover:text-blue-600 transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                        {product.description}
                      </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          className={`${
                            i < 4 ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                          }`} 
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">(4.5)</span>
                    </div>

                    {/* Precio */}
                    <div className="flex items-center justify-between mb-5">
                      <div>
                        <span className="text-xl md:text-2xl font-bold text-gray-900">
                          ${product.price.toLocaleString('es-ES')}
                        </span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <div className="flex items-center gap-2">
                            <span className="text-gray-400 line-through text-sm">
                              ${product.originalPrice.toLocaleString('es-ES')}
                            </span>
                            <span className="text-sm font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded">
                              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Botón agregar al carrito */}
                    <button className="w-full bg-linear-to-r from-gray-900 to-black text-white py-3 rounded-xl font-medium hover:from-black hover:to-gray-900 transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-lg">
                      <ShoppingBag size={18} className="group-hover/btn:scale-110 transition-transform" />
                      <span>Agregar al carrito</span>
                    </button>
                  </div>
                  
                  {/* Efecto de brillo en hover */}
                  <div className="absolute inset-0 bg-linear-to-t from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />
                </div>
              ))}
            </div>

            {/* Estadísticas */}
            <div className="mt-16 pt-8 border-t border-gray-200" data-aos="fade-up">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">
                    {stats.total}
                  </div>
                  <div className="text-gray-600">Productos destacados</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">
                    {stats.averageDiscount}%
                  </div>
                  <div className="text-gray-600">Descuento promedio</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">4.8/5</div>
                  <div className="text-gray-600">Rating promedio</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">24h</div>
                  <div className="text-gray-600">Entrega express</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-12" data-aos="fade-up">
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <Link href="/productos">
                  <button className="px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                    <ShoppingBag size={20} />
                    Ver todos los productos
                  </button>
                </Link>
                
                <button 
                  onClick={fetchProducts}
                  className="px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Actualizar productos
                </button>
              </div>
              
              {/* Mensaje promocional */}
              <p className="mt-6 text-sm text-gray-500">
                🚚 Envío gratis en compras mayores a $50 | 🔄 30 días de devolución
              </p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}