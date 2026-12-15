import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cake, Gift, Heart, MapPin, PartyPopper, ShoppingBag, Sparkles, Truck } from "lucide-react";
import Marquee from "@/components/decor/Marquee";
import Monogram from "@/components/decor/Monogram";
import Ornament from "@/components/decor/Ornament";
import ProductCard from "@/components/shop/ProductCard";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";
import { getProducts } from "@/lib/catalog";
import { delay } from "@/lib/motion";
import { PLACEHOLDER_IMAGE, type Product } from "@/lib/products";

export const metadata: Metadata = {
  title: "Gifting",
  description:
    "Send something sweet. Build a gift box of Dough & Co. bakes for birthdays, thank-yous and celebrations, delivered across Dubai.",
};

const BOXES = [
  {
    name: "Signature Gift Box",
    body: "A box of our favourites, tied with ribbon and ready to give.",
    cta: "Shop the Menu",
    image: "/assets/mock/gift-signature.jpg",
  },
  {
    name: "Celebration Box",
    body: "Bakes for birthdays, thank-yous and get-togethers.",
    cta: "Shop the Menu",
    image: "/assets/mock/gift-celebration.jpg",
  },
  {
    name: "Custom Box",
    body: "Pick every bake yourself from the full menu.",
    cta: "Build Your Own",
    image: "/assets/mock/gift-custom.jpg",
  },
];

const OCCASIONS = [
  { icon: Cake, label: "Birthdays" },
  { icon: Heart, label: "Thank You" },
  { icon: PartyPopper, label: "Celebrations" },
  { icon: Sparkles, label: "Just Because" },
];

const STEPS = [
  { icon: ShoppingBag, title: "Choose the Bakes", body: "Pick their favourites from the menu and add them to your cart." },
  { icon: MapPin, title: "Send It Their Way", body: "Enter the recipient's address at checkout instead of your own." },
  { icon: Truck, title: "Delivered in Dubai", body: "We deliver across Dubai. Options and fees are shown at checkout." },
];

/** Up to four products with real photos, cookies first. */
async function giftFavourites(): Promise<Product[]> {
  const withPhoto = (list: Product[]) => list.filter((p) => p.image !== PLACEHOLDER_IMAGE);
  const cookies = withPhoto(await getProducts("cookies"));
  if (cookies.length >= 4) return cookies.slice(0, 4);
  const rest = withPhoto(await getProducts()).filter((p) => !cookies.some((c) => c.slug === p.slug));
  return [...cookies, ...rest].slice(0, 4);
}

