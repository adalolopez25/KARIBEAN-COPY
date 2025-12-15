"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag, Heart, Eye } from "lucide-react";
import type { Product } from "@/src/types/product";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  viewMode: "grid" | "list";
  className?: string;
}

export default function ProductCard({ product, viewMode, className = "" }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isQuickView, setIsQuickView] = useState(false);

  const discount = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsFavorite(!isFavorite);
    // Aquí iría la lógica para agregar/remover de favoritos
    console.log(`${isFavorite ? 'Removiendo de' : 'Agregando a'} favoritos:`, product.name);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsQuickView(true);
    // Aquí iría la lógica para mostrar vista rápida
    console.log('Vista rápida de:', product.name);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Aquí iría la lógica para agregar al carrito
    console.log('Agregando al carrito:', product.name);
  };

  if (viewMode === "list") {
    return (
      <div className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-gray-100 overflow-hidden ${className}`}>
        <div className="flex flex-col md:flex-row">
          {/* Imagen */}
          <div className="md:w-1/3 relative h-64 md:h-auto">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-700"
              quality={85}
              priority={product.id <= 4}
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
            
            {/* Quick actions */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
              <button 
                onClick={handleFavorite}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors hover:scale-110 active:scale-95"
                aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
              >
                <Heart className={`w-4 h-4 transition-colors ${isFavorite ? "text-red-500 fill-red-500" : "text-gray-600 hover:text-red-500"}`} />
              </button>
              <button 
                onClick={handleQuickView}
                className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors hover:scale-110 active:scale-95"
                aria-label="Vista rápida"
              >
                <Eye className="w-4 h-4 text-gray-600 hover:text-blue-600 transition-colors" />
              </button>
            </div>

            {/* Discount badge */}
            {discount > 0 && (
              <div className="absolute top-4 right-4 z-20">
                <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold text-white bg-linear-to-r from-red-500 to-orange-500 shadow-lg">
                  -{discount}%
                </span>
              </div>
            )}
          </div>

          {/* Contenido */}
          <div className="md:w-2/3 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-3">
                <Link href={`/productos/${product.id}`} className="hover:no-underline">
                  <h3 className="text-xl font-semibold text-gray-900 hover:text-blue-600 transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                </Link>
                <span className="text-sm font-medium px-3 py-1 bg-gray-100 text-gray-700 rounded-full whitespace-nowrap">
                  {product.category}
                </span>
              </div>

              <p className="text-gray-600 mb-4 line-clamp-2 min-h-[3rem]">
                {product.description || `Descripción del producto ${product.name}. Calidad premium garantizada.`}
              </p>

              {/* Rating y detalles */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={`${i < Math.floor(product.rating || 0) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-medium text-gray-700">
                    {product.rating?.toFixed(1) || "5.0"}
                  </span>
                </div>
                
                {/* Número de reseñas */}
                {(product.reviewCount || (Array.isArray(product.reviews) && product.reviews.length > 0)) && (
                  <span className="text-sm text-gray-500">
                    ({product.reviewCount?.toLocaleString('es-ES') || 
                      (Array.isArray(product.reviews) ? product.reviews.length : 0)} reseñas)
                  </span>
                )}
                
                {/* Stock */}
                {typeof product.stock === 'number' && (
                  <span className="text-sm">
                    Stock: <span className={`font-medium ${product.stock > 10 ? 'text-green-600' : product.stock > 0 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {product.stock} unidades
                    </span>
                  </span>
                )}
                
                {/* Tags */}
                {product.tags && product.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1">
                    {product.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs px-2 py-1 bg-blue-50 text-blue-700 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Precio y botón */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-100">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-gray-900">
                    ${product.price.toLocaleString('es-ES')}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                      <span className="text-gray-400 line-through text-sm">
                        ${product.originalPrice.toLocaleString('es-ES')}
                      </span>
                    </div>
                  )}
                </div>
                
                {/* Métodos de pago */}
                <div className="mt-2">
                  <span className="text-xs text-gray-500">
                    Hasta 12 cuotas sin interés
                  </span>
                </div>
              </div>

              <button 
                onClick={handleAddToCart}
                className="px-6 py-3 bg-linear-to-r from-gray-900 to-black text-white rounded-xl font-medium hover:from-black hover:to-gray-900 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg active:scale-95 whitespace-nowrap"
              >
                <ShoppingBag size={18} />
                Agregar al carrito
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Vista Grid (predeterminada)
  return (
    <div className={`group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 ${className}`}>
      <Link href={`/productos/${product.id}`} className="block hover:no-underline">
        {/* Contenedor de imagen */}
        <div className="relative h-56 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
            quality={85}
            priority={product.id <= 4}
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
          
          {/* Discount badge */}
          {discount > 0 && (
            <div className="absolute top-4 right-4 z-20">
              <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold text-white bg-linear-to-r from-red-500 to-orange-500 shadow-lg">
                -{discount}%
              </span>
            </div>
          )}
          
          {/* Quick actions */}
          <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <button 
              onClick={handleFavorite}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors hover:scale-110 active:scale-95"
              aria-label={isFavorite ? "Quitar de favoritos" : "Agregar a favoritos"}
            >
              <Heart className={`w-4 h-4 transition-colors ${isFavorite ? "text-red-500 fill-red-500" : "text-gray-600 hover:text-red-500"}`} />
            </button>
            <button 
              onClick={handleQuickView}
              className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors hover:scale-110 active:scale-95"
              aria-label="Vista rápida"
            >
              <Eye className="w-4 h-4 text-gray-600 hover:text-blue-600 transition-colors" />
            </button>
          </div>
          
          {/* Stock indicator */}
          {typeof product.stock === 'number' && (
            <div className="absolute bottom-4 left-4 z-20">
              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${
                product.stock > 10 
                  ? 'bg-green-100 text-green-700' 
                  : product.stock > 0
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}>
                {product.stock > 10 ? 'En stock' : product.stock > 0 ? 'Últimas unidades' : 'Agotado'}
              </span>
            </div>
          )}
        </div>

        {/* Contenido del producto */}
        <div className="p-5">
          {/* Categoría y rating */}
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium px-3 py-1 bg-gray-100 text-gray-700 rounded-full whitespace-nowrap">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star size={14} className="text-yellow-400 fill-yellow-400" />
              <span className="text-sm font-medium text-gray-700">
                {product.rating?.toFixed(1) || "5.0"}
              </span>
              {/* Número de reseñas (opcional) */}
              {(product.reviewCount || (Array.isArray(product.reviews) && product.reviews.length > 0)) && (
                <span className="text-xs text-gray-500 ml-1">
                  ({product.reviewCount! > 1000 ? 
                    `${(product.reviewCount!/1000).toFixed(1)}k` : 
                    product.reviewCount || 
                    (Array.isArray(product.reviews) ? product.reviews.length : 0)
                  })
                </span>
              )}
            </div>
          </div>

          {/* Nombre */}
          <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors min-h-[3.5rem]">
            {product.name}
          </h3>

          {/* Precio */}
          <div className="mb-4">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-gray-900">
                ${product.price.toLocaleString('es-ES')}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="text-gray-400 line-through text-sm">
                    ${product.originalPrice.toLocaleString('es-ES')}
                  </span>
                </>
              )}
            </div>
            
            {/* Métodos de pago */}
            <div className="mt-1">
              <span className="text-xs text-gray-500">
                Envío gratis
              </span>
            </div>
          </div>

          {/* Botón agregar al carrito */}
          <button 
            onClick={handleAddToCart}
            className="w-full bg-linear-to-r from-gray-900 to-black text-white py-3 rounded-xl font-medium hover:from-black hover:to-gray-900 transition-all duration-300 flex items-center justify-center gap-2 group/btn shadow-md hover:shadow-lg active:scale-95"
          >
            <ShoppingBag size={18} className="group-hover/btn:scale-110 transition-transform" />
            <span>Agregar al carrito</span>
          </button>

          {/* Tags (opcional, para espacio adicional) */}
          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-3">
              {product.tags.slice(0, 2).map(tag => (
                <span key={tag} className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}