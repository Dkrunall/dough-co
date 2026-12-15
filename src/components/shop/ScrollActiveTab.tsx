"use client";

import { useEffect, useRef } from "react";

/**
 * Horizontal tab row that, on phones, scrolls itself so the selected tab
 * (marked aria-current="page") is visible instead of hidden off to the right.
 */
export default function ScrollActiveTab({
  children,
  className,
  label,
}: {
  children: React.ReactNode;
  className?: string;
  label: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = ref.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth) return;
    nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  });

  return (
    <nav ref={ref} aria-label={label} className={className}>
      {children}
    </nav>
  );
}
