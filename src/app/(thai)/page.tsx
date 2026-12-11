import { PortfolioHome } from "@/components/portfolio-home";
import { pageMetadata } from "@/lib/portfolio-seo";

export const metadata = pageMetadata("/", "th");

export default function Page() {
  return <PortfolioHome locale="th" showLayoutPreview={process.env.PORTFOLIO_LAYOUT_PREVIEW === "1"} />;
}
