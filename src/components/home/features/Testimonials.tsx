"use client";

import { useState, useEffect } from "react";
import { Star, MessageCircle, Loader2 } from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import Image from "next/image";
import type { Testimonial, TestimonialsResponse } from "@/src/types/testimonial";

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({
    total: 0,
    averageRating: 0
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch("/api/testimonials");
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: No se pudieron cargar los testimonios`);
      }
      
      const data: TestimonialsResponse = await response.json();
      
      if (data.success && data.data) {
        setTestimonials(data.data);
        
        // Calcular estadísticas
        if (data.data.length > 0) {
          const totalRating = data.data.reduce((sum, t) => sum + t.rating, 0);
          const averageRating = totalRating / data.data.length;
          
          setStats({
            total: data.total || data.data.length,
            averageRating: parseFloat(averageRating.toFixed(1))
          });
        }
      } else {
        throw new Error(data.error || "Error desconocido");
      }
    } catch (err) {
      console.error("Error al cargar testimonios:", err);
      setError(err instanceof Error ? err.message : "Error al cargar testimonios");
      
      // Datos de fallback
      setTestimonials([
        {
          id: 1,
          name: "Carlos Martínez",
          role: "Cliente",
          content: "Excelente servicio y productos de calidad.",
          rating: 5,
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Función para formatear fecha
  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  // Loading state
  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Cargando testimonios...
          </p>
        </div>
        
        <div className="flex justify-center items-center py-20">
          <Loader2 className="w-12 h-12 text-blue-500 animate-spin" />
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {error && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
          <p className="text-yellow-800">
            {error} (Mostrando datos de ejemplo)
          </p>
          <button
            onClick={fetchTestimonials}
            className="mt-2 text-sm text-yellow-700 hover:text-yellow-800 underline"
          >
            Reintentar
          </button>
        </div>
      )}

      <div className="text-center mb-12" data-aos="fade-up">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <MessageCircle className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
          Testimonios Reales
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Descubre las experiencias de nuestros clientes satisfechos
        </p>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-2xl">
          <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No hay testimonios disponibles
          </h3>
          <p className="text-gray-500">
            Sé el primero en compartir tu experiencia
          </p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Rating y fecha */}
                <div className="flex justify-between items-start mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={18}
                        className={`${
                          i < testimonial.rating
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  {testimonial.date && (
                    <span className="text-sm text-gray-500">
                      {formatDate(testimonial.date)}
                    </span>
                  )}
                </div>

                {/* Contenido */}
                <p className="text-gray-700 mb-6 italic line-clamp-4">
                  "{testimonial.content}"
                </p>

                {/* Información del cliente */}
                <div className="flex items-center">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden mr-4">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                  
                  {/* Verificación */}
                  <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center">
                    <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Estadísticas */}
          <div className="mt-16 pt-8 border-t border-gray-200" data-aos="fade-up">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900">
                  {stats.total.toLocaleString()}+
                </div>
                <div className="text-gray-600">Clientes satisfechos</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900">
                  {stats.averageRating}/5
                </div>
                <div className="text-gray-600">Rating promedio</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900">24/7</div>
                <div className="text-gray-600">Soporte activo</div>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-gray-900">98%</div>
                <div className="text-gray-600">Recomendación</div>
              </div>
            </div>
          </div>

          {/* Botón para ver más o agregar testimonio */}
          <div className="text-center mt-12" data-aos="fade-up">
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button
                onClick={fetchTestimonials}
                className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Cargar más testimonios
              </button>
              
              <button className="px-6 py-3 bg-transparent border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors">
                Ver todos los testimonios
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}