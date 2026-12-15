import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BadgeCheck, ChevronRight, CookingPot, Gift, Plus, ShoppingBag, Star, Truck } from "lucide-react";
import Marquee from "@/components/decor/Marquee";
import Monogram from "@/components/decor/Monogram";
import Ornament from "@/components/decor/Ornament";
import ProductCard from "@/components/shop/ProductCard";
import { ArrowLink } from "@/components/ui/Links";
import AddToCart from "@/components/shop/AddToCart";
import ProductGallery from "@/components/shop/ProductGallery";
import { getProduct, getProducts, getRelatedProducts } from "@/lib/catalog";
import { delay } from "@/lib/motion";
import { categoryOf, PLACEHOLDER_IMAGE, productPrice } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getProducts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  const text = product.description?.replace(/\s+/g, " ").trim();
  const description =
    text && text.length > 0
      ? text.length > 155
        ? `${text.slice(0, 152).trimEnd()}…`
        : text
      : `Order ${product.name} from Dough & Co. — ${productPrice(product).replace(/^From/, "from")}, delivered across Dubai.`;
  const image = product.image !== PLACEHOLDER_IMAGE ? product.image : undefined;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/shop/${product.slug}` },
    openGraph: {
      title: `${product.name} | Dough & Co.`,
      description,
      ...(image ? { images: [{ url: image, alt: product.name }] } : {}),
    },
  };
}

const FEATURES = [
  { icon: CookingPot, label: "Freshly Baked" },
  { icon: BadgeCheck, label: "Premium Ingredients" },
  { icon: Truck, label: "Delivered Across Dubai" },
];

const STEPS = [
  { icon: ShoppingBag, title: "Choose Your Bakes", body: "Pick your favourites, sizes and quantities, then add them to your cart." },
  { icon: Gift, title: "Check Out", body: "Enter your delivery details. Options, times and fees are shown before you pay." },
  { icon: Truck, title: "Enjoy at Home", body: "Your order is boxed with care and delivered to your door across Dubai." },
];

/** General notes shown under every product. Product-specific copy comes from Shopify's description. */
const DETAILS = [
  {
    title: "Allergen Information",
    body: "Our bakes are made in a kitchen that handles wheat, milk, eggs and nuts. If you have an allergy, please get in touch before ordering.",
  },
  {
    title: "Delivery Information",
    body: "We deliver across Dubai. Delivery options, times and fees are shown at checkout before you pay.",
  },
  {
    title: "Storage & Freshness",
    body: "Best enjoyed on the day of delivery. Keep in a cool, dry place, and refrigerate anything with cream or fresh fruit.",
  },
];

export default async function ProductPage({ params }: Props) {
  const product = await getProduct((await params).slug);
  if (!product) notFound();
  const section = categoryOf(product);
  const related = await getRelatedProducts(product, section?.slug);

  return (
    <div className="bg-surface">
      <div className="page-container pb-20 pt-6 md:pb-28">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-foreground/70 md:mb-8">
          <Link href="/" className="hover:text-accent">Home</Link>
          <ChevronRight className="size-3" />
          <Link href="/shop" className="hover:text-accent">Cookies &amp; Bakes</Link>
          {section && (
            <>
              <ChevronRight className="size-3" />
              <Link href={`/shop?category=${section.slug}`} className="hover:text-accent">{section.label}</Link>
            </>
          )}
          <ChevronRight className="size-3" />
          <span aria-current="page">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
          {/* Left column: gallery + pairing */}
          <div className="contents md:block md:space-y-6">
            <ProductGallery images={product.gallery} alt={product.name} />

            <Link href="/shop" className="group order-last flex items-stretch bg-sand md:order-none">
              <div className="relative w-[38%] shrink-0 overflow-hidden">
                <Image
                  src="/assets/mock/pd-pair.jpg"
                  alt="Cookie with a cup of coffee"
                  fill
                  sizes="240px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex min-h-48 flex-col justify-center gap-3 px-8 py-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-foreground/60">Pairs Perfectly With</p>
                <p className="font-serif text-xl leading-snug text-foreground/80 md:text-2xl">
                  Iced Coffee or
                  <br />
                  Hot Chocolate
                </p>
                <span className="mt-2 flex size-9 items-center justify-center rounded-full border border-foreground/40 transition-colors group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-background">
                  <ArrowRight className="size-3.5" strokeWidth={1.4} />
                </span>
              </div>
            </Link>
          </div>

          {/* Right column: details */}
          <div style={delay(120)} className="animate-rise relative max-w-xl md:pt-2">
            <Monogram className="right-0 top-0 w-36 md:w-56" />
            {section && (
              <Link
                href={`/shop?category=${section.slug}`}
                className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent transition-colors hover:text-foreground"
              >
                {section.label}
              </Link>
            )}
            <h1 className="mt-4 max-w-[16ch] text-[clamp(40px,4.4vw,64px)] leading-[1.05]">{product.name}</h1>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <p className="text-xl tracking-[0.08em]">{productPrice(product)}</p>
              {product.available && (
                <span className="inline-flex items-center gap-2 border border-line bg-background px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.2em] text-foreground/75">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Available to Order
                </span>
              )}
            </div>

            {product.rating !== undefined && (
              <div className="mt-4 flex items-center gap-3">
                <div className="flex gap-0.5 text-star">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="size-3.5" fill={i < product.rating! ? "currentColor" : "none"} strokeWidth={1.2} />
                  ))}
                </div>
                <span className="text-xs text-foreground/60">({product.reviews} reviews)</span>
              </div>
            )}

            <Ornament className="my-8" />

            {product.description && (
              <p className="text-[15px] leading-relaxed text-foreground/80 md:text-base">{product.description}</p>
            )}

            <div className="mt-8">
              <AddToCart variants={product.variants} currency={product.currency} available={product.available} />
            </div>

            <Link
              href="/gifts"
              className="group mt-5 flex items-center justify-between gap-4 border border-dashed border-foreground/25 px-5 py-4 text-sm text-foreground/80 transition-colors hover:border-foreground/60"
            >
              <span className="flex items-center gap-3">
                <Gift className="size-4 shrink-0 text-accent" strokeWidth={1.4} />
                Ordering for someone special? See our gift boxes.
              </span>
              <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
            </Link>

            <ul className="mt-8 grid grid-cols-3 divide-x divide-line bg-sand/70 py-6 text-center">
              {FEATURES.map(({ icon: Icon, label }) => (
                <li key={label} className="flex flex-col items-center gap-3 px-2">
                  <Icon className="size-6 text-foreground/85" strokeWidth={1.1} />
                  <span className="max-w-[9rem] text-[11px] uppercase leading-snug tracking-[0.12em] text-foreground/75">
                    {label}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-line">
              {DETAILS.map((d) => (
                <details key={d.title} className="smooth group border-b border-line">
                  <summary className="flex cursor-pointer items-center justify-between py-6 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors hover:text-accent">
                    {d.title}
                    <Plus className="size-4 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.3} />
                  </summary>
                  <p className="pb-6 text-sm leading-relaxed text-foreground/75">{d.body}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* How to order */}
      <section className="relative overflow-hidden border-t border-line bg-sand/60">
        <Monogram className="-bottom-16 -left-10 w-72 md:w-96" />
        <div className="page-container relative py-16 md:py-20">
          <div data-reveal className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/70">Simple &amp; Sweet</p>
            <h2 className="mt-3 text-[clamp(30px,3.2vw,44px)] leading-tight">How to Order</h2>
            <Ornament align="center" className="mt-5" />
          </div>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ icon: Icon, title, body }, i) => (
              <li key={title} data-reveal style={delay(i * 120)} className="flex flex-col items-center text-center">
                <span className="relative flex size-20 items-center justify-center rounded-full border border-foreground/20 bg-surface">
                  <Icon className="size-7 text-foreground/85" strokeWidth={1.1} />
                  <span className="absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full bg-cocoa font-serif text-xs text-background">
                    {i + 1}
                  </span>
                </span>
                <h3 className="mt-6 text-lg uppercase tracking-[0.16em]">{title}</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-foreground/75">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Marquee />

      {related.length > 0 && (
        <section className="bg-background">
          <div className="page-container py-20 md:py-24">
            <div data-reveal className="mb-12 flex items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl uppercase tracking-[0.2em] md:text-[28px]">You May Also Like</h2>
                <span className="hidden h-px w-16 bg-foreground/50 sm:block" />
              </div>
              <ArrowLink href={section ? `/shop?category=${section.slug}` : "/shop"}>View All</ArrowLink>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
