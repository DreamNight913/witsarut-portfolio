import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("ubon-zoo", "en");
}

export default function Page() {
  return <VisualCaseStudy slug="ubon-zoo" locale="en" project={projectForRoute(["ubon-zoo"])} />;
}
