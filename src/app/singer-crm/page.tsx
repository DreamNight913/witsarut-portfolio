import { CaseStudyPage } from "@/components/case-study-page";
import { caseStudies } from "@/lib/case-studies";

export default function SingerCRMPage() {
  return <CaseStudyPage study={caseStudies.singer} />;
}
