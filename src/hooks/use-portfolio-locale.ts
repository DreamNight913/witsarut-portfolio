"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/components/portfolio-patterns";

const STORAGE_KEY = "portfolio-locale";

export function usePortfolioLocale() {
  const [locale, setLocale] = useState<Locale>("th");
  const [isResolved, setIsResolved] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "th" || stored === "en") {
      queueMicrotask(() => {
        setLocale(stored);
        setIsResolved(true);
      });
      return;
    }

    const browserLocale = window.navigator.language.toLowerCase().startsWith("th") ? "th" : "en";
    queueMicrotask(() => {
      setLocale(browserLocale);
      setIsResolved(true);
    });
  }, []);

  useEffect(() => {
    if (!isResolved) return;
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [isResolved, locale]);

  return {
    locale,
    setLocale,
    toggleLocale: () => setLocale((current) => (current === "th" ? "en" : "th")),
  };
}
