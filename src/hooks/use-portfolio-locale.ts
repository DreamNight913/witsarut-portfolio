"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/components/portfolio-patterns";

const STORAGE_KEY = "portfolio-locale";

export function usePortfolioLocale() {
  const [locale, setLocale] = useState<Locale>("th");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "th" || stored === "en") {
      queueMicrotask(() => setLocale(stored));
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  return {
    locale,
    setLocale,
    toggleLocale: () => setLocale((current) => (current === "th" ? "en" : "th")),
  };
}
