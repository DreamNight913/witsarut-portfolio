import { SingerCrmCaseStudy } from "@/components/singer-crm-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("singer-crm", "th");
}

export default function Page() {
  return <SingerCrmCaseStudy locale="th" project={projectForRoute(["singer-crm"])} />;
}
