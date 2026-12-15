"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import type { SearchSuggestion } from "@/app/api/search/route";
import { CATEGORIES, MORE_CATEGORIES, PLACEHOLDER_IMAGE } from "@/lib/products";
import { cn } from "@/lib/utils";

const MIN_CHARS = 2;
const BROWSE = [...CATEGORIES, ...MORE_CATEGORIES];

/**
 * Header search: the icon opens a panel under the header, and typing shows product cards
 * as you go. Enter (with no card selected) or "View all results" opens the full search page.
 */
export default function HeaderSearch({ className, iconClassName }: { className?: string; iconClassName?: string }) {
  const router = useRouter();
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const request = useRef<AbortController | undefined>(undefined);
  const cache = useRef(new Map<string, SearchSuggestion[]>());

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchSuggestion[]>([]);
  const [searchedFor, setSearchedFor] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [active, setActive] = useState(-1);

  const close = useCallback(() => {
    setOpen(false);
    setActive(-1);
  }, []);

  // Escape closes; focus the input when the panel opens.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(
    () => () => {
      clearTimeout(timer.current);
      request.current?.abort();
    },
    [],
  );

  function onChange(value: string) {
    setQuery(value);
    setActive(-1);
    clearTimeout(timer.current);
    request.current?.abort();
    const q = value.trim();
    if (q.length < MIN_CHARS) {
      setResults([]);
      setSearchedFor("");
      setLoading(false);
      setFailed(false);
      return;
    }
    const cached = cache.current.get(q.toLowerCase());
    if (cached) {
      setResults(cached);
      setSearchedFor(q);
      setLoading(false);
      setFailed(false);
      return;
    }
    setLoading(true);
    timer.current = setTimeout(async () => {
      const controller = new AbortController();
      request.current = controller;
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { signal: controller.signal });
        const data = (await res.json()) as { results: SearchSuggestion[] };
        cache.current.set(q.toLowerCase(), data.results);
        setResults(data.results);
        setSearchedFor(q);
        setFailed(!res.ok);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setResults([]);
        setFailed(true);
      }
      setLoading(false);
    }, 180);
  }

  function goTo(href: string) {
    close();
    router.push(href);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!results.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (i + 1) % results.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (i <= 0 ? results.length - 1 : i - 1));
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (active >= 0 && results[active]) return goTo(`/shop/${results[active].slug}`);
    if (q) goTo(`/search?q=${encodeURIComponent(q)}`);
  }

  const q = query.trim();
  const showResults = q.length >= MIN_CHARS;
  const fullResults = `/search?q=${encodeURIComponent(q)}`;

  return (
    <div className={className}>
      <button
        type="button"
        aria-label={open ? "Close search" : "Search"}
        aria-expanded={open}
        onClick={() => (open ? close() : setOpen(true))}
        className="flex items-center transition-colors hover:text-accent"
      >
        {open ? (
          <X className={iconClassName} strokeWidth={1.4} />
        ) : (
          <Search className={iconClassName} strokeWidth={1.4} />
        )}
      </button>

      {open && (
        <>
          {/* Dim the page; clicking it closes the search. */}
          <div aria-hidden onClick={close} className="search-fade fixed inset-x-0 bottom-0 top-20 -z-10 bg-foreground/25 md:top-24" />

          <div className="search-drop absolute inset-x-0 top-full border-y border-line bg-surface shadow-[0_24px_40px_-24px_rgba(58,36,24,0.45)]">
            <div className="page-container max-h-[calc(100svh-6rem)] overflow-y-auto py-6 md:py-8">
              <form role="search" onSubmit={onSubmit} className="flex items-center gap-3 border-b border-foreground/40 pb-3">
                <Search className="size-5 shrink-0 text-foreground/60" strokeWidth={1.4} />
                <input
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => onChange(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Search croissants, cookies, pistachio…"
                  aria-label="Search the menu"
                  role="combobox"
                  aria-expanded={showResults && results.length > 0}
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
                  autoComplete="off"
                  className="w-full bg-transparent py-2 font-serif text-xl outline-none placeholder:font-sans placeholder:text-base placeholder:text-foreground/40 md:text-2xl"
                />
                {loading && (
                  <span aria-hidden className="size-4 shrink-0 animate-spin rounded-full border border-foreground/30 border-t-foreground" />
                )}
                <button
                  type="submit"
                  className="shrink-0 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-accent"
                >
                  Search
                </button>
              </form>

              {!showResults ? (
                <div className="mt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-foreground/60">Browse the menu</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {BROWSE.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/shop?category=${c.slug}`}
                        onClick={close}
                        className="border border-foreground/20 px-4 py-2 text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-cocoa hover:bg-cocoa hover:text-background"
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="mt-6" aria-live="polite">
                  {results.length > 0 ? (
                    <>
                      <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-foreground/60">
                        Suggestions
                      </p>
                      <ul id={listId} role="listbox" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {results.map((r, i) => (
                          <li key={r.slug} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                            <Link
                              href={`/shop/${r.slug}`}
                              onClick={close}
                              onMouseEnter={() => setActive(i)}
                              className={cn(
                                "search-card group flex items-center gap-4 border bg-background p-3 transition-[border-color,box-shadow,transform] duration-300",
                                i === active
                                  ? "-translate-y-0.5 border-foreground/40 shadow-[0_14px_24px_-18px_rgba(58,36,24,0.55)]"
                                  : "border-line",
                              )}
                              style={{ animationDelay: `${i * 40}ms` }}
                            >
                              <span className="relative h-20 w-16 shrink-0 overflow-hidden rounded-t-full bg-sand">
                                <Image
                                  src={r.image}
                                  alt=""
                                  fill
                                  sizes="64px"
                                  className={
                                    r.image === PLACEHOLDER_IMAGE
                                      ? "object-contain p-2 opacity-40"
                                      : "object-cover transition-transform duration-500 group-hover:scale-110"
                                  }
                                />
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block truncate text-[13px] uppercase tracking-[0.14em]">{r.name}</span>
                                <span className="mt-1.5 block text-xs tracking-[0.1em] text-foreground/65">{r.price}</span>
                              </span>
                              <ArrowRight
                                className="size-3.5 shrink-0 text-foreground/50 transition-transform group-hover:translate-x-1"
                                strokeWidth={1.4}
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={fullResults}
                        onClick={close}
                        className="group mt-6 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors hover:text-accent"
                      >
                        View all results for &ldquo;{searchedFor || q}&rdquo;
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                      </Link>
                    </>
                  ) : loading ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
                      {[0, 1, 2].map((i) => (
                        <div key={i} className="flex animate-pulse items-center gap-4 border border-line p-3">
                          <span className="h-20 w-16 rounded-t-full bg-sand" />
                          <span className="flex-1 space-y-2">
                            <span className="block h-3 w-3/4 bg-sand" />
                            <span className="block h-3 w-1/3 bg-sand" />
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : failed ? (
                    <p className="text-sm text-foreground/70">Search isn&apos;t available right now. Please try again.</p>
                  ) : (
                    <div className="flex flex-col items-start gap-4">
                      <p className="font-serif text-xl text-muted">No bakes match &ldquo;{searchedFor || q}&rdquo;.</p>
                      <Link
                        href="/shop"
                        onClick={close}
                        className="group inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] hover:text-accent"
                      >
                        Browse the full menu
                        <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
