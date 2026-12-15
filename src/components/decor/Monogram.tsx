import Image from "next/image";
import { cn } from "@/lib/utils";

/** Faint D&C watermark for backgrounds. Purely decorative. */
export default function Monogram({ className }: { className?: string }) {
  return (
    <Image
      src="/assets/images/logo-brown.png"
      alt=""
      aria-hidden
      width={1011}
      height={874}
      className={cn("pointer-events-none absolute select-none opacity-[0.05]", className)}
    />
  );
}
