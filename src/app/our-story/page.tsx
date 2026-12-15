import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, HandHeart, Sunrise, Wheat } from "lucide-react";
import Marquee from "@/components/decor/Marquee";
import Monogram from "@/components/decor/Monogram";
import Ornament from "@/components/decor/Ornament";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";
import { delay } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Dough & Co. was born from a simple belief: exceptional bakes can make everyday moments a little more special.",
};

const VALUES = [
  {
    icon: HandHeart,
    title: "Small Batches",
    body: "Every tray is mixed, shaped and baked by hand in quantities small enough to get right.",
  },
  {
    icon: Wheat,
    title: "Honest Ingredients",
    body: "Real butter, good chocolate and seasonal fruit. Nothing we wouldn't bake with at home.",
  },
  {
    icon: Sunrise,
    title: "Baked for Today",
    body: "We bake every morning and deliver across Dubai, so it arrives tasting like it should.",
  },
];

const FACTS = [
  { value: "8", label: "Menu sections" },
  { value: "40+", label: "Bakes on the menu" },
  { value: "Dubai", label: "Delivered across the city" },
];

/** Real menu photos; each links to its product page. */
const FROM_THE_MENU = [
  { slug: "pistachio-custard-cruffin", name: "Pistachio Custard Cruffin", tall: true },
  { slug: "butter-croissant", name: "Butter Croissant" },
  { slug: "nutella-croffle", name: "Nutella Croffle" },
  { slug: "classic-opera", name: "Classic Opera", tall: true },
  { slug: "raspberry-pistachio-cookie", name: "Raspberry Pistachio Cookie" },
  { slug: "pecan-pie", name: "Pecan Pie" },
];

