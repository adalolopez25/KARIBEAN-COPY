import { NextResponse } from "next/server";

const offers = [
  { id: 1, title: "Envíos gratis", subtitle: "En compras mayores a $100", image: "/images/free-shipping.jpg", button: "Comprar ahora" },
  { id: 2, title: "Descuentos Especiales", subtitle: "Hasta 50% en productos seleccionados", image: "/images/offer2.jpg", button: "Ver ofertas" },
];

export async function GET() {
  return NextResponse.json(offers);
}
