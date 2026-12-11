import type { Locale } from "@/lib/portfolio-locale";
import { Noto_Sans_Thai, Anton, Plus_Jakarta_Sans } from "next/font/google";
import "@/app/globals.css";

const notoSansThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: "variable",
  variable: "--font-noto-sans-thai",
  display: "swap",
});

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], weight: "variable", variable: "--font-jakarta", display: "swap" });

export function PortfolioDocument({ children, locale }: { children: React.ReactNode; locale: Locale }) {
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body className={`${notoSansThai.variable} ${anton.variable} ${jakarta.variable}`}>{children}</body>
    </html>
  );
}
