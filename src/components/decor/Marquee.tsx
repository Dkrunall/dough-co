import { cn } from "@/lib/utils";

const ITEMS = ["Viennoiserie", "Cookies", "Cruffins", "Croffles", "Pastries", "Tea Cakes", "Tarts", "Gift Boxes"];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-6 font-serif text-xl italic md:px-10 md:text-[28px]">{item}</span>
          <svg viewBox="0 0 24 24" className="size-3 text-accent md:size-3.5" fill="currentColor" aria-hidden>
            <path d="M12 0c.6 5.6 2.9 9.6 12 12-9.1 2.4-11.4 6.4-12 12-.6-5.6-2.9-9.6-12-12 9.1-2.4 11.4-6.4 12-12z" />
          </svg>
        </span>
      ))}
    </div>
  );
}

/** Slow scrolling ribbon of menu sections. Pauses on hover; still for reduced motion. */
export default function Marquee({ className }: { className?: string }) {
  return (
    <div
      className={cn("marquee overflow-hidden border-y border-line bg-cocoa py-5 text-background md:py-7", className)}
      aria-label="Our menu: Viennoiserie, Cookies, Cruffins, Croffles, Pastries, Tea Cakes, Tarts and Gift Boxes"
      role="img"
    >
      <div className="marquee-track flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
