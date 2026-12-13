"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { SearchIcon, XIcon } from "@/components/icons";

const FOCUS_KEY = "sendasap:search-focus";

/**
 * Debounced search. Submitting a GET form is deliberate: it keeps the search
 * server-rendered, shareable via URL, and functional without JavaScript.
 */
export function DashboardSearch({
  initialQuery,
  status,
}: {
  initialQuery: string;
  status: string;
}) {
  const [value, setValue] = useState(initialQuery);
  const formRef = useRef<HTMLFormElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const firstRender = useRef(true);

  // The page segment remounts on query navigation, so focus is restored via a
  // short-lived flag rather than component state.
  const restoreFocus = useCallback(() => {
    if (window.sessionStorage.getItem(FOCUS_KEY) !== "1") return;
    window.sessionStorage.removeItem(FOCUS_KEY);
    const input = inputRef.current;
    if (!input) return;
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }, []);

  useEffect(() => {
    restoreFocus();
  }, [restoreFocus]);

  useEffect(() => {
    restoreFocus();
  }, [initialQuery, restoreFocus]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      formRef.current?.requestSubmit();
    }, 350);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [value]);

  return (
    <form
      ref={formRef}
      action="/dashboard"
      method="get"
      role="search"
      onSubmit={() => {
        window.sessionStorage.setItem(FOCUS_KEY, "1");
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
        }
      }}
      className="relative w-full"
    >
      {status && <input type="hidden" name="status" value={status} />}
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
      />
      <input
        ref={inputRef}
        type="search"
        name="q"
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search tracking ID, origin or product name…"
        aria-label="Search shipments and procurement requests"
        className="h-11 w-full rounded-md border border-border bg-surface pl-10 pr-10 text-sm text-bone transition placeholder:text-muted hover:border-bone/20 focus:border-ember focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          onClick={() => setValue("")}
          aria-label="Clear search"
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-bone/[0.06] hover:text-bone"
        >
          <XIcon className="h-3.5 w-3.5" />
        </button>
      )}
      <noscript>
        <button
          type="submit"
          className="mt-2 rounded-md border border-bone/20 px-3 py-1.5 text-xs text-bone"
        >
          Search
        </button>
      </noscript>
    </form>
  );
}
