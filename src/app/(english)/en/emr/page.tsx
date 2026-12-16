import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("emr", "en");
}

export default function Page() {
  return <VisualCaseStudy slug="emr" locale="en" project={projectForRoute(["emr"])} />;
}
