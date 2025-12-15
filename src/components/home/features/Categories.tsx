"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Tag, Loader2 } from "lucide-react";
import type { Category, CategoriesResponse } from "@/src/types/category";

export default function Categories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Obtener solo 6 categorías para mostrar
      const response = await fetch("/api/categories?limit=6");
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudieron cargar las categorías`);
      }
      
      const data: CategoriesResponse = await response.json();
      
      if (data.success && data.data) {
        setCategories(data.data);
      } else {
        throw new Error(data.error || "Error desconocido");
      }
    } catch (err) {
      console.error("Error al cargar categorías:", err);
      setError(err instanceof Error ? err.message : "Error al cargar categorías");
      
      // Datos de fallback
      setCategories([
        {
          id: 1,
          name: "Electrónica",
          slug: "electronica",
          image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&h=500&fit=crop&auto=format",
          description: "Smartphones, laptops, tablets y más",
          count: 245,
          color: "bg-blue-500"
        },
        {
          id: 2,
          name: "Moda Hombre",
          slug: "moda-hombre",
          image: "https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&h=500&fit=crop&auto=format",
          description: "Ropa, calzado y accesorios para hombre",
          count: 189,
          color: "bg-gray-800"
        },
        {
          id: 3,
          name: "Moda Mujer",
          slug: "moda-mujer",
          image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=500&fit=crop&auto=format",
          description: "Ropa, calzado y accesorios para mujer",
          count: 215,
          color: "bg-pink-500"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <section className="py-16 bg-linear-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Tag className="w-8 h-8 text-gray-400" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Categorías
            </h2>
            <p className="text-gray-600">Cargando categorías...</p>
          </div>
          
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-linear-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
            <p className="text-yellow-800">
              {error} (Mostrando datos de ejemplo)
            </p>
            <button
              onClick={fetchCategories}
              className="mt-2 text-sm text-yellow-700 hover:text-yellow-800 underline"
            >
              Reintentar
            </button>
          </div>
        )}

        <div className="text-center mb-12" data-aos="fade-up">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
            <Tag className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Explora por Categoría
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Encuentra exactamente lo que buscas entre nuestras categorías más populares
          </p>
        </div>

        {categories.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm">
            <Tag className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No hay categorías disponibles
            </h3>
            <p className="text-gray-500">
              Pronto agregaremos más categorías
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((category, index) => (
                <div
                  key={category.id}
                  className="group relative h-80 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                  data-aos="zoom-in"
                  data-aos-delay={index * 100}
                >
                  {/* Imagen de fondo */}
                  <div className="absolute inset-0">
                    <Image
                      src={category.image}
                      alt={category.name}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      quality={85}
                      priority={index < 3}
                    />
                  </div>
                  
                  {/* Overlay gradient */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
                  
                  {/* Contador de productos */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className={`${category.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                      {category.count} productos
                    </span>
                  </div>
                  
                  {/* Contenido */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white z-20">
                    <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                    <p className="text-gray-200 mb-4 line-clamp-2">
                      {category.description}
                    </p>
                    
                    <Link 
                      href={`/categorias/${category.slug}`}
                      className="inline-flex items-center text-white font-medium hover:text-blue-200 transition-colors group/link"
                    >
                      Explorar categoría
                      <ChevronRight className="ml-2 w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                  
                  {/* Efecto hover */}
                  <div className="absolute inset-0 bg-linear-to-t from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>

            {/* Estadísticas */}
            <div className="mt-16 pt-8 border-t border-gray-200" data-aos="fade-up">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">
                    {categories.length}+
                  </div>
                  <div className="text-gray-600">Categorías activas</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">
                    {categories.reduce((sum, cat) => sum + cat.count, 0).toLocaleString()}
                  </div>
                  <div className="text-gray-600">Productos totales</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">Nuevo</div>
                  <div className="text-gray-600">Categorías cada mes</div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm">
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">24h</div>
                  <div className="text-gray-600">Soporte categorías</div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="text-center mt-12" data-aos="fade-up">
              <Link href="/categorias">
                <button className="px-8 py-4 bg-linear-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl">
                  Ver todas las categorías
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}