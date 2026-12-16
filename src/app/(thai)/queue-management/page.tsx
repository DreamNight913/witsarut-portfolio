import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("queue-management", "th");
}

export default function Page() {
  return <VisualCaseStudy slug="queue-management" locale="th" project={projectForRoute(["queue-management"])} />;
}
