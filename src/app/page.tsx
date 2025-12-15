"use client";

import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Hero from "@/src/components/home/features/Hero";
import FeaturedProducts from "@/src/components/home/features/FeaturedProducts";
import Categories from "@/src/components/home/features/Categories";
import Offers from "@/src/components/home/features/Offers";
import Testimonials from "@/src/components/home/features/Testimonials";
import type { HeroBanner } from "@/src/types/hero";

export default function Home() {
  const [heroData, setHeroData] = useState<HeroBanner[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });

    // Cargar datos del hero
    fetch("/api/hero")
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (data && Array.isArray(data)) {
          setHeroData(data);
        }
      })
      .catch(error => {
        console.error("Error cargando hero:", error);
        // El componente Hero ya tiene fallback interno
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <main>
      {/* El Hero maneja sus propios fallbacks */}
      <Hero data={heroData} />
      
      <FeaturedProducts />
      <Categories />
      <Offers />
      <Testimonials />
    </main>
  );
}