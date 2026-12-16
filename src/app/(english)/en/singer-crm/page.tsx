import { SingerCrmCaseStudy } from "@/components/singer-crm-case-study";
import { projectForRoute, requireProjectSeo } from "@/lib/portfolio-route";

export function generateMetadata() {
  return requireProjectSeo("singer-crm", "en");
}

export default function Page() {
  return <SingerCrmCaseStudy locale="en" project={projectForRoute(["singer-crm"])} />;
}
