import type { Locale } from "@/lib/portfolio-locale";
import { Noto_Sans_Thai } from "next/font/google";
import "@/app/globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: "variable",
  variable: "--font-noto-sans-thai",
  display: "swap",
});

export function PortfolioDocument({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className={notoSansThai.variable}>{children}</body>
    </html>
  );
}
