import type { Metadata } from "next";
import { Gilda_Display, Jost } from "next/font/google";
import CartDrawer from "@/components/cart/CartDrawer";
import CartProvider from "@/components/cart/CartProvider";
import SiteHeader from "@/components/layout/SiteHeader";
import { isShopifyConfigured } from "@/lib/shopify";
import SiteFooter from "@/components/layout/SiteFooter";
import HeaderScroll from "@/components/motion/HeaderScroll";
import RevealOnScroll from "@/components/motion/RevealOnScroll";
import "./globals.css";

const display = Gilda_Display({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const body = Jost({
  variable: "--font-body",
  subsets: ["latin"],
});

const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  openGraph: { siteName: "Dough & Co.", type: "website", locale: "en_AE" },
  title: {
    default: "Dough & Co. | Artisanal Bakes in Dubai",
    template: "%s | Dough & Co.",
  },
  description:
    "Thoughtfully crafted cookies, bakes and gift boxes, baked fresh in small batches and delivered across Dubai.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col selection:bg-accent/30">
        <CartProvider enabled={isShopifyConfigured}>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-cocoa focus:px-5 focus:py-3 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-background"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main" className="flex-1 bg-surface">
            {children}
          </main>
          <SiteFooter />
          <CartDrawer />
          <HeaderScroll />
          <RevealOnScroll />
        </CartProvider>
      </body>
    </html>
  );
}