export default function OurStoryPage() {
  return (
    <>
      {/* ── Hero ── */}
      <section className="@container relative overflow-hidden bg-sand">
        {/* Split hero, edge to edge: a sand panel on the left and the photo on the right.
            The text sits close to the left edge so the panel doesn't leave an empty band. */}
        <div className="relative grid md:min-h-[calc(100vh-6rem)] md:grid-cols-2">
          <div className="relative flex flex-col justify-center overflow-hidden px-5 py-16 md:py-20 md:pl-[clamp(3.5rem,7cqw,8rem)] md:pr-[clamp(3rem,5cqw,6rem)]">
            <Monogram className="-bottom-12 -right-12 w-56 opacity-[0.07] md:-bottom-24 md:-right-16 md:w-[340px]" />
            <span aria-hidden className="absolute inset-y-10 right-0 hidden w-px bg-accent/30 md:block" />
            <p className="animate-rise mb-6 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/75">
              Our Story
            </p>
            <h1 style={delay(120)} className="animate-rise max-w-[10ch] text-[clamp(48px,6vw,104px)] leading-[1.02]">
              A Love for Baking. A Brighter Everyday.
            </h1>
            <Ornament className="animate-rise mt-8 [--delay:200ms]" />
            <p style={delay(260)} className="animate-rise mt-8 max-w-md text-[15px] leading-relaxed text-foreground/80 md:text-base">
              Dough &amp; Co. was born from a simple belief — that exceptional bakes can make everyday moments a
              little more special.
            </p>
            <ButtonLink href="#kitchen" className="animate-rise mt-10 self-start [--delay:380ms]">
              Read Our Story
            </ButtonLink>
          </div>
          <div className="relative min-h-[420px] overflow-hidden md:min-h-0">
            <Image
              src="/assets/mock/story.jpg"
              alt="Icing sugar being dusted over a freshly baked pastry"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="animate-slow-zoom object-cover"
            />
          </div>
        </div>
      </section>

      {/* ── Belief ── */}
      <section className="relative overflow-hidden bg-cocoa text-background">
        <Monogram className="-right-10 -top-10 w-72 opacity-[0.07] invert md:w-[420px]" />
        <div data-reveal className="page-container relative flex flex-col items-center py-20 text-center md:py-28">
          <Ornament align="center" className="text-star" />
          <blockquote className="mt-8 max-w-[22ch] font-serif text-[clamp(30px,3.6vw,52px)] leading-[1.2]">
            &ldquo;Exceptional bakes can make everyday moments a little more special.&rdquo;
          </blockquote>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.3em] text-background/70">
            The Dough &amp; Co. Belief
          </p>
        </div>
      </section>

      {/* ── From our kitchen ── */}
      <section id="kitchen" className="scroll-mt-24 bg-surface">
        <div className="page-container grid items-center gap-14 py-20 md:grid-cols-2 md:gap-20 md:py-28">
          <div data-reveal className="relative mx-auto w-full max-w-md md:mx-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-sand">
              <Image
                src="/menu/pain-au-chocolat.jpg"
                alt="Pain au chocolat fresh from the oven"
                fill
                sizes="(min-width: 768px) 30vw, 80vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-4 w-[46%] border-[6px] border-surface shadow-[0_20px_40px_-24px_rgba(58,36,24,0.6)] md:-right-12">
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src="/menu/strawberry-custard-cruffin.jpg"
                  alt="Strawberry custard cruffin"
                  fill
                  sizes="(min-width: 768px) 14vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div data-reveal style={delay(120)} className="pt-6 md:pt-0">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-accent">From Our Kitchen</p>
            <h2 className="mt-4 max-w-[14ch] text-[clamp(34px,3.6vw,54px)] leading-[1.08]">
              Old favourites, new ideas.
            </h2>
            <Ornament className="mt-6" />
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground/80">
              Our menu brings together buttery viennoiserie, cruffins and croffles, cookies, tea cakes, tarts and
              pastries — from a simple butter croissant to a pistachio custard cruffin.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-foreground/80">
              Each one is made in small batches, the way we&apos;d bake it for our own table, and boxed up for
              you to share.
            </p>

            <dl className="mt-10 grid max-w-md grid-cols-3 divide-x divide-line border-y border-line">
              {FACTS.map((f) => (
                <div key={f.label} className="px-3 py-5 text-center first:pl-0 last:pr-0">
                  <dt className="sr-only">{f.label}</dt>
                  <dd className="font-serif text-3xl text-foreground md:text-4xl">{f.value}</dd>
                  <dd className="mt-2 text-[10px] uppercase leading-snug tracking-[0.18em] text-foreground/65">
                    {f.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section id="values" className="relative overflow-hidden bg-sand/70">
        <Monogram className="-bottom-20 -left-12 w-80 md:w-[420px]" />
        <div className="page-container relative py-20 md:py-28">
          <div data-reveal className="flex flex-col items-center text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/70">What We Believe</p>
            <h2 className="mt-3 text-[clamp(32px,3.4vw,48px)] leading-tight">Baked With Intention</h2>
            <Ornament align="center" className="mt-5" />
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3 md:gap-8">
            {VALUES.map(({ icon: Icon, title, body }, i) => (
              <article
                key={title}
                data-reveal
                style={delay(i * 120)}
                className="group relative bg-surface px-8 pb-10 pt-12 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_40px_-28px_rgba(58,36,24,0.55)]"
              >
                <span className="absolute right-6 top-5 font-serif text-5xl text-foreground/[0.07]">0{i + 1}</span>
                <span className="flex size-14 items-center justify-center rounded-full border border-foreground/20 transition-colors duration-500 group-hover:border-cocoa group-hover:bg-cocoa group-hover:text-background">
                  <Icon className="size-6" strokeWidth={1.1} />
                </span>
                <h3 className="mt-8 text-xl uppercase tracking-[0.14em]">{title}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-foreground/75">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── From the menu ── */}
      <section className="bg-surface">
        <div className="page-container py-20 md:py-28">
          <div data-reveal className="mb-12 flex items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <h2 className="text-2xl uppercase tracking-[0.2em] md:text-[28px]">Fresh From the Menu</h2>
              <span className="hidden h-px w-16 bg-foreground/50 sm:block" />
            </div>
            <ArrowLink href="/shop">Shop All</ArrowLink>
          </div>
          <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-5">
            {FROM_THE_MENU.map((item, i) => (
              <Link
                key={item.slug}
                href={`/shop/${item.slug}`}
                data-reveal
                style={delay((i % 4) * 90)}
                className={`group relative overflow-hidden bg-sand ${item.tall ? "row-span-2" : ""}`}
              >
                <Image
                  src={`/menu/${item.slug}.jpg`}
                  alt={item.name}
                  fill
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-foreground/70 to-transparent p-4 pt-12 text-background opacity-100 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100">
                  <span className="text-[11px] uppercase tracking-[0.16em]">{item.name}</span>
                  <ArrowUpRight className="size-4 shrink-0" strokeWidth={1.4} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* ── Call to action ── */}
      <section className="relative overflow-hidden bg-background">
        <Monogram className="left-1/2 top-1/2 w-[340px] -translate-x-1/2 -translate-y-1/2 md:w-[460px]" />
        <div data-reveal className="page-container relative flex flex-col items-center py-24 text-center md:py-32">
          <p className="text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/70">Taste the Story</p>
          <h2 className="mt-4 max-w-[16ch] text-[clamp(34px,4vw,58px)] leading-[1.08]">
            Something sweet is waiting for you.
          </h2>
          <Ornament align="center" className="mt-6" />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            <ButtonLink href="/shop">Shop the Menu</ButtonLink>
            <ArrowLink href="/gifts">Explore Gifts</ArrowLink>
          </div>
        </div>
      </section>
    </>
  );
}
