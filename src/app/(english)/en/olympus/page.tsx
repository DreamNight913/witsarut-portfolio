import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("olympus", "en");
}

export default function Page() {
  return <VisualCaseStudy slug="olympus" locale="en" project={projectForRoute(["olympus"])} />;
}
