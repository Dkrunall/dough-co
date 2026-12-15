import type { Metadata } from "next";
import { ArrowLink, ButtonLink } from "@/components/ui/Links";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="bg-surface">
      <div className="page-container flex min-h-[calc(100svh-15rem)] flex-col items-start justify-center py-20">
        <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.3em] text-foreground/75">Page not found</p>
        <h1 className="max-w-[14ch] text-[clamp(40px,5vw,68px)] leading-[1.05]">This one didn&apos;t come out of the oven.</h1>
        <p className="mt-6 max-w-md text-[15px] leading-relaxed text-foreground/80">
          The page you&apos;re looking for has moved or no longer exists.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-8">
          <ButtonLink href="/shop">Browse the Menu</ButtonLink>
          <ArrowLink href="/">Back to Home</ArrowLink>
        </div>
      </div>
    </div>
  );
}
