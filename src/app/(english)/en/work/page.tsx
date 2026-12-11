import { PortfolioWorkIndex } from "@/components/portfolio-work-index";
import { pageMetadata } from "@/lib/portfolio-seo";

export const metadata = pageMetadata("/work", "en");

export default function Page() {
  return <PortfolioWorkIndex locale="en" />;
}