export default async function GiftsPage() {
  const favourites = await giftFavourites();

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-sand">
        <div className="absolute inset-0 overflow-hidden md:left-[36%]">
          <Image
            src="/assets/mock/gift-hero.jpg"
            alt="Stacked Dough & Co. gift boxes tied with chocolate ribbon"
            fill
            priority
            sizes="(min-width: 768px) 64vw, 100vw"
            className="animate-slow-zoom object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-sand via-sand/80 to-sand/20 md:bg-gradient-to-r md:from-sand md:to-transparent md:via-transparent md:via-30%" />
        </div>

        <div className="relative page-container flex min-h-[560px] flex-col justify-center py-16 md:min-h-[680px]">
          <p className="animate-rise mb-6 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/75">
            Gifting
          </p>
          <h1 style={delay(100)} className="animate-rise max-w-[9ch] text-[clamp(52px,6.5vw,104px)] leading-[1.0]">
            Give Something Sweet.
          </h1>
          <Ornament className="animate-rise mt-8 [--delay:180ms]" />
          <p style={delay(240)} className="animate-rise mt-8 max-w-[19rem] text-[15px] leading-relaxed text-foreground/80 md:text-base">
            Thoughtful boxes for sweet occasions, delivered across Dubai.
          </p>
          <div className="animate-rise mt-10 flex flex-wrap items-center gap-8 [--delay:360ms]">
            <ButtonLink href="#boxes">Explore Gifts</ButtonLink>
            <ArrowLink href="/shop">Shop the Menu</ArrowLink>
          </div>
        </div>
      </section>

      {/* ── Occasions ── */}
      <section className="border-b border-line bg-surface">
        <ul className="page-container grid grid-cols-2 gap-y-8 py-10 md:grid-cols-4 md:py-12">
          {OCCASIONS.map(({ icon: Icon, label }, i) => (
            <li
              key={label}
              data-reveal
              style={delay(i * 90)}
              className="group flex flex-col items-center gap-3 text-center md:border-r md:border-line md:last:border-r-0"
            >
              <span className="flex size-14 items-center justify-center rounded-full border border-foreground/20 transition-colors duration-500 group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-background">
                <Icon className="size-6" strokeWidth={1.1} />
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-foreground/80">{label}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* ── Boxes ── */}
      <section id="boxes" className="scroll-mt-24 bg-surface">
        <div className="page-container py-20 md:py-24">
          <div data-reveal className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">Curated for Gifting</p>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] leading-tight">Our Gift Boxes</h2>
            <Ornament align="center" className="mt-5" />
          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {BOXES.map((box, i) => (
              <Link
                key={box.name}
                href="/shop"
                data-reveal
                style={delay(i * 110)}
                className="group flex flex-col bg-sand/60 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-28px_rgba(58,36,24,0.55)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={box.image}
                    alt={box.name}
                    fill
                    sizes="(min-width: 768px) 30vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 flex size-10 items-center justify-center rounded-full bg-surface/90 font-serif text-sm">
                    0{i + 1}
                  </span>
                </div>
                <div className="flex flex-1 flex-col px-7 py-8">
                  <h3 className="text-2xl leading-tight">{box.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/75">{box.body}</p>
                  <span className="mt-auto flex items-center gap-3 pt-6 text-[11px] font-medium uppercase tracking-[0.2em]">
                    {box.cta}
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.4} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature banner ── */}
      <section className="relative overflow-hidden bg-cocoa text-background">
        <Monogram className="-right-12 -top-12 w-72 opacity-[0.07] invert md:w-[420px]" />
        <div className="page-container relative grid items-center gap-12 py-20 md:grid-cols-2 md:gap-20 md:py-24">
          <div data-reveal className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-full md:mx-0">
            <Image
              src="/assets/mock/boxed-banner.jpg"
              alt="Dough & Co. gift box filled with assorted cookies"
              fill
              sizes="(min-width: 768px) 30vw, 80vw"
              className="object-cover"
            />
          </div>
          <div data-reveal style={delay(120)}>
            <Ornament className="text-star" />
            <h2 className="mt-6 max-w-[14ch] text-[clamp(32px,3.6vw,52px)] leading-[1.1]">
              Beautifully boxed, made to be shared.
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-background/80">
              Whether it&apos;s a birthday, a thank-you or a simple &ldquo;thinking of you&rdquo;, our bakes make a
              gift that&apos;s easy to love. Build a box from the menu and send it straight to their door.
            </p>
            <Link
              href="/shop"
              className="group mt-10 inline-flex items-center gap-4 border border-background/40 px-8 py-4 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:bg-background hover:text-cocoa"
            >
              Start a Gift
              <Gift className="size-3.5" strokeWidth={1.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── How gifting works ── */}
      <section className="relative overflow-hidden bg-sand/60">
        <Monogram className="-bottom-16 -left-10 w-72 md:w-96" />
        <div className="page-container relative py-20 md:py-24">
          <div data-reveal className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/70">Simple &amp; Sweet</p>
            <h2 className="mt-3 text-[clamp(30px,3.2vw,44px)] leading-tight">How Gifting Works</h2>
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

      {/* ── Favourites from the menu ── */}
      {favourites.length > 0 && (
        <section className="bg-background">
          <div className="page-container py-20 md:py-24">
            <div data-reveal className="mb-12 flex items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <h2 className="text-2xl uppercase tracking-[0.2em] md:text-[28px]">Gift-Worthy Favourites</h2>
                <span className="hidden h-px w-16 bg-foreground/50 sm:block" />
              </div>
              <ArrowLink href="/shop">Shop All</ArrowLink>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-4 md:gap-x-8">
              {favourites.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
