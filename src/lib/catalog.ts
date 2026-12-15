import "server-only";
import { CATEGORIES, MORE_CATEGORIES, PLACEHOLDER_IMAGE, PRODUCTS, type Product } from "@/lib/products";
import {
  fetchProduct,
  fetchProducts,
  isShopifyConfigured,
  searchShopifyProducts,
  type ShopifyProduct,
} from "@/lib/shopify";

/**
 * Product source for every page: Shopify once SHOPIFY_* env vars are set,
 * otherwise the local placeholder catalog.
 *
 * With Shopify, shop categories are collection handles (see CATEGORIES in products.ts).
 */

function fromShopify(p: ShopifyProduct): Product {
  const images = p.images.nodes.map((img) => img.url);
  const image = p.featuredImage?.url ?? images[0] ?? PLACEHOLDER_IMAGE;
  const variants = p.variants.nodes.map((v) => ({
    id: v.id,
    title: v.title,
    price: Number(v.price.amount),
    available: v.availableForSale,
  }));
  return {
    slug: p.handle,
    name: p.title,
    price: Number(p.priceRange.minVariantPrice.amount),
    currency: p.priceRange.minVariantPrice.currencyCode,
    variants,
    available: p.availableForSale && variants.some((v) => v.available),
    image,
    gallery: images.length ? images : [image],
    collections: p.collections.nodes.map((c) => c.handle),
    description: p.description,
  };
}

export async function getProducts(category?: string): Promise<Product[]> {
  if (!isShopifyConfigured) {
    return category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
  }
  return (await fetchProducts(category)).map(fromShopify);
}

export async function searchProducts(query: string): Promise<Product[]> {
  const q = query.trim();
  if (!q) return [];
  if (!isShopifyConfigured) {
    const needle = q.toLowerCase();
    return PRODUCTS.filter((p) => `${p.name} ${p.category ?? ""}`.toLowerCase().includes(needle));
  }
  return (await searchShopifyProducts(q)).map(fromShopify);
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  if (!isShopifyConfigured) return PRODUCTS.find((p) => p.slug === slug);
  const product = await fetchProduct(slug);
  return product ? fromShopify(product) : undefined;
}

/** Up to `limit` other products, from the same menu section first. */
export async function getRelatedProducts(product: Product, category: string | undefined, limit = 4) {
  const others = (list: Product[]) => list.filter((p) => p.slug !== product.slug);
  const sameSection = category ? others(await getProducts(category)) : [];
  if (sameSection.length >= limit) return sameSection.slice(0, limit);
  const rest = others(await getProducts()).filter((p) => !sameSection.some((s) => s.slug === p.slug));
  return [...sameSection, ...rest].slice(0, limit);
}

/**
 * Up to `limit` products with real photos for the home page, taking one from each menu section
 * in turn so the selection shows the range of the menu.
 */
export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const pool = (await getProducts()).filter((p) => p.image !== PLACEHOLDER_IMAGE && p.available);
  const sections = [...CATEGORIES, ...MORE_CATEGORIES].map((c) =>
    pool.filter((p) => (p.collections ?? (p.category ? [p.category] : [])).includes(c.slug)),
  );
  const picked: Product[] = [];
  const has = (p: Product) => picked.some((q) => q.slug === p.slug);
  for (let round = 0; picked.length < limit && sections.some((s) => s.length > round); round++) {
    for (const section of sections) {
      const p = section[round];
      if (p && !has(p) && picked.length < limit) picked.push(p);
    }
  }
  for (const p of pool) if (picked.length < limit && !has(p)) picked.push(p);
  return picked;
}

/**
 * As-you-type suggestions: every word is matched as a prefix ("croiss" finds croissants).
 * Characters with meaning in Shopify's search syntax are stripped.
 */
export async function suggestProducts(query: string, limit = 6): Promise<Product[]> {
  const words = query
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 6);
  if (!words.length) return [];
  if (!isShopifyConfigured) {
    return PRODUCTS.filter((p) => {
      const text = `${p.name} ${p.category ?? ""}`.toLowerCase();
      return words.every((w) => text.includes(w));
    }).slice(0, limit);
  }
  const results = await searchShopifyProducts(words.map((w) => `${w}*`).join(" "));
  return results.map(fromShopify).slice(0, limit);
}
