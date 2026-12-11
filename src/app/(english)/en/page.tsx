import { PortfolioHome } from "@/components/portfolio-home";
import { pageMetadata } from "@/lib/portfolio-seo";

export const metadata = pageMetadata("/", "en");

export default function Page() {
  return <PortfolioHome locale="en" showLayoutPreview={process.env.PORTFOLIO_LAYOUT_PREVIEW === "1"} />;
}
