import { BanProngCaseStudyPage } from "@/components/ban-prong-case-study-page";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";
import { caseStudies } from "@/lib/case-studies";

export function generateMetadata() {
  return requireProjectSeo("ban-prong", "en");
}

export default function Page() {
  const project = projectForRoute(["ban-prong"]);
  return <BanProngCaseStudyPage locale="en" project={project} study={caseStudies.banProng} />;
}
