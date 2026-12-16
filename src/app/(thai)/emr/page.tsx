import { VisualCaseStudy } from "@/components/visual-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("emr", "th");
}

export default function Page() {
  return <VisualCaseStudy slug="emr" locale="th" project={projectForRoute(["emr"])} />;
}
