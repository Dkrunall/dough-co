import type { CSSProperties } from "react";

/** Stagger offset for `.animate-rise` and `data-reveal` elements. */
export const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;
