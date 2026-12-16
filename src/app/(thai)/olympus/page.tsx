import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("olympus", "th");
}

export default function Page() {
  return <VisualCaseStudy slug="olympus" locale="th" project={projectForRoute(["olympus"])} />;
}
