import { NextResponse } from "next/server";

// Datos de categorías con imágenes optimizadas
const categories = [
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
  },
  {
    id: 4,
    name: "Hogar & Jardín",
    slug: "hogar-jardin",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=500&fit=crop&auto=format",
    description: "Decoración, muebles y artículos para el hogar",
    count: 167,
    color: "bg-green-500"
  },
  {
    id: 5,
    name: "Deportes",
    slug: "deportes",
    image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=500&fit=crop&auto=format",
    description: "Equipo deportivo y ropa de entrenamiento",
    count: 132,
    color: "bg-red-500"
  },
  {
    id: 6,
    name: "Belleza & Cuidado",
    slug: "belleza-cuidado",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&h=500&fit=crop&auto=format",
    description: "Cosméticos, skincare y productos de belleza",
    count: 198,
    color: "bg-purple-500"
  },
  {
    id: 7,
    name: "Juguetes & Niños",
    slug: "juguetes-ninos",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=500&fit=crop&auto=format",
    description: "Juguetes, ropa y artículos para niños",
    count: 156,
    color: "bg-yellow-500"
  },
  {
    id: 8,
    name: "Libros & Oficina",
    slug: "libros-oficina",
    image: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&h=500&fit=crop&auto=format",
    description: "Libros, material de oficina y escritura",
    count: 123,
    color: "bg-indigo-500"
  },
  {
    id: 9,
    name: "Deportes Extremos",
    slug: "deportes-extremos",
    image: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=500&fit=crop&auto=format",
    description: "Equipo para aventura y deportes extremos",
    count: 89,
    color: "bg-orange-500"
  }
];

export type Category = {
  id: number;
  name: string;
  slug: string;
  image: string;
  description: string;
  count: number;
  color: string;
};

export async function GET(request: Request) {
  try {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 150));
    
    // Obtener query params para filtros
    const url = new URL(request.url);
    const limit = url.searchParams.get('limit');
    
    let categoriesToShow = [...categories];
    
    // Aplicar límite si se especifica
    if (limit) {
      const limitNum = parseInt(limit);
      if (!isNaN(limitNum) && limitNum > 0) {
        categoriesToShow = categoriesToShow.slice(0, limitNum);
      }
    }
    
    return NextResponse.json({
      success: true,
      data: categoriesToShow,
      total: categories.length,
      message: "Categorías cargadas exitosamente"
    }, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600'
      }
    });
    
  } catch (error) {
    console.error("Error en /api/categories:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al cargar categorías",
        data: []
      },
      { status: 500 }
    );
  }
}