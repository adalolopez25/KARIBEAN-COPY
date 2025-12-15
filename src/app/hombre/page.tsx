"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Filter,
  Grid,
  List,
  Star,
  ChevronDown,
  X,
  User,
  Shirt,
  Footprints,
  Watch,
  Circle,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import ProductCard from "@/src/components/products/features/ProductCard";
import type { Product } from "@/src/types/product";
import type {
  FilterState,
  PriceRange,
  FilterOption,
  SortOption,
} from "@/src/types/filters";

// Filtros específicos para hombre usando FilterOption
const menCategories: FilterOption[] = [
  { label: "Todos", value: "Todos" },
  { label: "Ropa", value: "Ropa" },
  { label: "Calzado", value: "Calzado" },
  { label: "Accesorios", value: "Accesorios" },
  { label: "Formal", value: "Formal" },
  { label: "Casual", value: "Casual" },
  { label: "Deportivo", value: "Deportivo" },
];

const sizes: FilterOption[] = [
  { label: "Todos", value: "" },
  { label: "XS", value: "XS" },
  { label: "S", value: "S" },
  { label: "M", value: "M" },
  { label: "L", value: "L" },
  { label: "XL", value: "XL" },
  { label: "XXL", value: "XXL" },
];

const colors: FilterOption[] = [
  { label: "Todos", value: "" },
  { label: "Negro", value: "Negro" },
  { label: "Azul", value: "Azul" },
  { label: "Blanco", value: "Blanco" },
  { label: "Gris", value: "Gris" },
  { label: "Marrón", value: "Marrón" },
  { label: "Verde", value: "Verde" },
];

const priceRanges: PriceRange[] = [
  { label: "Todos los precios", min: 0, max: Infinity },
  { label: "Menos de $50", min: 0, max: 50 },
  { label: "$50 - $100", min: 50, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "Más de $200", min: 200, max: Infinity },
];

const sortOptions: SortOption[] = [
  {
    label: "Recomendados",
    value: "recommended",
    field: "recommended",
    order: "desc",
  },
  {
    label: "Precio: Menor a Mayor",
    value: "price_asc",
    field: "price",
    order: "asc",
  },
  {
    label: "Precio: Mayor a Menor",
    value: "price_desc",
    field: "price",
    order: "desc",
  },
  { label: "Más Nuevos", value: "newest", field: "id", order: "desc" },
  {
    label: "Más Vendidos",
    value: "popular",
    field: "popularity",
    order: "desc",
  },
  { label: "Mejor Valorados", value: "rating", field: "rating", order: "desc" },
];

// Función para adaptar productos de la API al formato de Product
const adaptProductFromAPI = (apiProduct: any): Product => {
  // Asigna categorías para hombre basadas en las categorías de la API
  const getMenCategory = (category: string) => {
    switch (category) {
      case "Calzado":
        return "Calzado";
      case "Wearables":
      case "Audífonos":
        return "Accesorios";
      case "TV & Home":
      case "Hogar":
        return "Hogar";
      case "Smartphones":
      case "Laptops":
      case "Tablets":
      case "Fotografía":
        return "Tecnología";
      case "Gaming":
      case "Consolas":
        return "Entretenimiento";
      default:
        return "Otros";
    }
  };

  const adaptedCategory = getMenCategory(apiProduct.category);

  // Genera datos aleatorios para campos faltantes
  const tags = ["Hombre"];
  if (adaptedCategory === "Calzado") tags.push("Deportivo");
  if (Math.random() > 0.5)
    tags.push(apiProduct.badge === "Oferta" ? "Oferta" : "Destacado");

  return {
    id: apiProduct.id,
    name: apiProduct.name,
    description: `Producto de alta calidad para hombre - ${apiProduct.name}`,
    price: apiProduct.price,
    originalPrice: apiProduct.originalPrice || undefined,
    image: apiProduct.image,
    category: adaptedCategory,
    tags: tags,
    rating: parseFloat((Math.random() * 2 + 3).toFixed(1)), // 3.0 - 5.0
    // reviews: Math.floor(Math.random() * 500) + 50,
    stock: Math.floor(Math.random() * 100) + 10,
    badge: apiProduct.badge || undefined,
    colors: ["Negro", "Azul", "Gris", "Blanco"].slice(
      0,
      Math.floor(Math.random() * 3) + 1
    ),
    sizes: ["S", "M", "L", "XL"].slice(0, Math.floor(Math.random() * 3) + 2),
  };
};

