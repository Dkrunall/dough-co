import Image from "next/image";
import ArchCard from "@/components/ui/ArchCard";
import Marquee from "@/components/decor/Marquee";
import Ornament from "@/components/decor/Ornament";
import ProductCard from "@/components/shop/ProductCard";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";
import { getFeaturedProducts } from "@/lib/catalog";
import { delay } from "@/lib/motion";

const COLLECTION = [
  { label: "Cookies & Bakes", href: "/shop?category=cookies", image: "/assets/mock/col-cookies.jpg" },
  { label: "Pastries", href: "/shop?category=viennoiserie", image: "/assets/mock/col-pastries.jpg" },
  { label: "Cakes & Desserts", href: "/shop?category=pastries", image: "/assets/mock/col-cakes.jpg" },
  { label: "Gifts & Hampers", href: "/gifts", image: "/assets/mock/col-gifts.jpg" },
];

export default async function Home() {
  const featured = await getFeaturedProducts(8);

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-sand">
        <div className="absolute inset-0 overflow-hidden md:left-[38%]">
          <Image
            src="/assets/mock/hero-cookie.jpg"
            alt="Chocolate chunk cookie broken open on a stone stand"
            fill
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="animate-slow-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sand via-sand/80 to-sand/20 md:bg-gradient-to-r md:from-sand md:to-transparent md:via-transparent md:via-35%" />
        </div>

        <div className="relative page-container flex min-h-[640px] flex-col justify-center py-20 md:min-h-[760px]">
          <p className="animate-rise mb-6 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/75">Artisanal Bakes</p>
          <h1 style={delay(120)} className="animate-rise max-w-[4.3em] text-[clamp(60px,8vw,120px)] leading-[0.95] tracking-[-0.01em]">
            Made for Brighter Days.
          </h1>
          <p style={delay(260)} className="animate-rise mt-8 max-w-[19rem] text-[15px] leading-relaxed text-foreground/80">
            Thoughtfully crafted bakes, using the finest ingredients, for moments worth savouring.
          </p>
          <ButtonLink href="/shop" className="animate-rise mt-10 self-start [--delay:380ms]">
            Shop Now
          </ButtonLink>
        </div>
      </section>

      {/* ── Our Collection ── */}
      <section className="bg-background">
        <div className="page-container py-20 md:py-24">
          <div data-reveal className="mb-12 flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <h2 className="text-2xl uppercase tracking-[0.2em] md:text-[28px]">Our Collection</h2>
              <span className="hidden h-px w-16 bg-foreground/50 sm:block" />
            </div>
            <ArrowLink href="/shop">Explore All</ArrowLink>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
            {COLLECTION.map((item, i) => (
              <ArchCard key={item.label} href={item.href} image={item.image} title={item.label} index={i}>
                <ArrowLink href={item.href} className="mt-4">
                  Shop
                </ArrowLink>
              </ArchCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── Products ── */}
      {featured.length > 0 && (
        <section className="bg-surface">
          <div className="page-container py-20 md:py-24">
            <div data-reveal className="flex flex-col items-center text-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">Freshly Baked</p>
              <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] leading-tight">Fresh From the Menu</h2>
              <Ornament align="center" className="mt-5" />
            </div>
            <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
              {featured.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
            <div data-reveal className="mt-16 flex justify-center">
              <ButtonLink href="/shop">Shop the Full Menu</ButtonLink>
            </div>
          </div>
        </section>
      )}

      <Marquee />

      {/* ── Boxed indulgence ── */}
      <section className="relative overflow-hidden bg-sand">
        <div className="absolute inset-0 md:left-[38%]">
          <Image
            src="/assets/mock/boxed-banner.jpg"
            alt="Dough & Co. gift box filled with assorted cookies"
            fill
            sizes="(min-width: 768px) 62vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sand via-sand/80 to-sand/20 md:bg-gradient-to-r md:from-sand md:to-transparent md:via-transparent" />
        </div>

        <div data-reveal className="relative page-container flex min-h-[440px] flex-col justify-center py-16">
          <h2 className="max-w-[12ch] text-[clamp(36px,4vw,54px)] uppercase leading-[1.08] tracking-[0.06em]">
            Beautifully Boxed Indulgence.
          </h2>
          <p className="mt-6 max-w-[19rem] text-[15px] leading-relaxed text-foreground/80">
            Our curated gift boxes are perfect for every occasion.
          </p>
          <ArrowLink href="/gifts" className="mt-8 text-xs">
            Shop Gifts
          </ArrowLink>
        </div>
      </section>
    </>
  );
}
