import { cn } from "@/lib/utils";

/** Thin line – four-point sparkle – thin line. Used under headings and as a divider. */
export default function Ornament({ className, align = "start" }: { className?: string; align?: "start" | "center" }) {
  return (
    <div
      aria-hidden
      className={cn("flex items-center gap-3 text-accent", align === "center" && "justify-center", className)}
    >
      <span className="h-px w-10 bg-current opacity-60" />
      <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor">
        <path d="M12 0c.6 5.6 2.9 9.6 12 12-9.1 2.4-11.4 6.4-12 12-.6-5.6-2.9-9.6-12-12 9.1-2.4 11.4-6.4 12-12z" />
      </svg>
      <span className="h-px w-10 bg-current opacity-60" />
    </div>
  );
}
