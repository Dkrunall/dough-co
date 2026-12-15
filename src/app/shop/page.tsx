import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import ProductCard from "@/components/shop/ProductCard";
import ScrollActiveTab from "@/components/shop/ScrollActiveTab";
import { getProducts } from "@/lib/catalog";
import { CATEGORIES, MORE_CATEGORIES } from "@/lib/products";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cookies & Bakes",
  description:
    "Shop the Dough & Co. menu: viennoiserie, cruffins, croffles, cookies, tea cakes, tarts and pastries, delivered across Dubai.",
};

const inactive = "text-foreground/55 hover:text-foreground";
const tabClass = "shrink-0 whitespace-nowrap pb-3 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const products = await getProducts(category);
  const moreActive = MORE_CATEGORIES.find((c) => c.slug === category);

  return (
    <div className="bg-surface">
      <div className="page-container py-14 md:py-20">
        <h1 className="animate-rise text-[clamp(44px,5.5vw,76px)] leading-none">Cookies &amp; Bakes</h1>

        <ScrollActiveTab
          label="Menu categories"
          className="-mx-5 mt-10 flex items-start gap-x-8 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:mt-12 md:flex-wrap md:gap-x-16 md:gap-y-4 md:overflow-visible md:px-0"
        >
          <Link
            href="/shop"
            aria-current={!category ? "page" : undefined}
            className={cn(tabClass, !category ? "border-b border-foreground" : inactive)}
          >
            All
          </Link>
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              aria-current={category === c.slug ? "page" : undefined}
              className={cn(tabClass, category === c.slug ? "border-b border-foreground" : inactive)}
            >
              {c.label}
            </Link>
          ))}
          {/* Phones: the row scrolls sideways, so the extra sections sit in it directly
              (a dropdown would be clipped by the scrolling row). */}
          {MORE_CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/shop?category=${c.slug}`}
              aria-current={category === c.slug ? "page" : undefined}
              className={cn(tabClass, "md:hidden", category === c.slug ? "border-b border-foreground" : inactive)}
            >
              {c.label}
            </Link>
          ))}
          <details className="relative hidden shrink-0 md:block">
            <summary
              className={cn(
                tabClass,
                "flex cursor-pointer items-center gap-2",
                moreActive ? "border-b border-foreground" : inactive,
              )}
            >
              {moreActive?.label ?? "More"}
              <ChevronDown className="size-3" strokeWidth={1.5} />
            </summary>
            <div className="absolute left-0 z-10 mt-1 min-w-44 border border-line bg-surface py-2 shadow-sm">
              {MORE_CATEGORIES.map((c) => (
                <Link
                  key={c.slug}
                  href={`/shop?category=${c.slug}`}
                  className="block px-4 py-2 text-[11px] uppercase tracking-[0.18em] hover:text-accent"
                >
                  {c.label}
                </Link>
              ))}
            </div>
          </details>
        </ScrollActiveTab>

        {products.length > 0 ? (
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {products.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        ) : (
          <p className="mt-20 text-center font-serif text-2xl text-muted">
            Fresh batches coming soon.
          </p>
        )}
      </div>
    </div>
  );
}