// Define una interfaz específica para los filtros
interface MenFilters extends FilterState {
  subCategory: string;
  size: string;
  color: string;
  priceRange: string;
  minPrice: string;
  maxPrice: string;
  sortBy: string;
  rating: number;
  inStock: boolean;
}

export default function MenCategoryPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);

  // Estado de filtros
  const [filters, setFilters] = useState<MenFilters>({
    subCategory: "Todos",
    size: "",
    color: "",
    priceRange: "Todos los precios",
    minPrice: "",
    maxPrice: "",
    sortBy: "recommended",
    rating: 0,
    inStock: false,
  });

  // Inicializar AOS
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  // Cargar productos desde la API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setInitialLoading(true);
        const response = await fetch("/api/products");
        const data = await response.json();

        // Adaptar productos de la API al formato esperado
        const adaptedProducts = data.map(adaptProductFromAPI);
        setProducts(adaptedProducts);
        setFilteredProducts(adaptedProducts);
      } catch (error) {
        console.error("Error cargando productos:", error);
      } finally {
        setInitialLoading(false);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Aplicar filtros
  const applyFilters = useCallback(() => {
    setLoading(true);

    let result = [...products];

    // Filtrar por subcategoría
    if (filters.subCategory !== "Todos") {
      result = result.filter(
        (p) =>
          p.tags?.includes(filters.subCategory) ||
          p.category === filters.subCategory
      );
    }

    // Filtrar por tamaño
    if (filters.size && filters.size !== "") {
      result = result.filter((p) => p.sizes?.includes(filters.size));
    }

    // Filtrar por color
    if (filters.color && filters.color !== "") {
      result = result.filter((p) => p.colors?.includes(filters.color));
    }

    // Filtrar por precio mínimo
    if (filters.minPrice) {
      const min = parseFloat(filters.minPrice);
      if (!isNaN(min)) {
        result = result.filter((p) => p.price >= min);
      }
    }

    // Filtrar por precio máximo
    if (filters.maxPrice) {
      const max = parseFloat(filters.maxPrice);
      if (!isNaN(max)) {
        result = result.filter((p) => p.price <= max);
      }
    }

    // Filtrar por rating
    if (filters.rating > 0) {
      result = result.filter((p) => (p.rating || 0) >= filters.rating);
    }

    // Filtrar por stock
    if (filters.inStock) {
      result = result.filter((p) => (p.stock || 0) > 0);
    }

    // Aplicar rango de precio seleccionado
    if (filters.priceRange !== "Todos los precios") {
      const selectedRange = priceRanges.find(
        (r) => r.label === filters.priceRange
      );
      if (selectedRange) {
        result = result.filter(
          (p) => p.price >= selectedRange.min && p.price <= selectedRange.max
        );
      }
    }

    // Ordenar productos
    switch (filters.sortBy) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result.sort((a, b) => b.id - a.id);
        break;
      case "rating":
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case "popular":
        result.sort((a, b) => {
          const reviewsA = Array.isArray(a.reviews) ? a.reviews.length : 0;
          const reviewsB = Array.isArray(b.reviews) ? b.reviews.length : 0;

          const scoreA =
            (a.rating || 0) * 10 + (a.badge ? 5 : 0) + reviewsA / 100;
          const scoreB =
            (b.rating || 0) * 10 + (b.badge ? 5 : 0) + reviewsB / 100;
          return scoreB - scoreA;
        });
        break;
      default:
        // Orden por defecto: productos más nuevos primero
        result.sort((a, b) => b.id - a.id);
    }

    setTimeout(() => {
      setFilteredProducts(result);
      setLoading(false);
    }, 300);
  }, [filters, products]);

  // Aplicar filtros cuando cambian
  useEffect(() => {
    if (!initialLoading) {
      applyFilters();
    }
  }, [filters, initialLoading, applyFilters]);

  // Manejar cambios en filtros
  const handleFilterChange = <K extends keyof MenFilters>(
    key: K,
    value: MenFilters[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Función específica para rating
  const handleRatingChange = (value: string | number) => {
    const ratingValue = typeof value === "string" ? parseInt(value, 10) : value;
    setFilters((prev) => ({ ...prev, rating: ratingValue as number }));
  };

  const resetFilters = () => {
    setFilters({
      subCategory: "Todos",
      size: "",
      color: "",
      priceRange: "Todos los precios",
      minPrice: "",
      maxPrice: "",
      sortBy: "recommended",
      rating: 0,
      inStock: false,
    });
  };

  // Contador de filtros activos
  const activeFiltersCount =
    (filters.subCategory !== "Todos" ? 1 : 0) +
    (filters.size ? 1 : 0) +
    (filters.color ? 1 : 0) +
    (filters.priceRange !== "Todos los precios" ? 1 : 0) +
    (filters.minPrice ? 1 : 0) +
    (filters.maxPrice ? 1 : 0) +
    (filters.rating > 0 ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.sortBy !== "recommended" ? 1 : 0);

  // Contar productos por categoría
  const countProductsByCategory = (categoryValue: string) => {
    if (categoryValue === "Todos") return products.length;

    return products.filter(
      (p) => p.tags?.includes(categoryValue) || p.category === categoryValue
    ).length;
  };

  if (initialLoading) {
    return (
      <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
        <section className="relative bg-linear-to-r from-gray-900 to-gray-700 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-white">
              <div className="animate-pulse bg-white/10 rounded-full w-20 h-20 mx-auto mb-6"></div>
              <div className="animate-pulse bg-white/20 h-12 w-64 mx-auto mb-6 rounded"></div>
              <div className="animate-pulse bg-white/20 h-6 w-96 mx-auto mb-8 rounded"></div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="animate-pulse bg-white rounded-2xl shadow-lg p-6 h-96"></div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-linear-to-b from-gray-50 to-white">
      {/* Hero específico para Hombre */}
      <section className="relative bg-linear-to-r from-gray-900 to-gray-700 py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center text-white" data-aos="fade-up">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full backdrop-blur-sm mb-6">
              <User className="w-10 h-10" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Moda Hombre</h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              Estilo, comodidad y calidad en ropa y accesorios para hombre
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                Ropa Casual
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                Calzado
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                Accesorios
              </span>
              <span className="px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full">
                Formal
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Barra de herramientas */}
        <div
          className="bg-white rounded-2xl shadow-lg p-4 mb-6"
          data-aos="fade-up"
        >
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700 transition-colors"
              >
                <Filter className="w-4 h-4" />
                Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
              </button>

              <div className="text-sm text-gray-600">
                Mostrando{" "}
                <span className="font-semibold text-gray-900">
                  {filteredProducts.length}
                </span>{" "}
                de{" "}
                <span className="font-semibold text-gray-900">
                  {products.length}
                </span>{" "}
                productos
              </div>
            </div>

            <div className="flex items-center gap-4">
              {/* Modo de vista */}
              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "grid"
                      ? "bg-white shadow-sm"
                      : "hover:bg-gray-200"
                  }`}
                  aria-label="Vista de cuadrícula"
                >
                  <Grid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded transition-colors ${
                    viewMode === "list"
                      ? "bg-white shadow-sm"
                      : "hover:bg-gray-200"
                  }`}
                  aria-label="Vista de lista"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>

              {/* Ordenar */}
              <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange("sortBy", e.target.value)}
                  className="appearance-none bg-gray-100 border-none rounded-lg pl-4 pr-10 py-2 text-gray-700 focus:ring-2 focus:ring-blue-500 focus:outline-none cursor-pointer"
                  aria-label="Ordenar por"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Filtros activos */}
          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {filters.subCategory !== "Todos" && (
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {filters.subCategory}
                  <button
                    onClick={() => handleFilterChange("subCategory", "Todos")}
                    className="hover:text-blue-800"
                    aria-label={`Remover filtro ${filters.subCategory}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.size && (
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                  Talla: {filters.size}
                  <button
                    onClick={() => handleFilterChange("size", "")}
                    className="hover:text-green-800"
                    aria-label={`Remover filtro talla ${filters.size}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.color && (
                <span className="inline-flex items-center gap-1 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">
                  Color: {filters.color}
                  <button
                    onClick={() => handleFilterChange("color", "")}
                    className="hover:text-purple-800"
                    aria-label={`Remover filtro color ${filters.color}`}
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.rating > 0 && (
                <span className="inline-flex items-center gap-1 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                  {filters.rating}+ estrellas
                  <button
                    onClick={() => handleFilterChange("rating", 0)}
                    className="hover:text-yellow-800"
                    aria-label="Remover filtro de rating"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {filters.inStock && (
                <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                  En stock
                  <button
                    onClick={() => handleFilterChange("inStock", false)}
                    className="hover:text-emerald-800"
                    aria-label="Remover filtro en stock"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              <button
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-gray-800 ml-2"
              >
                Limpiar todos
              </button>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar de Filtros */}
          <aside
            className={`lg:w-1/4 ${showFilters ? "block" : "hidden lg:block"}`}
          >
            <div
              className="bg-white rounded-2xl shadow-lg p-6 sticky top-6"
              data-aos="fade-right"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <Filter className="w-5 h-5" />
                  Filtros
                </h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={resetFilters}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                  >
                    Limpiar todos
                  </button>
                )}
              </div>

              {/* Categorías */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Categorías</h3>
                <div className="space-y-2">
                  {menCategories.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() =>
                        handleFilterChange("subCategory", cat.value as string)
                      }
                      className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${
                        filters.subCategory === cat.value
                          ? "bg-blue-50 text-blue-700"
                          : "hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span className="ml-auto text-sm text-gray-500">
                        ({countProductsByCategory(cat.value as string)})
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Tallas */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Tallas</h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size.value}
                      onClick={() =>
                        handleFilterChange("size", size.value as string)
                      }
                      className={`px-3 py-2 rounded-lg transition-colors ${
                        filters.size === size.value
                          ? "bg-gray-900 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colores */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">Colores</h3>
                <div className="flex flex-wrap gap-2">
                  {colors.map((color) => {
                    const colorClasses =
                      {
                        Negro: "bg-gray-900",
                        Azul: "bg-blue-600",
                        Blanco: "bg-white border border-gray-300",
                        Gris: "bg-gray-500",
                        Marrón: "bg-amber-800",
                        Verde: "bg-green-600",
                        "": "bg-gray-200",
                      }[color.value as string] || "bg-gray-200";

                    return (
                      <button
                        key={color.value}
                        onClick={() =>
                          handleFilterChange("color", color.value as string)
                        }
                        className={`w-10 h-10 rounded-full ${colorClasses} flex items-center justify-center transition-transform ${
                          filters.color === color.value
                            ? "ring-2 ring-offset-2 ring-gray-900 scale-110"
                            : ""
                        }`}
                        aria-label={color.label}
                        title={color.label}
                      >
                        {filters.color === color.value &&
                          color.value !== "" && (
                            <svg
                              className="w-5 h-5 text-white"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Precio */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Rango de Precio
                </h3>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <label
                      key={range.label}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="priceRange"
                        checked={filters.priceRange === range.label}
                        onChange={() =>
                          handleFilterChange("priceRange", range.label)
                        }
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <span
                        className={`text-gray-700 group-hover:text-gray-900 ${
                          filters.priceRange === range.label
                            ? "font-medium"
                            : ""
                        }`}
                      >
                        {range.label}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-4">
                  <input
                    type="number"
                    placeholder="Mín"
                    value={filters.minPrice}
                    onChange={(e) =>
                      handleFilterChange("minPrice", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                  <input
                    type="number"
                    placeholder="Máx"
                    value={filters.maxPrice}
                    onChange={(e) =>
                      handleFilterChange("maxPrice", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Calificación
                </h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label
                      key={rating}
                      className="flex items-center gap-3 cursor-pointer group"
                    >
                      <input
                        type="radio"
                        name="rating"
                        checked={filters.rating === rating}
                        onChange={() => handleRatingChange(rating)}
                        className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                      />
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={`${
                              i < rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2">y más</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Disponibilidad */}
              <div className="mb-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) =>
                      handleFilterChange("inStock", e.target.checked)
                    }
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700">Mostrar solo en stock</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Contenido Principal */}
          <div className="lg:w-3/4">
            {loading ? (
              // Skeleton loader durante el filtrado
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="animate-pulse">
                    <div className="bg-gray-200 rounded-2xl h-80 mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div
                className="text-center py-20 bg-white rounded-2xl shadow-sm"
                data-aos="fade-up"
              >
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  No se encontraron productos
                </h3>
                <p className="text-gray-500 mb-6">
                  Intenta con otros filtros o categorías
                </p>
                <button
                  onClick={resetFilters}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Limpiar todos los filtros
                </button>
              </div>
            ) : (
              // Grid de productos
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    : "space-y-6"
                }
              >
                {filteredProducts.map((product, index) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    data-aos="fade-up"
                    data-aos-delay={(index % 3) * 100}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
