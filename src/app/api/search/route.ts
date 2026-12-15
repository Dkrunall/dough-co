import { NextResponse, type NextRequest } from "next/server";
import { suggestProducts } from "@/lib/catalog";
import { productPrice } from "@/lib/products";

export type SearchSuggestion = { slug: string; name: string; price: string; image: string };

/** GET /api/search?q=… → up to 6 product suggestions for the header search dropdown. */
export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") ?? "").slice(0, 80).trim();
  if (q.length < 2) return NextResponse.json({ results: [] });
  try {
    const products = await suggestProducts(q, 6);
    const results: SearchSuggestion[] = products.map((p) => ({
      slug: p.slug,
      name: p.name,
      price: productPrice(p),
      image: p.image,
    }));
    return NextResponse.json(
      { results },
      { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
    );
  } catch {
    return NextResponse.json({ results: [], error: "Search is unavailable right now." }, { status: 502 });
  }
}
