import { PortfolioWorkIndex } from "@/components/portfolio-work-index";
import { pageMetadata } from "@/lib/portfolio-seo";

export const metadata = pageMetadata("/work", "th");

export default function Page() {
  return <PortfolioWorkIndex locale="th" />;
}
