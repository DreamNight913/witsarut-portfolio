import { CaseStudyPage } from "@/components/case-study-page";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";
import { caseStudies } from "@/lib/case-studies";

export function generateMetadata() {
  return requireProjectSeo("mevote", "th");
}

export default function Page() {
  const project = projectForRoute(["mevote"]);
  return <CaseStudyPage locale="th" project={project} study={caseStudies.mevote} />;
}
