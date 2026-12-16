import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("queue-management", "en");
}

export default function Page() {
  return <VisualCaseStudy slug="queue-management" locale="en" project={projectForRoute(["queue-management"])} />;
}
