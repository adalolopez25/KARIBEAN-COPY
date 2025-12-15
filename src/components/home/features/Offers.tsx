"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Offers() {
  useEffect(() => {
    AOS.refresh();
  }, []);

  return (
    <section
      className="relative py-32 bg-fixed bg-center bg-cover"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080')",
      }}
    >
      {/* Overlay para dar contraste */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Contenido centrado */}
      <div
        className="relative max-w-4xl mx-auto text-center text-white px-4"
        data-aos="zoom-in"
      >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          Envío Gratis
        </h2>
        <p className="text-xl md:text-2xl mb-8">
          En todas tus compras superiores a $100
        </p>
        <button className="bg-white text-black px-10 py-4 text-lg rounded-lg hover:bg-gray-100 transition-all duration-300">
          Comprar Ahora
        </button>
      </div>
    </section>
  );
}
