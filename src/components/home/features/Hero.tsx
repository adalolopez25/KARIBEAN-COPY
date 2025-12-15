"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import type { HeroBanner } from "@/src/types/hero";
import AOS from "aos";
import "aos/dist/aos.css";

interface HeroProps {
  onCategoryClick?: (category: string) => void;
  data?: HeroBanner[];
}

// Datos mock por si la API falla
const mockHeroData: HeroBanner[] = [
  {
    id: 1,
    title: "Bienvenido a TechShop",
    subtitle: "Los mejores productos tecnológicos a precios increíbles",
    action: "comprar",
    imageUrl: "https://images.unsplash.com/photo-1602524204454-8e0d33c63b37?w=1920&h=720&fit=crop&auto=format",
  },
  {
    id: 2,
    title: "Ofertas de Temporada",
    subtitle: "Hasta 40% de descuento en electrónica y más",
    action: "ofertas",
    imageUrl: "https://images.unsplash.com/photo-1606788075767-20b25ec7c652?w=1920&h=720&fit=crop&auto=format",
  },
  {
    id: 3,
    title: "Nuevas Llegadas",
    subtitle: "Descubre los últimos productos en tecnología",
    action: "novedades",
    imageUrl: "https://images.unsplash.com/photo-1602524404387-9aebbb5d7a95?w=1920&h=720&fit=crop&auto=format",
  },
];

export default function Hero({ onCategoryClick, data }: HeroProps) {
  // Estados
  const [active, setActive] = useState(1); 
  const [isTransition, setIsTransition] = useState(true);
  const [heroData, setHeroData] = useState<HeroBanner[]>(mockHeroData);
  const [isLoading, setIsLoading] = useState(true);
  
  // Refs
  const sliderRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  // Función para cargar datos del hero
  const fetchHeroData = useCallback(async () => {
    try {
      const response = await fetch("/api/hero");
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && Array.isArray(data) && data.length > 0) {
        setHeroData(data);
      } else {
        console.warn("API devolvió datos vacíos, usando mock");
        setHeroData(mockHeroData);
      }
    } catch (error) {
      console.error("Error al cargar hero data:", error);
      setHeroData(mockHeroData);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Efecto principal para inicialización
  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    if (data && data.length > 0) {
      // Usar datos de props si vienen
      setHeroData(data);
      setIsLoading(false);
    } else {
      // Cargar desde API si no hay props
      fetchHeroData();
    }

    // Limpieza
    return () => {
      if (autoplayRef.current) {
        clearInterval(autoplayRef.current);
      }
    };
  }, [data, fetchHeroData]);

  // Efecto para autoplay del slider
  const startAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => nextSlide(), 5000);
  }, []);

  useEffect(() => {
    startAutoplay();
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [startAutoplay]);

  // Efecto para controlar el slider
  useEffect(() => {
    if (!sliderRef.current || heroData.length === 0) return;

    sliderRef.current.style.transition = isTransition
      ? "transform 700ms ease-out"
      : "none";
    sliderRef.current.style.transform = `translateX(-${active * 100}%)`;

    // Manejar transiciones en los extremos
    if (active === 0) {
      setTimeout(() => {
        setIsTransition(false);
        setActive(heroData.length);
        setTimeout(() => setIsTransition(true), 50);
      }, 700);
    } else if (active === slides.length - 1) {
      setTimeout(() => {
        setIsTransition(false);
        setActive(1);
        setTimeout(() => setIsTransition(true), 50);
      }, 700);
    }
  }, [active, isTransition, heroData.length]);

  // Preparar slides para slider infinito
  const slides = heroData.length > 0 
    ? [heroData[heroData.length - 1], ...heroData, heroData[0]]
    : [];

  // Funciones de navegación
  const prevSlide = useCallback(() => { 
    if (heroData.length === 0) return;
    setIsTransition(true); 
    setActive(prev => prev === 0 ? slides.length - 1 : prev - 1); 
    startAutoplay(); 
  }, [heroData.length, slides.length, startAutoplay]);

  const nextSlide = useCallback(() => { 
    if (heroData.length === 0) return;
    setIsTransition(true); 
    setActive(prev => prev === slides.length - 1 ? 0 : prev + 1); 
    startAutoplay(); 
  }, [heroData.length, slides.length, startAutoplay]);

  const goToSlide = useCallback((index: number) => { 
    if (heroData.length === 0) return;
    setIsTransition(true); 
    setActive(index + 1); 
    startAutoplay(); 
  }, [heroData.length, startAutoplay]);

  // Loading state
  if (isLoading) {
    return (
      <section className="relative w-full h-[360px] md:h-[520px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-300 animate-pulse" />
      </section>
    );
  }

  // Si no hay datos después de cargar
  if (heroData.length === 0) {
    return (
      <section className="relative w-full h-[360px] md:h-[520px] overflow-hidden bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="text-white text-center p-8">
          <h2 className="text-2xl md:text-4xl font-bold mb-4">No hay banners disponibles</h2>
          <p className="text-white/80">Pronto agregaremos contenido</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative w-full h-[360px] md:h-[520px] overflow-hidden">
      <div ref={sliderRef} className="flex h-full">
        {slides.map((banner, index) => (
          <div key={`${banner.id}-${index}`} className="relative min-w-full h-full">
            <Image
              src={banner.imageUrl}
              alt={banner.title}
              fill
              sizes="100vw"
              priority={index === 1}
              className="object-cover"
              quality={85}
            />
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30" />

            {index > 0 && index < slides.length - 1 && (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-5 md:px-6 text-center text-white"
                data-aos="fade-up"
              >
                <h1 className="text-3xl md:text-6xl font-bold leading-tight mb-4">
                  {banner.title}
                </h1>
                <p className="hidden md:block text-xl mb-8 text-white/90 max-w-2xl">
                  {banner.subtitle}
                </p>
                <div className="flex flex-col md:flex-row md:justify-center items-center gap-4">
                  <Link href="/productos">
                    <button
                      onClick={() => onCategoryClick?.(banner.action)}
                      className="bg-white text-black px-8 py-3 md:px-10 md:py-4 text-base md:text-lg font-semibold hover:bg-gray-100 transition-all hover:scale-105 active:scale-95 shadow-lg"
                    >
                      Comprar ahora
                    </button>
                  </Link>
                  <Link href="/ofertas">
                    <button
                      onClick={() => onCategoryClick?.("ofertas")}
                      className="border-2 border-white bg-transparent text-white px-8 py-3 md:px-10 md:py-4 text-base md:text-lg font-semibold hover:bg-white hover:text-black transition-all hover:scale-105 active:scale-95"
                    >
                      Ver ofertas
                    </button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Flechas de navegación */}
      <button 
        onClick={prevSlide} 
        className="hidden md:flex absolute left-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 p-3 rounded-full text-white transition-all hover:scale-110 active:scale-95"
        aria-label="Slide anterior"
      >
        <ChevronLeft size={28} />
      </button>
      
      <button 
        onClick={nextSlide} 
        className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 p-3 rounded-full text-white transition-all hover:scale-110 active:scale-95"
        aria-label="Slide siguiente"
      >
        <ChevronRight size={28} />
      </button>

      {/* Indicadores */}
      <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {heroData.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={cn(
              "rounded-full transition-all duration-300 hover:scale-125",
              i === active - 1 
                ? "bg-white w-8 h-2 shadow-lg" 
                : "bg-white/50 w-2 h-2 hover:bg-white/80 hover:cursor-pointer"
            )}
            aria-label={`Ir al slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}