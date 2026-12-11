import type { Viewport } from "next";
import { PortfolioDocument } from "@/components/portfolio-document";

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <PortfolioDocument locale="th">{children}</PortfolioDocument>;
}
