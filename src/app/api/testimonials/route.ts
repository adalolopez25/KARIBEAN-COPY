import { NextResponse } from "next/server";

// Datos de testimonios
const testimonials = [
  {
    id: 1,
    name: "Carlos Martínez",
    role: "Cliente Premium",
    content: "Excelente atención y productos de alta calidad. Los envíos siempre llegan a tiempo y el servicio postventa es excepcional.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
    date: "2024-01-15"
  },
  {
    id: 2,
    name: "Ana López",
    role: "Compradora frecuente",
    content: "La mejor tienda online que he usado. Los precios son insuperables y la variedad de productos es impresionante.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
    date: "2024-02-03"
  },
  {
    id: 3,
    name: "Roberto García",
    role: "Emprendedor",
    content: "Perfecto para equipar mi oficina. Productos confiables, garantizados y el soporte técnico resuelve cualquier duda rápidamente.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
    date: "2024-01-28"
  },
  {
    id: 4,
    name: "María Fernández",
    role: "Influencer Tech",
    content: "Siempre encuentro lo último en tecnología aquí. La calidad de los productos y el servicio al cliente son insuperables. ¡Recomendado 100%!",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
    date: "2024-02-10"
  },
  {
    id: 5,
    name: "Javier Ruiz",
    role: "Gamer profesional",
    content: "Los mejores precios en consolas y accesorios gaming. He comprado todo mi setup aquí y todo funciona perfectamente. Servicio impecable.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005-128?w=200&h=200&fit=crop&crop=face",
    date: "2024-01-20"
  },
  {
    id: 6,
    name: "Laura Díaz",
    role: "Diseñadora gráfica",
    content: "El MacBook que compré funciona perfectamente para mi trabajo. El proceso de compra fue sencillo y el soporte postventa es excelente.",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
    date: "2024-02-05"
  },
  {
    id: 7,
    name: "Diego Sánchez",
    role: "Desarrollador",
    content: "Componentes de PC de alta calidad a precios competitivos. El armado de mi computadora fue un éxito gracias a los productos de aquí.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop&crop=face",
    date: "2024-02-12"
  },
  {
    id: 8,
    name: "Sofía Castro",
    role: "Estudiante universitaria",
    content: "Perfecto para estudiantes. Encontré una tablet a un precio increíble que me ayuda mucho en mis estudios. ¡Muy recomendado!",
    rating: 4,
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&crop=face",
    date: "2024-01-25"
  }
];

// Tipos
export type Testimonial = {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  date: string;
};

export async function GET(request: Request) {
  try {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Mezclar testimonios para variedad
    const shuffledTestimonials = [...testimonials].sort(() => Math.random() - 0.5);
    
    // Obtener solo 6 testimonios para mostrar
    const testimonialsToShow = shuffledTestimonials.slice(0, 6);
    
    return NextResponse.json({
      success: true,
      data: testimonialsToShow,
      total: testimonials.length,
      message: "Testimonios cargados exitosamente"
    }, {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, s-maxage=3600'
      }
    });
    
  } catch (error) {
    console.error("Error en /api/testimonials:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Error al cargar testimonios",
        data: []
      },
      { status: 500 }
    );
  }
}

// POST para agregar nuevos testimonios (opcional)
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validar datos
    if (!body.name || !body.content || !body.rating) {
      return NextResponse.json(
        { success: false, error: "Datos incompletos" },
        { status: 400 }
      );
    }
    
    const newTestimonial = {
      id: testimonials.length + 1,
      name: body.name,
      role: body.role || "Cliente",
      content: body.content,
      rating: Math.min(5, Math.max(1, body.rating)), // Asegurar entre 1-5
      avatar: body.avatar || `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop`,
      date: new Date().toISOString().split('T')[0]
    };
    
    // Simular adición a la "base de datos"
    testimonials.unshift(newTestimonial);
    
    return NextResponse.json(
      {
        success: true,
        message: "Testimonio agregado exitosamente",
        data: newTestimonial
      },
      { status: 201 }
    );
    
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error al procesar la solicitud" },
      { status: 500 }
    );
  }
}