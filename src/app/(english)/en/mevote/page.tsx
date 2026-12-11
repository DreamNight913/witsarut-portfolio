import { CaseStudyPage } from "@/components/case-study-page";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";
import { caseStudies } from "@/lib/case-studies";

export function generateMetadata() {
  return requireProjectSeo("mevote", "en");
}

export default function Page() {
  const project = projectForRoute(["mevote"]);
  return <CaseStudyPage locale="en" project={project} study={caseStudies.mevote} />;
}
