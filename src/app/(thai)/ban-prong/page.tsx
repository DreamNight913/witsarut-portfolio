import { BanProngCaseStudyPage } from "@/components/ban-prong-case-study-page";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";
import { caseStudies } from "@/lib/case-studies";

export function generateMetadata() {
  return requireProjectSeo("ban-prong", "th");
}

export default function Page() {
  const project = projectForRoute(["ban-prong"]);
  return <BanProngCaseStudyPage locale="th" project={project} study={caseStudies.banProng} />;
}
