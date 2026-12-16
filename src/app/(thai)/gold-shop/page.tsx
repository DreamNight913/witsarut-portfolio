import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("gold-shop", "th");
}

export default function Page() {
  return <VisualCaseStudy slug="gold-shop" locale="th" project={projectForRoute(["gold-shop"])} />;
}
