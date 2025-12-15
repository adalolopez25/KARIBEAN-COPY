// app/api/hero/route.ts
import { NextResponse } from "next/server";

// Datos del hero banner con imágenes optimizadas
const heroData = [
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
  {
    id: 4,
    title: "Envío Gratis",
    subtitle: "En compras mayores a $50 en todo el país",
    action: "envios",
    imageUrl: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1920&h=720&fit=crop&auto=format",
  },
  {
    id: 5,
    title: "Calidad Garantizada",
    subtitle: "Todos nuestros productos con garantía oficial",
    action: "garantia",
    imageUrl: "https://images.unsplash.com/photo-1602524404517-858d7c08e7e1?w=1920&h=720&fit=crop&auto=format",
  },
];

export async function GET(request: Request) {
  try {
    // Simular un pequeño delay de red
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Headers para CORS y caché
    const headers = {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=300'
    };

    return new NextResponse(JSON.stringify(heroData), {
      status: 200,
      headers
    });
    
  } catch (error) {
    console.error("Error en /api/hero:", error);
    return new NextResponse(
      JSON.stringify({ error: "Error al cargar banners" }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}