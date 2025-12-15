// app/api/products/route.ts
import { NextResponse } from "next/server";

const products = [
  {
    id: 1, name: "Smartphone Galaxy S24 Ultra", price: 1299, originalPrice: 1499,
    image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&h=300&fit=crop", badge: "Nuevo", category: "Smartphones"
  },
  {
    id: 2, name: "MacBook Pro 16\" M3 Pro", price: 2499, originalPrice: 2799,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop", badge: "Oferta", category: "Laptops"
  },
  {
    id: 3, name: "Sony PlayStation 5", price: 499, originalPrice: 549,
    image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=400&h=300&fit=crop", badge: "Más Vendido", category: "Gaming"
  },
  {
    id: 4, name: "Nike Air Max 270", price: 149, originalPrice: 180,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop", badge: "Oferta", category: "Calzado"
  },
  {
    id: 5, name: "Apple Watch Series 9", price: 399, originalPrice: 429,
    image: "https://images.unsplash.com/photo-1434493650001-5d43a6fea0a5?w=400&h=300&fit=crop", badge: "Nuevo", category: "Wearables"
  },
  {
    id: 6, name: "Samsung QLED 4K 65\"", price: 899, originalPrice: 1199,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=300&fit=crop", badge: "Super Oferta", category: "TV & Home"
  },
  {
    id: 7, name: "Dyson V15 Detect", price: 699, originalPrice: 799,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop", badge: "Tecnología", category: "Hogar"
  },
  {
    id: 8, name: "Bose QuietComfort 45", price: 329, originalPrice: 379,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop", badge: "Audio Premium", category: "Audífonos"
  },
  {
    id: 9, name: "Canon EOS R5", price: 3899, originalPrice: 4299,
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop", badge: "Profesional", category: "Fotografía"
  },
  {
    id: 10, name: "iPad Pro 12.9\" M2", price: 1099, originalPrice: 1299,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop", badge: "Nuevo", category: "Tablets"
  },
  {
    id: 11, name: "Xbox Series X", price: 479, originalPrice: 499,
    image: "https://images.unsplash.com/photo-1605901309584-818e25960a8f?w=400&h=300&fit=crop", badge: "Gaming", category: "Consolas"
  },
  {
    id: 12, name: "Nintendo Switch OLED", price: 349, originalPrice: 379,
    image: "https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=300&fit=crop", badge: "Familia", category: "Gaming"
  }
];

export async function GET() {
  await new Promise(resolve => setTimeout(resolve, 100));
  // Mezclar productos para variedad
  const shuffled = [...products].sort(() => Math.random() - 0.5);
  return NextResponse.json(shuffled);
}